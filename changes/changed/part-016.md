# Changed — Bundle Modifications Report (Part 016 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `16 / 77` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 19. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L699-L737` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L688) · [Before (L699-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L699-L737)

```diff
-       return Pe === Ye.ob || (0, ye.i)(Pe) || ("all" === ee || ee.includes(Pe)) && te(Pe)
-     }
-     const Qe = {
-       writes: !0,
-       ui: !0,
-       disabledScopes: [],
-       releasedSets: (0, qe.d)() ? "all" : [],
-       reason: "",
-       by: "",
-       changedAtMs: 0
-     };
-     new Set(Object.keys(Qe)), new Set(["rewards", "unreleasedSets", "playXpRates"])
-   },
-   41202: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => qe,
- ... (23 more removed lines; see GitHub link above)
+       return [EE[0] * mE, EE[1] * mE, EE[2] * mE]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L740-L749` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L691-L692) · [Before (L740-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L740-L749)

```diff
-     function xe(ee) {
-       let Pe;
-       if (ee >= le[Ye]) Pe = Ye + Math.floor((ee - le[Ye]) / ye);
-       else
-         for (Pe = 1; le[Pe + 1] <= ee;) Pe++;
-       return {
-         level: Pe,
-         xpIntoLevel: ee - Qe(Pe),
-         xpForNextLevel: se(Pe)
-       }
+     function Dm(EE, mE) {
+       return EE[0] * mE[0] + EE[1] * mE[1] + EE[2] * mE[2]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L772-L779` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L695-L696) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L772-L779)

```diff
-     function me(ee) {
-       return Le[function(ee) {
-         var Pe;
-         return (null !== (Pe = Re.findLast((Pe => {
-           let [, Ne] = Pe;
-           return ee >= Ne
-         }))) && void 0 !== Pe ? Pe : Re[0])[0]
-       }(ee)]
+     function qm(EE, mE) {
+       return [EE[1] * mE[2] - EE[2] * mE[1], EE[2] * mE[0] - EE[0] * mE[2], EE[0] * mE[1] - EE[1] * mE[0]]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L783` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L699) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L783)

```diff
-   41616: (ee, Pe, Ne) => {
+   41986: (EE, mE, XE) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L786-L789` → after: `L703-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L703-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L703-L710) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L786-L789)

```diff
-       d: () => te,
-       f: () => Re,
-       i: () => se,
-       m: () => Le
+       e: () => OE,
+       h: () => cE,
+       k: () => IE,
+       n: () => UE,
+       p: () => ME,
+       s: () => eE,
+       u: () => qE,
+       y: () => DE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L791-L800` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L712-L715) · [Before (L791-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L791-L800)

```diff
-     var Me = Ne(141),
-       qe = Ne(4450),
-       ye = Ne(4456),
-       Ye = Ne(4442);
-     const te = 3,
-       le = 64,
-       se = 20,
-       Qe = 64,
-       xe = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+     const uE = Math.PI / 2 - .001,
+       OE = .0066 * Math.PI / 180,
+       pE = 2 * Math.PI,
+       lE = 1e-9;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L802-L816` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L717-L718) · [Before (L802-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L802-L816)

```diff
-     function Re() {
-       return {
-         unlocks: (0, Me.k)(),
-         claims: (0, Me.k)(),
-         counters: (0, Me.k)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, Me.k)(),
-         companions: (0, Me.k)(),
-         announcedOutOfGame: [],
-         schema: xe,
-         unknownFields: (0, Me.k)()
-       }
+     function UE(EE, mE) {
+       mE.heading = EE.heading, mE.pitch = EE.pitch
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L819-L825` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L721-L723) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L819-L825)

```diff
-     function Le(ee) {
-       const Pe = new Set(ee.filter((ee => {
-           var Pe;
-           return "string" === typeof ee && (null === (Pe = (0, qe.j)(ee)) || void 0 === Pe ? void 0 : Pe.scope) === ye.ob
-         }))),
-         Ne = Ye.g.filter((ee => Pe.has(ee)));
-       return [...new Set([...Ne, ...Pe])].slice(0, Qe)
+     function DE(EE, mE) {
+       const XE = mE - EE;
+       return XE - pE * Math.floor((XE + Math.PI) / pE)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L839` → after: `L727-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L727-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L727-L733) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L839)

```diff
-       return (0, te.lb)(ee, Number.POSITIVE_INFINITY)
+       if (!Number.isFinite(EE)) return EE;
+       const mE = EE - pE * Math.floor(EE / pE);
+       return mE < pE ? mE : 0
+     }
+ 
+     function CE(EE, mE) {
+       return EE + DE(EE, mE)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L843` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L737) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L843)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le(ee)).reduce(((Pe, Ne) => Pe + (0, te.jb)(ee.achievements[Ne])), 0)
+       return Math.max(-uE, Math.min(uE, EE))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L847-L850` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L741-L742) · [Before (L847-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L847-L850)

```diff
-       return le(ee).filter((Me => {
-         const qe = ee.achievements[Me].progress;
-         return (null === qe || void 0 === qe ? void 0 : qe.counter) === Pe && qe.target > Ne
-       }))
+       const uE = Math.cos(mE);
+       return XE[0] = uE * Math.sin(EE), XE[1] = -Math.sin(mE), XE[2] = uE * Math.cos(EE), XE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L853-L860` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L745-L747) · [Before (L853-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L853-L860)

```diff
-     function xe(ee) {
-       const Pe = Pe => (0, qe.g)(ee.scope, Pe),
-         Ne = Pe => (0, qe.g)(ee.scope, Pe, "counter");
-       return Object.keys(ee.achievements).every(Pe) && Object.keys(ee.counters).every(Ne) ? ee : {
-         ...ee,
-         achievements: (0, Me.l)(ee.achievements, Pe),
-         counters: (0, Me.l)(ee.counters, Ne)
-       }
+     function LE(EE, mE, XE, uE) {
+       const OE = Math.sqrt(EE * EE + XE * XE);
+       return OE < lE && Math.abs(mE) < lE || (OE >= lE && (uE.heading = Math.atan2(EE, XE)), uE.pitch = IE(Math.atan2(-mE, OE) + 0)), uE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L915-L919` → after: `L751-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L751-L755) · [Before (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L915-L919)

```diff
-       const Ne = "all" === Pe ? "*" : [...Pe].sort().join(",");
-       let Me = Le.get(ee);
-       Me || (Me = new Map, Le.set(ee, Me));
-       let qe = Me.get(Ne);
-       return qe || (Me.size >= me && Me.clear(), qe = new Re(ee, Pe), Me.set(Ne, qe)), qe
+       return LE(EE[0], EE[1], EE[2], mE)
+     }
+ 
+     function eE(EE, mE, XE) {
+       return LE(mE[0] - EE[0], mE[1] - EE[1], mE[2] - EE[2], XE)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L922` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L758) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L922)

```diff
-   44128: (ee, Pe, Ne) => {
+   43452: (EE, mE, XE) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L924` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L760) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L924)

```diff
-       c: () => te
+       d: () => lE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L926-L927` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L762-L763) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L926-L927)

```diff
-     var Me = Ne(4450),
-       qe = Ne(4456);
+     var uE = XE(4218),
+       OE = XE(4221);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L929-L939` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L765-L766) · [Before (L929-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L929-L939)

```diff
-     function ye(ee, Pe) {
-       var Ne, ye;
-       const Ye = (0, Me.j)(Pe),
-         te = Ye && ee.getAchievementSet(Ye.scope),
-         le = null === (Ne = ee.getDefinition(Pe)) || void 0 === Ne || null === (ye = Ne.progress) || void 0 === ye ? void 0 : ye.counter;
-       return te && void 0 !== le ? (0, qe.db)(te, le).map((ee => (0, Me.h)(te.scope, ee))) : []
-     }
- 
-     function Ye(ee, Pe, Ne) {
-       const Me = ee.indexOf(Pe);
-       return Me >= 0 && Me < ee.indexOf(Ne) ? Ne : Pe
+     function pE() {
+       document.pointerLockElement && document.exitPointerLock()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L942-L945` → after: `L769-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/320.js#L769-L771) · [Before (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/320.js#L942-L945)

```diff
-     function te(ee, Pe, Ne) {
-       const Me = ye(ee, Pe),
-         qe = Ne.map((ee => Ye(Me, ee, Pe)));
-       return [...new Set(qe)]
+     function lE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE;
+       (0, OE.n)(uE.i.PointerLock, uE.l.Releasing, 0, 0, 0), EE()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L15` → after: `L4-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L395) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L15)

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
-     function ye(ee) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
-     }
+   42044: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => IE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(2306),
+       UE = XE(1991),
+       DE = XE(2001),
+       qE = XE(1897),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       let {
+         label: mE,
+ ... (376 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L19` → after: `L399-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L399-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/321.js#L399-L598) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/321.js#L19)

```diff
-       f: () => qe
+       h: () => LE
+     });
+     var uE = XE(86),
+       OE = XE(3071),
+       pE = XE(2656),
+       lE = XE(1448),
+       UE = XE(2219);
+ 
+     function DE(EE) {
+       const mE = {
+         lobbyName: EE,
+         answer: null,
+         response: OE.e.getSocialSettings(EE)
+       };
+       return mE.response.then((EE => {
+         mE.answer = EE
+ ... (184 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L22-L26` → after: `L601-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L601-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/321.js#L601-L622) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/321.js#L22-L26)

```diff
-   41290: (ee, Pe, Ne) => {
-     ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41292: (ee, Pe, Ne) => {
-     ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   42306: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
+     });
+     var uE = XE(86),
+       OE = XE(4247);
+ 
+     function pE() {
+       const EE = (0, OE.l)("lobbyLeaderboardInfo");
+       return (0, uE.useMemo)((() => function(EE) {
+         if (null === EE) return null;
+         const mE = Object.entries(EE),
+           XE = mE.filter((EE => {
+             let [, mE] = EE;
+             return void 0 !== mE
+           }));
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   41374: (ee, Pe, Ne) => {
+   42227: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L6-L12)

```diff
-       e: () => De,
-       f: () => Ie,
-       h: () => fe,
-       i: () => Ce,
-       k: () => Ee,
-       n: () => Be,
-       r: () => Ge
+       d: () => yE,
+       e: () => TE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L14-L36` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L9-L26) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L14-L36)

```diff
-     var Me = Ne(923),
-       qe = Ne(99),
-       ye = Ne(846),
-       Ye = Ne(973),
-       te = Ne(5993),
-       le = Ne(6874),
-       se = Ne(1227),
-       Qe = Ne(1680),
-       xe = Ne(6877),
-       Re = Ne(3152),
-       Le = Ne(6891),
-       me = Ne(41382),
-       he = Ne(41390),
-       ue = Ne(41396);
-     const He = 1048576,
-       Xe = 1024 * He,
- ... (7 more removed lines; see GitHub link above)
+     var uE = XE(3969),
+       OE = XE(1979),
+       pE = XE(86),
+       lE = XE(42235),
+       UE = XE(3933),
+       DE = XE(1649),
+       qE = XE(2630),
+       CE = XE(2599),
+       IE = XE(1991),
+       cE = XE(1530),
+       LE = XE(42244),
+       ME = XE(1392),
+       eE = XE.n(ME),
+       AE = XE(1806),
+       PE = XE(1897),
+       oE = XE(1623),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L38` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L28) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L38)

```diff
-     function ze(ee, Pe) {
+     function yE() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L40-L41` → after: `L30-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L30-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L30-L146) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L40-L41)

```diff
-         os: Ne,
-         deviceMemory: Me
+         t: EE
+       } = (0, cE.F)(), [mE, XE] = (0, pE.useState)(!1), [ME, yE] = (0, pE.useState)(null), [HE, hE] = (0, pE.useState)(1), [jE, zE] = (0, pE.useState)(!1), [QE, SE] = (0, pE.useState)(!1), iE = (0, pE.useRef)(0), sE = (0, pE.useRef)(!1), RE = (0, pE.useRef)(!1), BE = (0, pE.useRe … [truncated]
+ 
+       function KE() {
+         const EE = null !== ME && void 0 !== ME ? ME : "Rested Speed";
+         qE.gameBridge.send("wakeUp", QE ? EE : null), fE.current = null, XE(!1), yE(null), hE(1), zE(!1), SE(!1)
+       }
+ 
+       function gE() {
+         return !jE && (KE(), !0)
+       }
+       return (0, OE.c)("PlayerPhysicsTypeUpdate", (EE => {
+         EE !== fE.current && (fE.current = EE, EE === lE.q.SLEEPING ? (RE.current || (iE.current = qE.gameBridge.lookup("cameraZoom", null), RE.current = !0), sE.current = !0, qE.gameBridge.send("setCameraZoom", 3), XE(!0), hE(function() {
+           for (const EE of qE.gameBridge.lookup("blocksStandingOn", null)) {
+             if (LE.b.leafBeds.includes(EE)) return console.log(`Found leaf bed: ${EE}`), 1;
+             if (LE.b.woolBeds.includes(EE)) return console.log(`Found woold bed: ${EE}`), 2;
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L43-L46` → after: `L148-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L148-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L148-L216) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L43-L46)

```diff
-       if (ee.oldIosLowMem) return {
-         footprintBytes: Ke,
-         basis: "ios-old",
-         namesLimit: !0
+       return XE === uE ? (0, JE.jsx)(IE.o, {
+         onClick: EE => {
+           EE.stopPropagation()
+         },
+         children: mE
+       }) : (0, JE.jsx)(IE.j, {
+         onClick: EE => {
+           OE(XE), EE.stopPropagation()
+         },
+         children: mE
+       })
+     }))
+   },
+   43520: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       startWasmPadGameplay: () => Ym
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L48-L51` → after: `L218-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L218-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L218-L368) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L48-L51)

```diff
-       if ("ios" === Ne) switch ((0, Ye.d)(ee)) {
-         case "ipad_m":
-           return {
-             footprintBytes: ke(me.e, Pe), basis: "ipad-m", namesLimit: !1
+     var ME = XE(1649),
+       eE = XE(6635),
+       AE = XE(42227),
+       PE = XE(2361),
+       oE = XE(1524),
+       JE = XE(12044),
+       TE = XE(12525),
+       yE = XE(12667);
+     const bE = {
+         emoteWheel: pE.e,
+         quickChatWheel: TE.d,
+         actionWheel: yE.s
+       },
+       HE = Object.keys(bE),
+       hE = "dead",
+       jE = EE => (0, ME.o)().includes(EE),
+ ... (135 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L53-L55` → after: `L370-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L370-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L370-L518) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L53-L55)

```diff
-         case "ipad":
-           return {
-             footprintBytes: je, basis: "ipad", namesLimit: !0
+         return {
+           update: (lE, qE, IE, cE) => {
+             var LE;
+             const ME = (0, wE.m)(EE.contextActionInputs()),
+               eE = null !== (LE = ME[0]) && void 0 !== LE ? LE : YE;
+             (0, GE.c)((0, wE.f)(eE) ? eE : null);
+             const AE = (0, wE.d)(ME);
+             (0, GE.e)(AE);
+             const PE = (0, UE.g)("actionButton");
+             if (AE) {
+               const EE = XE.update(qE.wasPressed(PE), qE.isHeld(PE), IE, cE);
+               "tap" === EE ? pE(lE, eE, [PE], IE) : "hold" === EE && (DE.e.consumeButton(PE), OE.n.DI(yE.m, ME))
+             } else XE.release(), qE.wasPressed(PE) && pE(lE, eE, [PE], IE);
+             mE && IE - mE.atMs >= 40 && !mE.heldBy.some((EE => (0, CE.D)(qE.frame.values, EE))) && uE()
+           },
+           pressPicked: (EE, mE) => {
+ ... (133 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L57-L59` → after: `L520-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L520-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L520-L756) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L57-L59)

```diff
-         case "iphone_6gb":
-           return {
-             footprintBytes: Ze, basis: "iphone-6gb", namesLimit: !0
+         let bm = !1;
+         const Hm = function(uE, lE, DE) {
+             let IE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+             if (!(0, gE.h)()) return void(bm || (bm = !0, YE = !1, EE.stopMoving()));
+             bm = !1;
+             const cE = (0, qE.i)(),
+               LE = ((EE, mE) => {
+                 const XE = (0, CE.g)(EE, mE),
+                   uE = Math.min(1, Math.hypot(XE.x, XE.y));
+                 return {
+                   magnitude: uE,
+                   speed: Math.min(1, uE / .8),
+                   headingOffset: 0 === uE ? 0 : Math.atan2(XE.x, -XE.y),
+                   x: XE.x,
+                   y: XE.y
+                 }
+ ... (221 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L63` → after: `L759-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L759-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L759-L788) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L63)

```diff
-             footprintBytes: je, basis: "iphone", namesLimit: !0
+             primaryFireDown: mE((EE => (Km(jm, em.Fd.Down | (EE ? em.Fd.Repeat : 0)), 0))),
+             primaryFireUp: mE((() => {
+               Wm(jm)
+             })),
+             altFireDown: mE((() => (gm(zm), 0))),
+             altFireUp: mE((() => {
+               Wm(zm)
+             })),
+             jumpDown: mE((() => {
+               xm(Sm)
+             })),
+             specialActionDown: mE((EE => {
+               gm(fm[EE])
+             })),
+             specialActionUp: mE((EE => {
+               Wm(fm[EE])
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L66-L79` → after: `L914-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L914-L921) · [Before (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L66-L79)

```diff
-       return "number" === typeof Me && Number.isFinite(Me) && Me > 0 ? {
-         footprintBytes: Me * Xe * Fe,
-         basis: `memory-${Me}`,
-         namesLimit: !0
-       } : "android" === Ne ? {
-         footprintBytes: je,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: ke(me.m, Pe),
-         basis: "unreported",
-         namesLimit: !1
-       }
-     }
+   },
+   43601: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       g: () => pE,
+       i: () => OE
+     });
+     let uE = null;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L82-L83` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L924) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L82-L83)

```diff
-       var Pe;
-       return de + (0, he.l)(null !== (Pe = ee.jsFloor) && void 0 !== Pe ? Pe : null) - he.h
+       uE = EE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L87` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L928) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L87)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de) + ee * Ve
+       uE === EE && (uE = null)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L91-L98` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L932-L933) · [Before (L91-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L91-L98)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ue(),
-         Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye.siteUsed;
-       if ("android" !== ee.os || "mobileAndroid" === Pe) return !0;
-       const {
-         footprintBytes: Ne,
-         basis: Me
-       } = ze(ee, We(ee));
-       return "android" === Me || Ne > 2 * Xe
+       var EE;
+       null === (EE = uE) || void 0 === EE || EE()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L102-L103` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L998) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L102-L103)

```diff
-       const Ne = Math.min(ee, ke(me.e, Pe));
-       return Pe + Math.max(0, Ne - Pe) / 2
+       return !ArrayBuffer.isView(EE) || EE instanceof DataView ? Array.isArray(EE) ? EE.map((EE => mE(EE))) : EE : Array.from(EE, (EE => mE(EE)))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L106-L129` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1001-L1005) · [Before (L106-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L106-L129)

```diff
-     function ve(ee, Pe, Ne) {
-       var qe, ye, Ye, le, se;
-       let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Re = We(ee);
-       let {
-         footprintBytes: he,
-         basis: ue,
-         namesLimit: He
-       } = ze(ee, Re);
-       Ne && (he = Je(he, Re), ue += "+killed", He = !0), null !== Pe && ke(Pe, Re) < he && (he = ke(Pe, Re), ue += "+learned", He = !0), ue += (0, Le.p)(null !== (qe = ee.x32) && void 0 !== qe ? qe : null) + (0, xe.e)(null !== (ye = ee.lowRam) && void 0 !== ye ? ye : null) + (0,  … [truncated]
-       const Xe = function(ee) {
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de;
-           const Ne = Math.floor((ee - Pe) / Ve);
-           return Math.min(me.e, Math.max(me.l, Ne))
-         }(he, Re),
-         Fe = He && Xe < me.e ? Math.min(Xe, me.h) : Xe,
- ... (8 more removed lines; see GitHub link above)
+     function lE(EE) {
+       if ("string" !== typeof EE) return EE;
+       for (let mE = 0; mE < EE.length; mE++) {
+         const XE = EE.charCodeAt(mE);
+         if (XE >= 55296 && XE <= 57343) return DE.decode(UE.encode(EE))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L132-L134` → after: `L1009-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1009-L1010) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L132-L134)

```diff
-     let pe = null,
-       Ae = null,
-       ne = null;
+     const UE = new TextEncoder,
+       DE = new TextDecoder;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L136-L148` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1012-L1013) · [Before (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L136-L148)

```diff
-     function Ue() {
-       var ee, Pe, Ne;
-       return pe ??= {
-         os: (0, qe.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, Ye.g)(),
-         oldIosLowMem: (0, Re.i)()
-       }, {
-         ...pe,
-         x32: null !== (ee = (0, Le.o)()) && void 0 !== ee ? ee : void 0,
-         lowRam: null !== (Pe = (0, xe.d)()) && void 0 !== Pe ? Pe : void 0,
-         jsFloor: null !== (Ne = (0, te.e)()) && void 0 !== Ne ? Ne : void 0
-       }
+     function qE(EE) {
+       return EE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L151-L152` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1017-L1018) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L151-L152)

```diff
-     function we() {
-       return ve(Ue(), (0, le.f)(), (0, se.S)("wasm").length > 0, Ge())
+     function IE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [lE(EE.policy), lE(EE.dD)]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L155-L156` → after: `L1021-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1021-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1021-L1022) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L155-L156)

```diff
-     function Ee() {
-       return ne ??= (0, ue.m)(ve(Ue(), null, !1, Ge()).chunkCap), ne
+     function cE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [pE(EE.Km, qE), pE(EE.yD, qE)]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L164-L180` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1025-L1027) · [Before (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L164-L180)

```diff
-     function ge() {
-       let ee = null;
-       try {
-         var Pe;
-         ee = JSON.parse(null !== (Pe = (0, Qe.o)((0, Qe.A)(), Te)) && void 0 !== Pe ? Pe : "null")
-       } catch {
-         return oe
-       }
-       if ("object" !== typeof ee || null === ee) return oe;
-       const {
-         halvedAt: Ne,
-         reloadSpent: Me
-       } = ee;
-       return {
-         halvedAt: "number" === typeof Ne && Number.isFinite(Ne) ? Ne : null,
-         reloadSpent: !0 === Me
- ... (1 more removed lines; see GitHub link above)
+     function LE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.iD), lE(mE.sD)];
+       var mE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L183-L184` → after: `L1030-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1030-L1032) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L183-L184)

```diff
-     function Ge() {
-       return null !== ge().halvedAt
+     function ME(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.id, mE.accepted];
+       var mE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L188-L195` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1036-L1037) · [Before (L188-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L188-L195)

```diff
-       const Pe = (0, Qe.A)(),
-         Ne = JSON.stringify(ee);
-       try {
-         null === Pe || void 0 === Pe || Pe.setItem(Te, Ne)
-       } catch {
-         return !1
-       }
-       return (0, Qe.o)(Pe, Te) === Ne
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.qE, lE(mE.CE), mE.IE, lE(mE.ME), mE.oE, mE.JE, mE.jC, lE(mE.zC), lE(mE.QC)];
+       var mE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L198-L208` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1040-L1042) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L198-L208)

```diff
-     function Be() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Ne = ge();
-       return null === Ne.halvedAt ? re({
-         halvedAt: ee,
-         reloadSpent: Pe
-       }) ? (ne = null, Ae = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ne.reloadSpent ? "spent" : re({
-         ...Ne,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function AE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.JD, qE), mE.TD];
+       var mE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L211-L212` → after: `L1045-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1045-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1045-L1047) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L211-L212)

```diff
-     function Ce() {
-       return Ae ??= we(), Ae
+     function PE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.AD, (EE => lE(EE))), lE(mE.PD), mE.oD];
+       var mE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L215-L217` → after: `L1050-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1050-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1050-L1052) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L215-L217)

```diff
-     function fe() {
-       var ee;
-       return (null !== (ee = Ae) && void 0 !== ee ? ee : we()).basis
+     function oE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.aC, qE), lE(mE.tC), lE(mE.EI), mE.mI];
+       var mE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L220-L221` → after: `L1055-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1055-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1055-L1136) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L220-L221)

```diff
-     function Ie(ee, Pe) {
-       return ee.setChunkCap(Pe.chunkCap)
+     function JE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.Vm), lE(mE.Ym)];
+       var mE
+     }
+ 
+     function TE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.WC)];
+       var mE
+     }
+ 
+     function yE(EE) {
+       return lE(EE)
+     }
+ 
+     function bE(EE) {
+       return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.rD), lE(mE.ZD), lE(mE.policy), lE(mE.dD), pE(mE.aD, (EE => lE(EE)))];
+ ... (66 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L224` → after: `L1139-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1139-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1139-L1154) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L224)

```diff
-   41390: (ee, Pe, Ne) => {
+   42247: (EE, mE, XE) => {
+     function uE(EE) {
+       return EE.includes("Leaf Bed")
+     }
+ 
+     function OE(EE) {
+       return / Bed(?: Head)?(?:\||$)/.test(EE) && !uE(EE)
+     }
+ 
+     function pE(EE) {
+       return EE.includes(" Strongbed")
+     }
+ 
+     function lE(EE) {
+       return uE(EE) || OE(EE) || pE(EE)
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L227-L229` → after: `L1157-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1157-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1157-L1164) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L227-L229)

```diff
-       h: () => Ye,
-       l: () => Qe,
-       p: () => se
+       e: () => uE,
+       g: () => pE,
+       j: () => OE
+     })
+   },
+   42244: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L231-L236` → after: `L1166-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1166-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1166-L1168) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L231-L236)

```diff
-     var Me = Ne(41098);
-     const qe = 216 * Me.d,
-       ye = 92 * Me.b,
-       Ye = 64 * Me.d,
-       te = 136 * Me.d,
-       le = 16 * Me.d;
+     var uE = XE(42247),
+       OE = XE(9704);
+     let pE = null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L239-L240` → after: `L1171-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1171-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1171-L1183) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L239-L240)

```diff
-       var ee, Pe;
-       return null !== (ee = null === (Pe = performance.memory) || void 0 === Pe ? void 0 : Pe.yV) && void 0 !== ee ? ee : null
+       if (null !== pE) return pE;
+       const EE = [],
+         mE = [],
+         XE = [],
+         lE = [];
+       for (const pE of Object.keys(OE.l))(0, uE.e)(pE) ? EE.push(pE) : (0, uE.j)(pE) && mE.push(pE), (0, uE.g)(pE) && XE.push(pE), (pE.includes(" Bed Head") || pE.includes(" Strongbed Head")) && lE.push(pE);
+       return pE = {
+         leafBeds: EE,
+         woolBeds: mE,
+         strongBeds: XE,
+         beds: [...EE, ...mE, ...XE],
+         bedHeads: lE
+       }, pE
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L242-L299` → after: `L1185-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1185-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/322.js#L1185-L1201) · [Before (L242-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/322.js#L242-L299)

```diff
- 
-     function Qe(ee) {
-       return "floor" === ee ? te : Ye
-     }
-     class xe {
-       constructor(ee, Pe) {
-         this.budgetBytes = ee, this.reads = Pe, this.estimate = null, this.shedAt = null, this.peak = null
-       }
-       read(ee) {
-         var Pe, Ne;
-         const Me = this.reads.storedChunks(),
-           Ye = this.reads.gpuBytes(),
-           te = Math.max(null !== (Pe = this.reads.jsHeapBytes()) && void 0 !== Pe ? Pe : 0, this.reads.jsHeapFloorBytes),
-           le = qe + ee + te + Ye + Me * ye;
-         this.estimate = {
-           wasmBytes: ee,
- ... (42 more removed lines; see GitHub link above)
+     const UE = {
+       get leafBeds() {
+         return lE().leafBeds
+       },
+       get woolBeds() {
+         return lE().woolBeds
+       },
+       get strongBeds() {
+         return lE().strongBeds
+       },
+       get beds() {
+         return lE().beds
+       },
+       get bedHeads() {
+         return lE().bedHeads
+       },
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/323.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/323.js#L4-L7)

```diff
-   43740: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Me,
-       f: () => qe
+   42322: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => AE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L9-L179` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L17) · [Before (L9-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L179)

```diff
-     const Me = "The world isn't loaded, so no blocks can be seen.",
-       qe = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43681: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => he,
-       g: () => de,
-       i: () => Xe,
-       j: () => ue
-     });
-     var Me = Ne(29),
-       qe = Ne(43685),
-       ye = Ne(41496),
-       Ye = Ne(43694),
-       te = Ne(43677),
-       le = Ne(43698),
- ... (155 more removed lines; see GitHub link above)
+     XE(42319);
+     var uE = XE(86),
+       OE = XE(2087),
+       pE = XE(1530),
+       lE = XE(1850),
+       UE = XE(1524),
+       DE = XE(7327),
+       qE = XE(2050),
+       CE = XE(1607);
+     let IE;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L183-L899` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/323.js#L21) · [Before (L183-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/323.js#L183-L899)

```diff
-       const Pe = null === (ee = (0, ye.i)()) || void 0 === ee ? void 0 : ee.api.localId;
-       return void 0 === Pe || Pe === Me.$c ? null : String(Pe)
-     }
-     const te = new Set;
-     let le = null;
- 
-     function se() {
-       const ee = (0, ye.i)();
-       if (null === ee) return;
-       let Pe = null;
-       for (const Me of te) try {
-         Me.follow(ee)
-       } catch (Ne) {
-         Pe ??= {
-           error: Ne
-         }
- ... (701 more removed lines; see GitHub link above)
+       void 0 === IE && (IE = null !== (EE = window.bloxdGiftCardCode) && void 0 !== EE ? EE : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L904` → after: `L26-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L26-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/323.js#L26-L56) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/323.js#L904)

```diff
-       null !== Ye && (null !== le ? le.endGameHost(Ye) : Ye.closeGame()), Ye = null, ye = null
+       IE = null
+     }
+     var ME = XE(38639),
+       eE = XE(1412);
+ 
+     function AE() {
+       const {
+         t: EE
+       } = (0, pE.F)(), [mE] = (0, uE.useState)(cE);
+       return (0, uE.useEffect)((() => LE), []), (0, eE.jsxs)(DE.d, {
+         children: [(0, eE.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, eE.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, eE.jsx)("h1", {
+               className: "FullyFancyText",
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L907-L923` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/323.js#L59) · [Before (L907-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/323.js#L907-L923)

```diff
-   43747: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => ye,
-       h: () => te
-     });
-     var Me = Ne(459),
-       qe = Ne(9818);
-     const ye = new Set(qe.l),
-       Ye = new Map;
- 
-     function te(ee, Pe) {
-       let Ne = Ye.get(Pe);
-       void 0 === Ne && (Ne = new Map, Ye.set(Pe, Ne));
-       let qe = Ne.get(ee);
-       return void 0 === qe && (qe = `${ee}${(0,Me.s)(Pe)}`, Ne.set(ee, qe)), qe
-     }
- ... (1 more removed lines; see GitHub link above)
+   42319: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   44173: (ee, Pe, Ne) => {
+   42430: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L9-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L9) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L9-L12)

```diff
-     var Me = Ne(4456),
-       qe = Ne(1535),
-       ye = Ne(41614),
-       Ye = Ne(1411);
+     var uE = XE(7302);
+     const OE = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L15` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L12-L18) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L15)

```diff
-       return `AchievementDifficulty-${ee}`
+       return new Promise(((mE, XE) => {
+         EE.onsuccess = () => {
+           mE(EE.result)
+         }, EE.onerror = () => {
+           XE(EE.error)
+         }
+       }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L19-L38` → after: `L22-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L22-L31) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L19-L38)

```diff
-       let {
-         difficulty: Pe,
-         labelShown: Ne = !0
-       } = ee;
-       const {
-         t: le
-       } = (0, qe.D)(), se = Me.g.indexOf(Pe) + 1;
-       return (0, Ye.jsxs)("span", {
-         className: `AchievementDifficultyPips ${te(Pe)}`,
-         children: [(0, Ye.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: Me.g.map(((ee, Pe) => (0, Ye.jsx)("span", {
-             className: Pe < se ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ee)))
-         }), (0, Ye.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       return new Promise(((mE, XE) => {
+         EE.oncomplete = () => {
+           mE()
+         }, EE.onerror = () => {
+           XE(EE.error)
+         }, EE.onabort = () => {
+           var mE;
+           XE(null !== (mE = EE.error) && void 0 !== mE ? mE : new Error("IndexedDB transaction aborted"))
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L51-L84` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L35) · [Before (L51-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L51-L84)

```diff
-       let {
-         value: Pe,
-         target: Ne,
-         compact: Me = !1
-       } = ee;
-       const {
-         t: te,
-         selectedLanguage: le
-       } = (0, ye.D)(), se = te("achievements:progress", {
-         value: Pe.toLocaleString(le.code),
-         target: Ne.toLocaleString(le.code)
-       });
-       return (0, Ye.jsxs)("div", {
-         className: qe()("AchievementProgress", {
-           Compact: Me
-         }),
- ... (18 more removed lines; see GitHub link above)
+       return IDBKeyRange.bound([EE], [EE, []])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L98-L112` → after: `L38-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L38-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L38-L263) · [Before (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L98-L112)

```diff
-     function se(ee) {
-       let {
-         rarity: Pe,
-         className: Ne
-       } = ee;
-       const {
-         t: Me,
-         selectedLanguage: se
-       } = (0, ye.D)();
-       return (0, le.jsxs)("span", {
-         className: qe()("AchievementRarityLabel", `AchievementRarity-${Pe.tier}`, Ne),
-         children: [(0, le.jsx)(Ye.b, {
-           name: "gem"
-         }), (0, te.u)(Me, se.code, Pe)]
-       })
+     function DE(EE, mE) {
+       return IDBKeyRange.bound([EE, mE], [EE, mE, []])
+     }
+     class qE {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
+ ... (210 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L115` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L266) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L115)

```diff
-   44186: (ee, Pe, Ne) => {
+   42393: (EE, mE, XE) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L117-L119` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L268) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L117-L119)

```diff
-       C: () => me,
-       E: () => Qe,
-       d: () => Le,
+       e: () => DE,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L121-L127` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L270) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L121-L127)

```diff
-       i: () => ue,
-       m: () => te,
-       q: () => Re,
-       r: () => He,
-       u: () => Xe,
-       v: () => he,
-       y: () => se
+       i: () => UE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L129-L131` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L272-L273) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L129-L131)

```diff
-     var Me = Ne(4456),
-       qe = Ne(44139),
-       ye = Ne(44193);
+     var uE = XE(42376);
+     const OE = new TextEncoder;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L133-L145` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L275-L278) · [Before (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L133-L145)

```diff
-     function Ye(ee) {
-       var Pe, Ne;
-       const Me = ee.filter((ee => null !== ee.unlockedAt)),
-         qe = null !== (Pe = Me.at(-1)) && void 0 !== Pe ? Pe : ee[0],
-         ye = null !== (Ne = ee.slice(null === qe.unlockedAt ? 0 : ee.indexOf(qe) + 1).find((ee => null === ee.unlockedAt))) && void 0 !== Ne ? Ne : null,
-         Ye = Me.filter((ee => ee.toClaim));
-       return {
-         key: ee[0].key,
-         tiers: ee,
-         face: qe,
-         next: ye,
-         toClaim: Ye
-       }
+     function pE(EE, mE) {
+       return new Blob([OE.encode(`${JSON.stringify(EE)}\n`), mE], {
+         type: "text/plain"
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L147-L158` → after: `L280-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L280-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L280-L321) · [Before (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L147-L158)

```diff
- 
-     function te(ee) {
-       if (0 === ee.toClaim.length) return null;
-       const Pe = ee.toClaim.filter((ee => ee.claimableHere)),
-         Ne = Pe.length > 0 ? Pe : ee.toClaim;
-       let Me = 0;
-       for (const qe of Ne) Me += qe.xp;
-       return {
-         keys: Pe.map((ee => ee.key)),
-         xp: Me,
-         rewards: (0, qe.j)(Ne.map((ee => ee.reward))),
-         here: Pe.length > 0
+     class lE {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = EE, this.relay = mE, this.nowMs = XE, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(EE, mE, XE, OE, lE) {
+         if (this.goesDirect(mE, XE)) return null;
+         const UE = pE({
+             token: this.token,
+             contentType: XE,
+             target: EE
+           }, mE),
+           DE = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L163-L165` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L326) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L163-L165)

```diff
-       let Pe = null;
-       for (const Ne of ee.toClaim) Ne.claimableHere && (null === Pe || Ne.unlockedAt > Pe) && (Pe = Ne.unlockedAt);
-       return Pe
+       return void 0 === (null === EE || void 0 === EE ? void 0 : EE.relay) ? null : new lE(EE.token, EE.relay)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L167-L185` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L328-L330) · [Before (L167-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L167-L185)

```diff
- 
-     function se(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return xe((0, ye.p)(ee, Pe, Ne).filter((ee => !(0, Me.rb)(ee.definition, Ne))), (0, Me.fb)(Pe))
-     }
- 
-     function Qe(ee, Pe) {
-       return (0, Me.lb)(ee, Pe).length > 0
-     }
- 
-     function xe(ee, Pe) {
-       const Ne = new Map(ee.map((ee => [ee.id, ee]))),
-         Me = new Map;
-       for (const ye of Pe) {
-         const ee = ye.ids.flatMap((ee => {
-           var Pe;
- ... (3 more removed lines; see GitHub link above)
+     class DE {
+       constructor() {
+         this.relays = new Map
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L187-L190` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L332-L334) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L187-L190)

```diff
-       const qe = [];
-       for (const ye of ee) {
-         const ee = Me.get(ye.id);
-         ee ? ee[0] === ye && qe.push(Ye(ee)) : qe.push(Ye([ye]))
+       for (EE) {
+         let mE = this.relays.get(EE.recordingId);
+         return void 0 === mE && (mE = UE(EE.partJoiner), this.relays.set(EE.recordingId, mE)), mE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L196-L203` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L350) · [Before (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L196-L203)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const Ne = ee.scopes.filter((ee => ee !== Me.ob)),
-         qe = ee => {
-           if (ee.scope === Me.ob) return Ne.length;
-           const Pe = Ne.indexOf(ee.scope);
-           return -1 === Pe ? Ne.length + 1 : Pe
-         };
-       return ee.shown.sets.filter((ee => Qe(ee, Pe))).sort(((ee, Pe) => qe(ee) - qe(Pe)))
+       return 6e4 + Math.ceil(EE / 16384 * 1e3)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L206-L207` → after: `L353-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L353-L362) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L206-L207)

```diff
-     function Le(ee, Pe) {
-       return ee.tiers.some((ee => ee.key === Pe))
+     function DE(EE, mE, XE) {
+       const OE = new FormData;
+       let pE = mE.byteLength + lE;
+       for (const [lE, UE] of Object.entries(EE.fields)) OE.append(lE, UE), pE += (0, uE.i)(lE) + (0, uE.i)(UE);
+       return OE.append("file", new Blob([mE], {
+         type: XE
+       })), {
+         form: OE,
+         byteLength: pE
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L210-L212` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L365-L366) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L210-L212)

```diff
-     function me(ee, Pe) {
-       var Ne;
-       return null !== (Ne = ee.tiers.find((ee => ee.key === Pe))) && void 0 !== Ne ? Ne : ee.face
+     function qE(EE, mE, XE) {
+       return new pE.b(`Segment ${EE} failed with ${mE}${null===XE?"":` (${XE})`}`, mE, XE)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L215-L216` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L369-L370) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L215-L216)

```diff
-     function he(ee, Pe) {
-       return ee.tiers.filter((ee => ee !== Pe))
+     function CE(EE) {
+       if (EE < 200 || EE > 299) throw qE("POST", EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L220-L221` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L374) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L220-L221)

```diff
-       var Ne;
-       return null !== (Ne = ee.find((ee => Le(ee, Pe)))) && void 0 !== Ne ? Ne : null
+       if ((EE < 200 || EE > 299) && (!mE || 412 !== EE)) throw qE("PUT", EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L223-L224` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L376) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L223-L224)

```diff
- 
-     function He(ee) {
+     async function cE(EE) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L226-L227` → after: `L378-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L378-L388) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L226-L227)

```diff
-       let Me = null;
-       for (const Ye of ee) {
+       if (EE.ok) return null;
+       let uE;
+       try {
+         uE = await EE.text()
+       } catch (OE) {
+         return console.warn("Session replay couldn't read storage's error answer", OE), null
+       }
+       return null !== (mE = null === (XE = /<Code>([^<]+)<\/Code>/.exec(uE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
+     }
+     class LE {
+       constructor(EE) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L230-L234` → after: `L440-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L440-L454) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L230-L234)

```diff
-           next: ee
-         } = Ye;
-         if (!ee || !(0, ye.v)(ee)) continue;
-         const Pe = null === (qe = Me) || void 0 === qe ? void 0 : qe.next;
-         (!Pe || (0, ye.e)(ee, Pe) < 0) && (Me = Ye)
+           form: pE,
+           byteLength: lE
+         } = DE(EE, mE, XE), qE = {
+           method: "POST",
+           body: pE,
+           signal: this.signal(UE(lE))
+         }, IE = lE <= uE.d ? await uE.g.fetch(EE.url, qE, lE, XE) : await fetch(EE.url, qE);
+         CE(IE.status, await cE(IE))
+       }
+       async sendThroughRelay(EE, mE, XE) {
+         return null === this.relay ? null : await this.relay.send(EE, mE, XE, this.signal(UE(mE.byteLength)), this.deadline)
+       }
+       signal(EE) {
+         const mE = (0, OE.y)(EE);
+         return void 0 === this.deadline ? mE : (0, OE.q)([this.deadline, mE])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L238-L269` → after: `L457-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L457-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L457-L480) · [Before (L238-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L238-L269)

```diff
- 
-     function Xe(ee, Pe) {
-       var Ne, Me, qe, Ye, te;
-       let se = null;
-       for (const ye of Pe) {
-         const ee = le(ye);
-         null !== ee && (null === se || ee > se.at) && (se = {
-           key: ye.key,
-           at: ee
-         })
-       }
-       if (se) return se.key;
-       const Qe = null === (Ne = Pe[0]) || void 0 === Ne ? void 0 : Ne.face.scope,
-         xe = void 0 !== Qe && ee.scopes.includes(Qe) ? He(Pe) : null;
-       if (null !== xe) return xe;
-       const Re = null !== (Me = null !== (qe = null !== (Ye = Pe.find((ee => {
- ... (16 more removed lines; see GitHub link above)
+     class ME {
+       async requestPutUrl(EE) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
+       }
+       async requestPostTargets(EE) {
+         return {
+           targets: Array.from({
+             length: EE.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L272` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L483) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L272)

```diff
-   44133: (ee, Pe, Ne) => {
+   42346: (EE, mE, XE) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L274-L276` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L485) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L274-L276)

```diff
-       b: () => xe,
-       c: () => se,
-       g: () => Le
+       e: () => lE
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L278-L298` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L487-L488) · [Before (L278-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L278-L298)

```diff
-     var Me = Ne(64),
-       qe = Ne(44136);
- 
-     function ye(ee) {
-       let {
-         achRarities: Pe
-       } = ee;
-       return new Map(Object.entries(Pe).map((ee => {
-         let [Pe, {
-           achPercent: Ne,
-           achTier: Me
-         }] = ee;
-         return [Pe, {
-           percent: Ne,
-           tier: Me
-         }]
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(41081),
+       OE = XE.n(uE);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L301-L304` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L491) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L301-L304)

```diff
-       const [ee, Pe] = (0, Me.useState)((() => qe.achievementClientState.getSnapshot()));
-       return (0, Me.useEffect)((() => (Pe(qe.achievementClientState.getSnapshot()), qe.achievementClientState.subscribe((() => {
-         Pe(qe.achievementClientState.getSnapshot())
-       })))), []), ee
+       return OE()('(()=>{var EE={13:(EE,mE,XE)=>{function uE(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function OE(EE){return EE instanceof Uint8Array&&(!uE()||!Buffer.isBuffer(EE))}function pE(EE){return EE  … [truncated]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L306-L309` → after: `L493-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L493-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L493-L516) · [Before (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L306-L309)

```diff
-     const Qe = new class {
-       constructor(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ee, this.now = Pe, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+     class lE {
+       constructor() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = EE, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(EE) {
+         return new Promise(((mE, XE) => {
+           var uE;
+           const OE = null !== (uE = this.worker) && void 0 !== uE ? uE : this.start();
+           if (null === OE) return void XE(this.failure);
+           const pE = this.nextId++;
+           this.waiting.set(pE, {
+             resolve: mE,
+             reject: XE
+           });
+           const lE = {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L311-L312` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L518-L519) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L311-L312)

```diff
-       get() {
-         return this.rarities
+       close() {
+         this.fail(new Error("page recording packer closed"))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L314-L316` → after: `L521-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L521-L526) · [Before (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L314-L316)

```diff
-       subscribe(ee) {
-         return this.listeners.add(ee), () => {
-           this.listeners.delete(ee)
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new pE
+         } catch (EE) {
+           return this.broke(`didn't start: ${String(EE)}`), null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L319-L327` → after: `L544-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L544-L549) · [Before (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L319-L327)

```diff
-       load() {
-         const ee = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ee - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ee, this.fetchRarities().then((ee => {
-           this.mocked || this.set(ye(ee))
-         }), (ee => {
-           console.error("Failed to load achievement rarities", ee)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       startWatchdog() {
+         const EE = performance.now();
+         return setTimeout((() => {
+           if (!this.rearmed && performance.now() - EE > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
+           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
+         }), this.quietMs)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L329-L330` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L551-L552) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L329-L330)

```diff
-       setMock(ee) {
-         this.mocked = !0, this.set(ye(ee))
+       stopWatchdog() {
+         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L332-L334` → after: `L554-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L554-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L554-L564) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L332-L334)

```diff
-       set(ee) {
-         this.rarities = ee;
-         for (const Pe of this.listeners) Pe()
+       broke(EE) {
+         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${EE}`), this.fail(new Error(`page recording worker failed: ${EE}`))
+       }
+       fail(EE) {
+         var mE;
+         this.failure ??= EE, this.stopWatchdog(), null === (mE = this.worker) || void 0 === mE || mE.terminate(), this.worker = null;
+         for (const {
+             reject: XE
+           }
+           of this.waiting.values()) XE(EE);
+         this.waiting.clear()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L357` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L568) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L357)

```diff
-   44180: (ee, Pe, Ne) => {
+   42331: (EE, mE, XE) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L359-L365` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L570) · [Before (L359-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L359-L365)

```diff
-       d: () => xe,
-       h: () => he,
-       j: () => Ve,
-       m: () => Xe,
-       o: () => He,
-       q: () => ue,
-       r: () => Fe
+       d: () => OE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L367-L388` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L572) · [Before (L367-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L367-L388)

```diff
-     var Me = Ne(64),
-       qe = Ne(4456),
-       ye = Ne(44186),
-       Ye = Ne(41614),
-       te = Ne(44193);
-     const le = 6e4,
-       se = 60 * le,
-       Qe = 24 * se;
- 
-     function xe(ee, Pe) {
-       const Ne = ee - Pe;
-       return Ne <= 0 ? null : Ne >= Qe ? {
-         unit: "days",
-         count: Math.floor(Ne / Qe)
-       } : Ne >= se ? {
-         unit: "hours",
- ... (6 more removed lines; see GitHub link above)
+     var uE = XE(42333);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L391-L409` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L575-L578) · [Before (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L391-L409)

```diff
-       let {
-         retiresAt: Pe
-       } = ee;
-       return void 0 === Pe ? null : Date.parse(Pe)
-     }
- 
-     function Le(ee) {
-       return ee.hidesCountdown ? null : Re(ee)
-     }
- 
-     function me(ee, Pe) {
-       return (0, qe.rb)(ee, Pe) ? null : Le(ee)
-     }
- 
-     function he(ee, Pe) {
-       let Ne = null;
- ... (3 more removed lines; see GitHub link above)
+       const mE = (new TextEncoder).encode(EE);
+       return {
+         bytes: (0, uE.b)(mE),
+         inflatedBytes: mE.byteLength
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L452-L465` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L589-L592) · [Before (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L452-L465)

```diff
-     function Ve(ee, Pe) {
-       const Ne = [],
-         Me = [];
-       for (const qe of ee.shown.sets) {
-         const Ye = de(ee, qe, Pe);
-         0 !== Ye.length && ((0, ye.E)(qe, Pe) ? Ne.push(...Ye) : Me.push({
-           set: qe,
-           badges: Ye
-         }))
-       }
-       return Ne.length > 0 ? [{
-         set: null,
-         badges: Ne
-       }, ...Me] : Me
+     function pE() {
+       const EE = performance.now(),
+         mE = Date.now();
+       return Math.abs(mE - (EE + OE)) > uE && (OE = mE - EE), EE + OE
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L468-L482` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L603-L610) · [Before (L468-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L468-L482)

```diff
-     function Fe(ee) {
-       const [Pe, Ne] = (0, Me.useState)(Date.now);
-       let ye = Number.POSITIVE_INFINITY;
-       for (const Me of ee)
-         for (const ee of Object.values(Me.achievements)) {
-           const Ne = (0, qe.rb)(ee, Pe) ? null : Re(ee);
-           ye = Math.min(ye, null !== Ne && void 0 !== Ne ? Ne : Number.POSITIVE_INFINITY)
-         }
-       return (0, Me.useEffect)((() => {
-         if (ye === Number.POSITIVE_INFINITY) return;
-         const ee = setTimeout((() => {
-           Ne(Date.now())
-         }), Math.min(le, ye - Pe));
-         return () => {
-           clearTimeout(ee)
+     function lE() {
+       return {
+         segmentUploadUrl: `${pE.clientSideServerUrls.indexUrl}${uE.m}`,
+         manifestUrl: `${pE.clientSideServerUrls.indexUrl}${uE.h}`,
+         timeline: {
+           url: `${pE.clientSideServerUrls.indexUrl}${OE.p}`,
+           maxEvents: OE.f,
+           maxBodyBytes: OE.c
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L484` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L612) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L484)

```diff
-       }), [Pe, ye]), Pe
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L487` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L615) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L487)

```diff
-   44193: (ee, Pe, Ne) => {
+   42376: (EE, mE, XE) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L489-L491` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L617) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L489-L491)

```diff
-       D: () => Ke,
-       c: () => me,
-       e: () => Ze,
+       d: () => OE,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L493-L498` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L619) · [Before (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L493-L498)

```diff
-       k: () => Le,
-       l: () => ue,
-       p: () => de,
-       s: () => he,
-       v: () => Se,
-       z: () => Ve
+       i: () => pE
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L500-L507` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L621-L622) · [Before (L500-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L500-L507)

```diff
-     var Me = Ne(141),
-       qe = Ne(4456),
-       ye = Ne(4450),
-       Ye = Ne(38434),
-       te = Ne(44118),
-       le = Ne(41202),
-       se = Ne(4434);
-     const Qe = new Map;
+     var uE = XE(2269);
+     const OE = 32768;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L510-L527` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L625) · [Before (L510-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L510-L527)

```diff
-       let Pe = Qe.get(ee);
-       if (!Pe) {
-         Pe = new Map;
-         for (const Ne of (0, qe.fb)(ee)) Ne.ids.forEach(((ee, Me) => {
-           Pe.set(ee, {
-             index: Me + 1,
-             count: Ne.ids.length
-           })
-         }));
-         Qe.set(ee, Pe)
-       }
-       return Pe
-     }
- 
-     function Re(ee, Pe) {
-       var Ne;
- ... (2 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(EE).byteLength
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L529-L563` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L627-L629) · [Before (L529-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L529-L563)

```diff
- 
-     function Le(ee, Pe, Ne) {
-       var te, le, se, Qe;
-       const Le = Pe.achievements[Ne],
-         me = (0, ye.h)(Pe.scope, Ne),
-         he = Object.hasOwn(ee.unlocks, me) ? ee.unlocks[me] : null,
-         ue = ee.unclaimed.includes(me),
-         He = null !== (te = null === (le = Le.progress) || void 0 === le ? void 0 : le.target) && void 0 !== te ? te : 0,
-         Xe = Le.progress && (0, ye.h)(Pe.scope, Le.progress.counter),
-         de = Xe && Object.hasOwn(ee.counters, Xe) ? ee.counters[Xe] : 0,
-         Ve = void 0 !== ee.otherPlayer,
-         Fe = !Ve && null === he && void 0 !== Le.progress && He > 1;
-       return {
-         key: me,
-         scope: Pe.scope,
-         id: Ne,
- ... (19 more removed lines; see GitHub link above)
+     const lE = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L565-L589` → after: `L631-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L631-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L631-L646) · [Before (L565-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L565-L589)

```diff
-     }
- 
-     function me(ee, Pe, Ne) {
-       var qe, ye;
-       const se = (0, Me.k)();
-       for (const Me of Pe.achUnlocked) se[Me] = 0;
-       return {
-         hasRecord: !0,
-         releasedScopes: Ne,
-         shown: (0, te.e)(Ye.c, Ne).shown,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: se,
-         claims: se,
-         counters: (0, Me.k)(),
-         xp: null !== (qe = ee.achXp) && void 0 !== qe ? qe : 0,
- ... (9 more removed lines; see GitHub link above)
+       async fetch(EE, mE, XE, OE, pE) {
+         if (this.inFlightBytes + XE > 49152) return await fetch(EE, mE);
+         this.inFlightBytes += XE, this.countLabel(OE, 1), null === pE || void 0 === pE || pE(!0);
+         const lE = () => {
+           this.inFlightBytes -= XE, this.countLabel(OE, -1)
+         };
+         let UE;
+         try {
+           UE = await fetch(EE, {
+             ...mE,
+             keepalive: !0
+           })
+         } catch (qE) {
+           var DE;
+           if (lE(), null !== (DE = mE.signal) && void 0 !== DE && DE.aborted || (0, uE.c)()) throw qE;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", qE), null === pE || void 0 === pE || pE(!1), await fetch(EE, mE)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L592-L604` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L650) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L592-L604)

```diff
-     }
- 
-     function he(ee, Pe) {
-       var Ne, qe, ye;
-       return null !== (Ne = (0, Me.e)(null !== (qe = null === (ye = ee.otherPlayer) || void 0 === ye ? void 0 : ye.secrets) && void 0 !== qe ? qe : {}, Pe)) && void 0 !== Ne ? Ne : 0
-     }
- 
-     function ue(ee) {
-       const Pe = new Map;
-       for (const {
-           definition: Me
-         }
-         of ee) {
+       isInFlight(EE) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L606` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L652) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L606)

```diff
-         if (Me.hint) Pe.set(Me.hint, (null !== (Ne = Pe.get(Me.hint)) && void 0 !== Ne ? Ne : 0) + 1)
+         return (null !== (mE = this.inFlightLabels.get(EE)) && void 0 !== mE ? mE : 0) > 0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L608-L650` → after: `L654-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L654-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L654-L670) · [Before (L608-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L608-L650)

```diff
-       return [...Pe]
-     }
- 
-     function He(ee, Pe) {
-       const Ne = (0, ye.j)(Pe),
-         Me = Ne && ee.shown.getAchievementSet(Ne.scope);
-       return Me && Object.hasOwn(Me.achievements, Ne.name) ? Le(ee, Me, Ne.name) : null
-     }
- 
-     function Xe(ee, Pe) {
-       return (0, se.g)(Pe) || Object.hasOwn(ee.unlocks, Pe)
-     }
- 
-     function de(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(Pe.achievements).map((Ne => Le(ee, Pe, Ne))).filter((Pe => Xe(ee, Pe.key) && (!(0, qe.rb)(Pe.definition, Ne) || null !== Pe.unlockedAt)))
- ... (27 more removed lines; see GitHub link above)
+       sendBeacon(EE, mE) {
+         const XE = pE(mE);
+         return !(this.inFlightBytes + XE > 57344) && this.beaconSent(navigator.sendBeacon(EE, new Blob([mE], {
+           type: "text/plain"
+         })), XE)
+       }
+       sendUploadBeacon(EE, mE, XE) {
+         return !(this.inFlightBytes + XE > 40960) && this.beaconSent(navigator.sendBeacon(EE, mE), XE)
+       }
+       countLabel(EE, mE) {
+         var XE;
+         void 0 !== EE && this.inFlightLabels.set(EE, (null !== (XE = this.inFlightLabels.get(EE)) && void 0 !== XE ? XE : 0) + mE)
+       }
+       beaconSent(EE, mE) {
+         return EE && (this.inFlightBytes += mE, setTimeout((() => {
+           this.inFlightBytes -= mE
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L653-L678` → after: `L673-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L673-L699) · [Before (L653-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L653-L678)

```diff
- 
-     function Fe(ee) {
-       return null === ee.progress ? 0 : ee.progress.value / ee.progress.target
-     }
- 
-     function Se(ee) {
-       return null === ee.unlockedAt && !ee.hidden && !(0, qe.rb)(ee.definition) && null !== ee.progress && ee.progress.value > 0
-     }
- 
-     function Ze(ee, Pe) {
-       return Fe(Pe) - Fe(ee) || ee.xp - Pe.xp
-     }
-     const je = [
-       [10, "X"],
-       [9, "IX"],
-       [5, "V"],
- ... (10 more removed lines; see GitHub link above)
+   },
+   42383: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(42376),
+       OE = XE(1562);
+     const pE = 6e4;
+     async function lE(EE, mE) {
+       const XE = JSON.stringify(mE);
+       try {
+         const mE = await uE.g.fetch(EE, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+ ... (11 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L681` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L702) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L681)

```diff
-   41622: (ee, Pe, Ne) => {
+   42391: (EE, mE, XE) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L684-L685` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L705) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L684-L685)

```diff
-       g: () => he,
-       h: () => Se
+       e: () => DE
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L687-L714` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L707-L710) · [Before (L687-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L687-L714)

```diff
-     var Me = Ne(64),
-       qe = Ne(2261),
-       ye = Ne.n(qe),
-       Ye = Ne(742),
-       te = Ne(755),
-       le = Ne(2429),
-       se = Ne(2006),
-       Qe = Ne(2281),
-       xe = Ne(2275),
-       Re = Ne(1458);
-     const Le = new(ye())({
-         ttl: 6e4,
-         max: 100
-       }),
-       me = new Set;
- 
- ... (12 more removed lines; see GitHub link above)
+     var uE = XE(42376);
+     const OE = 16384,
+       pE = 100,
+       lE = (0, uE.i)(',"domSegments":[]');
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L717-L734` → after: `L713-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L713-L719) · [Before (L717-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L717-L734)

```diff
-       const Ne = ue(Pe),
-         Me = Le.get(Ne);
-       if ((null === Me || void 0 === Me ? void 0 : Me.userContext) === ee) return Me.response;
-       const qe = async function(ee, Pe) {
-         try {
-           return await ee()
-         } catch (Me) {
-           var Ne;
-           if (!(Me instanceof Ye.b) || 429 !== Me.httpCode) throw Me;
-           if (await (0, te.E)((0, Qe.k)(Math.max(de, null !== (Ne = Me.retryAfterMs) && void 0 !== Ne ? Ne : 0))), !Pe()) throw Xe.add(Me), Me;
-           return ee()
-         }
-       }((() => se.c.makeSocialApiRequest("/social/get-player-achievements", ee, Pe)), (() => {
-         var ee;
-         return (null === (ee = Le.get(Ne)) || void 0 === ee ? void 0 : ee.response) === qe
-       })).then((ee => function(ee) {
- ... (2 more removed lines; see GitHub link above)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OE;
+       const {
+         domSegments: UE,
+         ...DE
+       } = EE.manifest, qE = () => ({
+         ...EE,
+         manifest: {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L736-L755` → after: `L721-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L721-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L721-L743) · [Before (L736-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L736-L755)

```diff
-           achReleasedScopes: null !== (Pe = ee.achReleasedScopes) && void 0 !== Pe ? Pe : [],
-           achOwnAll: null !== (Ne = ee.achOwnAll) && void 0 !== Ne ? Ne : null
-         }
-       }(ee)));
-       return Le.set(Ne, {
-         userContext: ee,
-         response: qe
-       }), qe.catch((ee => {
-         var Pe;
-         ! function(ee) {
-           ee instanceof Ye.b && He.has(ee.httpCode) || ee instanceof Error && Xe.has(ee) || (0, le.reportClientError)("uncaught", ee, `achievements_${(0,xe.h)(ee)}`)
-         }(ee), (null === (Pe = Le.get(Ne)) || void 0 === Pe ? void 0 : Pe.response) === qe && Le.delete(Ne)
-       })), qe
-     }
- 
-     function Fe(ee) {
- ... (4 more removed lines; see GitHub link above)
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), CE = (0, uE.i)(JSON.stringify(qE())), IE = [];
+       let cE = {
+           request: qE(),
+           items: []
+         },
+         LE = CE;
+       const ME = (EE, mE) => {
+           var XE;
+           return "domSegments" === mE ? null !== (XE = EE.manifest.domSegments) && void 0 !== XE ? XE : [] : "creatorGrants" === mE ? EE.creatorGrants : EE.manifest[mE]
+         },
+         eE = (EE, mE, XE) => XE + (EE.length > 0 ? 1 : "domSegments" === mE.list ? lE : 0);
+ ... (7 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L760-L812` → after: `L749-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L749-L783) · [Before (L760-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L760-L812)

```diff
-       const {
-         userContext: Pe,
-         isUserContextUpdating: Ne
-       } = (0, Re.d)(), qe = null === ee || void 0 === ee ? void 0 : ee.playerUrlId, ye = null === ee || void 0 === ee ? void 0 : ee.playerLowerCaseName, Ye = null === ee || void 0 === ee ? void 0 : ee.achScope, te = null === ee || void 0 === ee ? void 0 : ee.achAll, le = ee && ue … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [xe, Le] = (0, Me.useState)(0);
-       return (0, Me.useEffect)((() => {
-         const ee = () => {
-           Le((ee => ee + 1))
-         };
-         return me.add(ee), () => {
-           me.delete(ee)
- ... (37 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
+       return UE(EE, function(EE) {
+         var mE;
+         return [...EE.creatorGrants.map((EE => ({
+           list: "creatorGrants",
+           value: EE
+         }))), ...EE.manifest.games.map((EE => ({
+           list: "games",
+           value: EE
+         }))), ...EE.manifest.videoSegments.map((EE => ({
+           list: "videoSegments",
+           value: EE
+         }))), ...EE.manifest.telemetrySegments.map((EE => ({
+           list: "telemetrySegments",
+           value: EE
+         }))), ...(null !== (mE = EE.manifest.domSegments) && void 0 !== mE ? mE : []).map((EE => ({
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L816` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L787) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L816)

```diff
-   42179: (ee, Pe, Ne) => {
+   42370: (EE, mE, XE) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L818` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L789) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L818)

```diff
-       b: () => qe,
+       c: () => OE,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L820` → after: `L791-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L791-L793) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L820)

```diff
-       j: () => te
+       j: () => lE,
+       n: () => UE,
+       p: () => uE
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L822-L828` → after: `L795-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L795-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L795-L812) · [Before (L822-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L822-L828)

```diff
-     const Me = "Plugin|Achievements",
-       qe = 8,
-       ye = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function Ye(ee) {
-       return "object" === typeof ee && null !== ee && !Array.isArray(ee)
-     }
+     const uE = "/index/replay/timeline",
+       OE = 102400,
+       pE = 100,
+       lE = 64,
+       UE = 32768
+   },
+   42362: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE,
+       f: () => DE,
+       h: () => OE,
+       l: () => pE,
+       m: () => uE,
+       p: () => lE
+     });
+     const uE = "/index/replay/segment-upload-url",
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L831` → after: `L815-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L815-L818) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L831)

```diff
-       return Ye(ee) && ye.includes(ee.achKind) ? ee : (console.warn("Ignored a malformed achievements message"), null)
+       return {
+         count: Math.ceil(EE.segmentDurationMs / EE.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * EE.bitrate / 8 * (EE.partDurationMs / 1e3)) + 32768
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L833-L834` → after: `L820-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/324.js#L820-L822) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/324.js#L833-L834)

```diff
-   },
-   44164: () => {}
+     const UE = 24576,
+       DE = (Math.ceil(UE / 3), 432e5)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   41647: (ee, Pe, Ne) => {
+   43704: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L9-L10` → after: `L250-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L250-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/325.js#L250-L258) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/325.js#L9-L10)

```diff
-       n: () => le,
-       q: () => de
+       lb: () => oE,
+       nb: () => PE,
+       o: () => LE,
+       p: () => eE,
+       rb: () => JE,
+       t: () => SE,
+       tb: () => bE,
+       w: () => gE,
+       x: () => hE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L12-L17` → after: `L260-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L260-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/325.js#L260-L301) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/325.js#L12-L17)

```diff
-     var Me = Ne(760),
-       qe = Ne(2408),
-       ye = Ne(7850);
-     class Ye {
-       constructor(ee, Pe) {
-         this.width = ee, this.capacity = Pe, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Pe)
+     var uE = XE(3893);
+     const OE = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L19-L382` → after: `L303-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L303-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/325.js#L303-L432) · [Before (L19-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/325.js#L19-L382)

```diff
-       push(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Ne = this.data,
-           Me = this.next * this.width;
-         for (let qe = 0; qe < this.width; qe++) Ne[Me + qe] = ee[Pe + qe];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const Ne = [],
-           Me = (this.next - this.size + this.capacity) % this.capacity;
-         for (let qe = 0; qe < this.size; qe++) {
-           const ye = (Me + qe) % this.capacity * this.width;
-           this.data[ye + ee] >= Pe && Ne.push(Array.from(this.data.subarray(ye, ye + this.width)))
-         }
- ... (348 more removed lines; see GitHub link above)
+       return EE
+     }
+     const UE = new TextEncoder,
+       DE = new TextDecoder;
+ 
+     function qE(EE) {
+       return EE
+     }
+     let CE;
+ 
+     function IE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [lE(EE.policy), lE(EE.dD)]
+     }
+ 
+     function cE(EE) {
+       return null === EE || "object" !== typeof EE ? EE : [pE(EE.Km, qE), pE(EE.yD, qE)]
+ ... (114 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L6)

```diff
-   41701: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       PartyStripFigures: () => Ve
+   42449: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => Pq,
+       e: () => vL
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L16` → after: `L9-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L9-L141) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L16)

```diff
-     var Me = Ne(64),
-       qe = Ne(7263),
-       ye = Ne(38992),
-       Ye = Ne(41703),
-       te = Ne(41735),
-       le = Ne(7238),
-       se = Ne(41129),
-       Qe = Ne(41143),
-       xe = Ne(7254);
+     const uE = "0.9.4",
+       OE = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: uE
+       };
+     var pE = OE;
+     const lE = "$early_access_features",
+       UE = "$active_feature_flags",
+       DE = "$feature_flag_details",
+       qE = "$feature_flag_errors",
+       CE = "$feature_flag_evaluated_at",
+       IE = "$feature_flag_request_id",
+       cE = "$minimal_flag_called_events",
+       LE = "$enabled_feature_flags",
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L19` → after: `L144-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L144-L161) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L19)

```diff
-       return (0, se.c)(ee)
+       var mE;
+       const XE = [];
+       return null !== (mE = JSON.stringify(EE, (function(EE, mE) {
+         if ("bigint" == typeof mE) return mE.toString();
+         if ("function" != typeof mE && "symbol" != typeof mE) {
+           if (mE instanceof Error) return {
+             name: mE.name,
+             message: mE.message,
+             stack: mE.stack
+           };
+           if (mE && "object" == typeof mE) {
+             for (; XE.length > 0 && XE[XE.length - 1] !== this;) XE.pop();
+             if (XE.includes(mE)) return "[Circular]";
+             XE.push(mE)
+           }
+           return mE
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L21-L68` → after: `L163-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L163-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L163-L207) · [Before (L21-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L21-L68)

```diff
-     class Le {
-       constructor(ee, Pe, Ne) {
-         this.container = ee, this.onDone = Ne, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.tR = () => {
-           this.frame++;
-           let ee = !1,
-             Pe = 0;
-           if (this.keys.forEach(((Ne, Me) => {
-               var qe;
-               if (void 0 !== xe.h.current().still(Ne)) return;
-               Pe++;
-               const ye = function(ee, Pe, Ne) {
-                 const Me = ee.getBoundingClientRect(),
-                   qe = Me.left + Pe * Me.width / Ne,
-                   ye = Me.left + (Pe + 1) * Me.width / Ne,
-                   Ye = (qe + ye) / 2;
-                 let te = null;
- ... (32 more removed lines; see GitHub link above)
+     const PX = Object.prototype,
+       oX = PX.hasOwnProperty,
+       JX = PX.toString,
+       TX = Array.isArray || function(EE) {
+         return "[object Array]" === JX.call(EE)
+       },
+       yX = EE => "function" == typeof EE,
+       bX = EE => EE === Object(EE) && !TX(EE),
+       HX = EE => {
+         if (bX(EE)) {
+           for (const mE in EE)
+             if (oX.call(EE, mE)) return !1;
+           return !0
+         }
+         return !1
+       },
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L70-L71` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L209-L219) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L70-L71)

```diff
-       stop() {
-         this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
+     }
+ 
+     function xX(EE) {
+       return "u" > typeof Event && NX(EE, Event)
+     }
+ 
+     function NX(EE, mE) {
+       try {
+         return EE instanceof mE
+       } catch (EE) {
+         return !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L73-L76` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L221-L231) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L73-L76)

```diff
-       endAfter(ee) {
-         this.timeoutIds.push(setTimeout((() => {
-           this.stop(), this.onDone()
-         }), ee))
+     }
+     const FX = [!0, "true", 1, "1", "yes"],
+       wX = EE => LX(FX, EE),
+       GX = [!1, "false", 0, "0", "no"];
+ 
+     function vX(EE, mE, XE, uE, OE, pE, lE) {
+       try {
+         var UE = EE[pE](lE),
+           DE = UE.value
+       } catch (EE) {
+         return void XE(EE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L84-L123` → after: `L236-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L236-L250) · [Before (L84-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L84-L123)

```diff
-     function Xe(ee, Pe) {
-       const [Ne, qe] = (0, Me.useState)(new Map), ye = (0, Me.useRef)(ee);
-       ye.current = ee;
-       const Ye = JSON.stringify(ee.map((ee => ee.name)));
-       return (0, Me.useEffect)((() => {
-         const ee = ye.current.map((ee => ee.name)).filter((ee => "" !== ee));
-         if (!Pe || 0 === ee.length) return;
-         const Ne = new Set,
-           Me = (ee, Pe) => {
-             const Me = setTimeout((() => {
-               Ne.delete(Me), Pe()
-             }), ee);
-             Ne.add(Me)
-           },
-           Ye = ee => {
-             Me(2e4 + 2e4 * Math.random(), (() => {
- ... (24 more removed lines; see GitHub link above)
+     function nX(EE) {
+       return function() {
+         var mE = this,
+           XE = arguments;
+         return new Promise((function(uE, OE) {
+           var pE = EE.apply(mE, XE);
+ 
+           function lE(EE) {
+             vX(pE, uE, OE, lE, UE, "next", EE)
+           }
+ 
+           function UE(EE) {
+             vX(pE, uE, OE, lE, UE, "throw", EE)
+           }
+           lE(void 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L125` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L252) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L125)

```diff
-       }), [ee, Ne])
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L127-L154` → after: `L254-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L254-L263) · [Before (L127-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L127-L154)

```diff
-     var de = Ne(1411);
-     const Ve = (0, Me.memo)((function(ee) {
-       let {
-         people: Pe,
-         onShown: Ne,
-         onStills: se
-       } = ee;
-       const Qe = (0, Me.useRef)(null),
-         xe = (0, Me.useRef)(Ne);
-       xe.current = Ne;
-       const Re = (0, Me.useRef)(!1),
-         me = (0, Me.useRef)(null),
-         he = Pe.map((ee => Object.entries((0, qe.p)(ee.cosmetics)))),
-         ue = JSON.stringify(he),
-         He = (0, Me.useMemo)((() => {
-           const ee = he.map(((ee, Pe) => ({
- ... (12 more removed lines; see GitHub link above)
+     const VX = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       YX = new Map,
+       kX = function(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!EE) return !1;
+         const XE = function(EE, mE) {
+             let XE = "";
+             for (let uE = 0; mE.length > uE; uE++) {
+               const EE = mE[uE];
+               XE += EE.length + ":" + EE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L157-L164` → after: `L421-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L421-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L421-L447) · [Before (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L157-L164)

```diff
-         }), [ue]),
-         Ve = void 0 !== se,
-         Fe = Xe(Pe, !Ve),
-         Se = (0, Me.useMemo)((() => void 0 === Fe ? He : {
-           ...He,
-           emotes: Fe
-         }), [He, Fe]);
-       return (0, te.d)(Qe, ye.e, Se), (0, Me.useEffect)((() => {
+           return [Ju, ""]
+         }],
+         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, EE => EE && EE[3] ? ["iOS", [EE[3], EE[4], EE[5] || "0"].join(".")] : ["iOS", ""]],
+         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, EE => {
+           let mE = "";
+           return EE && EE.length >= 3 && (mE = hX(EE[2]) ? EE[3] : EE[2]), ["watchOS", mE]
+         }],
+         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), EE => EE && EE[2] ? [aX, [EE[2], EE[3], EE[4] || "0"].join(".")] : [aX, ""]],
+         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, EE => {
+           const mE = ["Mac OS X", ""];
+           return EE && EE[1] && (mE[1] = [EE[1], EE[2], EE[3] || "0"].join(".")), mE
+         }],
+         [/Mac/i, ["Mac OS X", ""]],
+         [/CrOS/, ["Chrome OS", ""]],
+         [/Linux|debian/i, ["Linux", ""]]
+       ],
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L166-L171` → after: `L449-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L449-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L449-L483) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L166-L171)

```diff
-         Re.current = !1, null === (ee = xe.current) || void 0 === ee || ee.call(xe, !1)
-       }), [He]), (0, Me.useEffect)((() => {
-         if (!Ve) return;
-         const ee = new Le(Qe.current, Pe, se);
-         return Re.current && ee.drawn(), me.current = ee, () => {
-           ee.stop(), me.current = null
+         const uE = au(EE);
+         return uE === mu || uE === Eu || "Kobo" === uE || "Kindle Fire" === uE || uE === hu ? tX : uE === Mu || uE === Au || uE === eu || uE === bu ? "Console" : uE === Xu ? "Wearable" : uE ? dX : "Android" === (null == mE ? void 0 : mE.userAgentDataPlatform) && (null !== (XE = n … [truncated]
+         var OE, pE, lE
+       },
+       EO = /\bFBAV\/(\d+(?:\.\d+)*)/i,
+       mO = [
+         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
+         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
+         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", EO],
+         [/\bFBAN\/EMA\b/i, "Facebook Lite", EO],
+         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", EO],
+         [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
+         [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
+         [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
+         [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
+         [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L173-L184` → after: `L485-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L485-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L485-L577) · [Before (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L173-L184)

```diff
-       }), [Ve, ue]), (0, de.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: Qe
-       })
-     }))
-   },
-   41735: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => ye
-     });
-     var Me = Ne(64),
-       qe = Ne(5714);
+       }
+       return mE
+     }
+ 
+     function pO(EE, mE) {
+       if (!mE) return EE;
+       let XE = [];
+       try {
+         XE = Object.keys(mE)
+       } catch (EE) {
+         XE = []
+       }
+       for (const uE of XE) {
+         let XE;
+         try {
+           XE = mE[uE]
+ ... (77 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L187-L211` → after: `L580-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L580-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L580-L629) · [Before (L187-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L187-L211)

```diff
-       const ye = (0, Me.useRef)(null),
-         {
-           width: Ye,
-           height: te
-         } = (0, qe.b)(ee);
-       (0, Me.useEffect)((() => {
-         const Ne = Pe(ee.current);
-         return ye.current = Ne, () => {
-           Ne.close(), ye.current = null
-         }
-       }), [ee, Pe]), (0, Me.useEffect)((() => {
-         Ye <= 0 || te <= 0 || ye.current.resize(Ye, te)
-       }), [Ye, te]), (0, Me.useEffect)((() => {
-         ye.current.show(Ne)
-       }), [Ne])
-     }
- ... (9 more removed lines; see GitHub link above)
+       return eO.apply(this, arguments)
+     }
+ 
+     function eO() {
+       return (eO = nX((function*(EE, mE, XE) {
+         let uE;
+         try {
+           return yield Promise.race([EE, new Promise(((EE, OE) => {
+             uE = LO((() => {
+               try {
+                 null == XE || XE(), EE()
+               } catch (EE) {
+                 OE(EE)
+               }
+             }), mE)
+           }))])
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L214-L219` → after: `L632-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L632-L681) · [Before (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L214-L219)

```diff
-       let [Ne, Me, qe] = ee;
-       return [0, .5, 1].map((ee => ({
-         timeFraction: ee,
-         rotation: {
-           iy: "catmull-rom-spline",
-           point: [Ne, Me, qe + (.5 === ee ? Pe : 0)]
+       var XE = Object.keys(EE);
+       if (Object.getOwnPropertySymbols) {
+         var uE = Object.getOwnPropertySymbols(EE);
+         mE && (uE = uE.filter((function(mE) {
+           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
+         }))), XE.push.apply(XE, uE)
+       }
+       return XE
+     }
+ 
+     function JO(EE) {
+       for (var mE = 1; arguments.length > mE; mE++) {
+         var XE = null != arguments[mE] ? arguments[mE] : {};
+         mE % 2 ? oO(Object(XE), !0).forEach((function(mE) {
+           PO(EE, mE, XE[mE])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : oO(Object(XE)).forEach((function(mE) {
+ ... (34 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L221` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L683-L684) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L221)

```diff
-       })))
+       };
+       return uE && lE(pE, uE), XE && lE(OE, XE), HO
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L225-L236` → after: `L688-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L688-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L688-L699) · [Before (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L225-L236)

```diff
-       return {
-         gy: 3200,
-         loop: !0,
-         By: {
-           Root: {
-             timeline: [0, .5, 1].map((ee => ({
-               timeFraction: ee,
-               position: {
-                 iy: "catmull-rom-spline",
-                 point: [0, .5 === ee ? .18 : 0, 0]
-               }
-             })))
+       return EE && XE ? mE.length === Object.keys(XE).length && mE.every((mE => EE[mE] === XE[mE])) : EE === XE
+     }
+     var zO = class {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = EE, this.stackParser = mE, this.modifiers = XE
+       }
+       buildFromUnknown(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const XE = mE && mE.mechanism || {
+             handled: !0,
+             type: "generic"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L238-L243` → after: `L701-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L701-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L701-L803) · [Before (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L238-L243)

```diff
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ee => ({
-               timeFraction: ee,
-               rotation: {
-                 iy: "catmull-rom-spline",
-                 point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
+           uE = this.buildCoercingContext(XE, mE, 0).apply(EE),
+           OE = this.buildParsingContext(mE),
+           pE = this.parseStacktrace(uE, OE);
+         return {
+           $exception_list: this.convertToExceptionList(pE, XE),
+           $exception_level: "error"
+         }
+       }
+       modifyFrames(EE) {
+         var mE = this;
+         return nX((function*() {
+           for (const XE of EE) XE.stacktrace && XE.stacktrace.frames && TX(XE.stacktrace.frames) && (XE.stacktrace.frames = yield mE.applyModifiers(XE.stacktrace.frames));
+           return EE
+         }))()
+       }
+       coerceFallback(EE) {
+ ... (87 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L245` → after: `L805-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L805-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L805-L864) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L245)

```diff
-             })))
+               XE = Object.getPrototypeOf(XE)
+             }
+           }
+         } catch (EE) {}
+       }
+       buildCoercingContext(EE, mE) {
+         var XE = this;
+         let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           OE = 0,
+           pE = 0,
+           lE = !1;
+         const UE = new Set,
+           DE = [],
+           qE = {},
+           CE = function(EE, mE) {
+             let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L247-L248` → after: `L866-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L866-L877) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L247-L248)

```diff
-           ArmLeftMesh: {
-             timeline: ye(ee, Ne)
+           IE = function(XE) {
+             let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return JO(JO({}, mE), {}, {
+               syntheticException: 0 == XE ? mE.syntheticException : void 0,
+               mechanism: 0 == XE ? EE : {},
+               apply(EE) {
+                 const mE = CE(EE, XE, uE + 1);
+                 if (!mE) throw qE;
+                 return mE
+               },
+               next: EE => CE(EE, XE + 1)
+             })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L250-L251` → after: `L879-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L879-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L879-L963) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L250-L251)

```diff
-           ArmRightMesh: {
-             timeline: ye(Pe, -Ne)
+           cE = IE(uE);
+         return JO(JO({}, cE), {}, {
+           apply: EE => {
+             var mE;
+             return null !== (mE = CE(EE, uE)) && void 0 !== mE ? mE : this.coerceFallback(cE)
+           }
+         })
+       }
+     };
+     const QO = /^([a-z][a-z0-9.+-]+):/i,
+       SO = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function iO(EE) {
+       if (!EE || "<anonymous>" === EE) return !1;
+       const mE = QO.exec(EE);
+       return !mE || SO.includes(mE[1].toLowerCase())
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L271` → after: `L970-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L970-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L970-L1122) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L271)

```diff
-       return Me.set(ee, Pe), ee
+       const XE = mE.start + mE.length,
+         uE = VO(EE, mE);
+       uE && EE.splice(XE + uE === EE.length ? XE : mE.start, uE)
+     }
+ 
+     function nO(EE, mE) {
+       let XE = mE.start;
+       for (; XE > 0 && wO(EE[XE - 1], EE[XE - 1 + mE.length]);) XE--;
+       return mE.start - XE
+     }
+ 
+     function VO(EE, mE) {
+       const XE = mE.start + mE.length;
+       let uE = XE;
+       for (; EE.length > uE && wO(EE[uE], EE[uE - mE.length]);) uE++;
+       return uE - XE
+ ... (137 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L276` → after: `L1249-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1249-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/326.js#L1249-L1252) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/326.js#L276)

```diff
-       return null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
+       return EE ? {
+         enabled: null !== (mE = EE.enabled) && void 0 !== mE ? mE : Cp.enabled,
+         max_bytes: Lp(EE.max_bytes, Cp.max_bytes)
+       } : JO({}, Cp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/327.js#L4)

```diff
-   55044: (ee, Pe, Ne) => {
+   42581: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/327.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/327.js#L6)

```diff
-       PostMatchWinners: () => Le
+       playDocsSound: () => DE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L41` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L36) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L41)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(38992),
-       te = Ne(41703),
-       le = Ne(41735),
-       se = Ne(2705),
-       Qe = Ne(41997),
-       xe = Ne(42006),
-       Re = Ne(1411);
-     const Le = (0, Me.memo)((function(ee) {
-       var Pe, Ne;
-       let {
-         view: qe
-       } = ee;
-       const Le = (0, se.m)("players"),
- ... (18 more removed lines; see GitHub link above)
+     var uE = XE(7917),
+       OE = XE(13259),
+       pE = XE(1547),
+       lE = XE(13256);
+     const UE = new Map;
+ 
+     function DE(EE, mE, XE, DE, qE) {
+       let CE, IE = 0;
+       if (mE) CE = new uE.Howl({
+         src: [`${pE.clientSideServerUrls.staticUrl}/sounds/music/${EE}.mp3`],
+         html5: !0,
+         volume: XE
+       });
+       else {
+         const mE = (0, OE.k)(EE);
+         IE = mE.ms / 1e3, CE = UE.get(EE), CE || (CE = new uE.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L43-L142` → after: `L38-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L38-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/327.js#L38-L71) · [Before (L43-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/327.js#L43-L142)

```diff
-         children: [(0, Re.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, Re.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: me
-           })
-         }), (0, Re.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: he.map((ee => (0, Re.jsxs)("div", {
-             className: ye()("PostMatchWinnersName", {
-               IsLocal: ee.isLocal
-             }),
-             children: [(0, Re.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ee.name
-             }), (0, Re.jsx)(xe.c, {
- ... (84 more removed lines; see GitHub link above)
+         AE = () => {
+           qE.onPlay(LE())
+         },
+         PE = () => {
+           eE(!1)
+         },
+         oE = (mE, XE) => {
+           console.error(`Could not play docs sound ${EE}`, XE), eE(!0)
+         },
+         JE = (XE, uE) => {
+           mE || UE.get(EE) !== CE || (UE.delete(EE), CE.unload()), oE(XE, uE)
+         };
+       return CE.on("play", AE, cE), CE.once("end", PE, cE), CE.once("loaderror", JE), CE.once("playerror", oE, cE), {
+         pause: () => {
+           CE.pause(cE)
+         },
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   41723: (ee, Pe, Ne) => {
+   43213: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L7)

```diff
-       c: () => te,
-       f: () => Ye,
+       d: () => UE,
+       g: () => qE,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L10-L12` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L10-L13) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L10-L12)

```diff
-     const Me = 1024,
-       qe = 16,
-       ye = 36e4;
+     var uE = XE(42983),
+       OE = XE(42898),
+       pE = XE(43142),
+       lE = XE(43017);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L14-L15` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L15-L16) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L14-L15)

```diff
-       constructor(ee) {
-         this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Arra … [truncated]
+       get KXE() {
+         return this._isDisposed
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L17-L25` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L18-L25) · [Before (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L17-L25)

```diff
-       clampToLimits() {
-         for (let ee = 0; ee < this.boneCount; ee++)
-           if (0 !== this.touched[ee])
-             for (let Pe = 3 * ee; Pe < 3 * ee + 3; Pe++) {
-               const ee = this.rotation[Pe],
-                 Ne = this.position[Pe],
-                 Ye = this.scale[Pe];
-               ee >= -36e4 && ee <= ye || (this.rotation[Pe] = le(ee, ye)), Ne >= -1024 && Ne <= Me || (this.position[Pe] = le(Ne, Me)), Ye >= -qe && Ye <= qe || (this.scale[Pe] = le(Ye, qe, 1))
-             }
+       constructor(EE, mE, XE) {
+         let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           UE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           DE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           qE = arguments.length > 7 ? arguments[7] : void 0,
+           CE = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, lE.e)(), EE && EE.hXE ? this._engine = EE.hXE().LJ() : this._engine = EE, this._updatable = XE, this._instanced = UE, this._divisor = qE || 1, this._label = CE, mE instanceof uE.e ? (this._data = null, this._buffer = m … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L27-L32` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L27-L32) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L27-L32)

```diff
-       reset() {
-         for (let ee = 0; ee < this.boneCount; ee++)
-           if (0 !== this.touched[ee]) {
-             this.touched[ee] = 0;
-             for (let Pe = 3 * ee; Pe < 3 * ee + 3; Pe++) this.rotation[Pe] = 0, this.position[Pe] = 0, this.scale[Pe] = 1
-           }
+       createVertexBuffer(EE, mE, XE, uE, OE) {
+         let pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lE = arguments.length > 6 ? arguments[6] : void 0;
+         const UE = pE ? mE : mE * Float32Array.BYTES_PER_ELEMENT,
+           qE = uE ? pE ? uE : uE * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new DE(this._engine, this, EE, this._updatable, !0, qE, void 0 === OE ? this._instanced : OE, UE, XE, void 0, void 0, !0, this._divisor || lE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L34-L37` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L34-L35) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L34-L37)

```diff
-     }
-     class te {
-       constructor(ee) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Arra … [truncated]
+       isUpdatable() {
+         return this._updatable
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L39-L40` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L37-L38) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L39-L40)

```diff
-       touch(ee, Pe, Ne) {
-         0 === this.touched[ee] && (this.touched[ee] = 1, this.touchedBones[this.touchedCount++] = ee), this.boneWeight[ee] += Pe, Ne && (this.overrides[ee] = 1)
+       getData() {
+         return this._data
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L42-L55` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L40-L41) · [Before (L42-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L42-L55)

```diff
-       applyTo(ee, Pe, Ne) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let qe = 0; qe < this.touchedCount; qe++) {
-           const ye = this.touchedBones[qe],
-             Ye = this.boneWeight[ye];
-           if (Ne || 1 === this.overrides[ye]) {
-             const Ne = Pe * Math.min(1, Ye);
-             for (let Pe = 3 * ye; Pe < 3 * ye + 3; Pe++) ee.rotation[Pe] += (this.rotation[Pe] / Ye - ee.rotation[Pe]) * Ne, ee.position[Pe] += (this.position[Pe] / Ye - ee.position[Pe]) * Ne, ee.scale[Pe] += (1 + this.scaleDelta[Pe] / Ye - ee.scale[Pe]) * Ne
-           } else {
-             const Ne = Me && Ye > 1 ? Pe / Ye : Pe;
-             for (let Pe = 3 * ye; Pe < 3 * ye + 3; Pe++) ee.rotation[Pe] += this.rotation[Pe] * Ne, ee.position[Pe] += this.position[Pe] * Ne, ee.scale[Pe] *= 1 + this.scaleDelta[Pe] * Ne
-           }
-           ee.touched[ye] = 1
-         }
+       getBuffer() {
+         return this._buffer
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L57-L61` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L43-L55) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L57-L61)

```diff
-       clear() {
-         for (let ee = 0; ee < this.touchedCount; ee++) {
-           const Pe = this.touchedBones[ee];
-           this.touched[Pe] = 0, this.overrides[Pe] = 0, this.boneWeight[Pe] = 0;
-           for (let ee = 3 * Pe; ee < 3 * Pe + 3; ee++) this.rotation[ee] = 0, this.position[ee] = 0, this.scaleDelta[ee] = 0
+       getStrideSize() {
+         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       }
+       create() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         !EE && this._buffer || (EE = EE || this._data, EE && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, EE), this._data = EE) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(EE, this._label), this._data = EE … [truncated]
+       }
+       _rebuild() {
+         if (this._data) this._buffer = null, this.create(this._data);
+         else {
+           if (!this._buffer) return;
+           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
+           OE.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L65-L89` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L58-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L58-L70) · [Before (L65-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L65-L89)

```diff
-     }
- 
-     function le(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(ee) ? Ne : Math.min(Pe, Math.max(-Pe, ee))
-     }
-   },
-   41715: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => le,
-       d: () => te
-     });
-     var Me = Ne(41730),
-       qe = Ne(459),
-       ye = Ne(2608),
-       Ye = Ne(41723);
- ... (9 more removed lines; see GitHub link above)
+       update(EE) {
+         this.create(EE)
+       }
+       updateDirectly(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, EE, uE ? mE : mE * Float32Array.BYTES_PER_ELEMENT, XE ? XE * this.byteStride : void 0), this._data = 0 === mE && void 0 === XE ? EE : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L92-L102` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L73-L74) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L92-L102)

```diff
-       createAnimationScript(ee) {
-         const {
-           gy: Pe,
-           loop: Ne,
-           By: Me
-         } = ee;
-         return {
-           gy: Math.round(Pe),
-           Gy: this.createLoopMode(null !== Ne && void 0 !== Ne && Ne),
-           By: this.createNodeSkeletonAnimationScript(null !== Me && void 0 !== Me ? Me : null)
-         }
+       get KXE() {
+         return this._isDisposed
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L104` → after: `L76-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L76-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L76-L99) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L104)

```diff
-       createLoopMode(ee) {
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(EE) {
+         const mE = 0 != EE;
+         this._instanceDivisor = EE, mE !== this._instanced && (this._instanced = mE, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const EE = this.getData();
+         return EE ? Array.isArray(EE) ? EE.length / (this.byteStride / 4) - this.byteOffset / 4 : (EE.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(EE, mE, XE, uE, OE, lE, IE, cE, LE, ME) {
+         let eE, AE = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           PE = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           oE = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           JE = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L106-L111` → after: `L101-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L101-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L101-L118) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L106-L111)

```diff
-           case !1:
-             return Me.k.NoLoop;
-           case !0:
-             return Me.k.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return Me.k.HoldOnLastFrame
+           case DE.BYTE:
+             return 0;
+           case DE.UNSIGNED_BYTE:
+             return 1;
+           case DE.SHORT:
+             return 2;
+           case DE.UNSIGNED_SHORT:
+             return 3;
+           case DE.INT:
+             return 4;
+           case DE.UNSIGNED_INT:
+             return 5;
+           case DE.FLOAT:
+             return 6;
+           case DE.HALF_FLOAT:
+             return 7;
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L115-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L121-L122) · [Before (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L115-L122)

```diff
-       createNodeSkeletonAnimationScript(ee) {
-         if (null === ee) return null;
-         const Pe = {};
-         for (const Ne in ee) {
-           const Me = ee[Ne];
-           Pe[Ne] = this.createNodeAnimationScript(Me)
-         }
-         return Pe
+       _computeHashCode() {
+         this.hashCode = (DE._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L124-L132` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L124-L125) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L124-L132)

```diff
-       createNodeAnimationScript(ee) {
-         const {
-           timeline: Pe
-         } = ee, Ne = Pe.filter((ee => Number.isFinite(ee.timeFraction)));
-         return Ne.sort(((ee, Pe) => ee.timeFraction - Pe.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(Ne, "rotation", Le),
-           position: this.createTimelineFromKeyframes(Ne, "position", he),
-           scale: this.createTimelineFromKeyframes(Ne, "scale", he, He)
-         }
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L134-L156` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L127-L128) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L134-L156)

```diff
-       createTimelineFromKeyframes(ee, Pe, Ne) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee;
-         const qe = [];
-         for (const se of ee) {
-           const ee = se[Pe];
-           if (ee) {
-             const Pe = this.createAnimationFrameWithoutPrecomputes(se.timeFraction, ee, Me);
-             xe(Pe) && qe.push(Pe)
-           }
-         }
-         const ye = [];
-         for (let se = 0; se < qe.length; se++) {
-           var Ye, te, le;
-           const ee = qe[se],
-             Pe = null !== (Ye = qe[se - 1]) && void 0 !== Ye ? Ye : ee,
-             Me = null !== (te = qe[se + 1]) && void 0 !== te ? te : ee,
- ... (7 more removed lines; see GitHub link above)
+       getKind() {
+         return this._kind
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L158-L171` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L130-L131) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L158-L171)

```diff
-       createAnimationFrameWithoutPrecomputes(ee, Pe, Ne) {
-         let Me, qe, ye = null;
-         var Ye;
-         if ("object" === typeof Pe && "point" in Pe) ye = null !== (Ye = Pe.iy) && void 0 !== Ye ? Ye : null, Me = Pe.point, qe = Pe.point;
-         else if ("object" === typeof Pe && "pre" in Pe) {
-           var te;
-           ye = null !== (te = Pe.iy) && void 0 !== te ? te : null, Me = Pe.pre, qe = Pe.post
-         } else Me = Pe, qe = Pe;
-         return {
-           timeFraction: ee,
-           iy: this.createLerpMode(ye),
-           pre: Ne(Me),
-           post: Ne(qe)
-         }
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L173-L174` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L133-L134) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L173-L174)

```diff
-       createLerpMode(ee) {
-         return null === ee ? Me.h.Linear : se.LERP_MODE_SCHEMA_MAPPING[ee]
+       getData() {
+         return this._buffer.getData()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L176-L183` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L136-L138) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L176-L183)

```diff
-     }
-     se.LERP_MODE_SCHEMA_MAPPING = {
-       linear: Me.h.Linear,
-       "catmull-rom-spline": Me.h.CatmullRomSpline
-     };
-     class Qe {
-       constructor(ee) {
-         this.animationSchema = ee
+       getFloatData(EE, mE) {
+         const XE = this.getData();
+         return XE ? (0, pE.h)(XE, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, EE, mE) : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L185-L195` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L140-L141) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L185-L195)

```diff
-       createAnimationScript() {
-         const {
-           animation_length: ee,
-           loop: Pe,
-           bones: Ne
-         } = this.animationSchema;
-         return {
-           gy: Math.round(1e3 * ee),
-           Gy: this.createLoopMode(null !== Pe && void 0 !== Pe && Pe),
-           By: this.createNodeSkeletonAnimationScript(null !== Ne && void 0 !== Ne ? Ne : null)
-         }
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L197-L206` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L143-L144) · [Before (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L197-L206)

```diff
-       createLoopMode(ee) {
-         switch (ee) {
-           case !1:
-             return Me.k.NoLoop;
-           case !0:
-             return Me.k.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return Me.k.HoldOnLastFrame
-         }
-         throw new Error(`Invalid Blockbench loop mode schema: ${ee}`)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L208-L215` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L146-L147) · [Before (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L208-L215)

```diff
-       createNodeSkeletonAnimationScript(ee) {
-         if (null === ee) return null;
-         const Pe = {};
-         for (const Ne in ee) {
-           const Me = ee[Ne];
-           Pe[Ne] = this.createNodeAnimationScript(Me)
-         }
-         return Pe
+       getStrideSize() {
+         return this.byteStride / (0, pE.k)(this.type)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L217-L227` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L149-L150) · [Before (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L217-L227)

```diff
-       createNodeAnimationScript(ee) {
-         const {
-           rotation: Pe,
-           position: Ne,
-           scale: Me
-         } = ee;
-         return {
-           rotation: this.createAnimationTimeline(null !== Pe && void 0 !== Pe ? Pe : null, de, Le, !0),
-           position: this.createAnimationTimeline(null !== Ne && void 0 !== Ne ? Ne : null, Fe, he, !1),
-           scale: this.createAnimationTimeline(null !== Me && void 0 !== Me ? Me : null, ue, he, !1)
-         }
+       ZXE() {
+         return this.byteOffset / (0, pE.k)(this.type)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L229-L265` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L152-L153) · [Before (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L229-L265)

```diff
-       createAnimationTimeline(ee, Pe, Ne, Me) {
-         if (null === ee) return [];
-         (Array.isArray(ee) || "number" === typeof ee) && (ee = {
-           "0.0": ee
-         });
-         const qe = Object.entries(ee).map((ee => {
-           let [Ne, Me] = ee;
-           const qe = Number(Ne) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(qe, Me, Pe)
-         })).filter(xe);
-         qe.sort(((ee, Pe) => ee.timeFraction - Pe.timeFraction)), Me && function(ee) {
-           for (let Pe = 1; Pe < ee.length; Pe++) {
-             const Ne = ee[Pe - 1].post,
-               Me = ee[Pe],
-               qe = Se(Me.pre),
-               ye = Se(Me.post),
- ... (21 more removed lines; see GitHub link above)
+       getSize() {
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, pE.k)(this.type) : this._size
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L267-L281` → after: `L155-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L155-L162) · [Before (L267-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L267-L281)

```diff
-       createAnimationFrameWithoutPrecomputes(ee, Pe, Ne) {
-         let Me, qe, ye = null;
-         if ("object" === typeof Pe && "post" in Pe) {
-           var Ye;
-           ye = null !== (Ye = Pe.lerp_mode) && void 0 !== Ye ? Ye : null, qe = Ne(Pe.post), Me = void 0 !== Pe.pre ? Ne(Pe.pre) : qe
-         } else {
-           const ee = Ne(Pe);
-           qe = ee, Me = ee
-         }
-         return {
-           timeFraction: ee,
-           iy: this.createLerpMode(ye),
-           pre: Me,
-           post: qe
-         }
+       getIsInstanced() {
+         return this._instanced
+       }
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(EE) {
+         this._buffer.create(EE), this._alignBuffer()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L283-L284` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L164-L165) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L283-L284)

```diff
-       createLerpMode(ee) {
-         return null === ee ? Me.h.Linear : Qe.LERP_MODE_SCHEMA_MAPPING[ee]
+       update(EE) {
+         this._buffer.update(EE), this._alignBuffer()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L289` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L183-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L183-L204) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L289)

```diff
-       return Number.isFinite(ee.timeFraction) && Re(ee.pre) && Re(ee.post)
+       switch (EE) {
+         case DE.UVKind:
+         case DE.UV2Kind:
+         case DE.UV3Kind:
+         case DE.UV4Kind:
+         case DE.UV5Kind:
+         case DE.UV6Kind:
+           return 2;
+         case DE.NormalKind:
+         case DE.PositionKind:
+           return 3;
+         case DE.ColorKind:
+         case DE.ColorInstanceKind:
+         case DE.MatricesIndicesKind:
+         case DE.MatricesIndicesExtraKind:
+         case DE.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L293-L305` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L208) · [Before (L293-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L293-L305)

```diff
-       return Number.isFinite(ee[0]) && Number.isFinite(ee[1]) && Number.isFinite(ee[2])
-     }
- 
-     function Le(ee, Pe, Ne, Me, qe, ye, Ye, te) {
-       const le = ye - Pe,
-         se = ye - Me,
-         Qe = te - Me,
-         xe = [null, null, null];
-       for (let Re = 0; Re < xe.length; Re++) xe[Re] = me(ee[Re], Ne[Re], qe[Re], Ye[Re], le, Qe);
-       return {
-         Oy: se,
-         eY: xe
-       }
+       return EE instanceof Int8Array ? DE.BYTE : EE instanceof Uint8Array ? DE.UNSIGNED_BYTE : EE instanceof Int16Array ? DE.SHORT : EE instanceof Uint16Array ? DE.UNSIGNED_SHORT : EE instanceof Int32Array ? DE.INT : EE instanceof Uint32Array ? DE.UNSIGNED_INT : DE.FLOAT
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L308-L312` → after: `L224-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L224-L251) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L308-L312)

```diff
-     function me(ee, Pe, Ne, Me, ye, Ye) {
-       return {
-         NY: qe.c.computeShortestRotation(ee, Ne) / ye,
-         MY: qe.c.computeShortestRotation(Pe, Me) / Ye,
-         delta: qe.c.computeShortestRotation(Pe, Ne)
+     function pE(EE, mE, XE, uE) {
+       switch (mE) {
+         case 5120: {
+           let mE = EE.getInt8(XE);
+           return uE && (mE = Math.max(mE / 127, -1)), mE
+         }
+         case 5121: {
+           let mE = EE.getUint8(XE);
+           return uE && (mE /= 255), mE
+         }
+         case 5122: {
+           let mE = EE.getInt16(XE, !0);
+           return uE && (mE = Math.max(mE / 32767, -1)), mE
+         }
+         case 5123: {
+           let mE = EE.getUint16(XE, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L316-L328` → after: `L255-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L255-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L255-L282) · [Before (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L316-L328)

```diff
-     function he(ee, Pe, Ne, Me, qe, ye, Ye, te) {
-       const le = ye - Pe,
-         se = ye - Me,
-         Qe = te - Me,
-         xe = [null, null, null];
-       for (let Re = 0; Re < xe.length; Re++) xe[Re] = {
-         NY: (qe[Re] - ee[Re]) / le,
-         MY: (Ye[Re] - Ne[Re]) / Qe,
-         delta: qe[Re] - Ne[Re]
-       };
-       return {
-         Oy: se,
-         eY: xe
+     function lE(EE, mE, XE, uE, pE) {
+       switch (mE) {
+         case 5120:
+           uE && (pE = Math.round(127 * pE)), EE.setInt8(XE, pE);
+           break;
+         case 5121:
+           uE && (pE = Math.round(255 * pE)), EE.setUint8(XE, pE);
+           break;
+         case 5122:
+           uE && (pE = Math.round(32767 * pE)), EE.setInt16(XE, pE, !0);
+           break;
+         case 5123:
+           uE && (pE = Math.round(65535 * pE)), EE.setUint16(XE, pE, !0);
+           break;
+         case 5131:
+           EE.setUint16(XE, (0, OE.f)(pE), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L333-L337` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L287-L301) · [Before (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L333-L337)

```diff
-       return He("number" === typeof ee ? [ee, ee, ee] : ee)
-     }
- 
-     function He(ee) {
-       return [Xe(ee[0]), Xe(ee[1]), Xe(ee[2])]
+       switch (EE) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${EE}'`)
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L340-L341` → after: `L304-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L304-L325) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L340-L341)

```diff
-     function Xe(ee) {
-       return Number.isFinite(ee) ? Math.min(Ye.i, Math.max(-Ye.i, ee)) : ee
+     function DE(EE, mE, XE, uE, OE, DE, qE, CE) {
+       const IE = new Array(uE),
+         cE = new Array(uE);
+       if (EE instanceof Array) {
+         let OE = mE / 4;
+         const pE = XE / 4;
+         for (let mE = 0; mE < DE; mE += uE) {
+           for (let mE = 0; mE < uE; mE++) IE[mE] = cE[mE] = EE[OE + mE];
+           CE(cE, mE);
+           for (let mE = 0; mE < uE; mE++) IE[mE] !== cE[mE] && (EE[OE + mE] = cE[mE]);
+           OE += pE
+         }
+       } else {
+         const LE = ArrayBuffer.isView(EE) ? new DataView(EE.buffer, EE.byteOffset, EE.byteLength) : new DataView(EE),
+           ME = UE(OE);
+         for (let EE = 0; EE < DE; EE += uE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L344-L346` → after: `L328-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L328-L348) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L344-L346)

```diff
-     function de(ee) {
-       const [Pe, Ne, Me] = ee, Ye = -(0, ye.m)(Pe), te = -(0, ye.m)(Ne), le = (0, ye.m)(Me), se = qe.c.quaternionFromEulerZYX(Ye, te, le);
-       return qe.c.eulerYXZFromQuaternion(se)
+     function qE(EE, mE, XE, OE, pE, lE, qE, CE) {
+       const IE = mE * UE(XE),
+         cE = qE * mE;
+       if (5126 !== XE || pE !== IE) {
+         const uE = new Float32Array(cE);
+         return DE(EE, OE, pE, mE, XE, cE, lE, ((EE, XE) => {
+           for (let OE = 0; OE < mE; OE++) uE[XE + OE] = EE[OE]
+         })), uE
+       }
+       if (!(EE instanceof Array || EE instanceof Float32Array) || 0 !== OE || EE.length !== cE) {
+         if (EE instanceof Array) {
+           const mE = OE / 4;
+           return EE.slice(mE, mE + cE)
+         }
+         if (ArrayBuffer.isView(EE)) {
+           const mE = EE.byteOffset + OE;
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L354-L355` → after: `L351-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L351-L402) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L354-L355)

```diff
-     function Fe(ee) {
-       return [-ee[0] * Ve, ee[1] * Ve, ee[2] * Ve]
+     function CE(EE, mE, XE, OE, pE, lE, qE) {
+       const CE = UE(XE),
+         IE = function(EE) {
+           switch (EE) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (36 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L358-L360` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L405-L423) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L358-L360)

```diff
-     function Se(ee) {
-       const [Pe, Ne, Me] = ee;
-       return [Pe >= 0 ? Math.PI - Pe : -Math.PI - Pe, Ze(Ne + Math.PI), Ze(Me + Math.PI)]
+     function IE(EE, mE, XE, OE, pE, lE, qE, CE) {
+       const IE = mE * UE(XE),
+         cE = qE * mE;
+       if (CE.length !== cE) throw new Error("Output length is not valid");
+       if (5126 === XE && pE === IE)
+         if (EE instanceof Array) {
+           const mE = OE / 4;
+           CE.set(EE, mE)
+         } else if (ArrayBuffer.isView(EE)) {
+         const mE = EE.byteOffset + OE;
+         if (0 !== (3 & mE)) return uE.d.Warn("Float array must be aligned to 4-bytes border"), void CE.set(new Float32Array(EE.buffer.slice(mE, mE + cE * Float32Array.BYTES_PER_ELEMENT)));
+         const XE = new Float32Array(EE.buffer, mE, cE);
+         CE.set(XE)
+       } else {
+         const mE = new Float32Array(EE, OE, cE);
+         CE.set(mE)
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L364` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L427-L430) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L364)

```diff
-       return qe.c.mod(ee + Math.PI, 2 * Math.PI) - Math.PI
+       const mE = EE.buffer;
+       if (mE instanceof ArrayBuffer) return EE;
+       const XE = new ArrayBuffer(EE.byteLength);
+       return new Uint8Array(XE).set(new Uint8Array(mE, EE.byteOffset, EE.byteLength)), XE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L366-L368` → after: `L432-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L432-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L432-L443) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L366-L368)

```diff
- 
-     function je(ee, Pe) {
-       return Math.abs(qe.c.computeShortestRotation(ee[0], Pe[0])) + Math.abs(qe.c.computeShortestRotation(ee[1], Pe[1])) + Math.abs(qe.c.computeShortestRotation(ee[2], Pe[2]))
+   },
+   42983: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => uE
+     });
+     class uE {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = uE._Counter++
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L370` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L445) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L370)

```diff
-     const Ke = new se
+     uE._Counter = 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L372` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L447) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L372)

```diff
-   41730: (ee, Pe, Ne) => {
+   43280: (EE, mE, XE) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L374-L377` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L449) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L374-L377)

```diff
-       b: () => Ye,
-       e: () => ye,
-       h: () => Me,
-       k: () => qe
+       c: () => eE
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L379-L390` → after: `L451-L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L451-L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/328.js#L451-L31852) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/328.js#L379-L390)

```diff
-     let Me = function(ee) {
-         return ee[ee.Linear = 0] = "Linear", ee[ee.CatmullRomSpline = 1] = "CatmullRomSpline", ee
-       }({}),
-       qe = function(ee) {
-         return ee[ee.NoLoop = 0] = "NoLoop", ee[ee.LoopOnLastFrame = 1] = "LoopOnLastFrame", ee[ee.HoldOnLastFrame = 2] = "HoldOnLastFrame", ee
-       }({}),
-       ye = function(ee) {
-         return ee[ee.Movement = 0] = "Movement", ee[ee.Action = 1] = "Action", ee[ee.Emote = 2] = "Emote", ee[ee.Custom = 3] = "Custom", ee
-       }({}),
-       Ye = function(ee) {
-         return ee[ee.Start = 0] = "Start", ee[ee.Stop = 1] = "Stop", ee
-       }({})
+     var uE = XE(43073),
+       OE = XE(43078),
+       pE = XE(43187),
+       lE = XE(42877),
+       UE = XE(43025),
+       DE = XE(43286),
+       qE = XE(42898),
+       CE = XE(42929),
+       IE = XE(43288),
+       cE = XE(43252),
+       LE = XE(43009),
+       ME = XE(43094);
+     let eE = (() => {
+       var EE;
+       let mE, XE, eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE, zE, QE, SE, iE, sE, RE = DE.e,
+         BE = [],
+ ... (31386 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L6)

```diff
-   41746: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       settleGuestBackupConflict: () => Le
+   43460: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => NX
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L37` → after: `L8-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L8-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L224) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L8-L37)

```diff
-     var Me = Ne(1199),
-       qe = Ne(2576),
-       ye = Ne(1670),
-       Ye = Ne(2522),
-       te = Ne(23),
-       le = Ne(3022),
-       se = Ne(1541),
-       Qe = Ne(1128),
-       xe = Ne(1464),
-       Re = Ne(3028);
-     async function Le() {
-       try {
-         await Ye.d;
-         const Pe = await xe.userContextManager.getCurrentUserContext(),
-           Ne = Qe.b.heldConflict();
-         if (null === Ne) return;
- ... (14 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE);
+     const lE = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       UE = 3e3;
+ 
+     function DE(EE) {
+       return EE.down && EE.inPlay && !EE.bound
+     }
+ 
+     function qE(EE, mE) {
+       let XE = 0,
+         uE = EE.length;
+       for (; XE < uE;) {
+         const OE = XE + uE >> 1;
+         EE[OE].atMs <= mE ? XE = OE + 1 : uE = OE
+ ... (201 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L39` → after: `L226-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L226-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L226-L253) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L39)

```diff
-             return "hasProgress" === Pe.reason && (null === (Ne = Qe.b.heldConflict()) || void 0 === Ne ? void 0 : Ne.pageAccountId) !== ee.pageAccountId ? void he("held", ee) : (await Qe.b.settle(), void he("hasProgress" === Pe.reason ? "Ax" : Pe.reason, ee))
+             if (!DE(uE)) continue;
+             let EE = mE.at(-1);
+             (void 0 === EE || uE.atMs - EE.endMs > UE) && (EE = {
+               startMs: uE.atMs,
+               endMs: uE.atMs,
+               counts: new Map
+             }, mE.push(EE)), EE.endMs = uE.atMs, EE.counts.set(uE.code, (null !== (XE = EE.counts.get(uE.code)) && void 0 !== XE ? XE : 0) + 1)
+           }
+           return mE.map((EE => {
+             let {
+               startMs: mE,
+               endMs: XE,
+               counts: uE
+             } = EE;
+             return {
+               startMs: mE,
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L41` → after: `L255-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L255-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L255-L931) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L41)

```diff
-           if (!me(await xe.userContextManager.getCurrentUserContext(), ee)) return void he("held", ee);
+         },
+         xE = null === jE || 0 === HE ? null : {
+           px: jE,
+           positionMs: Math.max(0, Math.min(HE, jE)) / HE * SE
+         },
+         NE = null === xE || null === iE ? null : function(EE, mE) {
+           const XE = Math.max(0, Math.min(EE.fps.length - 1, Math.floor(mE / EE.bucketMs))),
+             uE = EE.fps[XE];
+           return null === uE ? null : Math.round(uE)
+         }(iE, xE.positionMs),
+         FE = null !== xE && qE.some((EE => xE.px >= gE(EE.startMs) && xE.px < gE(EE.endMs))),
+         wE = null === xE ? void 0 : pE.find((EE => {
+           var mE;
+           return xE.px >= gE(EE.atMs) - PE && xE.px <= gE(null !== (mE = EE.endMs) && void 0 !== mE ? mE : EE.atMs) + PE
+         })),
+         GE = null === xE ? void 0 : fE.find((EE => xE.px >= gE(EE.startMs) - PE && xE.px <= gE(EE.endMs) + PE));
+ ... (661 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L43` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L933) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L43)

```diff
-             backup: Me
+             timeline: mE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L45` → after: `L935-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L935-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L935-L1298) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L45)

```diff
-           he("yielded", ee);
+           return [...mm(EE.domEvents, EE.domClock), ...EE.telemetry.events.filter((EE => {
+             let {
+               event: mE
+             } = EE;
+             return "contextLost" === mE
+           })).map((EE => {
+             let {
+               atMs: mE
+             } = EE;
+             return {
+               kind: "graphicsCrash",
+               atMs: mE
+             }
+           })), ...EE.hidden.map((EE => ({
+             kind: "hidden",
+             atMs: EE.startMs,
+ ... (348 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L47-L56` → after: `L1300-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1300-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L1300-L1523) · [Before (L47-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L47-L56)

```diff
-             gameAccountReleased: qe
-           } = Pe, ye = await (0, Re.i)(Me, {
-             leftKeepsGameAccount: !qe,
-             gameAccountReleased: qe
-           });
-           if (ye !== Me.accountId) return void console.error(`The app's guest backup gave the device ${Me.accountId}, but it signed in as ${ye}`);
-           (0, le.e)(await xe.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Ne, Me)
-       } catch (ee) {
-         console.error("Failed to settle the app's guest backup's conflict:", ee)
+             width: mE,
+             height: XE
+           } = EE;
+           pE({
+             width: mE,
+             height: XE
+           })
+         })), this.replayer.on("fullsnapshot-rebuilded", (() => {
+           this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
+         }))
+       }
+       sync(EE, mE) {
+         const XE = this.domOffsetAt(EE);
+         mE ? this.replayer.play(XE) : this.replayer.pause(XE), this.lastDomCheckMs = performance.now()
+       }
+       update(EE, mE, XE) {
+ ... (208 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L62-L63` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L1906-L1908) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L62-L63)

```diff
-         whamm: Ne,
-         type: ye
+         label: mE,
+         held: XE,
+         wide: uE = !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L65` → after: `L1910-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1910-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L1910-L1913) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L65)

```diff
-       return Ne === Pe.pageAccountId && null !== ye && (ye === Me.d.ANONYMOUS || (0, qe.b)(ye)) && !(0, te.h)(te.d.get("gameState"))
+       return (0, AE.jsx)("span", {
+         className: `brv-key${XE?" brv-key-held":""}${uE?" brv-key-wide":""}`,
+         children: mE
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L68` → after: `L1926-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1926-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L1926-L2074) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L68)

```diff
-     function he(ee, Pe) {
+     function JX(EE) {
+       const [mE, XE] = (0, uE.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, uE.useEffect)((() => {
+         let mE = 0,
+           uE = "";
+         const OE = () => {
+           mE = requestAnimationFrame(OE);
+           const pE = EE.timeline.toTime(EE.getPositionMs()),
+             {
+               actions: lE,
+               keys: UE
+             } = EE.input,
+             cE = function(EE, mE) {
+ ... (133 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L70-L72` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L2076) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L70-L72)

```diff
-         unread: Ne,
-         pageAccountId: Me,
-         backup: qe
+         path: mE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L74-L78` → after: `L2078-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L2078-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/329.js#L2078-L2709) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/329.js#L74-L78)

```diff
-       (0, ye.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: ee,
-         unread: Ne ? "1" : "0",
-         page: Me,
-         backup: qe.accountId
+       return (0, AE.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, AE.jsx)("path", {
+           d: mE
+         })
+       })
+     }
+     const HX = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
+ 
+     function hX(EE) {
+       let {
+ ... (616 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L9` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L5-L10) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L9)

```diff
-   43839: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       reportLowDroppedToClassic: () => Le,
-       reportShaderPackCouldntRun: () => xe,
-       reportShaderPackFailedInGame: () => Re,
-       reportShaderPackSession: () => me
+   43467: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => il,
+       d: () => sl,
+       f: () => Rl,
+       h: () => qD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L11-L18` → after: `L12-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L12-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L12-L7036) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L11-L18)

```diff
-     var Me = Ne(742),
-       qe = Ne(916),
-       ye = Ne(1998),
-       Ye = Ne(2429),
-       te = Ne(2006),
-       le = Ne(41760),
-       se = Ne(1235),
-       Qe = Ne(5762);
+     var uE, OE = Object.defineProperty,
+       pE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? OE(EE, mE, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: XE
+       }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
+       lE = Object.defineProperty,
+       UE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? lE(EE, mE, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: XE
+       }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
+       DE = (EE => (EE[EE.Document = 0] = "Document", EE[EE.DocumentType = 1] = "DocumentType", EE[EE.Element = 2] = "Element", EE[EE.Text = 3] = "Text", EE[EE.CDATA = 4] = "CDATA", EE[EE.Comment = 5] = "Comment", EE))(DE || {});
+     const qE = {
+ ... (7009 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L21` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L7039) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L21)

```diff
-       (0, Ye.reportClientError)("matchmake_failed", ee, Me.m[Me.m.SHADER_PACK])
+       return Boolean(EE.changedTouches)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L25-L26` → after: `L7043-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR7043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L7043-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L7043-L8590) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L25-L26)

```diff
-       xe("shaderPack:failedToCompile"), Qe.shaderPackPage.loadActivePreset().then((async ee => {
-         if (null !== ee && void 0 !== ee && ee.presetCopy) {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       "NodeList" in EE && !EE.NodeList.prototype.forEach && (EE.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in EE && !EE.DOMTokenList.prototype.forEach && (EE.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+     }
+ 
+     function el(EE) {
+       const mE = {},
+         XE = (EE, XE) => {
+           const uE = {
+             value: EE,
+             parent: XE,
+             children: []
+           };
+           return mE[EE.node.id] = uE, uE
+         },
+         uE = [];
+       for (const OE of EE) {
+ ... (1532 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L28-L31` → after: `L8592-L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8592-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L8592-L8594) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L28-L31)

```diff
-             turnOffFailedPreset: Pe
-           } = await Ne.e(196).then((() => Ne(10251)));
-           await Pe(ee.presetCopy)
-         } else if (null !== ee && void 0 !== ee && ee.fromTestArm) {
+             id: mE
+           } = EE.data;
+           if (lE.set(mE, !1), !("base64" in EE.data)) return;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L33-L35` → after: `L8596-L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8596-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L8596-L8651) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L33-L35)

```diff
-             noteShaderPackPresetV2LowFailed: ee
-           } = await Promise.resolve().then((() => Ne(5839)));
-           ee()
+             base64: XE,
+             type: uE,
+             width: OE,
+             height: pE
+           } = EE.data;
+           this.mutationCb({
+             id: mE,
+             type: fl["2D"],
+             commands: [{
+               property: "clearRect",
+               args: [0, 0, OE, pE]
+             }, {
+               property: "drawImage",
+               args: [{
+                 rr_type: "ImageBitmap",
+                 args: [{
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L37-L39` → after: `L8653-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8653-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L8653-L8779) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L37-L39)

```diff
-       })).catch((ee => {
-         console.error("Failed to turn off the shader pack preset", ee)
-       }))
+       }
+       initCanvasMutationObserver(EE, mE, XE) {
+         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
+         const uE = AU(EE, mE, XE, !1),
+           OE = function(EE, mE, XE, uE) {
+             const OE = [],
+               pE = Object.getOwnPropertyNames(mE.CanvasRenderingContext2D.prototype);
+             for (const lE of pE) try {
+               if ("function" !== typeof mE.CanvasRenderingContext2D.prototype[lE]) continue;
+               const pE = ap(mE.CanvasRenderingContext2D.prototype, lE, (function(OE) {
+                 return function() {
+                   for (var pE = arguments.length, UE = new Array(pE), DE = 0; DE < pE; DE++) UE[DE] = arguments[DE];
+                   return ql(this.canvas, XE, uE, !0) || setTimeout((() => {
+                     const XE = MU(UE, mE, this);
+                     EE(this.canvas, {
+                       type: fl["2D"],
+ ... (111 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L43-L49` → after: `L8808-L8995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8808-L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L8808-L8995) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L43-L49)

```diff
-       xe("shaderPack:lowDroppedToClassic"), Qe.shaderPackPage.loadActivePreset().then((async ee => {
-         if (null !== ee && void 0 !== ee && ee.presetCopy) {
-           const {
-             turnOffFailedPreset: Pe
-           } = await Ne.e(196).then((() => Ne(10251)));
-           await Pe(ee.presetCopy)
-         } else if (null !== ee && void 0 !== ee && ee.fromTestArm) {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       const {
+         emit: mE,
+         checkoutEveryNms: XE,
+         checkoutEveryNth: uE,
+         blockClass: OE = "rr-block",
+         blockSelector: pE = null,
+         ignoreClass: lE = "rr-ignore",
+         ignoreSelector: UE = null,
+         maskTextClass: DE = "rr-mask",
+         maskTextSelector: qE = null,
+         inlineStylesheet: CE = !0,
+         maskAllInputs: IE,
+         maskInputOptions: cE,
+         slimDOMOptions: LE,
+         maskInputFn: ME,
+ ... (172 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L51-L53` → after: `L8997-L9245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8997-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L8997-L9245) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L51-L53)

```diff
-             noteShaderPackPresetV2LowDroppedOnGl: ee
-           } = await Promise.resolve().then((() => Ne(5839)));
-           ee()
+             mirror: XE = new jE,
+             blockClass: uE = "rr-block",
+             blockSelector: OE = null,
+             maskTextClass: pE = "rr-mask",
+             maskTextSelector: lE = null,
+             inlineStylesheet: UE = !0,
+             inlineImages: DE = !1,
+             recordCanvas: qE = !1,
+             maskAllInputs: CE = !1,
+             maskTextFn: IE,
+             maskInputFn: cE,
+             slimDOM: LE = !1,
+             dataURLOptions: ME,
+             preserveWhiteSpace: eE,
+             onSerialize: AE,
+             onIframeLoad: PE,
+ ... (233 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L55-L57` → after: `L9247-L9249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9247-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9247-L9249) · [Before (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L55-L57)

```diff
-       })).catch((ee => {
-         console.error("Failed to turn off the Low WebGL2 dropped", ee)
-       }))
+       } catch (ZE) {
+         console.warn(ZE)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L59` → after: `L9251-L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9251-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9251-L9264) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L59)

```diff
-     async function me(ee, Pe) {
+ 
+     function sU() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
+         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
+       if ("scrollBehavior" in mE.documentElement.style && !0 !== EE.__forceSmoothScrollPolyfill__) return;
+       const XE = EE.HTMLElement || EE.Element,
+         uE = {
+           scroll: EE.scroll || EE.scrollTo,
+           scrollBy: EE.scrollBy,
+           elementScroll: XE.prototype.scroll || UE,
+           scrollIntoView: XE.prototype.scrollIntoView
+         },
+         OE = EE.performance && EE.performance.now ? EE.performance.now.bind(EE.performance) : Date.now;
+       const pE = (lE = EE.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(lE) ? 1 : 0);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L61-L68` → after: `L9266-L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9266-L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9266-L9356) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L61-L68)

```diff
-       const Me = null === (Ne = await Qe.shaderPackPage.preload()) || void 0 === Ne ? void 0 : Ne.listing,
-         Ye = (0, le.e)();
-       Me && null !== Ye && await te.c.reportShaderPackSession(ee, {
-         packId: Me.packId,
-         sourceHash: Me.sourceHash,
-         game: (0, ye.e)(Pe, qe.I, "other"),
-         playSessionId: Ye,
-         visitSessionId: (0, se.getVisitSessionId)()
+ 
+       function UE(EE, mE) {
+         this.scrollLeft = EE, this.scrollTop = mE
+       }
+ 
+       function DE(EE) {
+         if (null === EE || "object" !== typeof EE || void 0 === EE.behavior || "auto" === EE.behavior || "instant" === EE.behavior) return !0;
+         if ("object" === typeof EE && "smooth" === EE.behavior) return !1;
+         throw new TypeError("behavior member of ScrollOptions " + EE.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       }
+ 
+       function qE(EE, mE) {
+         return "Y" === mE ? EE.clientHeight + pE < EE.scrollHeight : "X" === mE ? EE.clientWidth + pE < EE.scrollWidth : void 0
+       }
+ 
+       function CE(mE, XE) {
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L91-L93` → after: `L9418-L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9418-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9418-L9424) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L91-L93)

```diff
-     function Qe() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
-       (0, ye.g)(ee, te)
+     function BU(EE, mE) {
+       if (EE.type === il.IncrementalSnapshot && EE.data.source === sl.MouseMove && EE.data.positions && EE.data.positions.length) {
+         const XE = EE.data.positions[0].timeOffset,
+           uE = EE.timestamp + XE;
+         return EE.delay = uE - mE, uE - mE
+       }
+       return EE.delay = EE.timestamp - mE, EE.delay
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L96-L97` → after: `L9427-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9427-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9427-L9446) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L96-L97)

```diff
-     function xe() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).setItem(se, !0)
+     function fU(EE, mE) {
+       var XE = "function" == typeof Symbol && EE[Symbol.iterator];
+       if (!XE) return EE;
+       var uE, OE, pE = XE.call(EE),
+         lE = [];
+       try {
+         for (;
+           (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
+       } catch (UE) {
+         OE = {
+           error: UE
+         }
+       } finally {
+         try {
+           uE && !uE.done && (XE = pE.return) && XE.call(pE)
+         } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L100-L102` → after: `L9454-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9454-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9454-L9455) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L100-L102)

```diff
-     function Re() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
-       return (0, ye.b)(ee, te)
+     function xU(EE) {
+       return void 0 === EE ? [] : [].concat(EE)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L106-L125` → after: `L9459-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR9459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L9459-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/330.js#L9459-L11241) · [Before (L106-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/330.js#L106-L125)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.n;
-       const Ne = (0, ye.b)(Pe, te),
-         Qe = function(ee) {
-           const Pe = ee.getItem(le);
-           return "string" !== typeof Pe ? null : Pe
-         }(Pe),
-         xe = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).getItem(se)
-         }(Pe);
-       let Re;
-       return Re = null !== Ne && null !== Qe && (0, ye.d)(Pe, te) && function(ee, Pe, Ne) {
-           const qe = (0, Me.Qb)(ee),
-             ye = (0, Me.Qb)(Pe),
-             Ye = (0, Me.Jb)(ee),
-             te = (0, Me.Jb)(Pe);
-           return !(qe !== ye || !Ne) || qe === ye && Ye === te
- ... (4 more removed lines; see GitHub link above)
+       return {
+         type: "xstate.assign",
+         assignment: EE
+       }
+     }
+ 
+     function FU(EE, mE) {
+       return "string" == typeof(EE = "string" == typeof EE && mE && mE[EE] ? mE[EE] : EE) ? {
+         type: EE
+       } : "function" == typeof EE ? {
+         type: EE.name,
+         exec: EE
+       } : EE
+     }
+ 
+     function wU(EE) {
+ ... (1767 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   54993: (ee, Pe, Ne) => {
+   43471: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L136` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L6) · [Before (L6-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L136)

```diff
-       CLASSIC_MAX_PLAYERS: () => Ae.c,
-       DOCS_AGENT_PART_CHARS: () => TP.b,
-       DOCS_LLMS_FULL_TXT_PATH: () => TP.f,
-       DOCS_LLMS_TXT_PATH: () => TP.h,
-       DOCS_LLMS_TXT_URL: () => TP.j,
-       DOCS_SLUG_PATTERN: () => TP.m,
-       ROOT_LLMS_TXT_PATH: () => TP.o,
-       allGamemodeSettings: () => Me.d,
-       arcadeModeStaticConfig: () => ue.d,
-       arenaStaticConfig: () => tP,
-       backroomsStaticConfig: () => YP.b,
-       battleBoxStaticConfig: () => xP,
-       bedwarsStaticConfig: () => Je.b,
-       bloxdAggregatorConfig: () => le.b,
-       bloxdPreprodAggregatorConfig: () => se.e,
-       bloxdStagingAggregatorConfig: () => Qe.d,
- ... (115 more removed lines; see GitHub link above)
+       default: () => Lm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L138-L193` → after: `L8-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L8-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L206) · [Before (L138-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L138-L193)

```diff
-     var Me = Ne(124),
-       qe = Ne(1318),
-       ye = Ne(41772),
-       Ye = Ne(1332),
-       te = Ne(1354),
-       le = Ne(1329),
-       se = Ne(1315),
-       Qe = Ne(1327),
-       xe = Ne(1310),
-       Re = Ne(1304),
-       Le = Ne(143),
-       me = Ne(170),
-       he = Ne(145),
-       ue = Ne(151),
-       He = Ne(155),
-       Xe = Ne(164),
- ... (40 more removed lines; see GitHub link above)
+     XE(7955), XE(9659), XE(9642);
+     var uE = XE(86),
+       OE = XE(1530),
+       pE = XE(7869),
+       lE = XE(1897),
+       UE = XE(2001),
+       DE = XE(2050),
+       qE = XE(1991),
+       CE = XE(2071),
+       IE = XE(9657),
+       cE = XE(7944),
+       LE = XE(9674),
+       ME = XE(1607),
+       eE = XE(1859),
+       AE = XE(1441),
+       PE = XE(1392),
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L195-L205` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L208-L211) · [Before (L195-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L195-L205)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       product: {
+         promptMethod: "api.promptProductPurchase",
+         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
+         idParam: "productId"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L207-L247` → after: `L213-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L213-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L213-L511) · [Before (L207-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L207-L247)

```diff
-       lP = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       sP = {
-         type: "Arena",
- ... (25 more removed lines; see GitHub link above)
+       membership: {
+         promptMethod: "api.promptMembershipPurchase",
+         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
+         idParam: "membershipId"
+       }
+     };
+ 
+     function vE(EE, mE, XE) {
+       const uE = JSON.stringify(mE),
+         {
+           promptMethod: OE,
+           callback: pE,
+           idParam: lE
+         } = GE[EE];
+       return [`// ${XE.prompt}`, `// ${OE}(playerId, ${uE})`, "", pE, `\tif (${lE} === ${uE}) {`, `\t\t// ${XE.grant}`, "\t}", "}"].join("\n")
+     }
+ ... (283 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L249-L265` → after: `L513-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L513-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L513-L520) · [Before (L249-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L249-L265)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       xP = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
- ... (1 more removed lines; see GitHub link above)
+         cancel: TE ? {
+           text: "general:back",
+           onClick: () => {
+             yE(!1)
+           }
+         } : {
+           text: "general:cancel",
+           onClick: DE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L267-L467` → after: `L522-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L522-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/331.js#L522-L888) · [Before (L267-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/331.js#L267-L467)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: ""
-       },
-       RP = {
-         type: "Simulator",
-         title: "game:petSim",
-         description: "game:petSimDescription",
-         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
-         largePicture: "bloxd_pet_sim_thumbnail_large_1",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
- ... (185 more removed lines; see GitHub link above)
+         footer: NE,
+         children: [TE && (0, SE.jsx)(BE, {
+           picked: cE.icon,
+           assets: lE,
+           onPick: EE => {
+             KE({
+               icon: EE
+             }), yE(!1)
+           }
+         }), !TE && (0, SE.jsx)(kE, {
+           kind: mE,
+           product: pE,
+           form: cE,
+           assets: lE,
+           skuFollowsName: IE && !oE,
+           showCode: void 0 === iE.sku,
+ ... (351 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L12` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/332.js#L5-L24) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L12)

```diff
-   41984: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       f: () => Xe,
-       h: () => Le,
-       l: () => Ve,
-       p: () => Re,
-       q: () => de,
-       r: () => He
+   43486: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       FirebaseError: () => uE.b,
+       SDK_VERSION: () => uE.d,
+       _DEFAULT_ENTRY_NAME: () => uE.f,
+       vY: () => uE.g,
+       _addOrOverwriteComponent: () => uE.k,
+       _apps: () => uE.o,
+       _clearComponents: () => uE.p,
+       _components: () => uE.t,
+       _getProvider: () => uE.w,
+       _registerComponent: () => uE.y,
+       _removeServiceInstance: () => uE.B,
+       deleteApp: () => uE.D,
+       getApp: () => uE.K,
+       getApps: () => uE.G,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L14-L757` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/332.js#L26-L27) · [Before (L14-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/332.js#L14-L757)

```diff
-     var Me = Ne(38885),
-       qe = Ne(4286),
-       ye = Ne(4295),
-       Ye = Ne(12690),
-       te = Ne(1966),
-       le = Ne(6700),
-       se = Ne(64),
-       Qe = Ne(80),
-       xe = Ne(1411);
- 
-     function Re() {
-       var ee;
-       return (0, te.k)(qe.d, (0, qe.A)()), (0, xe.jsx)(xe.Fragment, {
-         children: null === (ee = (0, qe.A)()) || void 0 === ee ? void 0 : ee.content
-       })
-     }
- ... (728 more removed lines; see GitHub link above)
+     var uE = XE(43489);
+     (0, uE.S)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L5-L30) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   44596: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       LobbyManageView: () => ZP
+   43498: (EE, mE, XE) => {
+     XE.d(mE, {
+       C: () => sE,
+       G: () => IE,
+       H: () => CE,
+       J: () => cE,
+       L: () => FE,
+       N: () => ME,
+       Q: () => AE,
+       T: () => jE,
+       W: () => oE,
+       _: () => JE,
+       cb: () => eE,
+       e: () => LE,
+       gb: () => PE,
+       h: () => HE,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L83` → after: `L32-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L32-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L32-L69) · [Before (L8-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L83)

```diff
-     var Me = Ne(64),
-       qe = Ne(1993),
-       ye = Ne(42361),
-       Ye = Ne(4280),
-       te = Ne(4283),
-       le = Ne(42223),
-       se = Ne(1373),
-       Qe = Ne.n(se),
-       xe = Ne(1535),
-       Re = Ne(38957),
-       Le = Ne(1874),
-       me = Ne(1982),
-       he = Ne(2187);
-     var ue = Ne(2705),
-       He = Ne(5531),
-       Xe = Ne(1974),
- ... (60 more removed lines; see GitHub link above)
+     const uE = function(EE) {
+         const mE = [];
+         let XE = 0;
+         for (let uE = 0; uE < EE.length; uE++) {
+           let OE = EE.charCodeAt(uE);
+           OE < 128 ? mE[XE++] = OE : OE < 2048 ? (mE[XE++] = OE >> 6 | 192, mE[XE++] = 63 & OE | 128) : 55296 === (64512 & OE) && uE + 1 < EE.length && 56320 === (64512 & EE.charCodeAt(uE + 1)) ? (OE = 65536 + ((1023 & OE) << 10) + (1023 & EE.charCodeAt(++uE)), mE[XE++] = OE >> 1 … [truncated]
+         }
+         return mE
+       },
+       OE = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L85-L97` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L71-L94) · [Before (L85-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L85-L97)

```diff
-         }), de.length > 0 && (0, ve.jsx)("div", {
-           className: "PlayerRows",
-           children: de.map(((ee, Pe) => te(ee, de.length - Pe)))
-         }), !he && Pe.length > Ne && (0, ve.jsx)("div", {
-           className: "LobbyManageMore",
-           children: (0, ve.jsx)(He.f, {
-             label: (0, ve.jsxs)(ve.Fragment, {
-               children: [ye, " ", (0, ve.jsx)(Le.b, {
-                 name: "angle-down"
-               })]
-             }),
-             onClick: () => {
-               Qe(!0)
+           return uE.join("")
+         },
+         encodeString(EE, mE) {
+           return this.HAS_NATIVE_SUPPORT && !mE ? btoa(EE) : this.encodeByteArray(uE(EE), mE)
+         },
+         decodeString(EE, mE) {
+           return this.HAS_NATIVE_SUPPORT && !mE ? atob(EE) : function(EE) {
+             const mE = [];
+             let XE = 0,
+               uE = 0;
+             for (; XE < EE.length;) {
+               const OE = EE[XE++];
+               if (OE < 128) mE[uE++] = String.fromCharCode(OE);
+               else if (OE > 191 && OE < 224) {
+                 const pE = EE[XE++];
+                 mE[uE++] = String.fromCharCode((31 & OE) << 6 | 63 & pE)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L99-L129` → after: `L96-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L96-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L96-L127) · [Before (L99-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L99-L129)

```diff
-           })
-         })]
-       })
-     }
- 
-     function ne(ee) {
-       let {
-         value: Pe,
-         placeholder: Ne,
-         ariaLabel: qe,
-         maxLength: ye,
-         wide: Ye = !1,
-         onSave: te
-       } = ee;
-       const le = (0, Me.useRef)(null),
-         [se, xe] = (0, Me.useState)(0),
- ... (15 more removed lines; see GitHub link above)
+             return mE.join("")
+           }(this.decodeStringToByteArray(EE, mE))
+         },
+         decodeStringToByteArray(EE, mE) {
+           this.init_();
+           const XE = mE ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             uE = [];
+           for (let OE = 0; OE < EE.length;) {
+             const mE = XE[EE.charAt(OE++)],
+               lE = OE < EE.length ? XE[EE.charAt(OE)] : 0;
+             ++OE;
+             const UE = OE < EE.length ? XE[EE.charAt(OE)] : 64;
+             ++OE;
+             const DE = OE < EE.length ? XE[EE.charAt(OE)] : 64;
+             if (++OE, null == mE || null == lE || null == UE || null == DE) throw new pE;
+             const qE = mE << 2 | lE >> 4;
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L131-L151` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L129-L132) · [Before (L131-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L131-L151)

```diff
-       return (0, Me.useEffect)((() => {
-         null === Le.current && le.current && (le.current.value = Pe)
-       }), [Pe, se]), (0, Me.useEffect)((() => () => {
-         Re.current = !1, he()
-       }), []), (0, ve.jsx)("div", {
-         className: Qe()("LobbyManageRuleInput", {
-           LobbyManageRuleInputWide: Ye
-         }),
-         onBlur: he,
-         children: (0, ve.jsx)(Je.b, {
-           domRef: le,
-           defaultValue: Pe,
-           placeholderText: Ne,
-           ariaLabel: qe,
-           maxLength: ye,
-           onValueChange: ee => {
- ... (5 more removed lines; see GitHub link above)
+     class pE extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L153-L158` → after: `L134-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L134-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L134-L146) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L153-L158)

```diff
-     const Ue = ["mod", "coOwner"],
-       we = {
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
+     const lE = function(EE) {
+         return function(EE) {
+           const mE = uE(EE);
+           return OE.encodeByteArray(mE, !0)
+         }(EE).replace(/\./g, "")
+       },
+       UE = function(EE) {
+         try {
+           return OE.decodeString(EE, !0)
+         } catch (mE) {
+           console.error("base64Decode failed: ", mE)
+         }
+         return null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L160-L177` → after: `L148-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L148-L173) · [Before (L160-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L160-L177)

```diff
- 
-     function Ee(ee) {
-       var Pe, Ne, ye, Ye;
-       let {
-         name: te,
-         place: se,
-         openedIn: Qe,
-         isYou: Re,
-         manage: me,
-         hiddenNames: he,
-         zIndex: ue
-       } = ee;
-       const {
-         t: He,
-         selectedLanguage: ze
-       } = (0, xe.D)(), [De, Je] = (0, Me.useState)(null), {
- ... (2 more removed lines; see GitHub link above)
+     const DE = () => function() {
+         if ("undefined" !== typeof self) return self;
+         if ("undefined" !== typeof window) return window;
+         if ("undefined" !== typeof XE.g) return XE.g;
+         throw new Error("Unable to locate global object.")
+       }().__FIREBASE_DEFAULTS__,
+       qE = () => {
+         try {
+           return DE() || (() => {
+             if ("undefined" === typeof process) return
+           })() || (() => {
+             if ("undefined" === typeof document) return;
+             let EE;
+             try {
+               EE = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
+             } catch (XE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L179-L196` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L175-L177) · [Before (L179-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L179-L196)

```diff
-         return null !== (Pe = null === (Ne = (ee => Ae.roles.find((Pe => Pe.role === ee)))(ee)) || void 0 === Ne ? void 0 : Ne.label) && void 0 !== Pe ? Pe : ee
-       }, Be = ee => {
-         const Pe = we[ee];
-         return void 0 === Pe ? void 0 : He(Pe)
-       }, Ce = "here" === se.section || "away" === se.section ? se.player : null, fe = null !== (Pe = ge.get("role")) && void 0 !== Pe ? Pe : null === Ce || void 0 === Ce ? void 0 : Ce.role, Ie = "here" === se.section ? se.player.id : null, ie = (0, Se.c)(te), Oe = null === Ie ? n … [truncated]
-         me.send(...arguments)
-       }, ae = (ee, Pe) => {
-         ge.hold("role", ee, me.send({
-           type: "setRole",
-           name: te,
-           role: ee
-         }, ne, Pe))
-       };
-       let be = null;
-       if ("ban" === (null === De || void 0 === De ? void 0 : De.kind)) be = He("lobbyManageEntry:banConfirm", {
-         playerName: te
- ... (2 more removed lines; see GitHub link above)
+         return null === (XE = null === (mE = qE()) || void 0 === mE ? void 0 : mE.emulatorHosts) || void 0 === XE ? void 0 : XE[EE]
+       },
+       IE = () => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L198-L207` → after: `L179-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L179-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L179-L193) · [Before (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L198-L207)

```diff
-         be = `${He("lobbyManage:roleConfirm",{playerName:te,role:re(De.role)})} ${null!==(eP=Be(De.role))&&void 0!==eP?eP:""}`
-       } else if (Te) be = (0, ve.jsx)(pe, {
-         status: Te
-       });
-       else if (Re) be = He("lobbyManage:you");
-       else if ("here" === se.section) "none" === se.player.role && Ge - se.player.at < 6e5 && (be = ke(He, ze.code, "lobbyManage:joinedAgo", se.player.at, Ge));
-       else if ("away" === se.section) {
-         if (se.player.at > 0) {
-           const ee = "kicked" === se.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
-           be = ke(He, ze.code, ee, se.player.at, Ge)
+         return null === (EE = qE()) || void 0 === EE ? void 0 : EE.config
+       },
+       cE = EE => {
+         var mE;
+         return null === (mE = qE()) || void 0 === mE ? void 0 : mE[`_${EE}`]
+       };
+     class LE {
+       constructor() {
+         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((EE, mE) => {
+           this.resolve = EE, this.reject = mE
+         }))
+       }
+       wrapCallback(EE) {
+         return (mE, XE) => {
+           mE ? this.reject(mE) : this.resolve(XE), "function" === typeof EE && (this.promise.catch((() => {})), 1 === EE.length ? EE(mE) : EE(mE, XE))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L209-L507` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L195) · [Before (L209-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L209-L507)

```diff
-       } else "banned" === se.section ? null !== se.bannedAt && (be = ke(He, ze.code, "lobbyManage:bannedAgo", se.bannedAt, Ge)) : "banned" === Qe && (be = He("lobbyManageEntry:unbanned"));
-       return (0, ve.jsx)("div", {
-         className: "LobbyManagePlayerRow",
-         "data-lobby-manage-row": te,
-         children: (0, ve.jsxs)(Ve.i, {
-           playerSocialPreview: Oe,
-           isFriend: ie,
-           onFriendRemoved: ee => {
-             je.d.removeFriendFromState(ee)
-           },
-           status: be,
-           opensProfileCard: !Re && (0, Fe.k)(!0, te, he),
-           zIndex: ue,
-           children: [null !== De && (0, ve.jsxs)("div", {
-             className: "LobbyManageButtons",
-             children: ["ban" === De.kind && (0, ve.jsxs)(Xe.R, {
- ... (283 more removed lines; see GitHub link above)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L510-L621` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L198-L199) · [Before (L510-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L510-L621)

```diff
-     function ce(ee) {
-       var Pe, Ne;
-       let {
-         state: qe,
-         lobbyName: ye,
-         listed: Ye,
-         isListed: te,
-         mV: le,
-         dW: se,
-         statusOf: Qe
-       } = ee;
-       const {
-         t: Re,
-         selectedLanguage: Le
-       } = (0, xe.D)(), me = (0, je.q)(), he = (0, ue.m)("players"), Xe = null === he.localId ? null : null !== (Pe = null === (Ne = he.byId[he.localId]) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : null, de = (0, Me.useMemo)((() => (0, Ce.l)(me.friends, ye, qe.her … [truncated]
-         let {
- ... (96 more removed lines; see GitHub link above)
+     function ME() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L624-L685` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L202-L203) · [Before (L624-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L624-L685)

```diff
-     function ae(ee) {
-       let {
-         manage: Pe,
-         listing: Ne
-       } = ee;
-       const {
-         t: Me
-       } = (0, xe.D)(), ye = (ee, Ne) => ((0, qe.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: ee
-       }), Pe.send({
-         type: "setListing",
-         field: ee,
-         value: Ne
-       }, `listing:${ee}`)), Ye = ee => {
-         const Ne = Pe.statusOf(`listing:${ee}`);
- ... (46 more removed lines; see GitHub link above)
+     function eE() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ME())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L688-L730` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L206-L208) · [Before (L688-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L688-L730)

```diff
-     function be(ee) {
-       let {
-         value: Pe,
-         ariaLabel: Ne,
-         onSave: qe
-       } = ee;
-       const ye = (0, Me.useRef)(null),
-         Ye = (0, Me.useRef)({
-           value: Pe,
-           onSave: qe
-         });
-       Ye.current = {
-         value: Pe,
-         onSave: qe
-       };
-       const te = (0, Me.useRef)(null),
- ... (27 more removed lines; see GitHub link above)
+     function AE() {
+       const EE = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof EE && void 0 !== EE.id
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L733-L748` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L211-L212) · [Before (L733-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L733-L748)

```diff
-     function eP(ee) {
-       let {
-         manage: Pe
-       } = ee;
-       const {
-         lobbyName: Ne,
-         shownLobbyName: Me
-       } = (0, ue.m)("connectedGame");
-       return Pe.state.you.canSetVisibility && null !== Ne ? (0, ve.jsx)(NP, {
-         manage: Pe,
-         lobbyName: Ne,
-         worldCode: null !== Me && void 0 !== Me ? Me : Ne
-       }, Ne) : (0, ve.jsx)(MP, {
-         manage: Pe,
-         lobbyName: null !== Ne && void 0 !== Ne ? Ne : ""
-       })
+     function PE() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L751-L752` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L215-L217) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L751-L752)

```diff
-     function PP(ee) {
-       return ee.map((ee => ee.toLowerCase())).sort().join(",")
+     function oE() {
+       const EE = ME();
+       return EE.indexOf("MSIE ") >= 0 || EE.indexOf("Trident/") >= 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L755-L894` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L220-L225) · [Before (L755-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L755-L894)

```diff
-     function NP(ee) {
-       var Pe;
-       let {
-         manage: Ne,
-         lobbyName: ye,
-         worldCode: Ye
-       } = ee;
-       const {
-         t: te
-       } = (0, xe.D)(), {
-         settings: le,
-         loading: se,
-         change: Qe,
-         retry: Re,
-         refresh: Le
-       } = (0, Ge.k)(ye), he = (0, je.q)(), {
- ... (124 more removed lines; see GitHub link above)
+     function JE() {
+       try {
+         return "object" === typeof indexedDB
+       } catch (EE) {
+         return !1
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L897-L922` → after: `L228-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L228-L238) · [Before (L897-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L897-L922)

```diff
-     function MP(ee) {
-       var Pe;
-       let {
-         manage: Ne,
-         lobbyName: Me
-       } = ee;
-       const {
-         t: ye
-       } = (0, xe.D)(), {
-         state: Ye
-       } = Ne, te = (0, le.e)(), se = null !== (Pe = Ye.whitelist) && void 0 !== Pe ? Pe : [];
-       return (0, ve.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, ve.jsxs)(Te.b, {
-           className: "LobbyManageBox",
-           children: [(0, ve.jsx)(He.f, {
- ... (10 more removed lines; see GitHub link above)
+     function TE() {
+       return new Promise(((EE, mE) => {
+         try {
+           let XE = !0;
+           const uE = "validate-browser-context-for-indexeddb-analytics-module",
+             OE = self.indexedDB.open(uE);
+           OE.onsuccess = () => {
+             OE.result.close(), XE || self.indexedDB.deleteDatabase(uE), EE(!0)
+           }, OE.onupgradeneeded = () => {
+             XE = !1
+           }, OE.onerror = () => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L924-L1151` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L240) · [Before (L924-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L924-L1151)

```diff
-             return null !== (Pe = te.get(ee.toLowerCase())) && void 0 !== Pe ? Pe : (0, Ce.o)(se, ee)
-           },
-           mV: (ee, Pe) => {
-             (0, qe.reportAnalyticsClick)(Pe ? {
-               id: "lobby_manage.whitelist_add",
-               value: "tR"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const Me = ee.toLowerCase();
-             te.hold(Me, Pe, Ne.send(Pe ? {
-               type: "whitelistAdd",
-               names: [ee]
-             } : {
-               type: "whitelistRemove",
-               name: ee
- ... (212 more removed lines; see GitHub link above)
+             mE((null === (EE = OE.error) || void 0 === EE ? void 0 : EE.message) || "")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1153-L1157` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L242-L243) · [Before (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1153-L1157)

```diff
-         }));
-         return {
-           group: Me,
-           title: qe,
-           items: ye
+         } catch (XE) {
+           mE(XE)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1162-L1174` → after: `L248-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L248-L254) · [Before (L1162-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1162-L1174)

```diff
-     function xP(ee) {
-       return ee.flatMap((ee => {
-         let {
-           items: Pe
-         } = ee;
-         return Pe.flatMap((ee => {
-           let {
-             rule: Pe,
-             children: Ne
-           } = ee;
-           return [Pe, ...Ne]
-         }))
-       }))
+     function yE() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
+     }
+     class bE extends Error {
+       constructor(EE, mE, XE) {
+         super(mE), this.code = EE, this.customData = XE, this.name = "FirebaseError", Object.setPrototypeOf(this, bE.prototype), Error.captureStackTrace && Error.captureStackTrace(this, HE.prototype.create)
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1178-L1257` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L277-L279) · [Before (L1178-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1178-L1257)

```diff
-       let {
-         manage: Pe,
-         rowsShown: Ne
-       } = ee;
-       const {
-         t: ye
-       } = (0, xe.D)(), Ye = (0, ue.m)("hiddenPlayerNames"), {
-         rules: te
-       } = Pe.state, se = (0, le.e)(), Qe = ee => {
-         const Pe = se.get(ee.key);
-         return void 0 === Pe ? ee.value : Pe
-       }, Re = QP(te, Qe), [Le] = (0, Me.useState)((() => xP(Re).map((ee => ee.key)))), me = Ne === 1 / 0 ? null : new Set(Le.slice(0, Ne)), he = ee => null === me || me.has(ee.key), {
-         hold: Xe
-       } = se, de = (0, Me.useCallback)(((ee, Ne) => {
-         (0, qe.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (64 more removed lines; see GitHub link above)
+       for (const mE in EE)
+         if (Object.prototype.hasOwnProperty.call(EE, mE)) return !1;
+       return !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1262-L1281` → after: `L282-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L282-L296) · [Before (L1262-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1262-L1281)

```diff
-     function hP(ee) {
-       let {
-         sectionRef: Pe,
-         held: Ne,
-         heading: Me,
-         children: qe
-       } = ee;
-       return (0, ve.jsxs)("section", {
-         ref: Pe,
-         className: "ScrollSection",
-         "data-pad-initial-area": Ne || void 0,
-         children: [Me && (0, ve.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": Ne || void 0,
-           "data-pad-unavailable": Ne || void 0,
-           children: (0, ve.jsx)(He.f, {
- ... (4 more removed lines; see GitHub link above)
+     function zE(EE, mE) {
+       if (EE === mE) return !0;
+       const XE = Object.keys(EE),
+         uE = Object.keys(mE);
+       for (const OE of XE) {
+         if (!uE.includes(OE)) return !1;
+         const XE = EE[OE],
+           pE = mE[OE];
+         if (QE(XE) && QE(pE)) {
+           if (!zE(XE, pE)) return !1
+         } else if (XE !== pE) return !1
+       }
+       for (const OE of uE)
+         if (!XE.includes(OE)) return !1;
+       return !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1331-L1341` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L300) · [Before (L1331-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1331-L1341)

```diff
-       let {
-         page: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, xe.D)(), Me = HP[Pe];
-       return (0, ve.jsxs)(ve.Fragment, {
-         children: [(0, ve.jsx)(Le.b, {
-           name: Me.icon
-         }), " ", Ne(Me.title)]
-       })
+       return null !== EE && "object" === typeof EE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1345-L1437` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L304-L308) · [Before (L1345-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1345-L1437)

```diff
-       var Pe;
-       const {
-         t: Ne
-       } = (0, xe.D)(), {
-         pages: ye,
-         landing: Ye
-       } = ee, te = (0, Me.useRef)(null), le = (0, Me.useRef)(null), se = (0, Me.useRef)(null), [Le] = (0, Me.useState)(null !== (Pe = null === Ye || void 0 === Ye ? void 0 : Ye.page) && void 0 !== Pe ? Pe : null), me = null !== Le && ye.includes(Le) ? [Le, ...ye.filter((ee => ee  … [truncated]
-         const Pe = xP(QP(ee.manage.state.rules, (ee => ee.value)));
-         return Math.max(1, Math.ceil(Pe.length / XP))
-       })), He = me.flatMap((ee => "rules" === ee ? Array(ue).fill(ee) : [ee])), Xe = function(ee, Pe) {
-         const [Ne, qe] = (0, Me.useState)(ee), ye = Ne >= Pe;
-         return ye && Ne !== 1 / 0 && qe(1 / 0), (0, Me.useLayoutEffect)((() => {
-           if (ye) return;
-           let ee = !0;
-           return (0, he.f)().then((() => {
-             ee && qe((ee => ee + 1))
- ... (77 more removed lines; see GitHub link above)
+       const mE = [];
+       for (const [XE, uE] of Object.entries(EE)) Array.isArray(uE) ? uE.forEach((EE => {
+         mE.push(encodeURIComponent(XE) + "=" + encodeURIComponent(EE))
+       })) : mE.push(encodeURIComponent(XE) + "=" + encodeURIComponent(uE));
+       return mE.length ? "&" + mE.join("&") : ""
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1441-L1444` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L312-L318) · [Before (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1441-L1444)

```diff
-       return void 0 === (null === ee || void 0 === ee ? void 0 : ee.page) ? null : {
-         page: ee.page,
-         seq: ee.seq
-       }
+       const mE = {};
+       return EE.replace(/^\?/, "").split("&").forEach((EE => {
+         if (EE) {
+           const [XE, uE] = EE.split("=");
+           mE[decodeURIComponent(XE)] = decodeURIComponent(uE)
+         }
+       })), mE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1448-L1473` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L322-L325) · [Before (L1448-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1448-L1473)

```diff
-       let {
-         leaderboard: Pe
-       } = ee;
-       const Ne = (0, le.b)(),
-         se = (0, te.i)((0, ye.c)()),
-         Qe = (0, Ye.o)(),
-         [xe, Re] = (0, Me.useState)((() => SP(Qe))),
-         [Le, me] = (0, Me.useState)(null);
-       return (0, Me.useEffect)((() => {
-         null === Qe && (0, qe.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, Me.useEffect)((() => {
-         null !== Qe && (Re((ee => (null === ee || void 0 === ee ? void 0 : ee.seq) === Qe.seq ? ee : SP(Qe))), void 0 !== Qe.focusName && "players" === Qe.page ? me({
-           name: Qe.focusName,
- ... (10 more removed lines; see GitHub link above)
+       const mE = EE.indexOf("?");
+       if (!mE) return "";
+       const XE = EE.indexOf("#", mE);
+       return EE.substring(mE, XE > 0 ? XE : void 0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1487-L1510` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L328-L330) · [Before (L1487-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1487-L1510)

```diff
-     function le(ee) {
-       const Pe = ++te;
-       return new Promise((Ne => {
-         const te = Pe => {
-             le(), clearTimeout(se), !1 === (null === Pe || void 0 === Pe ? void 0 : Pe.ok) && (0, Me.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ee.type
-             }), Ne(Pe)
-           },
-           le = qe.b.subscribe("lobbyManage", (ee => {
-             const Ne = function(ee, Pe) {
-               var Ne;
-               return null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Pe))) && void 0 !== Ne ? Ne : null
-             }(ee, Pe);
-             null !== Ne && te(Ne)
-           })),
- ... (8 more removed lines; see GitHub link above)
+     function RE(EE, mE) {
+       const XE = new BE(EE, mE);
+       return XE.subscribe.bind(XE)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1516-L1518` → after: `L333-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L333-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L333-L338) · [Before (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1516-L1518)

```diff
-       constructor(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le;
-         this.onChange = ee, this.sendAction = Pe, this.pending = new Map, this.statuses = new Map
+       constructor(EE, mE) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = mE, this.task.then((() => {
+           EE(this)
+         })).catch((EE => {
+           this.error(EE)
+         }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1520-L1536` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L340-L342) · [Before (L1520-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1520-L1536)

```diff
-       send(ee, Pe, Ne) {
-         var Me;
-         return this.statuses.delete(Pe), this.pending.set(Pe, (null !== (Me = this.pending.get(Pe)) && void 0 !== Me ? Me : 0) + 1), this.sendAction(ee).then((ee => {
-           var Me;
-           const qe = null !== ee && void 0 !== ee ? ee : {
-               requestId: -1,
-               ok: !1,
-               message: se
-             },
-             ye = (null !== (Me = this.pending.get(Pe)) && void 0 !== Me ? Me : 1) - 1;
-           ye > 0 ? this.pending.set(Pe, ye) : this.pending.delete(Pe);
-           const Ye = !qe.ok || qe.message.length > 0 ? qe.message : null === Ne ? null : [Ne];
-           return null !== Ye && this.statuses.set(Pe, {
-             ok: qe.ok,
-             text: Ye,
-             until: Date.now() + 4e3
- ... (1 more removed lines; see GitHub link above)
+       next(EE) {
+         this.forEachObserver((mE => {
+           mE.next(EE)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1539-L1543` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L345-L348) · [Before (L1539-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1539-L1543)

```diff
-       show(ee, Pe) {
-         this.statuses.set(ee, {
-           ...Pe,
-           until: Date.now() + 4e3
-         }), this.onChange()
+       error(EE) {
+         this.forEachObserver((mE => {
+           mE.error(EE)
+         })), this.close(EE)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1545-L1546` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L350-L353) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1545-L1546)

```diff
-       expire(ee) {
-         for (const [Pe, Ne] of this.statuses) Ne.until <= ee && this.statuses.delete(Pe)
+       complete() {
+         this.forEachObserver((EE => {
+           EE.complete()
+         })), this.close()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1548-L1554` → after: `L355-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L355-L373) · [Before (L1548-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1548-L1554)

```diff
-       nextDeadline() {
-         let ee = null;
-         for (const Ne of this.statuses.values()) {
-           var Pe;
-           ee = Math.min(null !== (Pe = ee) && void 0 !== Pe ? Pe : 1 / 0, Ne.until)
-         }
-         return ee
+       subscribe(EE, mE, XE) {
+         let uE;
+         if (void 0 === EE && void 0 === mE && void 0 === XE) throw new Error("Missing Observer.");
+         uE = function(EE, mE) {
+           if ("object" !== typeof EE || null === EE) return !1;
+           for (const XE of mE)
+             if (XE in EE && "function" === typeof EE[XE]) return !0;
+           return !1
+         }(EE, ["next", "error", "complete"]) ? EE : {
+           next: EE,
+           error: mE,
+           complete: XE
+         }, void 0 === uE.next && (uE.next = fE), void 0 === uE.error && (uE.error = fE), void 0 === uE.complete && (uE.complete = fE);
+         const OE = this.unsubscribeOne.bind(this, this.observers.length);
+         return this.finalized && this.task.then((() => {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1556-L1561` → after: `L375-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L375-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L375-L389) · [Before (L1556-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1556-L1561)

```diff
-       statusOf(ee, Pe) {
-         const Ne = this.statuses.get(ee);
-         return !Ne || Ne.until <= Pe ? null : {
-           ok: Ne.ok,
-           text: Ne.text
-         }
+       unsubscribeOne(EE) {
+         void 0 !== this.observers && void 0 !== this.observers[EE] && (delete this.observers[EE], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(EE) {
+         if (!this.finalized)
+           for (let mE = 0; mE < this.observers.length; mE++) this.sendOne(mE, EE)
+       }
+       sendOne(EE, mE) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[EE]) try {
+             mE(this.observers[EE])
+           } catch (XE) {
+             "undefined" !== typeof console && console.error && console.error(XE)
+           }
+         }))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1563-L1564` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L391-L394) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1563-L1564)

```diff
-       isPending(ee) {
-         return this.pending.has(ee)
+       close(EE) {
+         this.finalized || (this.finalized = !0, void 0 !== EE && (this.finalError = EE), this.task.then((() => {
+           this.observers = void 0, this.onNoObservers = void 0
+         })))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1568` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L415) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1568)

```diff
-   41849: (ee, Pe, Ne) => {
+   43489: (EE, mE, XE) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1573` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L422) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1573)

```diff
-       m: () => se,
+       o: () => Em,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1575-L1576` → after: `L424-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L424-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L424-L434) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1575-L1576)

```diff
-       q: () => Me,
-       s: () => ye
+       t: () => mm,
+       w: () => pm,
+       y: () => Om,
+       B: () => lm,
+       D: () => em,
+       K: () => Lm,
+       G: () => Mm,
+       M: () => cm,
+       Q: () => Pm,
+       S: () => Am,
+       W: () => om
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1578` → after: `L436-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L436-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L436-L456) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1578)

```diff
-     const Me = 2;
+     var uE = XE(43493),
+       OE = XE(43501),
+       pE = XE(43498);
+     let lE, UE;
+     const DE = new WeakMap,
+       qE = new WeakMap,
+       CE = new WeakMap,
+       IE = new WeakMap,
+       cE = new WeakMap;
+     let LE = {
+       get(EE, mE, XE) {
+         if (EE instanceof IDBTransaction) {
+           if ("done" === mE) return qE.get(EE);
+           if ("objectStoreNames" === mE) return EE.objectStoreNames || CE.get(EE);
+           if ("store" === mE) return XE.objectStoreNames[1] ? void 0 : XE.objectStore(XE.objectStoreNames[0])
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1580-L1584` → after: `L458-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L458-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L458-L469) · [Before (L1580-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1580-L1584)

```diff
-     function qe(ee, Pe, Ne) {
-       const Me = ee.filter((ee => ee.name !== Pe)),
-         qe = Me.filter((ee => "none" === ee.role)).sort(((ee, Pe) => Pe.at - ee.at)),
-         ye = Me.filter((ee => "none" !== ee.role)).sort(((ee, Pe) => Ne.indexOf(ee.role) - Ne.indexOf(Pe.role) || Pe.at - ee.at));
-       return [...ee.some((ee => ee.name === Pe)) && null !== Pe ? [Pe] : [], ...[...qe, ...ye].map((ee => ee.name))]
+     function ME(EE) {
+       return EE !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (UE || (UE = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(EE) ? function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return EE.apply(PE(this), XE), AE(DE.get(this))
+       } : function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return AE(EE.apply(PE(this), XE))
+       } : function(mE) {
+         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
+         const pE = EE.call(PE(this), mE, ...uE);
+         return CE.set(pE, mE.sort ? mE.sort() : [mE]), AE(pE)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1587-L1594` → after: `L472-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L472-L489) · [Before (L1587-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1587-L1594)

```diff
-     function ye(ee, Pe) {
-       const Ne = ee.banned.map((ee => ee.name)),
-         Me = new Set(Ne);
-       return {
-         here: qe(ee.here, Pe, ee.roles.map((ee => ee.role))),
-         away: ee.away.filter((ee => !Me.has(ee.name))).map((ee => ee.name)),
-         banned: Ne
-       }
+     function eE(EE) {
+       return "function" === typeof EE ? ME(EE) : (EE instanceof IDBTransaction && function(EE) {
+         if (qE.has(EE)) return;
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("complete", OE), EE.removeEventListener("error", pE), EE.removeEventListener("abort", pE)
+             },
+             OE = () => {
+               mE(), uE()
+             },
+             pE = () => {
+               XE(EE.error || new DOMException("AbortError", "AbortError")), uE()
+             };
+           EE.addEventListener("complete", OE), EE.addEventListener("error", pE), EE.addEventListener("abort", pE)
+         }));
+         qE.set(EE, mE)
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1597-L1609` → after: `L492-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L492-L512) · [Before (L1597-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1597-L1609)

```diff
-     function Ye(ee, Pe, Ne) {
-       const Me = new Set([...ee.here, ...ee.away, ...ee.banned]),
-         qe = ye(Pe, Ne),
-         Ye = Pe => {
-           const Ne = qe[Pe].filter((ee => !Me.has(ee)));
-           for (const ee of Ne) Me.add(ee);
-           return [...ee[Pe], ...Ne]
-         };
-       return {
-         here: Ye("here"),
-         away: Ye("away"),
-         banned: Ye("banned")
-       }
+     function AE(EE) {
+       if (EE instanceof IDBRequest) return function(EE) {
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("success", OE), EE.removeEventListener("error", pE)
+             },
+             OE = () => {
+               mE(AE(EE.result)), uE()
+             },
+             pE = () => {
+               XE(EE.error), uE()
+             };
+           EE.addEventListener("success", OE), EE.addEventListener("error", pE)
+         }));
+         return mE.then((mE => {
+           mE instanceof IDBCursor && DE.set(mE, EE)
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1613-L1621` → after: `L520-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L520-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L520-L530) · [Before (L1613-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1613-L1621)

```diff
-       const Ne = ee.here.find((ee => ee.name === Pe));
-       if (Ne) return {
-         section: "here",
-         player: Ne
-       };
-       const Me = ee.banned.find((ee => ee.name === Pe));
-       if (Me) return {
-         section: "banned",
-         bannedAt: Me.at
+       if (!(EE instanceof IDBDatabase) || mE in EE || "string" !== typeof mE) return;
+       if (TE.get(mE)) return TE.get(mE);
+       const XE = mE.replace(/FromIndex$/, ""),
+         uE = mE !== XE,
+         OE = JE.includes(XE);
+       if (!(XE in (uE ? IDBIndex : IDBObjectStore).prototype) || !OE && !oE.includes(XE)) return;
+       const pE = async function(EE) {
+         const mE = this.transaction(EE, OE ? "readwrite" : "readonly");
+         let pE = mE.store;
+         for (var lE = arguments.length, UE = new Array(lE > 1 ? lE - 1 : 0), DE = 1; DE < lE; DE++) UE[DE - 1] = arguments[DE];
+         return uE && (pE = pE.index(UE.shift())), (await Promise.all([pE[XE](...UE), OE && mE.done]))[0]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1623-L1628` → after: `L532-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L532-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L532-L553) · [Before (L1623-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1623-L1628)

```diff
-       const qe = ee.away.find((ee => ee.name === Pe));
-       return qe ? {
-         section: "away",
-         player: qe
-       } : {
-         section: "gone"
+       return TE.set(mE, pE), pE
+     }
+     LE = (EE => ({
+       ...EE,
+       get: (mE, XE, uE) => yE(mE, XE) || EE.get(mE, XE, uE),
+       has: (mE, XE) => !!yE(mE, XE) || EE.has(mE, XE)
+     }))(LE);
+     class bE {
+       constructor(EE) {
+         this.container = EE
+       }
+       getPlatformInfoString() {
+         return this.container.getProviders().map((EE => {
+           if (function(EE) {
+               const mE = EE.getComponent();
+               return "VERSION" === (null === mE || void 0 === mE ? void 0 : mE.type)
+ ... (6 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1631-L1638` → after: `L556-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L556-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L556-L613) · [Before (L1631-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1631-L1638)

```diff
-     const le = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const HE = "@firebase/app",
+       hE = "0.9.13",
+       jE = new OE.d("@firebase/app"),
+       zE = "@firebase/app-compat",
+       QE = "@firebase/analytics-compat",
+       SE = "@firebase/analytics",
+       iE = "@firebase/app-check-compat",
+       sE = "@firebase/app-check",
+       RE = "@firebase/auth",
+       BE = "@firebase/auth-compat",
+       fE = "@firebase/database",
+       KE = "@firebase/database-compat",
+       gE = "@firebase/functions",
+       WE = "@firebase/functions-compat",
+       xE = "@firebase/installations",
+       NE = "@firebase/installations-compat",
+ ... (42 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1640-L1642` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L615-L620) · [Before (L1640-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1640-L1642)

```diff
-     function se(ee) {
-       const Pe = ee.can.roles.filter((Pe => "none" !== Pe || "none" !== ee.role));
-       return Pe.some((Pe => Pe !== ee.role)) ? Pe : []
+     function Xm(EE, mE) {
+       try {
+         EE.container.kXE(mE)
+       } catch (XE) {
+         jE.debug(`Component ${mE.name} failed to register with FirebaseApp ${EE.name}`, XE)
+       }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1646-L1661` → after: `L624-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L624-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L624-L632) · [Before (L1646-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1646-L1661)

```diff
-       if ("banned" === ee.section) return {
-         ...le,
-         unban: !0
-       };
-       if ("gone" === ee.section) return le;
-       const {
-         player: Ne
-       } = ee, Me = "here" === ee.section, qe = se(Ne), ye = Me && Pe && null !== Ne.gamemode && Ne.can.gamemode;
-       return {
-         gamemode: ye,
-         roles: qe,
-         fixedRole: 0 !== qe.length || "none" === Ne.role && !ye ? null : Ne.role,
-         kick: Me && Ne.can.kick,
-         ban: Ne.can.ban,
-         unban: !1
-       }
+       EE.container.addOrOverwriteComponent(mE)
+     }
+ 
+     function Om(EE) {
+       const mE = EE.name;
+       if (mm.has(mE)) return jE.debug(`There were multiple attempts to register component ${mE}.`), !1;
+       mm.set(mE, EE);
+       for (const XE of Em.values()) Xm(XE, EE);
+       return !0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1665` → after: `L636-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L636-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L636-L639) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1665)

```diff
-       return ee.here.filter((ee => ee.name !== Pe && "none" === ee.role && ee.can.kick)).length
+       const XE = EE.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return XE && XE.triggerHeartbeat(), EE.container.getProvider(mE)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1677-L1701` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L642-L644) · [Before (L1677-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1677-L1701)

```diff
-     function Ye() {
-       const ee = (0, qe.j)("lobbyManage"),
-         [Pe, Ne] = (0, Me.useReducer)((ee => ee + 1), 0),
-         [Ye] = (0, Me.useState)((() => new ye.c(Ne)));
-       return (0, Me.useEffect)((() => {
-         const ee = Ye.nextDeadline();
-         if (null === ee) return;
-         const Pe = setTimeout((() => {
-           Ye.expire(Date.now()), Ne()
-         }), Math.max(0, ee - Date.now()));
-         return () => {
-           clearTimeout(Pe)
-         }
-       })), (0, Me.useMemo)((() => null === ee ? null : {
-         state: ee,
-         send: (ee, Pe, Me) => {
- ... (9 more removed lines; see GitHub link above)
+     function lm(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aE;
+       pm(EE, mE).clearInstance(XE)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1705-L1715` → after: `L648-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L648-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L648-L695) · [Before (L1705-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1705-L1715)

```diff
-       const [ee, Pe] = (0, Me.useState)(new Map);
-       return {
-         get: Pe => ee.get(Pe),
-         hold: (0, Me.useCallback)(((ee, Ne, Me) => {
-           Pe((Pe => new Map(Pe).set(ee, Ne))), Me.then((() => {
-             Pe((Pe => {
-               const Ne = new Map(Pe);
-               return Ne.delete(ee), Ne
-             }))
-           }))
-         }), [])
+       mm.clear()
+     }
+     const Dm = {
+         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
+         "bad-app-name": "Illegal App name: '{$appName}",
+         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
+         "app-deleted": "Firebase App named '{$appName}' already deleted",
+         "no-options": "Need to provide options, when not being deployed to hosting via source.",
+         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
+         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
+         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
+       },
+       qm = new pE.h("app", "Firebase", Dm);
+ ... (32 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1718-L1723` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L698) · [Before (L1718-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1718-L1723)

```diff
-   },
-   44522: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => qe
-     });
-     var Me = Ne(64);
+     const Im = "9.23.0";
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1726-L1811` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L701-L705) · [Before (L1726-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1726-L1811)

```diff
-       let {
-         pages: Pe,
-         bodyRef: Ne,
-         innerRef: qe,
-         tabsRef: ye,
-         mountedCount: Ye,
-         lastMounted: te,
-         placeFocused: le
-       } = ee;
-       const se = (0, Me.useRef)(new Map),
-         [Qe, xe] = (0, Me.useState)(null),
-         Re = (0, Me.useRef)(Qe),
-         Le = (0, Me.useRef)(0),
-         [me, he] = (0, Me.useState)(Pe[0]),
-         ue = null !== Qe && void 0 !== Qe ? Qe : Pe.includes(me) ? me : Pe[0],
-         He = (0, Me.useRef)(le);
- ... (70 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         XE = EE;
+       if ("object" !== typeof mE) {
+         mE = {
+           name: mE
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1829-L1887` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L730-L737) · [Before (L1829-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1829-L1887)

```diff
-     function xe(ee) {
-       let {
-         label: Pe,
-         icon: Ne,
-         placeholder: qe,
-         onSubmit: xe
-       } = ee;
-       const Re = (0, Me.useRef)(null),
-         [Le, me] = (0, Me.useState)(""),
-         [he, ue] = (0, Me.useState)("Enter"),
-         [He, Xe] = (0, Me.useState)(null);
-       (0, Me.useEffect)((() => {
-         if ("Success" !== he && "Error" !== he) return;
-         const ee = setTimeout((() => {
-           "Success" === he && Re.current && (Re.current.value = "", me("")), ue("Enter")
-         }), "Success" === he ? 1e3 : 4e3);
- ... (43 more removed lines; see GitHub link above)
+     function Lm() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aE;
+       const mE = Em.get(EE);
+       if (!mE && EE === aE && (0, pE.G)()) return cm();
+       if (!mE) throw qm.create("no-app", {
+         appName: EE
+       });
+       return mE
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1908-L1959` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L740-L741) · [Before (L1908-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1908-L1959)

```diff
-     function xe(ee) {
-       let {
-         visibility: Pe,
-         onPick: Ne
-       } = ee;
-       const {
-         t: qe
-       } = (0, Ye.D)(), xe = (0, Me.useRef)([]);
-       return (0, le.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": qe("worldSocial:whoCanJoin"),
-         children: Qe.map(((ee, Me) => {
-           const Ye = ee === Pe;
-           return (0, le.jsxs)("button", {
-             ref: ee => {
- ... (36 more removed lines; see GitHub link above)
+     function Mm() {
+       return Array.from(Em.values())
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1961-L2008` → after: `L743-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L743-L745) · [Before (L1961-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L1961-L2008)

```diff
-   },
-   42104: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te
-     });
-     var Me = Ne(1535),
-       qe = Ne(5388),
-       ye = Ne(6840),
-       Ye = Ne(1411);
- 
-     function te(ee) {
-       let {
-         tR: Pe,
-         children: Ne,
-         ...te
-       } = ee;
- ... (32 more removed lines; see GitHub link above)
+     async function em(EE) {
+       const mE = EE.name;
+       Em.has(mE) && (Em.delete(mE), await Promise.all(EE.container.getProviders().map((EE => EE.delete()))), EE.isDeleted = !0)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2029-L2097` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L748-L761) · [Before (L2029-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2029-L2097)

```diff
-     function ue(ee) {
-       let {
-         worldCode: Pe,
-         message: Ne,
-         discordInvite: ue
-       } = ee;
-       const {
-         t: He
-       } = (0, qe.D)(), {
-         isTouchScreen: Xe
-       } = (0, te.m)(["isTouchScreen"]), de = Ye.featureFlags.canUseInviteLinks || (0, se.b)(), Ve = (0, xe.i)(de && null === Ne), [Fe, Se] = (0, se.k)(), Ze = (0, Me.useRef)(null);
-       if (null !== Ne) return (0, he.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, he.jsx)(Le.b, {
-           name: "lock"
-         }), (0, he.jsx)("span", {
- ... (53 more removed lines; see GitHub link above)
+     function Am(EE, mE, XE) {
+       var OE;
+       let pE = null !== (OE = tE[EE]) && void 0 !== OE ? OE : EE;
+       XE && (pE += `-${XE}`);
+       const lE = pE.match(/\s|\//),
+         UE = mE.match(/\s|\//);
+       if (lE || UE) {
+         const EE = [`Unable to register library "${pE}" with version "${mE}":`];
+         return lE && EE.push(`library name "${pE}" contains illegal characters (whitespace or "/")`), lE && UE && EE.push("and"), UE && EE.push(`version name "${mE}" contains illegal characters (whitespace or "/")`), void jE.warn(EE.join(" "))
+       }
+       Om(new uE.e(`${pE}-version`, (() => ({
+         library: pE,
+         version: mE
+       })), "VERSION"))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2116-L2126` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L765-L766) · [Before (L2116-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2116-L2126)

```diff
-       var Ne;
-       return {
-         isError: !1,
-         name: ee,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Pe && void 0 !== Pe ? Pe : {},
-         nameColour: null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.nameColour) && void 0 !== Ne ? Ne : Me.c,
-         location: {
-           status: "offline"
-         }
-       }
+       if (null !== EE && "function" !== typeof EE) throw qm.create("invalid-log-argument");
+       (0, OE.l)(EE, mE)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2130-L2172` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L770) · [Before (L2130-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2130-L2172)

```diff
-       let {
-         player: Pe,
-         isFriend: Ne = !1,
-         status: Me,
-         showLocation: le = void 0 === Me,
-         tR: xe,
-         onSendFriendRequest: Re,
-         actions: Le,
-         zIndex: me
-       } = ee;
-       const {
-         t: he
-       } = (0, qe.D)();
-       let ue = Me;
-       null !== xe && void 0 !== xe && xe.on && (ue = (0, Qe.jsxs)(Qe.Fragment, {
-         children: [null !== Me && void 0 !== Me ? Me : (0, Qe.jsx)(te.b, {
- ... (27 more removed lines; see GitHub link above)
+       (0, OE.h)(EE)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2175-L2199` → after: `L775-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L775-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L775-L796) · [Before (L2175-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2175-L2199)

```diff
-     function Le(ee) {
-       let {
-         row: Pe,
-         tR: Ne,
-         canInvite: Me,
-         invited: ye,
-         onInvite: Ye,
-         zIndex: te
-       } = ee;
-       const {
-         t: se
-       } = (0, qe.D)(), xe = "online" === Pe.place ? le.e : le.i;
-       return (0, Qe.jsx)(Re, {
-         player: Pe.friend,
-         isFriend: !0,
-         status: "here" === Pe.place ? se("worldSocial:inThisWorld") : void 0,
- ... (9 more removed lines; see GitHub link above)
+     function ym() {
+       return Tm || (Tm = function(EE, mE) {
+         let {
+           blocked: XE,
+           upgrade: uE,
+           blocking: OE,
+           terminated: pE
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const lE = indexedDB.open(EE, mE),
+           UE = AE(lE);
+         return uE && lE.addEventListener("upgradeneeded", (EE => {
+           uE(AE(lE.result), EE.oldVersion, EE.newVersion, AE(lE.transaction), EE)
+         })), XE && lE.addEventListener("blocked", (EE => XE(EE.oldVersion, EE.newVersion, EE))), UE.then((EE => {
+           pE && EE.addEventListener("close", (() => pE())), OE && EE.addEventListener("versionchange", (EE => OE(EE.oldVersion, EE.newVersion, EE)))
+         })).catch((() => {})), UE
+       }("firebase-heartbeat-database", 1, {
+ ... (6 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2201` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L798) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2201)

```diff
-       })
+       }))), Tm
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2203-L2222` → after: `L800-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L800-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L800-L813) · [Before (L2203-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2203-L2222)

```diff
-   },
-   42072: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => le,
-       h: () => Ye,
-       k: () => se
-     });
-     var Me = Ne(64),
-       qe = Ne(3112),
-       ye = Ne(2225);
- 
-     function Ye(ee) {
-       const Pe = {
-         lobbyName: ee,
-         answer: null,
-         response: qe.c.getSocialSettings(ee)
- ... (4 more removed lines; see GitHub link above)
+     async function bm(EE, mE) {
+       try {
+         const XE = (await ym()).transaction(Jm, "readwrite"),
+           uE = XE.objectStore(Jm);
+         await uE.put(mE, Hm(EE)), await XE.done
+       } catch (XE) {
+         if (XE instanceof pE.i) jE.warn(XE.message);
+         else {
+           const EE = qm.create("idb-set", {
+             originalErrorMessage: null === XE || void 0 === XE ? void 0 : XE.message
+           });
+           jE.warn(EE.message)
+         }
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2227` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L817) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2227)

```diff
-       te.set(ee.lobbyName, ee)
+       return `${EE.name}!${EE.options.appId}`
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2229-L2284` → after: `L819-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L819-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L819-L858) · [Before (L2229-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2229-L2284)

```diff
- 
-     function se(ee) {
-       const [Pe] = (0, Me.useState)((() => function(ee) {
-         var Pe;
-         const Ne = null !== (Pe = te.get(ee)) && void 0 !== Pe ? Pe : null;
-         return null !== Ne && void 0 !== Ne && Ne.answer && "error" in Ne.answer ? null : Ne
-       }(ee))), [Ne, Ye] = (0, Me.useState)((() => null !== Pe && void 0 !== Pe && Pe.answer && "settings" in Pe.answer ? Pe.answer.settings : null)), [le, se] = (0, Me.useState)(!0), [Qe, xe] = (0, Me.useState)(null !== Ne), Re = (0, Me.useRef)(Ne);
-       Re.current = Ne;
-       const Le = (0, Me.useRef)(0),
-         me = (0, Me.useRef)(0),
-         he = (0, Me.useRef)(!1),
-         ue = (0, Me.useRef)(!0),
-         He = (0, Me.useCallback)((async Pe => {
-           const Ne = ++Le.current,
-             Me = await (null !== Pe && void 0 !== Pe ? Pe : qe.c.getSocialSettings(ee));
-           ue.current && Ne === Le.current && (xe(!0), se(!1), "error" in Me || Ye(Me.settings))
- ... (40 more removed lines; see GitHub link above)
+     class hm {
+       constructor(EE) {
+         this.container = EE, this._heartbeatsCache = null;
+         const mE = this.container.getProvider("app").getImmediate();
+         this.Nk = new zm(mE), this._heartbeatsCachePromise = this.Nk.read().then((EE => (this._heartbeatsCache = EE, EE)))
+       }
+       async triggerHeartbeat() {
+         const EE = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           mE = jm();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== mE && !this._heartbeatsCache.heartbeats.some((EE => EE.date === mE))) return this._heartbeatsCache.heartbeats.push({
+           date: mE,
+           agent: EE
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((EE => {
+           const mE = new Date(EE.date).valueOf();
+           return Date.now() - mE <= 2592e6
+         })), this.Nk.overwrite(this._heartbeatsCache)
+ ... (24 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2286-L2290` → after: `L860-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L860-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L860-L871) · [Before (L2286-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2286-L2290)

```diff
-             });
-           if (me.current > 0) return se;
-           const Qe = he.current;
-           return he.current = !1, !Qe && "settings" in le ? Ve(le.settings) : (Qe || Ve(te), He()), se
-         }
+               uE = uE.slice(1)
+             }
+             return {
+               heartbeatsToSend: XE,
+               unsentEntries: uE
+             }
+           }(this._heartbeatsCache.heartbeats),
+           uE = (0, pE.s)(JSON.stringify({
+             version: 2,
+             heartbeats: mE
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = EE, XE.length > 0 ? (this._heartbeatsCache.heartbeats = XE, await this.Nk.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Nk.overwrite(this._heartbeatsCache)), uE
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2319-L2323` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L875-L876) · [Before (L2319-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2319-L2323)

```diff
-     function ye(ee, Pe, Ne) {
-       const qe = [],
-         ye = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
-       for (const Ye of [...ye, ...Pe]) Me(qe, Ye) || Me(Ne, Ye) || qe.push(Ye);
-       return qe
+     function jm() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2325-L2327` → after: `L878-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L878-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L878-L927) · [Before (L2325-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2325-L2327)

```diff
- 
-     function Ye(ee, Pe) {
-       return null === ee || void 0 === ee || !ee.canManage || Me(ee.whitelist, Pe) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
+     class zm {
+       constructor(EE) {
+         this.app = EE, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, pE._)() && (0, pE.lb)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(EE) {
+             try {
+               const mE = await ym();
+               return await mE.transaction(Jm).objectStore(Jm).get(Hm(EE))
+             } catch (mE) {
+               if (mE instanceof pE.i) jE.warn(mE.message);
+               else {
+ ... (34 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2331-L2335` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L931-L934) · [Before (L2331-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2331-L2335)

```diff
-       if (null === ee) return !0;
-       const {
-         visibility: Pe
-       } = ee;
-       return "public" === Pe || "unlisted" === Pe || "whitelist" === Pe && ee.canManage
+       return (0, pE.s)(JSON.stringify({
+         version: 2,
+         heartbeats: EE
+       })).length
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2337-L2343` → after: `L936-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L936-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L936-L1019) · [Before (L2337-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2337-L2343)

```diff
- 
-     function le(ee, Pe, Ne) {
-       if (Ne) {
-         const Ne = Pe.filter((Pe => !Me(ee.whitelist, Pe)));
-         return {
-           ...ee,
-           whitelist: [...ee.whitelist, ...Ne]
+     var Sm;
+     Sm = "", Om(new uE.e("platform-logger", (EE => new bE(EE)), "PRIVATE")), Om(new uE.e("heartbeat", (EE => new hm(EE)), "PRIVATE")), Am(HE, hE, Sm), Am(HE, hE, "esm2017"), Am("fire-js", "")
+   },
+   43493: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE,
+       e: () => OE
+     });
+     var uE = XE(43498);
+     class OE {
+       constructor(EE, mE, XE) {
+         this.name = EE, this.instanceFactory = mE, this.type = XE, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(EE) {
+         return this.instantiationMode = EE, this
+       }
+ ... (68 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2346-L2348` → after: `L1022-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1022-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L1022-L1093) · [Before (L2346-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2346-L2348)

```diff
-       return {
-         ...ee,
-         whitelist: ee.whitelist.filter((ee => !Me(Pe, ee)))
+       clearInstance() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE;
+         this.instancesDeferred.delete(EE), this.instancesOptions.delete(EE), this.instances.delete(EE)
+       }
+       async delete() {
+         const EE = Array.from(this.instances.values());
+         await Promise.all([...EE.filter((EE => "INTERNAL" in EE)).map((EE => EE.INTERNAL.delete())), ...EE.filter((EE => "_delete" in EE)).map((EE => EE._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE;
+         return this.instances.has(EE)
+       }
+       getOptions() {
+ ... (56 more added lines; see GitHub link above)
```
