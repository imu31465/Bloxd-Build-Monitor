# Changed — Bundle Modifications Report (Part 009 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `9 / 134` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2895 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1173. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14192-L14197` → after: `L14192-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14192-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14192-L14197) · [Before (L14192-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14192-L14197)

```diff
-             dailyPlays: Ik,
-             weeklyPlayers: null === ek || ek.rankingWindow.days !== Vg ? null : ek.rankingWindow.uniquePlayers,
-             sessions: null === gk || null === lk ? null : {
-               days: gk.days,
-               percents: lk.points.map((kk => kk.percent)),
-               typicalPercents: null !== (dk = null === (Zk = kk.baseline) || void 0 === Zk ? void 0 : Zk.dropoffCurve.survivalPercents.map((kk => kk.p50))) && void 0 !== dk ? dk : []
+             dailyPlays: fF,
+             weeklyPlayers: null === JF || JF.rankingWindow.days !== hb ? null : JF.rankingWindow.uniquePlayers,
+             sessions: null === bF || null === vF ? null : {
+               days: bF.days,
+               percents: vF.points.map((FF => FF.percent)),
+               typicalPercents: null !== (HF = null === (NF = FF.baseline) || void 0 === NF ? void 0 : NF.dropoffCurve.survivalPercents.map((FF => FF.p50))) && void 0 !== HF ? HF : []
```

#### 1174. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14199-L14201` → after: `L14199-L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14199-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14199-L14201) · [Before (L14199-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14199-L14201)

```diff
-             averageSessionMinutes: null === Lk ? null : {
-               now: Lk / 6e4,
-               typical: null === Uk ? null : Uk.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === qF ? null : {
+               now: qF / 6e4,
+               typical: null === eF ? null : eF.sessionMs.p50 / 6e4
```

#### 1175. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14203-L14206` → after: `L14203-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14203-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14203-L14206) · [Before (L14203-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14203-L14206)

```diff
-             sessionsPerPlayer: null === ik || null === ek ? null : {
-               now: ik,
-               typical: null !== (jk = null === Uk || void 0 === Uk ? void 0 : Uk.sessionsPerPlayer.p50) && void 0 !== jk ? jk : null,
-               days: ek.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === gF || null === JF ? null : {
+               now: gF,
+               typical: null !== (rF = null === eF || void 0 === eF ? void 0 : eF.sessionsPerPlayer.p50) && void 0 !== rF ? rF : null,
+               days: JF.sessionsPerPlayerWindowDays
```

#### 1176. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14208-L14210` → after: `L14208-L14210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14208-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14208-L14210) · [Before (L14208-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14208-L14210)

```diff
-             playsPerDay: null === Ik ? null : {
-               now: Ik,
-               typical: "playsFalling" === (null === pk || void 0 === pk ? void 0 : pk.kind) ? pk.previous : null !== (Mk = null === Uk || void 0 === Uk ? void 0 : Uk.dailyPlays.p50) && void 0 !== Mk ? Mk : null
+             playsPerDay: null === fF ? null : {
+               now: fF,
+               typical: "playsFalling" === (null === QF || void 0 === QF ? void 0 : QF.kind) ? QF.previous : null !== (AF = null === eF || void 0 === eF ? void 0 : eF.dailyPlays.p50) && void 0 !== AF ? AF : null
```

#### 1177. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14213-L14214` → after: `L14213-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14213-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14213-L14214) · [Before (L14213-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14213-L14214)

```diff
-               plays: Pk.flatMap((kk => null === kk.plays ? [] : [kk.plays])),
-               sessionMinutes: Pk.flatMap((kk => null === kk.avgSessionMs ? [] : [kk.avgSessionMs / 6e4]))
+               plays: RF.flatMap((FF => null === FF.plays ? [] : [FF.plays])),
+               sessionMinutes: RF.flatMap((FF => null === FF.avgSessionMs ? [] : [FF.avgSessionMs / 6e4]))
```

#### 1178. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14216-L14222` → after: `L14216-L14222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14216-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14216-L14222) · [Before (L14216-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14216-L14222)

```diff
-             flowSteps: qk,
-             progressSteps: Ck,
-             problem: Rk,
-             deaths: TM(kk),
-             heatmapEvents: kk.heatmaps.map((kk => ({
-               gameCategory: kk.gameCategoryId,
-               eventTypes: [...new Set(kk.events.map((kk => kk.eventType)))]
+             flowSteps: MF,
+             progressSteps: wF,
+             problem: aF,
+             deaths: gA(FF),
+             heatmapEvents: FF.heatmaps.map((FF => ({
+               gameCategory: FF.gameCategoryId,
+               eventTypes: [...new Set(FF.events.map((FF => FF.eventType)))]
```

#### 1179. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14224-L14225` → after: `L14224-L14225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14224-L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14224-L14225) · [Before (L14224-L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14224-L14225)

```diff
-             places: VU(kk),
-             loggedValues: Vc(kk)
+             places: he(FF),
+             loggedValues: sU(FF)
```

#### 1180. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14229-L14232` → after: `L14229-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14229-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14229-L14232) · [Before (L14229-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14229-L14232)

```diff
-         function fg(kk) {
-           return [...kk.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((kk => {
-             const mk = SG(kk[1]);
-             return null === mk ? [] : [mk.key]
+         function Sb(FF) {
+           return [...FF.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((FF => {
+             const LF = Xy(FF[1]);
+             return null === LF ? [] : [LF.key]
```

#### 1181. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14236-L14238` → after: `L14236-L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14236-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14236-L14238) · [Before (L14236-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14236-L14238)

```diff
-         function rg(kk) {
-           const mk = kk => kk.flatMap((kk => [kk.text, ...mk(kk.children)]));
-           return kk.blocks.flatMap((kk => "paragraph" === kk.kind ? [kk.text] : "list" === kk.kind ? mk(kk.items) : []))
+         function lb(FF) {
+           const LF = FF => FF.flatMap((FF => [FF.text, ...LF(FF.children)]));
+           return FF.blocks.flatMap((FF => "paragraph" === FF.kind ? [FF.text] : "list" === FF.kind ? LF(FF.items) : []))
```

#### 1182. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14241-L14243` → after: `L14241-L14243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14241-L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14241-L14243) · [Before (L14241-L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14241-L14243)

```diff
-         function sg(kk, mk) {
-           const Gk = (0, Bc.h)(mk.toLowerCase());
-           return (0, Nc.g)(kk.toLowerCase(), new RegExp(`${Gk}(?![\\w])`), (0, Nc.m)("\\w")).length > 0
+         function Ob(FF, LF) {
+           const yF = (0, zU.k)(LF.toLowerCase());
+           return (0, BU.f)(FF.toLowerCase(), new RegExp(`${yF}(?![\\w])`), (0, BU.m)("\\w")).length > 0
```

#### 1183. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14246-L14250` → after: `L14246-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14246-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14246-L14250) · [Before (L14246-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14246-L14250)

```diff
-         function kl(kk, mk, Gk) {
-           var Qk;
-           const hk = kk.filter((kk => sg(mk, kk.from) && sg(mk, kk.to))).sort(((kk, mk) => mk.fromPlayers - kk.fromPlayers)),
-             ck = null === Gk || "flowStep" !== Gk.kind && "progressStep" !== Gk.kind ? void 0 : kk.find((kk => kk.from === Gk.from && kk.to === Gk.to));
-           return void 0 === ck || 0 !== hk.length && !hk.includes(ck) ? null !== (Qk = hk[0]) && void 0 !== Qk ? Qk : null : ck
+         function jb(FF, LF, yF) {
+           var EF;
+           const VF = FF.filter((FF => Ob(LF, FF.from) && Ob(LF, FF.to))).sort(((FF, LF) => LF.fromPlayers - FF.fromPlayers)),
+             UF = null === yF || "flowStep" !== yF.kind && "progressStep" !== yF.kind ? void 0 : FF.find((FF => FF.from === yF.from && FF.to === yF.to));
+           return void 0 === UF || 0 !== VF.length && !VF.includes(UF) ? null !== (EF = VF[0]) && void 0 !== EF ? EF : null : UF
```

#### 1184. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14253-L14254` → after: `L14253-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14253-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14253-L14254) · [Before (L14253-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14253-L14254)

```diff
-         function ml(kk) {
-           return kk < 100 ? Math.max(10, 10 * Math.round(kk / 10)) : Number(kk.toPrecision(2))
+         function Yb(FF) {
+           return FF < 100 ? Math.max(10, 10 * Math.round(FF / 10)) : Number(FF.toPrecision(2))
```

#### 1185. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14257-L14258` → after: `L14257-L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14257-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14257-L14258) · [Before (L14257-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14257-L14258)

```diff
-         function Gl(kk) {
-           return kk < 1e3 ? Math.round(kk) : Number(kk.toPrecision(2))
+         function xb(FF) {
+           return FF < 1e3 ? Math.round(FF) : Number(FF.toPrecision(2))
```

#### 1186. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14261-L14263` → after: `L14261-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14261-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14261-L14263) · [Before (L14261-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14261-L14263)

```diff
-         function Ql(kk, mk) {
-           const Gk = Math.max(bg, null === mk ? 0 : (mk - kk) * tg);
-           return Math.min(99, Math.round(kk + Gk))
+         function Tb(FF, LF) {
+           const yF = Math.max(Db, null === LF ? 0 : (LF - FF) * Wb);
+           return Math.min(99, Math.round(FF + yF))
```

#### 1187. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14266-L14267` → after: `L14266-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14266-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14266-L14267) · [Before (L14266-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14266-L14267)

```diff
-         function hl(kk, mk, Gk) {
-           return kk + Math.max(kk * Bg, null === mk ? 0 : (mk - kk) * tg, Gk)
+         function ib(FF, LF, yF) {
+           return FF + Math.max(FF * Kb, null === LF ? 0 : (LF - FF) * Wb, yF)
```

#### 1188. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14269) · [Before (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14269)

```diff
-         const cl = {
+         const db = {
```

#### 1189. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14280-L14284` → after: `L14280-L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14280-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14280-L14284) · [Before (L14280-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14280-L14284)

```diff
-           xl = `(\\d{1,2}|${Object.keys(cl).join("|")})`,
-           Hl = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xl}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           Jl = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b|\\b${xl}[\\s-]*minute mark\\b`, "i"),
-           dl = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xl}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           Zl = [2, 5, 10, 20, 30];
+           Fv = `(\\d{1,2}|${Object.keys(db).join("|")})`,
+           Lv = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Fv}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           yv = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b|\\b${Fv}[\\s-]*minute mark\\b`, "i"),
+           Ev = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           Vv = [2, 5, 10, 20, 30];
```

#### 1190. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14286-L14288` → after: `L14286-L14288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14286-L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14286-L14288) · [Before (L14286-L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14286-L14288)

```diff
-         function jl(kk) {
-           var mk;
-           return null !== (mk = cl[kk.toLowerCase()]) && void 0 !== mk ? mk : Number(kk)
+         function Uv(FF) {
+           var LF;
+           return null !== (LF = db[FF.toLowerCase()]) && void 0 !== LF ? LF : Number(FF)
```

#### 1191. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14291-L14292` → after: `L14291-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14291-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14291-L14292) · [Before (L14291-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14291-L14292)

```diff
-         function Ml(kk, mk) {
-           return null === mk || mk * kk < Og ? null : {
+         function Zv(FF, LF) {
+           return null === LF || LF * FF < nb ? null : {
```

#### 1192. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14294-L14295` → after: `L14294-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14294-L14295) · [Before (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14294-L14295)

```diff
-             days: kk,
-             count: ml(mk * kk),
+             days: FF,
+             count: Yb(LF * FF),
```

#### 1193. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14300-L14303` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14300-L14303) · [Before (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14300-L14303)

```diff
-         function nl(kk) {
-           if (kk.length < Ag) return null;
-           const mk = kk.slice(1).reduce(((mk, Gk, Qk) => mk + (Gk - kk[Qk]) ** 2), 0) / (2 * (kk.length - 1)),
-             Gk = kk.slice(-Wg);
+         function pv(FF) {
+           if (FF.length < Bb) return null;
+           const LF = FF.slice(1).reduce(((LF, yF, EF) => LF + (yF - FF[EF]) ** 2), 0) / (2 * (FF.length - 1)),
+             yF = FF.slice(-mb);
```

#### 1194. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14305-L14307` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14305-L14307) · [Before (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14305-L14307)

```diff
-             low: Math.min(...Gk),
-             high: Math.max(...Gk),
-             averageMargin: yg * Math.sqrt(mk / Wg)
+             low: Math.min(...yF),
+             high: Math.max(...yF),
+             averageMargin: ob * Math.sqrt(LF / mb)
```

#### 1195. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14311-L14312` → after: `L14311-L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14311-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14311-L14312) · [Before (L14311-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14311-L14312)

```diff
-         function el(kk, mk) {
-           return null === kk || kk <= 0 || kk * Wg < Og ? null : null !== mk ? {
+         function uv(FF, LF) {
+           return null === FF || FF <= 0 || FF * mb < nb ? null : null !== LF ? {
```

#### 1196. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14314` → after: `L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14314) · [Before (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14314)

```diff
-             days: Wg,
+             days: mb,
```

#### 1197. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14316-L14317` → after: `L14316-L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14316-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14316-L14317) · [Before (L14316-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14316-L14317)

```diff
-               low: mk.low,
-               high: mk.high
+               low: LF.low,
+               high: LF.high
```

#### 1198. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14321) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14321)

```diff
-             days: Math.min(Wg, Math.max(Ng, Math.ceil(Og / kk))),
+             days: Math.min(mb, Math.max(cb, Math.ceil(nb / FF))),
```

#### 1199. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14326-L14336` → after: `L14326-L14336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14326-L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14326-L14336) · [Before (L14326-L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14326-L14336)

```diff
-         function Xl(kk, mk) {
-           var Gk, Qk;
-           const hk = (null !== kk && void 0 !== kk ? kk : "").split("\n").filter((kk => "" !== kk.trim())),
-             ck = 1 === hk.length ? (0, qd.f)(hk[0]) : null;
-           if (null === ck || null === mk) return null;
-           let xk = ck.path,
-             Hk = null !== (Gk = mk.get(xk)) && void 0 !== Gk ? Gk : null;
-           if (null === Hk && !xk.includes(".")) {
-             const kk = [...mk].filter((kk => {
-               let [mk] = kk;
-               return mk.endsWith(`.${ck.path}`)
+         function Hv(FF, LF) {
+           var yF, EF;
+           const VF = (null !== FF && void 0 !== FF ? FF : "").split("\n").filter((FF => "" !== FF.trim())),
+             UF = 1 === VF.length ? (0, QH.e)(VF[0]) : null;
+           if (null === UF || null === LF) return null;
+           let ZF = UF.path,
+             pF = null !== (yF = LF.get(ZF)) && void 0 !== yF ? yF : null;
+           if (null === pF && !ZF.includes(".")) {
+             const FF = [...LF].filter((FF => {
+               let [LF] = FF;
+               return LF.endsWith(`.${UF.path}`)
```

#### 1200. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14338` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14338) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14338)

```diff
-             xk = 1 === kk.length ? kk[0][0] : xk, Hk = 1 === kk.length ? kk[0][1] : null
+             ZF = 1 === FF.length ? FF[0][0] : ZF, pF = 1 === FF.length ? FF[0][1] : null
```

#### 1201. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14340-L14343` → after: `L14340-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14340-L14343) · [Before (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14340-L14343)

```diff
-           const Jk = null === Hk ? null : null === (Qk = (0, qd.f)(Hk)) || void 0 === Qk ? void 0 : Qk.value,
-             dk = kk => kk.replace(/\s+/g, "");
-           if (null === Hk || void 0 === Jk || null === Jk || dk(Jk) === dk(ck.value)) return null;
-           const Zk = xk.lastIndexOf(".");
+           const uF = null === pF ? null : null === (EF = (0, QH.e)(pF)) || void 0 === EF ? void 0 : EF.value,
+             HF = FF => FF.replace(/\s+/g, "");
+           if (null === pF || void 0 === uF || null === uF || HF(uF) === HF(UF.value)) return null;
+           const NF = ZF.lastIndexOf(".");
```

#### 1202. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14345-L14346` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14345-L14346) · [Before (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14345-L14346)

```diff
-             line: Hk,
-             inside: -1 === Zk ? null : xk.slice(0, Zk)
+             line: pF,
+             inside: -1 === NF ? null : ZF.slice(0, NF)
```

#### 1203. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14350-L14355` → after: `L14350-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14350-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14350-L14355) · [Before (L14350-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14350-L14355)

```diff
-         function Ul(kk) {
-           var mk, Gk;
-           const Qk = null === kk ? null : null !== (mk = null !== (Gk = (0, Nc.g)(kk, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Nc.m)("\\w.,"))[0]) && void 0 !== Gk ? Gk : (0, Nc.g)(kk, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === Qk ? null : {
-             now: Number(Qk[1].replace(/,/g, "")),
-             target: Number(Qk[2].replace(/,/g, ""))
+         function Nv(FF) {
+           var LF, yF;
+           const EF = null === FF ? null : null !== (LF = null !== (yF = (0, BU.f)(FF, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, BU.m)("\\w.,"))[0]) && void 0 !== yF ? yF : (0, BU.f)(FF, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === EF ? null : {
+             now: Number(EF[1].replace(/,/g, "")),
+             target: Number(EF[2].replace(/,/g, ""))
```

#### 1204. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14359-L14360` → after: `L14359-L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14359-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14359-L14360) · [Before (L14359-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14359-L14360)

```diff
-         function gl(kk) {
-           return "playersStillPlaying" === kk ? "sessionDropoff" : kk
+         function rv(FF) {
+           return "playersStillPlaying" === FF ? "sessionDropoff" : FF
```

#### 1205. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14363-L14365` → after: `L14363-L14365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14363-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14363-L14365) · [Before (L14363-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14363-L14365)

```diff
-         function ll(kk, mk, Gk, Qk) {
-           let hk = null;
-           if (null !== mk) hk = gl(mk.statKey) === gl(Gk) ? Ul(mk.change) : null;
+         function Av(FF, LF, yF, EF) {
+           let VF = null;
+           if (null !== LF) VF = rv(LF.statKey) === rv(yF) ? Nv(LF.change) : null;
```

#### 1206. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14367-L14387` → after: `L14367-L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14367-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14367-L14387) · [Before (L14367-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14367-L14387)

```diff
-             var ck;
-             const mk = rg(kk).find((kk => /\b(check|target|aim)\b/i.test(kk) && null !== Ul(kk)));
-             hk = null !== (ck = Ul(kk.target)) && void 0 !== ck ? ck : Ul(null !== mk && void 0 !== mk ? mk : null)
-           }
-           return null === hk || ! function(kk, mk) {
-             return Math.abs(kk - mk) <= (mk >= 10 ? Math.max(.5, .01 * mk) : .05) + 1e-9
-           }(hk.now, Qk) || hk.target <= Qk ? null : hk.target
-         }
- 
-         function pl(kk, mk, Gk, Qk) {
-           var hk, ck, xk;
-           const Hk = function(kk, mk) {
-             const Gk = null === kk.target ? void 0 : fg(kk.target)[0];
-             if (void 0 !== Gk) return Gk;
-             if (null !== mk) return mk.statKey;
-             const Qk = rg(kk).find((kk => /\b(check|target|aim)\b/i.test(kk) && fg(kk).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var UF;
+             const LF = lb(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && null !== Nv(FF)));
+             VF = null !== (UF = Nv(FF.target)) && void 0 !== UF ? UF : Nv(null !== LF && void 0 !== LF ? LF : null)
+           }
+           return null === VF || ! function(FF, LF) {
+             return Math.abs(FF - LF) <= (LF >= 10 ? Math.max(.5, .01 * LF) : .05) + 1e-9
+           }(VF.now, EF) || VF.target <= EF ? null : VF.target
+         }
+ 
+         function Cv(FF, LF, yF, EF) {
+           var VF, UF, ZF;
+           const pF = function(FF, LF) {
+             const yF = null === FF.target ? void 0 : Sb(FF.target)[0];
+             if (void 0 !== yF) return yF;
+             if (null !== LF) return LF.statKey;
+             const EF = lb(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && Sb(FF).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1207. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14390-L14409` → after: `L14390-L14409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14390-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14390-L14409) · [Before (L14390-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14390-L14409)

```diff
-                 var hk, ck, xk;
-                 const kk = Qk.sessions;
-                 if (null === kk) return null;
-                 const Gk = function(kk) {
-                     var mk;
-                     if (null === kk) return null;
-                     if (/\bfirst minute\b/i.test(kk)) return 1;
-                     const Gk = kk.replace(/\[\[[^\]]*\]\]/g, ""),
-                       Qk = null !== (mk = (0, Nc.g)(Gk, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Nc.m)("\\w."))[0]) && void 0 !== mk ? mk : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Gk);
-                     return null === Qk ? null : Number(Qk[1])
-                   }(mk.target),
-                   Hk = null === Gk ? function(kk, mk) {
-                     var Gk;
-                     if (null === kk) return null;
-                     const Qk = kk => kk >= 1 && void 0 !== mk[kk],
-                       hk = dl.exec(kk);
- ... (4 more removed lines; see GitHub link above)
+                 var VF, UF, ZF;
+                 const FF = EF.sessions;
+                 if (null === FF) return null;
+                 const yF = function(FF) {
+                     var LF;
+                     if (null === FF) return null;
+                     if (/\bfirst minute\b/i.test(FF)) return 1;
+                     const yF = FF.replace(/\[\[[^\]]*\]\]/g, ""),
+                       EF = null !== (LF = (0, BU.f)(yF, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, BU.m)("\\w."))[0]) && void 0 !== LF ? LF : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(yF);
+                     return null === EF ? null : Number(EF[1])
+                   }(LF.target),
+                   pF = null === yF ? function(FF, LF) {
+                     var yF;
+                     if (null === FF) return null;
+                     const EF = FF => FF >= 1 && void 0 !== LF[FF],
+                       VF = Ev.exec(FF);
+ ... (4 more added lines; see GitHub link above)
```

#### 1208. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14413-L14420` → after: `L14413-L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14413-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14413-L14420) · [Before (L14413-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14413-L14420)

```diff
-                     for (const Hk of Hl) {
-                       const mk = Hk.exec(kk);
-                       if (null !== mk) {
-                         const kk = jl(mk[1]),
-                           Gk = Zl.find((mk => mk > kk && Qk(mk)));
-                         return void 0 === Gk ? null : {
-                           minutes: Gk,
-                           after: kk
+                     for (const pF of Lv) {
+                       const LF = pF.exec(FF);
+                       if (null !== LF) {
+                         const FF = Uv(LF[1]),
+                           yF = Vv.find((LF => LF > FF && EF(LF)));
+                         return void 0 === yF ? null : {
+                           minutes: yF,
+                           after: FF
```

#### 1209. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14424-L14427` → after: `L14424-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14424-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14424-L14427) · [Before (L14424-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14424-L14427)

```diff
-                     const ck = Jl.exec(kk),
-                       xk = null === ck ? null : jl(null !== (Gk = ck[1]) && void 0 !== Gk ? Gk : ck[2]);
-                     return null !== xk && Qk(xk) ? {
-                       minutes: xk,
+                     const UF = yv.exec(FF),
+                       ZF = null === UF ? null : Uv(null !== (yF = UF[1]) && void 0 !== yF ? yF : UF[2]);
+                     return null !== ZF && EF(ZF) ? {
+                       minutes: ZF,
```

#### 1210. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14430-L14435` → after: `L14430-L14435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14430-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14430-L14435) · [Before (L14430-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14430-L14435)

```diff
-                   }(mk.title, kk.percents) : null,
-                   Jk = null !== (hk = null !== Gk && void 0 !== Gk ? Gk : null === Hk || void 0 === Hk ? void 0 : Hk.minutes) && void 0 !== hk ? hk : "dropoff" === (null === (ck = Qk.problem) || void 0 === ck ? void 0 : ck.kind) ? Qk.problem.minute : xm.h,
-                   dk = kk.percents[Jk],
-                   Zk = Ml(kk.days, Qk.dailyPlays);
-                 return void 0 === dk || Jk < 1 || null === Zk ? null : {
-                   measure: null === Hk || null === Hk.after ? {
+                   }(LF.title, FF.percents) : null,
+                   uF = null !== (VF = null !== yF && void 0 !== yF ? yF : null === pF || void 0 === pF ? void 0 : pF.minutes) && void 0 !== VF ? VF : "dropoff" === (null === (UF = EF.problem) || void 0 === UF ? void 0 : UF.kind) ? EF.problem.minute : UL.i,
+                   HF = FF.percents[uF],
+                   NF = Zv(FF.days, EF.dailyPlays);
+                 return void 0 === HF || uF < 1 || null === NF ? null : {
+                   measure: null === pF || null === pF.after ? {
```

#### 1211. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14437` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14437) · [Before (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14437)

```diff
-                     minutes: Jk
+                     minutes: uF
```

#### 1212. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14440-L14441` → after: `L14440-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14440-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14440-L14441) · [Before (L14440-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14440-L14441)

```diff
-                     minutes: Jk,
-                     after: Hk.after
+                     minutes: uF,
+                     after: pF.after
```

#### 1213. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14443-L14445` → after: `L14443-L14445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14443-L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14443-L14445) · [Before (L14443-L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14443-L14445)

```diff
-                   now: Math.round(dk),
-                   helped: Ql(dk, null !== (xk = kk.typicalPercents[Jk]) && void 0 !== xk ? xk : null),
-                   wait: Zk
+                   now: Math.round(HF),
+                   helped: Tb(HF, null !== (ZF = FF.typicalPercents[uF]) && void 0 !== ZF ? ZF : null),
+                   wait: NF
```

#### 1214. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14449-L14454` → after: `L14449-L14454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14449-L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14449-L14454) · [Before (L14449-L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14449-L14454)

```diff
-                 const kk = kl(Qk.flowSteps, Gk, Qk.problem);
-                 if (null === kk || kk.fromPlayers < Kg) return null;
-                 const mk = function(kk, mk, Gk) {
-                     const Qk = Math.max(mk.fromPlayers, ...kk.filter((kk => kk.group === mk.group)).map((kk => kk.fromPlayers)));
-                     return null === Gk || Gk <= 0 || Qk <= Gk ? {
-                       players: mk.fromPlayers,
+                 const FF = jb(EF.flowSteps, yF, EF.problem);
+                 if (null === FF || FF.fromPlayers < Ib) return null;
+                 const LF = function(FF, LF, yF) {
+                     const EF = Math.max(LF.fromPlayers, ...FF.filter((FF => FF.group === LF.group)).map((FF => FF.fromPlayers)));
+                     return null === yF || yF <= 0 || EF <= yF ? {
+                       players: LF.fromPlayers,
```

#### 1215. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14457` → after: `L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14457) · [Before (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14457)

```diff
-                       players: mk.fromPlayers * Gk / Qk,
+                       players: LF.fromPlayers * yF / EF,
```

#### 1216. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14460-L14462` → after: `L14460-L14462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14460-L14462) · [Before (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14460-L14462)

```diff
-                   }(Qk.flowSteps, kk, Qk.weeklyPlayers),
-                   hk = mk.isScaled && mk.players < 100 ? Math.round(mk.players) : ml(mk.players),
-                   ck = {
+                   }(EF.flowSteps, FF, EF.weeklyPlayers),
+                   VF = LF.isScaled && LF.players < 100 ? Math.round(LF.players) : Yb(LF.players),
+                   UF = {
```

#### 1217. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14464-L14465` → after: `L14464-L14465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14464-L14465) · [Before (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14464-L14465)

```diff
-                     days: Vg,
-                     count: hk,
+                     days: hb,
+                     count: VF,
```

#### 1218. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14471-L14473` → after: `L14471-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14471-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14471-L14473) · [Before (L14471-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14471-L14473)

```diff
-                     from: kk.from,
-                     to: kk.to,
-                     isOrLater: kk.isOrLater
+                     from: FF.from,
+                     to: FF.to,
+                     isOrLater: FF.isOrLater
```

#### 1219. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14475-L14477` → after: `L14475-L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14475-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14475-L14477) · [Before (L14475-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14475-L14477)

```diff
-                   now: Math.round(kk.share),
-                   helped: Ql(kk.share, Cl(Qk.flowSteps, kk)),
-                   wait: ck
+                   now: Math.round(FF.share),
+                   helped: Tb(FF.share, Gv(EF.flowSteps, FF)),
+                   wait: UF
```

#### 1220. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14481-L14485` → after: `L14481-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14481-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14481-L14485) · [Before (L14481-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14481-L14485)

```diff
-                 const kk = kl(Qk.progressSteps, Gk, Qk.problem);
-                 if (null === kk || kk.fromPlayers < Kg) return null;
-                 const mk = Ql(kk.share, Cl(Qk.progressSteps, kk)),
-                   hk = null !== Qk.weeklyPlayers ? 2 * Qk.weeklyPlayers / Vg : null === Qk.dailyPlays ? 1 / 0 : 2 * Qk.dailyPlays,
-                   ck = ml(Math.max(Og, Math.min(.1 * kk.fromPlayers, hk)));
+                 const FF = jb(EF.progressSteps, yF, EF.problem);
+                 if (null === FF || FF.fromPlayers < Ib) return null;
+                 const LF = Tb(FF.share, Gv(EF.progressSteps, FF)),
+                   VF = null !== EF.weeklyPlayers ? 2 * EF.weeklyPlayers / hb : null === EF.dailyPlays ? 1 / 0 : 2 * EF.dailyPlays,
+                   UF = Yb(Math.max(nb, Math.min(.1 * FF.fromPlayers, VF)));
```

#### 1221. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14489-L14492` → after: `L14489-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14489-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14489-L14492) · [Before (L14489-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14489-L14492)

```diff
-                     from: kk.from,
-                     to: kk.to,
-                     fromPlayers: kk.fromPlayers,
-                     toPlayers: kk.toPlayers
+                     from: FF.from,
+                     to: FF.to,
+                     fromPlayers: FF.fromPlayers,
+                     toPlayers: FF.toPlayers
```

#### 1222. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14494-L14496` → after: `L14494-L14496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14494-L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14494-L14496) · [Before (L14494-L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14494-L14496)

```diff
-                   selection: kk.selection,
-                   now: Math.round(kk.share),
-                   helped: mk,
+                   selection: FF.selection,
+                   now: Math.round(FF.share),
+                   helped: LF,
```

#### 1223. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14499-L14503` → after: `L14499-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14499-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14499-L14503) · [Before (L14499-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14499-L14503)

```diff
-                     at: kk.from,
-                     players: kk.fromPlayers + ck,
-                     more: ck,
-                     helpedAt: kk.to,
-                     helpedPlayers: ql(kk.toPlayers, mk, ck)
+                     at: FF.from,
+                     players: FF.fromPlayers + UF,
+                     more: UF,
+                     helpedAt: FF.to,
+                     helpedPlayers: Jv(FF.toPlayers, LF, UF)
```

#### 1224. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14508-L14513` → after: `L14508-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14508-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14508-L14513) · [Before (L14508-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14508-L14513)

```diff
-                 var Hk;
-                 const kk = Qk.playsPerDay,
-                   mk = nl(Qk.dailySeries.plays),
-                   Gk = el(Qk.dailyPlays, mk);
-                 if (null === kk || null === Gk) return null;
-                 const hk = Math.max(hl(kk.now, kk.typical, 1), kk.now + (null !== (Hk = null === mk || void 0 === mk ? void 0 : mk.averageMargin) && void 0 !== Hk ? Hk : 0));
+                 var pF;
+                 const FF = EF.playsPerDay,
+                   LF = pv(EF.dailySeries.plays),
+                   yF = uv(EF.dailyPlays, LF);
+                 if (null === FF || null === yF) return null;
+                 const VF = Math.max(ib(FF.now, FF.typical, 1), FF.now + (null !== (pF = null === LF || void 0 === LF ? void 0 : LF.averageMargin) && void 0 !== pF ? pF : 0));
```

#### 1225. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14518-L14521` → after: `L14518-L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14518-L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14518-L14521) · [Before (L14518-L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14518-L14521)

```diff
-                   now: Math.round(kk.now),
-                   helped: hk < 1e3 ? Math.round(hk) : Number(hk.toPrecision(3)),
-                   wait: "days" === Gk.kind && null !== Gk.swing ? {
-                     ...Gk,
+                   now: Math.round(FF.now),
+                   helped: VF < 1e3 ? Math.round(VF) : Number(VF.toPrecision(3)),
+                   wait: "days" === yF.kind && null !== yF.swing ? {
+                     ...yF,
```

#### 1226. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14523-L14524` → after: `L14523-L14524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14523-L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14523-L14524) · [Before (L14523-L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14523-L14524)

```diff
-                       low: Gl(Gk.swing.low),
-                       high: Gl(Gk.swing.high)
+                       low: xb(yF.swing.low),
+                       high: xb(yF.swing.high)
```

#### 1227. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14526` → after: `L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14526) · [Before (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14526)

```diff
-                   } : Gk
+                   } : yF
```

#### 1228. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14530-L14535` → after: `L14530-L14535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14530-L14535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14530-L14535) · [Before (L14530-L14535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14530-L14535)

```diff
-                 var Jk;
-                 const kk = Qk.averageSessionMinutes,
-                   mk = nl(Qk.dailySeries.sessionMinutes),
-                   Gk = el(Qk.dailyPlays, mk);
-                 if (null === kk || null === Gk) return null;
-                 const hk = kk => Math.round(10 * kk) / 10;
+                 var uF;
+                 const FF = EF.averageSessionMinutes,
+                   LF = pv(EF.dailySeries.sessionMinutes),
+                   yF = uv(EF.dailyPlays, LF);
+                 if (null === FF || null === yF) return null;
+                 const VF = FF => Math.round(10 * FF) / 10;
```

#### 1229. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14540-L14543` → after: `L14540-L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14540-L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14540-L14543) · [Before (L14540-L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14540-L14543)

```diff
-                   now: hk(kk.now),
-                   helped: hk(Math.max(hl(kk.now, kk.typical, .1), kk.now + (null !== (Jk = null === mk || void 0 === mk ? void 0 : mk.averageMargin) && void 0 !== Jk ? Jk : 0))),
-                   wait: "days" === Gk.kind && null !== Gk.swing ? {
-                     ...Gk,
+                   now: VF(FF.now),
+                   helped: VF(Math.max(ib(FF.now, FF.typical, .1), FF.now + (null !== (uF = null === LF || void 0 === LF ? void 0 : LF.averageMargin) && void 0 !== uF ? uF : 0))),
+                   wait: "days" === yF.kind && null !== yF.swing ? {
+                     ...yF,
```

#### 1230. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14545-L14546` → after: `L14545-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14545-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14545-L14546) · [Before (L14545-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14545-L14546)

```diff
-                       low: hk(Gk.swing.low),
-                       high: hk(Gk.swing.high)
+                       low: VF(yF.swing.low),
+                       high: VF(yF.swing.high)
```

#### 1231. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14548` → after: `L14548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14548) · [Before (L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14548)

```diff
-                   } : Gk
+                   } : yF
```

#### 1232. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14552-L14555` → after: `L14552-L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14552-L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14552-L14555) · [Before (L14552-L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14552-L14555)

```diff
-                 const kk = Qk.sessionsPerPlayer,
-                   mk = null === kk ? null : Ml(kk.days, Qk.dailyPlays);
-                 if (null === kk || null === mk) return null;
-                 const Gk = kk => Math.round(100 * kk) / 100;
+                 const FF = EF.sessionsPerPlayer,
+                   LF = null === FF ? null : Zv(FF.days, EF.dailyPlays);
+                 if (null === FF || null === LF) return null;
+                 const yF = FF => Math.round(100 * FF) / 100;
```

#### 1233. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14559)

```diff
-                     days: kk.days
+                     days: FF.days
```

#### 1234. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14561-L14563` → after: `L14561-L14563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14561-L14563) · [Before (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14561-L14563)

```diff
-                   now: Gk(kk.now),
-                   helped: Gk(kk.now + Math.max(.05, null === kk.typical ? 0 : (kk.typical - kk.now) * tg)),
-                   wait: mk
+                   now: yF(FF.now),
+                   helped: yF(FF.now + Math.max(.05, null === FF.typical ? 0 : (FF.typical - FF.now) * Wb)),
+                   wait: LF
```

#### 1235. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14569-L14573` → after: `L14569-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14569-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14569-L14573) · [Before (L14569-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14569-L14573)

```diff
-           }(Hk, kk, [null !== (hk = kk.title) && void 0 !== hk ? hk : "", ...rg(kk), null !== (ck = kk.target) && void 0 !== ck ? ck : ""].join("\n"), mk);
-           if (null === Jk) return null;
-           const dk = ll(kk, Gk, Hk, Jk.now);
-           let Zk = null === dk ? Jk.helped : Math.min(Jk.helped, dk);
-           if (null !== dk && dk - Zk < (Zk - Jk.now) / 2 && (Zk = dk), Zk <= Jk.now) return null;
+           }(pF, FF, [null !== (VF = FF.title) && void 0 !== VF ? VF : "", ...lb(FF), null !== (UF = FF.target) && void 0 !== UF ? UF : ""].join("\n"), LF);
+           if (null === uF) return null;
+           const HF = Av(FF, yF, pF, uF.now);
+           let NF = null === HF ? uF.helped : Math.min(uF.helped, HF);
+           if (null !== HF && HF - NF < (NF - uF.now) / 2 && (NF = HF), NF <= uF.now) return null;
```

#### 1236. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14575-L14579` → after: `L14575-L14579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14575-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14575-L14579) · [Before (L14575-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14575-L14579)

```diff
-             measure: jk
-           } = Jk, Mk = "players" === Jk.wait.kind && "progressStep" === jk.kind ? {
-             ...Jk.wait,
-             helpedPlayers: ql(jk.toPlayers, Zk, Jk.wait.more)
-           } : Jk.wait;
+             measure: rF
+           } = uF, AF = "players" === uF.wait.kind && "progressStep" === rF.kind ? {
+             ...uF.wait,
+             helpedPlayers: Jv(rF.toPlayers, NF, uF.wait.more)
+           } : uF.wait;
```

#### 1237. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14581-L14587` → after: `L14581-L14587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14581-L14587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14581-L14587) · [Before (L14581-L14587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14581-L14587)

```diff
-             statKey: Hk,
-             ...Jk,
-             selection: null !== (xk = Jk.selection) && void 0 !== xk ? xk : null,
-             helped: Zk,
-             goal: dk,
-             wait: Mk,
-             undo: Xl(kk.code, Qk)
+             statKey: pF,
+             ...uF,
+             selection: null !== (ZF = uF.selection) && void 0 !== ZF ? ZF : null,
+             helped: NF,
+             goal: HF,
+             wait: AF,
+             undo: Hv(FF.code, EF)
```

#### 1238. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14591-L14592` → after: `L14591-L14592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14591-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14591-L14592) · [Before (L14591-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14591-L14592)

```diff
-         function ql(kk, mk, Gk) {
-           return Math.round(kk + mk / 100 * Gk)
+         function Jv(FF, LF, yF) {
+           return Math.round(FF + LF / 100 * yF)
```

#### 1239. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14595-L14601` → after: `L14595-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14595-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14595-L14601) · [Before (L14595-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14595-L14601)

```diff
-         function Cl(kk, mk) {
-           return function(kk) {
-             if (0 === kk.length) return null;
-             const mk = [...kk].sort(((kk, mk) => kk - mk)),
-               Gk = Math.floor(mk.length / 2);
-             return mk.length % 2 === 1 ? mk[Gk] : (mk[Gk - 1] + mk[Gk]) / 2
-           }(kk.filter((kk => kk !== mk && kk.group === mk.group && !kk.isBranch && kk.fromPlayers >= Kg)).map((kk => kk.share)))
+         function Gv(FF, LF) {
+           return function(FF) {
+             if (0 === FF.length) return null;
+             const LF = [...FF].sort(((FF, LF) => FF - LF)),
+               yF = Math.floor(LF.length / 2);
+             return LF.length % 2 === 1 ? LF[yF] : (LF[yF - 1] + LF[yF]) / 2
+           }(FF.filter((FF => FF !== LF && FF.group === LF.group && !FF.isBranch && FF.fromPlayers >= Ib)).map((FF => FF.share)))
```

#### 1240. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14604-L14605` → after: `L14604-L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14604-L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14604-L14605) · [Before (L14604-L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14604-L14605)

```diff
-         function ol(kk) {
-           return kk.toLocaleString("en-US", {
+         function ev(FF) {
+           return FF.toLocaleString("en-US", {
```

#### 1241. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14610-L14611` → after: `L14610-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14610-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14610-L14611) · [Before (L14610-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14610-L14611)

```diff
-         function Rl(kk, mk) {
-           return 1 === kk ? mk("last 1 minute or more") : `${mk("last")} ${kk} ${mk("minutes or more")}`
+         function bv(FF, LF) {
+           return 1 === FF ? LF("last 1 minute or more") : `${LF("last")} ${FF} ${LF("minutes or more")}`
```

#### 1242. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14614` → after: `L14614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14614) · [Before (L14614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14614)

```diff
-         function Pl(kk) {
+         function vv(FF) {
```

#### 1243. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14616-L14617` → after: `L14616-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14616-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14616-L14617) · [Before (L14616-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14616-L14617)

```diff
-             stat: kk.statKey,
-             selection: kk.selection
+             stat: FF.statKey,
+             selection: FF.selection
```

#### 1244. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14621` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14621) · [Before (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14621)

```diff
-         function Ll(kk, mk) {
+         function Qv(FF, LF) {
```

#### 1245. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14623-L14628` → after: `L14623-L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14623-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14623-L14628) · [Before (L14623-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14623-L14628)

```diff
-             measure: Gk,
-             now: Qk,
-             wait: hk
-           } = kk, ck = "players" === hk.kind || 7 === hk.days ? mk("in a week") : `${mk("in")} ${hk.days} ${mk("days")}`;
-           let xk;
-           switch (Gk.kind) {
+             measure: yF,
+             now: EF,
+             wait: VF
+           } = FF, UF = "players" === VF.kind || 7 === VF.days ? LF("in a week") : `${LF("in")} ${VF.days} ${LF("days")}`;
+           let ZF;
+           switch (yF.kind) {
```

#### 1246. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14630` → after: `L14630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14630) · [Before (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14630)

```diff
-               xk = [`${mk("if more than")} ${Qk} ${mk("in 100")} ${mk("sessions")} ${Rl(Gk.minutes,mk)}`];
+               ZF = [`${LF("if more than")} ${EF} ${LF("in 100")} ${LF("sessions")} ${bv(yF.minutes,LF)}`];
```

#### 1247. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14633-L14637` → after: `L14633-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14633-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14633-L14637) · [Before (L14633-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14633-L14637)

```diff
-               xk = [`${mk("if more players at")} `, {
-                 code: Gk.from
-               }, ` ${mk("reach")} `, {
-                 code: Gk.to
-               }, Gk.isOrLater ? ` ${mk("or a later one")}` : "", ` ${mk("than now")} (${Qk} ${mk("in 100")})`];
+               ZF = [`${LF("if more players at")} `, {
+                 code: yF.from
+               }, ` ${LF("reach")} `, {
+                 code: yF.to
+               }, yF.isOrLater ? ` ${LF("or a later one")}` : "", ` ${LF("than now")} (${EF} ${LF("in 100")})`];
```

#### 1248. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14640` → after: `L14640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14640) · [Before (L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14640)

```diff
-               xk = [`${mk("if more players at")} ${Gk.from} ${mk("reach")} ${Gk.to} ${mk("than now")} (${Qk} ${mk("in 100")})`];
+               ZF = [`${LF("if more players at")} ${yF.from} ${LF("reach")} ${yF.to} ${LF("than now")} (${EF} ${LF("in 100")})`];
```

#### 1249. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14643` → after: `L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14643) · [Before (L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14643)

```diff
-               xk = [mk("if most days have more plays than now")];
+               ZF = [LF("if most days have more plays than now")];
```

#### 1250. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14646` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14646) · [Before (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14646)

```diff
-               xk = [`${mk("if sessions last longer than now")} (${ol(Qk)} ${mk("minutes")})`];
+               ZF = [`${LF("if sessions last longer than now")} (${ev(EF)} ${LF("minutes")})`];
```

#### 1251. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14649-L14672` → after: `L14649-L14672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14649-L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14649-L14672) · [Before (L14649-L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14649-L14672)

```diff
-               xk = [mk("if players come back more often than now")]
-           }
-           return [`${mk("Check")} `, Pl(kk), ` ${ck}: `, ...xk, `, ${mk("it helped")}.`]
-         }
-         const il = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           Il = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           Tl = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function vl(kk) {
-           return il.test(kk) || Il.test(kk) && !Tl.test(kk)
-         }
- 
-         function Sl(kk) {
-           let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Gk = kk.steps.filter((kk => vl(kk.text))),
-             Qk = new Set(mk ? Gk.slice(1) : Gk);
- ... (8 more removed lines; see GitHub link above)
+               ZF = [LF("if players come back more often than now")]
+           }
+           return [`${LF("Check")} `, vv(FF), ` ${UF}: `, ...ZF, `, ${LF("it helped")}.`]
+         }
+         const Mv = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           wv = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           av = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function Rv(FF) {
+           return Mv.test(FF) || wv.test(FF) && !av.test(FF)
+         }
+ 
+         function qv(FF) {
+           let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const yF = FF.steps.filter((FF => Rv(FF.text))),
+             EF = new Set(LF ? yF.slice(1) : yF);
+ ... (8 more added lines; see GitHub link above)
```

#### 1252. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14676-L14716` → after: `L14676-L14716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14676-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14676-L14716) · [Before (L14676-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14676-L14716)

```diff
-             ...kk,
-             blocks: ck,
-             steps: kk.steps.filter(hk)
-           }
-         }
-         const ul = AJ,
-           Dl = 10,
-           al = 3,
-           wl = 8,
-           El = /tutorial|onboarding/i,
-           Yl = /event|flow|heatmap|order players/i,
-           Ol = .15,
-           Kl = .1,
-           bl = 3,
-           tl = .25,
-           Bl = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...FF,
+             blocks: UF,
+             steps: FF.steps.filter(VF)
+           }
+         }
+         const gv = Ou,
+           fv = 10,
+           tv = 3,
+           Xv = 8,
+           kv = /tutorial|onboarding/i,
+           Pv = /event|flow|heatmap|order players/i,
+           nv = .15,
+           Iv = .1,
+           Dv = 3,
+           Wv = .25,
+           Kv = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1253. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14718` → after: `L14718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14718) · [Before (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14718)

```diff
-               hk = (kk, mk) => {
+               VF = (FF, LF) => {
```

#### 1254. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14720-L14724` → after: `L14720-L14724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14720-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14720-L14724) · [Before (L14720-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14720-L14724)

```diff
-                   from: yl(kk.from),
-                   to: yl(kk.to),
-                   isOrLater: kk.isOrLater,
-                   fromPlayers: kk.fromPlayers,
-                   lost: kk.lost,
+                   from: ov(FF.from),
+                   to: ov(FF.to),
+                   isOrLater: FF.isOrLater,
+                   fromPlayers: FF.fromPlayers,
+                   lost: FF.lost,
```

#### 1255. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14728-L14730` → after: `L14728-L14730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14728-L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14728-L14730) · [Before (L14728-L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14728-L14730)

```diff
-                   share: kk.share,
-                   players: (Gk = kk.fromPlayers, xk > 0 ? Math.min(Gk, xk) : Gk),
-                   later: mk
+                   share: FF.share,
+                   players: (yF = FF.fromPlayers, ZF > 0 ? Math.min(yF, ZF) : yF),
+                   later: LF
```

#### 1256. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14732` → after: `L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14732) · [Before (L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14732)

```diff
-                 var Gk
+                 var yF
```

#### 1257. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14734-L14741` → after: `L14734-L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14734-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14734-L14741) · [Before (L14734-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14734-L14741)

```diff
-               Hk = [ck.step, ck.mostLost, kk.lowestShare].filter((kk => null !== kk && Qk.includes(kk)));
-             return [...new Set(Hk)].map((mk => {
-               const Gk = function(kk, mk) {
-                   const Gk = new Set([mk]),
-                     Qk = [mk];
-                   for (; Qk.length > 0;) {
-                     const mk = Qk.shift();
-                     for (const hk of kk) hk.from !== mk || Gk.has(hk.to) || (Gk.add(hk.to), Qk.push(hk.to))
+               pF = [UF.step, UF.mostLost, FF.lowestShare].filter((FF => null !== FF && EF.includes(FF)));
+             return [...new Set(pF)].map((LF => {
+               const yF = function(FF, LF) {
+                   const yF = new Set([LF]),
+                     EF = [LF];
+                   for (; EF.length > 0;) {
+                     const LF = EF.shift();
+                     for (const VF of FF) VF.from !== LF || yF.has(VF.to) || (yF.add(VF.to), EF.push(VF.to))
```

#### 1258. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14743-L14746` → after: `L14743-L14746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14743-L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14743-L14746) · [Before (L14743-L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14743-L14746)

```diff
-                   return Gk
-                 }(kk.steps, mk.to),
-                 ck = Qk.filter((kk => kk !== mk && Gk.has(kk.from)));
-               return hk(mk, ck.map((kk => hk(kk, []))))
+                   return yF
+                 }(FF.steps, LF.to),
+                 UF = EF.filter((FF => FF !== LF && yF.has(FF.from)));
+               return VF(LF, UF.map((FF => VF(FF, []))))
```

#### 1259. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14749` → after: `L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14749) · [Before (L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14749)

```diff
-           if ("progressStep" === (null === ck || void 0 === ck ? void 0 : ck.kind)) {
+           if ("progressStep" === (null === UF || void 0 === UF ? void 0 : UF.kind)) {
```

#### 1260. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14751-L14757` → after: `L14751-L14757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14751-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14751-L14757) · [Before (L14751-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14751-L14757)

```diff
-               progression: kk
-             } = ck, mk = kk.values[0].players, Gk = kk.steps.filter((kk => kk.from.players >= mk * Kl)), Qk = (Gk, Qk) => ({
-               from: Al(kk.eventType, Gk.from.value),
-               to: Al(kk.eventType, Gk.to.value),
-               isOrLater: Gk.reached > Gk.to.players,
-               fromPlayers: Gk.from.players,
-               lost: Gk.lost,
+               progression: FF
+             } = UF, LF = FF.values[0].players, yF = FF.steps.filter((FF => FF.from.players >= LF * Iv)), EF = (yF, EF) => ({
+               from: Bv(FF.eventType, yF.from.value),
+               to: Bv(FF.eventType, yF.to.value),
+               isOrLater: yF.reached > yF.to.players,
+               fromPlayers: yF.from.players,
+               lost: yF.lost,
```

#### 1261. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14761-L14762` → after: `L14761-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14761-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14761-L14762) · [Before (L14761-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14761-L14762)

```diff
-                 gameCategory: kk.gameCategory,
-                 eventType: kk.eventType,
+                 gameCategory: FF.gameCategory,
+                 eventType: FF.eventType,
```

#### 1262. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14765-L14769` → after: `L14765-L14769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14765-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14765-L14769) · [Before (L14765-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14765-L14769)

```diff
-               share: Gk.share,
-               players: Gk.from.players * Math.min(1, mk > 0 && xk > 0 ? xk / mk : 1),
-               later: Qk
-             }), hk = [ck.step, ck.mostLost, kk.lowestShare].filter((kk => null !== kk && Gk.includes(kk)));
-             return [...new Set(hk)].map((kk => Qk(kk, Gk.slice(Gk.indexOf(kk) + 1).map((kk => Qk(kk, []))))))
+               share: yF.share,
+               players: yF.from.players * Math.min(1, LF > 0 && ZF > 0 ? ZF / LF : 1),
+               later: EF
+             }), VF = [UF.step, UF.mostLost, FF.lowestShare].filter((FF => null !== FF && yF.includes(FF)));
+             return [...new Set(VF)].map((FF => EF(FF, yF.slice(yF.indexOf(FF) + 1).map((FF => EF(FF, []))))))
```

#### 1263. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14774-L14791` → after: `L14774-L14791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14774-L14791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14774-L14791) · [Before (L14774-L14791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14774-L14791)

```diff
-         function fl(kk, mk) {
-           const Gk = (0, gJ.n)(kk);
-           return Gk.startsWith(`${mk}: `) ? Gk.slice(mk.length + 2) : null
-         }
- 
-         function rl(kk, mk) {
-           var Gk, Qk;
-           const hk = function(kk) {
-             var mk, Gk, Qk, hk;
-             const ck = null !== (mk = null === (Gk = kk.playerTotals) || void 0 === Gk ? void 0 : Gk.playerTotals) && void 0 !== mk ? mk : {},
-               xk = null !== (Qk = null === (hk = kk.flow) || void 0 === hk ? void 0 : hk.edges) && void 0 !== Qk ? Qk : [];
-             let Hk = null;
-             return (0, gJ.c)(ck, ((mk, Gk, Qk) => {
-               var hk;
-               const ck = null === (hk = kk.worldCode) || void 0 === hk ? void 0 : hk.events.find((kk => kk.isLiteralType && kk.eventType === Gk));
-               if (!El.test(Gk) || void 0 === ck || null !== ck.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function Sv(FF, LF) {
+           const yF = (0, eu.k)(FF);
+           return yF.startsWith(`${LF}: `) ? yF.slice(LF.length + 2) : null
+         }
+ 
+         function lv(FF, LF) {
+           var yF, EF;
+           const VF = function(FF) {
+             var LF, yF, EF, VF;
+             const UF = null !== (LF = null === (yF = FF.playerTotals) || void 0 === yF ? void 0 : yF.playerTotals) && void 0 !== LF ? LF : {},
+               ZF = null !== (EF = null === (VF = FF.flow) || void 0 === VF ? void 0 : VF.edges) && void 0 !== EF ? EF : [];
+             let pF = null;
+             return (0, eu.b)(UF, ((LF, yF, EF) => {
+               var VF;
+               const UF = null === (VF = FF.worldCode) || void 0 === VF ? void 0 : VF.events.find((FF => FF.isLiteralType && FF.eventType === yF));
+               if (!kv.test(yF) || void 0 === UF || null !== UF.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1264. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14793-L14794` → after: `L14793-L14794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14793-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14793-L14794) · [Before (L14793-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14793-L14794)

```diff
-                     value: mk,
-                     players: Gk
+                     value: LF,
+                     players: yF
```

#### 1265. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14796-L14797` → after: `L14796-L14797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14796-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14796-L14797) · [Before (L14796-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14796-L14797)

```diff
-                 })).sort(((kk, mk) => mk.players - kk.players)),
-                 dk = new Map(Jk.map(((kk, mk) => {
+                 })).sort(((FF, LF) => LF.players - FF.players)),
+                 HF = new Map(uF.map(((FF, LF) => {
```

#### 1266. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14799-L14801` → after: `L14799-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14799-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14799-L14801) · [Before (L14799-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14799-L14801)

```diff
-                     value: Gk
-                   } = kk;
-                   return [Gk, mk]
+                     value: yF
+                   } = FF;
+                   return [yF, LF]
```

#### 1267. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14803` → after: `L14803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14803) · [Before (L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14803)

```diff
-                 Zk = Jk.every((kk => {
+                 NF = uF.every((FF => {
```

#### 1268. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14805-L14807` → after: `L14805-L14807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14805-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14805-L14807) · [Before (L14805-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14805-L14807)

```diff
-                     value: mk
-                   } = kk;
-                   return ck.values.includes(mk)
+                     value: LF
+                   } = FF;
+                   return UF.values.includes(LF)
```

#### 1269. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14809` → after: `L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14809) · [Before (L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14809)

```diff
-                 jk = Jk.slice(1).every(((kk, mk) => {
+                 rF = uF.slice(1).every(((FF, LF) => {
```

#### 1270. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14811-L14813` → after: `L14811-L14813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14811-L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14811-L14813) · [Before (L14811-L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14811-L14813)

```diff
-                     players: Gk
-                   } = kk;
-                   return Gk < Jk[mk].players
+                     players: yF
+                   } = FF;
+                   return yF < uF[LF].players
```

#### 1271. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14815-L14819` → after: `L14815-L14819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14815-L14819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14815-L14819) · [Before (L14815-L14819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14815-L14819)

```diff
-                 Mk = xk.some((kk => {
-                   var mk, Qk;
-                   const hk = dk.get(null !== (mk = fl(kk.from, Gk)) && void 0 !== mk ? mk : ""),
-                     ck = dk.get(null !== (Qk = fl(kk.to, Gk)) && void 0 !== Qk ? Qk : "");
-                   return void 0 !== hk && void 0 !== ck && hk > ck
+                 AF = ZF.some((FF => {
+                   var LF, EF;
+                   const VF = HF.get(null !== (LF = Sv(FF.from, yF)) && void 0 !== LF ? LF : ""),
+                     UF = HF.get(null !== (EF = Sv(FF.to, yF)) && void 0 !== EF ? EF : "");
+                   return void 0 !== VF && void 0 !== UF && VF > UF
```

#### 1272. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14821-L14825` → after: `L14821-L14825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14821-L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14821-L14825) · [Before (L14821-L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14821-L14825)

```diff
-                 nk = null === Hk || Jk[0].players > Hk.values[0].players;
-               Jk.length >= al && Zk && jk && !Mk && nk && (Hk = {
-                 gameCategory: mk,
-                 eventType: Gk,
-                 values: Jk
+                 CF = null === pF || uF[0].players > pF.values[0].players;
+               uF.length >= tv && NF && rF && !AF && CF && (pF = {
+                 gameCategory: LF,
+                 eventType: yF,
+                 values: uF
```

#### 1273. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14827-L14830` → after: `L14827-L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14827-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14827-L14830) · [Before (L14827-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14827-L14830)

```diff
-             })), Hk
-           }(kk);
-           if (null === hk) return [];
-           const ck = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0,
+             })), pF
+           }(FF);
+           if (null === VF) return [];
+           const UF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0,
```

#### 1274. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14832-L14838` → after: `L14832-L14838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14832-L14838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14832-L14838) · [Before (L14832-L14838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14832-L14838)

```diff
-               values: xk,
-               eventType: Hk
-             } = hk,
-             Jk = xk[0].players,
-             dk = {
-               gameCategory: hk.gameCategory,
-               eventType: Hk,
+               values: ZF,
+               eventType: pF
+             } = VF,
+             uF = ZF[0].players,
+             HF = {
+               gameCategory: VF.gameCategory,
+               eventType: pF,
```

#### 1275. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14841-L14846` → after: `L14841-L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14841-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14841-L14846) · [Before (L14841-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14841-L14846)

```diff
-             Zk = xk.slice(1).flatMap(((kk, Gk) => {
-               const Qk = xk[Gk];
-               return Qk.players >= mk && Qk.players >= Jk * Kl ? [{
-                 from: Qk,
-                 to: kk,
-                 lost: Qk.players - kk.players
+             NF = ZF.slice(1).flatMap(((FF, yF) => {
+               const EF = ZF[yF];
+               return EF.players >= LF && EF.players >= uF * Iv ? [{
+                 from: EF,
+                 to: FF,
+                 lost: EF.players - FF.players
```

#### 1276. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14849-L14851` → after: `L14849-L14851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14849-L14851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14849-L14851) · [Before (L14849-L14851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14849-L14851)

```diff
-             jk = (kk, mk) => ({
-               from: kk.from.value,
-               to: kk.to.value,
+             rF = (FF, LF) => ({
+               from: FF.from.value,
+               to: FF.to.value,
```

#### 1277. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14853-L14854` → after: `L14853-L14854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14853-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14853-L14854) · [Before (L14853-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14853-L14854)

```diff
-               fromPlayers: kk.from.players,
-               lost: kk.lost,
+               fromPlayers: FF.from.players,
+               lost: FF.lost,
```

#### 1278. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14857-L14861` → after: `L14857-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14857-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14857-L14861) · [Before (L14857-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14857-L14861)

```diff
-               selection: dk,
-               group: Hk,
-               share: kk.to.players / kk.from.players,
-               players: kk.from.players * Math.min(1, Jk > 0 && ck > 0 ? ck / Jk : 1),
-               later: mk
+               selection: HF,
+               group: pF,
+               share: FF.to.players / FF.from.players,
+               players: FF.from.players * Math.min(1, uF > 0 && UF > 0 ? UF / uF : 1),
+               later: LF
```

#### 1279. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14863-L14868` → after: `L14863-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14863-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14863-L14868) · [Before (L14863-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14863-L14868)

```diff
-             Mk = [...Zk].sort(((kk, mk) => mk.lost - kk.lost))[0],
-             nk = [...Zk].sort(((kk, mk) => kk.to.players / kk.from.players - mk.to.players / mk.from.players))[0];
-           return [...new Set([Mk, nk])].flatMap((kk => {
-             if (void 0 === kk) return [];
-             const mk = Zk.slice(Zk.indexOf(kk) + 1).map((kk => jk(kk, [])));
-             return [jk(kk, mk)]
+             AF = [...NF].sort(((FF, LF) => LF.lost - FF.lost))[0],
+             CF = [...NF].sort(((FF, LF) => FF.to.players / FF.from.players - LF.to.players / LF.from.players))[0];
+           return [...new Set([AF, CF])].flatMap((FF => {
+             if (void 0 === FF) return [];
+             const LF = NF.slice(NF.indexOf(FF) + 1).map((FF => rF(FF, [])));
+             return [rF(FF, LF)]
```

#### 1280. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14872` → after: `L14872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14872) · [Before (L14872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14872)

```diff
-         function sl(kk, mk) {
+         function Ov(FF, LF) {
```

#### 1281. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14874-L14880` → after: `L14874-L14880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14874-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14874-L14880) · [Before (L14874-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14874-L14880)

```diff
-             share: Gk,
-             players: Qk,
-             later: hk,
-             ...ck
-           } = kk, xk = 1 - Gk - Ol;
-           return xk > 0 && Qk >= mk && ck.fromPlayers >= mk ? {
-             ...ck,
+             share: yF,
+             players: EF,
+             later: VF,
+             ...UF
+           } = FF, ZF = 1 - yF - nv;
+           return ZF > 0 && EF >= LF && UF.fromPlayers >= LF ? {
+             ...UF,
```

#### 1282. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14882` → after: `L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14882) · [Before (L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14882)

```diff
-             score: xk * Qk
+             score: ZF * EF
```

#### 1283. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14886-L14891` → after: `L14886-L14891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14886-L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14886-L14891) · [Before (L14886-L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14886-L14891)

```diff
-         function kp(kk, mk, Gk, Qk, hk, ck) {
-           if (Gk.length < al || Gk[0].players < Qk) return null;
-           const xk = Gk.slice(1).flatMap(((kk, mk) => {
-             const ck = Gk[mk],
-               xk = hk > 0 ? Math.min(ck.players, hk) : ck.players;
-             return ck.players >= Qk ? [(1 - Math.min(1, kk.players / ck.players) - Ol) * xk] : []
+         function jv(FF, LF, yF, EF, VF, UF) {
+           if (yF.length < tv || yF[0].players < EF) return null;
+           const ZF = yF.slice(1).flatMap(((FF, LF) => {
+             const UF = yF[LF],
+               ZF = VF > 0 ? Math.min(UF.players, VF) : UF.players;
+             return UF.players >= EF ? [(1 - Math.min(1, FF.players / UF.players) - nv) * ZF] : []
```

#### 1284. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14895-L14912` → after: `L14895-L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14895-L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14895-L14912) · [Before (L14895-L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14895-L14912)

```diff
-             eventType: kk,
-             order: mk,
-             values: Gk.slice(0, wl),
-             hasMore: Gk.length > wl,
-             selection: ck,
-             score: (0, Jk.A)(xk, 0)
-           }
-         }
- 
-         function mp(kk, mk, Gk) {
-           var Qk, hk, ck, xk;
-           const Hk = null !== (Qk = null === (hk = kk.stats) || void 0 === hk ? void 0 : hk.rankingWindow.uniquePlayers) && void 0 !== Qk ? Qk : 0,
-             Jk = null !== (ck = null === (xk = mk.dropoff) || void 0 === xk ? void 0 : xk.mostAboveMedian) && void 0 !== ck ? ck : null;
-           if (null === Jk || Hk < Gk) return null;
-           const dk = MM(Jk);
-           if (null === dk.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: FF,
+             order: LF,
+             values: yF.slice(0, Xv),
+             hasMore: yF.length > Xv,
+             selection: UF,
+             score: (0, uF.H)(ZF, 0)
+           }
+         }
+ 
+         function Yv(FF, LF, yF) {
+           var EF, VF, UF, ZF;
+           const pF = null !== (EF = null === (VF = FF.stats) || void 0 === VF ? void 0 : VF.rankingWindow.uniquePlayers) && void 0 !== EF ? EF : 0,
+             uF = null !== (UF = null === (ZF = LF.dropoff) || void 0 === ZF ? void 0 : ZF.mostAboveMedian) && void 0 !== UF ? UF : null;
+           if (null === uF || pF < yF) return null;
+           const HF = HA(uF);
+           if (null === HF.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1285. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14914-L14917` → after: `L14914-L14917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14914-L14917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14914-L14917) · [Before (L14914-L14917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14914-L14917)

```diff
-             minute: dk.minute,
-             ended: dk.endedPercent,
-             typicalEnded: dk.medianEndedPercent,
-             score: Zk / 100 * Hk
+             minute: HF.minute,
+             ended: HF.endedPercent,
+             typicalEnded: HF.medianEndedPercent,
+             score: NF / 100 * pF
```

#### 1286. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14921-L14922` → after: `L14921-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14921-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14921-L14922) · [Before (L14921-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14921-L14922)

```diff
-         function Gp(kk, mk) {
-           const Gk = 1 === kk.events.filter((kk => kk.eventType === mk.eventType)).length;
+         function xv(FF, LF) {
+           const yF = 1 === FF.events.filter((FF => FF.eventType === LF.eventType)).length;
```

#### 1287. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14924-L14926` → after: `L14924-L14926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14924-L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14924-L14926) · [Before (L14924-L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14924-L14926)

```diff
-             gameCategory: kk.gameCategoryId,
-             eventType: mk.eventType,
-             eventValue: Gk ? null : mk.eventValue
+             gameCategory: FF.gameCategoryId,
+             eventType: LF.eventType,
+             eventValue: yF ? null : LF.eventValue
```

#### 1288. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14930-L14934` → after: `L14930-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14930-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14930-L14934) · [Before (L14930-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14930-L14934)

```diff
-         function Qp(kk, mk) {
-           var Gk, Qk;
-           const hk = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0,
-             ck = [...kk.heatmaps].sort(((kk, mk) => mk.players.totalCount - kk.players.totalCount))[0];
-           if (void 0 === ck || hk < mk) return null;
+         function Tv(FF, LF) {
+           var yF, EF;
+           const VF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0,
+             UF = [...FF.heatmaps].sort(((FF, LF) => LF.players.totalCount - FF.players.totalCount))[0];
+           if (void 0 === UF || VF < LF) return null;
```

#### 1289. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14936-L14943` → after: `L14936-L14943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14936-L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14936-L14943) · [Before (L14936-L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14936-L14943)

```diff
-             areas: xk,
-             total: Hk
-           } = wn(ck.players), Jk = xk[0];
-           if (void 0 === Jk || Hk <= 0 || Jk.count / Hk < tl) return null;
-           const dk = kk => ({
-               x: kk.x,
-               z: kk.z,
-               y: kk.busiestY
+             areas: ZF,
+             total: pF
+           } = XC(UF.players), uF = ZF[0];
+           if (void 0 === uF || pF <= 0 || uF.count / pF < Wv) return null;
+           const HF = FF => ({
+               x: FF.x,
+               z: FF.z,
+               y: FF.busiestY
```

#### 1290. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14945` → after: `L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14945) · [Before (L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14945)

```diff
-             Zk = Jk.count / Hk;
+             NF = uF.count / pF;
```

#### 1291. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14948-L14953` → after: `L14948-L14953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14948-L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14948-L14953) · [Before (L14948-L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14948-L14953)

```diff
-             category: ck.gameCategoryId,
-             square: dk(Jk),
-             share: Zk,
-             next: xk.slice(1, 1 + Nl).filter((kk => kk.count / Hk >= Bl)).map((kk => ({
-               square: dk(kk),
-               share: kk.count / Hk
+             category: UF.gameCategoryId,
+             square: HF(uF),
+             share: NF,
+             next: ZF.slice(1, 1 + cv).filter((FF => FF.count / pF >= Kv)).map((FF => ({
+               square: HF(FF),
+               share: FF.count / pF
```

#### 1292. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14956` → after: `L14956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14956) · [Before (L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14956)

```diff
-               gameCategory: ck.gameCategoryId,
+               gameCategory: UF.gameCategoryId,
```

#### 1293. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14960-L14976` → after: `L14960-L14976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14960-L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14960-L14976) · [Before (L14960-L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14960-L14976)

```diff
-             score: (Zk - tl) * hk
-           }
-         }
-         const hp = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           cp = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function xp(kk, mk) {
-           var Gk, Qk, hk, ck;
-           if (! function(kk) {
-               var mk, Gk, Qk, hk;
-               const ck = kk.worldCode;
-               return [...(null !== (mk = null === ck || void 0 === ck ? void 0 : ck.functions) && void 0 !== mk ? mk : []).map((kk => kk.name)), ...(null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.constants) && void 0 !== Gk ? Gk : []).map((kk => kk.name)), ...(null !== … [truncated]
-             }(kk)) return null;
-           const xk = kk.heatmaps.some((kk => kk.players.totalCount > 0 || kk.events.some((kk => kk.heatmap.totalCount > 0)))),
-             Hk = kk.missing.some((kk => Yl.test(kk)));
-           if ((null !== (Gk = null === (Qk = kk.flow) || void 0 === Qk ? void 0 : Qk.edges.length) && void 0 !== Gk ? Gk : 0) > 0 || mk.progressions.length > 0 || xk || Hk) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (NF - Wv) * VF
+           }
+         }
+         const iv = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           dv = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function FQ(FF, LF) {
+           var yF, EF, VF, UF;
+           if (! function(FF) {
+               var LF, yF, EF, VF;
+               const UF = FF.worldCode;
+               return [...(null !== (LF = null === UF || void 0 === UF ? void 0 : UF.functions) && void 0 !== LF ? LF : []).map((FF => FF.name)), ...(null !== (yF = null === UF || void 0 === UF ? void 0 : UF.constants) && void 0 !== yF ? yF : []).map((FF => FF.name)), ...(null !== … [truncated]
+             }(FF)) return null;
+           const ZF = FF.heatmaps.some((FF => FF.players.totalCount > 0 || FF.events.some((FF => FF.heatmap.totalCount > 0)))),
+             pF = FF.missing.some((FF => Pv.test(FF)));
+           if ((null !== (yF = null === (EF = FF.flow) || void 0 === EF ? void 0 : EF.edges.length) && void 0 !== yF ? yF : 0) > 0 || LF.progressions.length > 0 || ZF || pF) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1294. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14979` → after: `L14979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14979) · [Before (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14979)

```diff
-             line: zj(kk.worldCode, Jk),
+             line: sr(FF.worldCode, uF),
```

#### 1295. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14984-L14997` → after: `L14984-L14997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14984-L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14984-L14997) · [Before (L14984-L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14984-L14997)

```diff
-         function Hp(kk) {
-           var mk, Gk, Qk, hk;
-           const ck = Cn(kk),
-             xk = null !== (mk = null === (Gk = kk.stats) || void 0 === Gk ? void 0 : Gk.rankingWindow.uniquePlayers) && void 0 !== mk ? mk : 0,
-             Hk = xk >= Dl && xk < ul,
-             Jk = Hk ? Dl : ul,
-             dk = function(kk, mk) {
-               return kk.flatMap((kk => {
-                 const Gk = sl(kk, mk);
-                 if (null === Gk) return [];
-                 const Qk = kk.later.map((kk => sl(kk, mk))).filter((kk => null !== kk && kk.lost >= Gk.lost * Vl)).sort(((kk, mk) => mk.lost - kk.lost))[0];
-                 return [void 0 === Qk ? Gk : {
-                   ...Gk,
-                   next: Qk
+         function LQ(FF) {
+           var LF, yF, EF, VF;
+           const UF = bC(FF),
+             ZF = null !== (LF = null === (yF = FF.stats) || void 0 === yF ? void 0 : yF.rankingWindow.uniquePlayers) && void 0 !== LF ? LF : 0,
+             pF = ZF >= fv && ZF < gv,
+             uF = pF ? fv : gv,
+             HF = function(FF, LF) {
+               return FF.flatMap((FF => {
+                 const yF = Ov(FF, LF);
+                 if (null === yF) return [];
+                 const EF = FF.later.map((FF => Ov(FF, LF))).filter((FF => null !== FF && FF.lost >= yF.lost * hv)).sort(((FF, LF) => LF.lost - FF.lost))[0];
+                 return [void 0 === EF ? yF : {
+                   ...yF,
+                   next: EF
```

#### 1296. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14999-L15004` → after: `L14999-L15004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14999-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L14999-L15004) · [Before (L14999-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L14999-L15004)

```diff
-               })).sort(((kk, mk) => mk.score - kk.score)).slice(0, Wl)
-             }([...Fl(kk, ck, Jk), ...rl(kk, Jk)], Jk),
-             Zk = null !== (Qk = Hk ? function(kk, mk, Gk) {
-               var Qk, hk;
-               const ck = jM(null !== (Qk = null === (hk = kk.playerTotals) || void 0 === hk ? void 0 : hk.playerTotals) && void 0 !== Qk ? Qk : {}, mk)[0];
-               if (void 0 === ck) return null;
+               })).sort(((FF, LF) => LF.score - FF.score)).slice(0, mv)
+             }([...sv(FF, UF, uF), ...lv(FF, uF)], uF),
+             NF = null !== (EF = pF ? function(FF, LF, yF) {
+               var EF, VF;
+               const UF = uA(null !== (EF = null === (VF = FF.playerTotals) || void 0 === VF ? void 0 : VF.playerTotals) && void 0 !== EF ? EF : {}, LF)[0];
+               if (void 0 === UF) return null;
```

#### 1297. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15006-L15007` → after: `L15006-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15006-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15006-L15007) · [Before (L15006-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15006-L15007)

```diff
-                 eventType: xk
-               } = ck, Hk = ck.values.map((kk => {
+                 eventType: ZF
+               } = UF, pF = UF.values.map((FF => {
```

#### 1298. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15009-L15011` → after: `L15009-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15009-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15009-L15011) · [Before (L15009-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15009-L15011)

```diff
-                   value: mk,
-                   players: Gk
-                 } = kk;
+                   value: LF,
+                   players: yF
+                 } = FF;
```

#### 1299. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15013-L15014)

```diff
-                   name: Al(xk, mk),
-                   players: Gk
+                   name: Bv(ZF, LF),
+                   players: yF
```

#### 1300. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15016-L15018)

```diff
-               })), Jk = {
-                 gameCategory: ck.gameCategory,
-                 eventType: xk,
+               })), uF = {
+                 gameCategory: UF.gameCategory,
+                 eventType: ZF,
```

#### 1301. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15020-L15022` → after: `L15020-L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15020-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15020-L15022) · [Before (L15020-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15020-L15022)

```diff
-               }, dk = kp(xk, "number", Hk, mk, Gk, Jk), Zk = ck.steps.filter((kk => kk.from.players >= zl && 1 - kk.share > Ol)).sort(((kk, mk) => kk.share - mk.share || mk.lost - kk.lost))[0];
-               return "ladder" !== (null === dk || void 0 === dk ? void 0 : dk.kind) || void 0 === Zk ? dk : {
-                 ...dk,
+               }, HF = jv(ZF, "number", pF, LF, yF, uF), NF = UF.steps.filter((FF => FF.from.players >= zv && 1 - FF.share > nv)).sort(((FF, LF) => FF.share - LF.share || LF.lost - FF.lost))[0];
+               return "ladder" !== (null === HF || void 0 === HF ? void 0 : HF.kind) || void 0 === NF ? HF : {
+                 ...HF,
```

#### 1302. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15024-L15028` → after: `L15024-L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15024-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15024-L15028) · [Before (L15024-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15024-L15028)

```diff
-                   from: Al(xk, Zk.from.value),
-                   to: Al(xk, Zk.to.value),
-                   fromPlayers: Zk.from.players,
-                   reached: Zk.reached,
-                   isOrLater: Zk.reached > Zk.to.players
+                   from: Bv(ZF, NF.from.value),
+                   to: Bv(ZF, NF.to.value),
+                   fromPlayers: NF.from.players,
+                   reached: NF.reached,
+                   isOrLater: NF.reached > NF.to.players
```

#### 1303. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15031-L15038` → after: `L15031-L15038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15031-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15031-L15038) · [Before (L15031-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15031-L15038)

```diff
-             }(kk, Jk, xk) : null) && void 0 !== Qk ? Qk : 0 === dk.length ? function(kk, mk, Gk) {
-               var Qk, hk;
-               let ck = null;
-               const xk = null !== (Qk = null === (hk = kk.playerTotals) || void 0 === hk ? void 0 : hk.playerTotals) && void 0 !== Qk ? Qk : {};
-               return (0, gJ.c)(xk, ((kk, Qk, hk) => {
-                 if (!El.test(Qk)) return;
-                 const xk = kp(Qk, "players", Object.entries(hk).map((kk => {
-                   let [mk, Gk] = kk;
+             }(FF, uF, ZF) : null) && void 0 !== EF ? EF : 0 === HF.length ? function(FF, LF, yF) {
+               var EF, VF;
+               let UF = null;
+               const ZF = null !== (EF = null === (VF = FF.playerTotals) || void 0 === VF ? void 0 : VF.playerTotals) && void 0 !== EF ? EF : {};
+               return (0, eu.b)(ZF, ((FF, EF, VF) => {
+                 if (!kv.test(EF)) return;
+                 const ZF = jv(EF, "players", Object.entries(VF).map((FF => {
+                   let [LF, yF] = FF;
```

#### 1304. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15040-L15041` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15040-L15041) · [Before (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15040-L15041)

```diff
-                     name: mk,
-                     players: Gk
+                     name: LF,
+                     players: yF
```

#### 1305. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15043-L15045` → after: `L15043-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15043-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15043-L15045) · [Before (L15043-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15043-L15045)

```diff
-                 })).sort(((kk, mk) => mk.players - kk.players)), mk, Gk, {
-                   gameCategory: kk,
-                   eventType: Qk,
+                 })).sort(((FF, LF) => LF.players - FF.players)), LF, yF, {
+                   gameCategory: FF,
+                   eventType: EF,
```

#### 1306. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15048-L15060` → after: `L15048-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15048-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15048-L15060) · [Before (L15048-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15048-L15060)

```diff
-                 "ladder" === (null === xk || void 0 === xk ? void 0 : xk.kind) && (null === ck || xk.values[0].players > ck.values[0].players) && (ck = xk)
-               })), ck
-             }(kk, Jk, xk) : null,
-             jk = null === Zk ? dk : [Zk],
-             Mk = mp(kk, ck, Jk),
-             nk = null !== (hk = function(kk, mk) {
-               var Gk, Qk;
-               const hk = null !== (Gk = null === (Qk = kk.stats) || void 0 === Qk ? void 0 : Qk.rankingWindow.uniquePlayers) && void 0 !== Gk ? Gk : 0;
-               if (hk < mk) return null;
-               let ck = null;
-               for (const xk of kk.heatmaps)
-                 for (const Gk of xk.events) {
-                   if (!(0, uZ.k)(Gk.eventType) || null !== (0, UJ.h)(Gk.eventType, Gk.eventValue, kk.worldCode)) continue;
+                 "ladder" === (null === ZF || void 0 === ZF ? void 0 : ZF.kind) && (null === UF || ZF.values[0].players > UF.values[0].players) && (UF = ZF)
+               })), UF
+             }(FF, uF, ZF) : null,
+             rF = null === NF ? HF : [NF],
+             AF = Yv(FF, UF, uF),
+             CF = null !== (VF = function(FF, LF) {
+               var yF, EF;
+               const VF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0;
+               if (VF < LF) return null;
+               let UF = null;
+               for (const ZF of FF.heatmaps)
+                 for (const yF of ZF.events) {
+                   if (!(0, XN.l)(yF.eventType) || null !== (0, Gu.g)(yF.eventType, yF.eventValue, FF.worldCode)) continue;
```

#### 1307. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15062-L15065` → after: `L15062-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15062-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15062-L15065) · [Before (L15062-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15062-L15065)

```diff
-                     areas: Qk,
-                     total: hk
-                   } = wn(Gk.heatmap), Hk = Qk[0];
-                   void 0 === Hk || hk < mk || Hk.count / hk < tl || null !== ck && Hk.count <= ck.count || (ck = {
+                     areas: EF,
+                     total: VF
+                   } = XC(yF.heatmap), pF = EF[0];
+                   void 0 === pF || VF < LF || pF.count / VF < Wv || null !== UF && pF.count <= UF.count || (UF = {
```

#### 1308. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15067` → after: `L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15067) · [Before (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15067)

```diff
-                     category: xk.gameCategoryId,
+                     category: ZF.gameCategoryId,
```

#### 1309. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15069-L15071` → after: `L15069-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15069-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15069-L15071) · [Before (L15069-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15069-L15071)

```diff
-                       x: Hk.x,
-                       z: Hk.z,
-                       y: Hk.busiestY
+                       x: pF.x,
+                       z: pF.z,
+                       y: pF.busiestY
```

#### 1310. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15073-L15076` → after: `L15073-L15076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15073-L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15073-L15076) · [Before (L15073-L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15073-L15076)

```diff
-                     count: Hk.count,
-                     total: hk,
-                     death: "" === Gk.eventValue ? null : `${Gk.eventType}: ${Gk.eventValue}`,
-                     selection: Gp(xk, Gk)
+                     count: pF.count,
+                     total: VF,
+                     death: "" === yF.eventValue ? null : `${yF.eventType}: ${yF.eventValue}`,
+                     selection: xv(ZF, yF)
```

#### 1311. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15079-L15081` → after: `L15079-L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15079-L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15079-L15081) · [Before (L15079-L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15079-L15081)

```diff
-               return null === ck ? null : {
-                 ...ck,
-                 score: (ck.count / ck.total - tl) * hk
+               return null === UF ? null : {
+                 ...UF,
+                 score: (UF.count / UF.total - Wv) * VF
```

#### 1312. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15083-L15094` → after: `L15083-L15094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15083-L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15083-L15094) · [Before (L15083-L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15083-L15094)

```diff
-             }(kk, Jk)) && void 0 !== hk ? hk : Qp(kk, Jk),
-             ek = null !== Mk && (0 === jk.length || Mk.score > jk[0].score) ? [Mk, ...jk] : jk,
-             Xk = (null === nk ? ek : [...ek, nk]).map((kk => Hk ? {
-               ...kk,
-               fewPlayers: xk
-             } : kk)),
-             Uk = xp(kk, ck);
-           return null === Uk ? Xk : [...Xk, Uk]
-         }
- 
-         function Jp(kk) {
-           return ` ${kk.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const dp=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Zp(kk,mk){const Gk=Jp(mk);switch(kk.kind){case"step":{const mk=function(kk){var mk,Gk;return null!==(mk … [truncated]
+             }(FF, uF)) && void 0 !== VF ? VF : Tv(FF, uF),
+             JF = null !== AF && (0 === rF.length || AF.score > rF[0].score) ? [AF, ...rF] : rF,
+             GF = (null === CF ? JF : [...JF, CF]).map((FF => pF ? {
+               ...FF,
+               fewPlayers: ZF
+             } : FF)),
+             eF = FQ(FF, UF);
+           return null === eF ? GF : [...GF, eF]
+         }
+ 
+         function yQ(FF) {
+           return ` ${FF.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const EQ=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function VQ(FF,LF){const yF=yQ(LF);switch(FF.kind){case"step":{const LF=function(FF){var LF,yF;return null!==(LF … [truncated]
```

#### 1313. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15096` → after: `L15096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15096) · [Before (L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15096)

```diff
-             mk[1]
+             LF[1]
```

#### 1314. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15099` → after: `L15099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15099) · [Before (L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15099)

```diff
-             mk[2]
+             LF[2]
```

#### 1315. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15101` → after: `L15101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15101) · [Before (L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15101)

```diff
-           `]}(kk).some((kk=>function(kk,mk){const Gk=Jp(mk).trim();return""!==Gk&&kk.includes(`
+           `]}(FF).some((FF=>function(FF,LF){const yF=yQ(LF).trim();return""!==yF&&FF.includes(`
```

#### 1316. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15103) · [Before (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15103)

```diff
-             Gk
+             yF
```

#### 1317. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15105` → after: `L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15105) · [Before (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15105)

```diff
-           `)}(Gk,kk)));return Qk(kk.to)||Qk(kk.from)&&null!==mk&&Gk.includes(`
+           `)}(yF,FF)));return EF(FF.to)||EF(FF.from)&&null!==LF&&yF.includes(`
```

#### 1318. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15107` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15107) · [Before (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15107)

```diff
-             mk
+             LF
```

#### 1319. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15109` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15109) · [Before (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15109)

```diff
-           `)}case"deaths":case"place":{const{square:Gk}=kk;return function(kk){return[...kk.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((kk=>({x:Number(kk[1]),z:Number(kk[2])})))}(mk).some((kk=>function(kk,mk){return kk.x>=mk.x&&kk.x<mk.x+Sn&&kk.z>=m … [truncated]
+           `)}case"deaths":case"place":{const{square:yF}=FF;return function(FF){return[...FF.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((FF=>({x:Number(FF[1]),z:Number(FF[2])})))}(LF).some((FF=>function(FF,LF){return FF.x>=LF.x&&FF.x<LF.x+qC&&FF.z>=L … [truncated]
```

#### 1320. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15111` → after: `L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15111) · [Before (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15111)

```diff
-             Qk
+             EF
```

#### 1321. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15115` → after: `L15115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15115) · [Before (L15115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15115)

```diff
-             Qk
+             EF
```

#### 1322. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15119` → after: `L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15119) · [Before (L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15119)

```diff
-             Qk
+             EF
```

#### 1323. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15123` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15123) · [Before (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15123)

```diff
-             Qk
+             EF
```

#### 1324. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15127` → after: `L15127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15127) · [Before (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15127)

```diff
-             kk
+             FF
```

#### 1325. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15129` → after: `L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15129) · [Before (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15129)

```diff
-           `)))}}}function jp(kk,mk,Gk){if("young"===Gk){var Qk;const Gk=[kk.reduce(((kk,mk)=>"unseen"!==mk.kind&&(null===kk||mk.score>kk.score)?mk:kk),null),null!==(Qk=kk.find((kk=>"unseen"===kk.kind)))&&void 0!==Qk?Qk:null].find((kk=>null!==kk&&!Zp(kk,mk)));return void 0===Gk||n … [truncated]
+           `)))}}}function UQ(FF,LF,yF){if("young"===yF){var EF;const yF=[FF.reduce(((FF,LF)=>"unseen"!==LF.kind&&(null===FF||LF.score>FF.score)?LF:FF),null),null!==(EF=FF.find((FF=>"unseen"===FF.kind)))&&void 0!==EF?EF:null].find((FF=>null!==FF&&!VQ(FF,LF)));return void 0===yF||n … [truncated]
```

#### 1326. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15131` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15131) · [Before (L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15131)

```diff
-             kk
+             FF
```

#### 1327. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15134) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15134)

```diff
-             Qk[2]
+             EF[2]
```

#### 1328. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15138) · [Before (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15138)

```diff
-             kk
+             FF
```

#### 1329. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15141) · [Before (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15141)

```diff
-             mk
+             LF
```

#### 1330. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15145) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15145)

```diff
-             kk.x
+             FF.x
```

#### 1331. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15148) · [Before (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15148)

```diff
-             kk.x + Gk
+             FF.x + yF
```

#### 1332. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15150` → after: `L15150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15150) · [Before (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15150)

```diff
-             kk.z
+             FF.z
```

#### 1333. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15153` → after: `L15153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15153) · [Before (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15153)

```diff
-             kk.z + Gk
+             FF.z + yF
```

#### 1334. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15156` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15156) · [Before (L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15156)

```diff
-             mk ? ` (height y ${kk.y})` : ""
+             LF ? ` (height y ${FF.y})` : ""
```

#### 1335. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15160) · [Before (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15160)

```diff
-             kk.x + mk
+             FF.x + LF
```

#### 1336. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15162` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15162) · [Before (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15162)

```diff
-             kk.z + mk
+             FF.z + LF
```

#### 1337. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15166) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15166)

```diff
-             mk("deaths")
+             LF("deaths")
```

#### 1338. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15168` → after: `L15168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15168) · [Before (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15168)

```diff
-           `];const Gk=kk.indexOf(": "),Qk=-1===Gk?null:function(kk){const mk=kk.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((kk=>""!==kk));return mk.length>0&&mk.length<=3&&mk.every((kk=>/^[A-Za-z]+$/.test(kk)&&!/^[a-z]{3,}ed$/i.test(kk)&&!Up.test(kk.toLowerCase()) … [truncated]
+           `];const yF=FF.indexOf(": "),EF=-1===yF?null:function(FF){const LF=FF.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((FF=>""!==FF));return LF.length>0&&LF.length<=3&&LF.every((FF=>/^[A-Za-z]+$/.test(FF)&&!/^[a-z]{3,}ed$/i.test(FF)&&!NQ.test(FF.toLowerCase()) … [truncated]
```

#### 1339. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15170` → after: `L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15170) · [Before (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15170)

```diff
-             mk("deaths logged as")
+             LF("deaths logged as")
```

#### 1340. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15174` → after: `L15174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15174) · [Before (L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15174)

```diff
-             Qk
+             EF
```

#### 1341. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15177) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15177)

```diff
-             mk("deaths")
+             LF("deaths")
```

#### 1342. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15181) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15181)

```diff
-             kk.to
+             FF.to
```

#### 1343. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15184) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15184)

```diff
-             Gk("or later")
+             yF("or later")
```

#### 1344. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15188)

```diff
-             (0, Bc.e)(kk.group)
+             (0, zU.d)(FF.group)
```

#### 1345. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15190` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15190) · [Before (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15190)

```diff
-             kk.from
+             FF.from
```

#### 1346. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15193` → after: `L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15193) · [Before (L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15193)

```diff
-             kk.to
+             FF.to
```

#### 1347. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15197) · [Before (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15197)

```diff
-             (0, Bc.k)(kk.lost)
+             (0, zU.m)(FF.lost)
```

#### 1348. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15200)

```diff
-             Gk("of the")
+             yF("of the")
```

#### 1349. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15203` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15203) · [Before (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15203)

```diff
-             (0, Bc.k)(kk.fromPlayers)
+             (0, zU.m)(FF.fromPlayers)
```

#### 1350. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15206` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15206) · [Before (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15206)

```diff
-             Gk("players who reached")
+             yF("players who reached")
```

#### 1351. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15209` → after: `L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15209) · [Before (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15209)

```diff
-             kk.from
+             FF.from
```

#### 1352. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15212` → after: `L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15212) · [Before (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15212)

```diff
-             Gk("didn't reach")
+             yF("didn't reach")
```

#### 1353. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15215` → after: `L15215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15215) · [Before (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15215)

```diff
-             hk
+             VF
```

#### 1354. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15217` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15217) · [Before (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15217)

```diff
-             Jk
+             uF
```

#### 1355. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15220` → after: `L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15220) · [Before (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15220)

```diff
-             ck
+             UF
```

#### 1356. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15223` → after: `L15223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15223) · [Before (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15223)

```diff
-             Gk("in 100 players who get to")
+             yF("in 100 players who get to")
```

#### 1357. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15226` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15226) · [Before (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15226)

```diff
-             kk.from
+             FF.from
```

#### 1358. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15229` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15229) · [Before (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15229)

```diff
-             Gk("don't get to")
+             yF("don't get to")
```

#### 1359. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15232` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15232) · [Before (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15232)

```diff
-             hk
+             VF
```

#### 1360. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15236)

```diff
-             ck
+             UF
```

#### 1361. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15239) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15239)

```diff
-             Gk("of every 100 players who reach")
+             yF("of every 100 players who reach")
```

#### 1362. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15242` → after: `L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15242) · [Before (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15242)

```diff
-             kk.from
+             FF.from
```

#### 1363. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15244` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15244) · [Before (L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15244)

```diff
-             (0, Bc.k)(kk.fromPlayers)
+             (0, zU.m)(FF.fromPlayers)
```

#### 1364. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15246)

```diff
-             Gk("don't reach")
+             yF("don't reach")
```

#### 1365. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15249)

```diff
-             hk
+             VF
```

#### 1366. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15251) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15251)

```diff
-             (0, Bc.k)(kk.fromPlayers - kk.lost)
+             (0, zU.m)(FF.fromPlayers - FF.lost)
```

#### 1367. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15253)

```diff
-             Jk
+             uF
```

#### 1368. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15257` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15257) · [Before (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15257)

```diff
-             ck
+             UF
```

#### 1369. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15260) · [Before (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15260)

```diff
-             Gk("of every 100 players who reach")
+             yF("of every 100 players who reach")
```

#### 1370. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15263` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15263) · [Before (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15263)

```diff
-             kk.from
+             FF.from
```

#### 1371. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15266` → after: `L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15266) · [Before (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15266)

```diff
-             Gk("don't reach")
+             yF("don't reach")
```

#### 1372. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15269` → after: `L15269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15269) · [Before (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15269)

```diff
-             hk
+             VF
```

#### 1373. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15271` → after: `L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15271) · [Before (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15271)

```diff
-               (0, Bc.k)(kk.lost)
+               (0, zU.m)(FF.lost)
```

#### 1374. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15274` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15274) · [Before (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15274)

```diff
-               Gk("of")
+               yF("of")
```

#### 1375. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15277` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15277) · [Before (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15277)

```diff
-               (0, Bc.k)(kk.fromPlayers)
+               (0, zU.m)(FF.fromPlayers)
```

#### 1376. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15279` → after: `L15279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15279) · [Before (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15279)

```diff
-               Jk
+               uF
```

#### 1377. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15282` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15282) · [Before (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15282)

```diff
-             Gk("in")
+             yF("in")
```

#### 1378. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15285` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15285) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15285)

```diff
-             kk.category
+             FF.category
```

#### 1379. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15289) · [Before (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15289)

```diff
-             (0, Bc.k)(kk.count)
+             (0, zU.m)(FF.count)
```

#### 1380. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15292)

```diff
-             Gk("of")
+             yF("of")
```

#### 1381. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15295` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15295) · [Before (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15295)

```diff
-             (0, Bc.k)(kk.total)
+             (0, zU.m)(FF.total)
```

#### 1382. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15297` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15297) · [Before (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15297)

```diff
-           `:null,xk=Mp(kk.count,kk.total),Hk=gp(kk.death,Gk);return mk?{label:2*kk.count>kk.total?Gk("Most deaths"):Gk("Many deaths"),parts:[null!==ck&&void 0!==ck?ck:`
+           `:null,ZF=ZQ(FF.count,FF.total),pF=rQ(FF.death,yF);return LF?{label:2*FF.count>FF.total?yF("Most deaths"):yF("Many deaths"),parts:[null!==UF&&void 0!==UF?UF:`
```

#### 1383. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15299) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15299)

```diff
-             xk
+             ZF
```

#### 1384. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15302) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15302)

```diff
-             Gk("in 100")
+             yF("in 100")
```

#### 1385. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15306)

```diff
-             Gk("happen near")
+             yF("happen near")
```

#### 1386. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15309) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15309)

```diff
-             Xp(kk.square)
+             HQ(FF.square)
```

#### 1387. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15312` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15312) · [Before (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15312)

```diff
-             hk
+             VF
```

#### 1388. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15316) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15316)

```diff
-             Gk("Death hotspot")
+             yF("Death hotspot")
```

#### 1389. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15319)

```diff
-             hk
+             VF
```

#### 1390. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15321` → after: `L15321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15321) · [Before (L15321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15321)

```diff
-           `,parts:[null!==ck&&void 0!==ck?ck:`
+           `,parts:[null!==UF&&void 0!==UF?UF:`
```

#### 1391. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15323) · [Before (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15323)

```diff
-             xk
+             ZF
```

#### 1392. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15326) · [Before (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15326)

```diff
-             Gk("of every 100")
+             yF("of every 100")
```

#### 1393. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15330) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15330)

```diff
-             hk
+             VF
```

#### 1394. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15333) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15333)

```diff
-             Gk("in the past week happened at")
+             yF("in the past week happened at")
```

#### 1395. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15336` → after: `L15336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15336) · [Before (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15336)

```diff
-             ep(kk.square)
+             uQ(FF.square)
```

#### 1396. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15340) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15340)

```diff
-             Gk("in")
+             yF("in")
```

#### 1397. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15343) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15343)

```diff
-             kk.category
+             FF.category
```

#### 1398. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15347) · [Before (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15347)

```diff
-             Gk("near")
+             yF("near")
```

#### 1399. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15350) · [Before (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15350)

```diff
-             Xp(kk.square)
+             HQ(FF.square)
```

#### 1400. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15353` → after: `L15353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15353) · [Before (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15353)

```diff
-             Qk
+             EF
```

#### 1401. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15355` → after: `L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15355) · [Before (L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15355)

```diff
-             hk
+             VF
```

#### 1402. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15358` → after: `L15358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15358) · [Before (L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15358)

```diff
-             Gk("in 100 minutes of play")
+             yF("in 100 minutes of play")
```

#### 1403. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15362) · [Before (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15362)

```diff
-             ep(mk, !1)
+             uQ(LF, !1)
```

#### 1404. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15364` → after: `L15364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15364) · [Before (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15364)

```diff
-               Mp(Qk, 1)
+               ZQ(EF, 1)
```

#### 1405. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15367` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15367) · [Before (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15367)

```diff
-               Gk("of 100")
+               yF("of 100")
```

#### 1406. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15370` → after: `L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15370) · [Before (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15370)

```diff
-             Gk("Busiest place")
+             yF("Busiest place")
```

#### 1407. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15373` → after: `L15373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15373) · [Before (L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15373)

```diff
-             Qk
+             EF
```

#### 1408. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15377) · [Before (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15377)

```diff
-             ep(kk.square)
+             uQ(FF.square)
```

#### 1409. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15379` → after: `L15379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15379) · [Before (L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15379)

```diff
-             Gk("with")
+             yF("with")
```

#### 1410. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15382` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15382) · [Before (L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15382)

```diff
-             hk
+             VF
```

#### 1411. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15385` → after: `L15385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15385) · [Before (L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15385)

```diff
-             Gk("of every 100 minutes played")
+             yF("of every 100 minutes played")
```

#### 1412. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15388` → after: `L15388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15388) · [Before (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15388)

```diff
-             0 === ck.length ? "" : `; ${Gk("next busiest")}: ${ck.join(", ")}`
+             0 === UF.length ? "" : `; ${yF("next busiest")}: ${UF.join(", ")}`
```

#### 1413. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15392)

```diff
-             Qk
+             EF
```

#### 1414. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15394` → after: `L15394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15394) · [Before (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15394)

```diff
-             (0, Bc.k)(hk)
+             (0, zU.m)(VF)
```

#### 1415. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15397` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15397) · [Before (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15397)

```diff
-             0 === mk ? ` ${Gk("players")}` : ""
+             0 === LF ? ` ${yF("players")}` : ""
```

#### 1416. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15401)

```diff
-             Gk("Players per")
+             yF("Players per")
```

#### 1417. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15404) · [Before (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15404)

```diff
-             kk.eventType
+             FF.eventType
```

#### 1418. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15407` → after: `L15407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15407) · [Before (L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15407)

```diff
-             Gk("event")
+             yF("event")
```

#### 1419. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15411)

```diff
-             Gk("Players at each")
+             yF("Players at each")
```

#### 1420. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15414) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15414)

```diff
-             kk.eventType
+             FF.eventType
```

#### 1421. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15417` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15417) · [Before (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15417)

```diff
-             np(ck.from, ck.to)
+             pQ(UF.from, UF.to)
```

#### 1422. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15420` → after: `L15420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15420) · [Before (L15420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15420)

```diff
-             ck.isOrLater ? ` ${Gk("or later")}` : ""
+             UF.isOrLater ? ` ${yF("or later")}` : ""
```

#### 1423. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15423` → after: `L15423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15423) · [Before (L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15423)

```diff
-             Gk("loses the most")
+             yF("loses the most")
```

#### 1424. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15425` → after: `L15425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15425) · [Before (L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15425)

```diff
-             (0, Bc.k)(ck.fromPlayers)
+             (0, zU.m)(UF.fromPlayers)
```

#### 1425. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15428)

```diff
-             (0, Bc.k)(ck.reached)
+             (0, zU.m)(UF.reached)
```

#### 1426. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15431)

```diff
-             Gk("players")
+             yF("players")
```

#### 1427. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15435)

```diff
-             hk
+             VF
```

#### 1428. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15437` → after: `L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15437) · [Before (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15437)

```diff
-             mk.join(", ")
+             LF.join(", ")
```

#### 1429. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15440)

```diff
-             kk.hasMore ? ", \u2026" : ""
+             FF.hasMore ? ", \u2026" : ""
```

#### 1430. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15443` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15443) · [Before (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15443)

```diff
-             xk
+             ZF
```

#### 1431. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15447) · [Before (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15447)

```diff
-             hk
+             VF
```

#### 1432. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15450)

```diff
-             Gk("This line, first inside")
+             yF("This line, first inside")
```

#### 1433. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15453` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15453) · [Before (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15453)

```diff
-             Gk("would log it")
+             yF("would log it")
```

#### 1434. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15456) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15456)

```diff
-             Gk("between minute")
+             yF("between minute")
```

#### 1435. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15459` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15459) · [Before (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15459)

```diff
-             kk.minute - 1
+             FF.minute - 1
```

#### 1436. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15462) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15462)

```diff
-             Gk("and")
+             yF("and")
```

#### 1437. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15465` → after: `L15465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15465) · [Before (L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15465)

```diff
-             kk.minute
+             FF.minute
```

#### 1438. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15469) · [Before (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15469)

```diff
-             Gk("Minute")
+             yF("Minute")
```

#### 1439. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15472)

```diff
-             kk.minute
+             FF.minute
```

#### 1440. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15476)

```diff
-             kk.ended
+             FF.ended
```

#### 1441. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15479) · [Before (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15479)

```diff
-             Gk("in 100 plays end")
+             yF("in 100 plays end")
```

#### 1442. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15482` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15482) · [Before (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15482)

```diff
-             Qk
+             EF
```

#### 1443. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15484` → after: `L15484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15484) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15484)

```diff
-             Gk("most games")
+             yF("most games")
```

#### 1444. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15486)

```diff
-             kk.typicalEnded
+             FF.typicalEnded
```

#### 1445. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15489)

```diff
-             kk.ended
+             FF.ended
```

#### 1446. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15492` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15492) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15492)

```diff
-             Gk("of every 100 sessions end")
+             yF("of every 100 sessions end")
```

#### 1447. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15495` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15495) · [Before (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15495)

```diff
-             Qk
+             EF
```

#### 1448. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15498` → after: `L15498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15498) · [Before (L15498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15498)

```diff
-             Gk("in a typical Bloxd game")
+             yF("in a typical Bloxd game")
```

#### 1449. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15500` → after: `L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15500) · [Before (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15500)

```diff
-             kk.typicalEnded
+             FF.typicalEnded
```

#### 1450. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15503` → after: `L15503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15503) · [Before (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15503)

```diff
-             Gk("do")
+             yF("do")
```

#### 1451. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15507)

```diff
-             Gk("Only")
+             yF("Only")
```

#### 1452. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15510)

```diff
-             (0, Bc.k)(kk.fewPlayers)
+             (0, zU.m)(FF.fewPlayers)
```

#### 1453. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15513` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15513) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15513)

```diff
-             Gk("players this week, so this is a hint.")
+             yF("players this week, so this is a hint.")
```

#### 1454. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15517)

```diff
-             Gk("Only")
+             yF("Only")
```

#### 1455. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15520) · [Before (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15520)

```diff
-             (0, Bc.k)(kk.fewPlayers)
+             (0, zU.m)(FF.fewPlayers)
```

#### 1456. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15523` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15523) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15523)

```diff
-             Gk("players this week, so this is a hint:")
+             yF("players this week, so this is a hint:")
```

#### 1457. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15527)

```diff
-             xk
+             ZF
```

#### 1458. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15530) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15530)

```diff
-             hk
+             VF
```

#### 1459. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15532` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15532) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15532)

```diff
-           `,...ck]:[xk,...Qk.parts]}}function qp(kk,mk){var Gk,Qk;const hk=null!==(Gk=null===(Qk=kk.stats)||void 0===Qk?void 0:Qk.rankingWindow.uniquePlayers)&&void 0!==Gk?Gk:0;return kk.heatmaps.flatMap((Gk=>Gk.events.flatMap((Qk=>{if(!(0,uZ.k)(Qk.eventType)||null!==(0,UJ.h)(Qk. … [truncated]
+           `,...UF]:[ZF,...EF.parts]}}function JQ(FF,LF){var yF,EF;const VF=null!==(yF=null===(EF=FF.stats)||void 0===EF?void 0:EF.rankingWindow.uniquePlayers)&&void 0!==yF?yF:0;return FF.heatmaps.flatMap((yF=>yF.events.flatMap((EF=>{if(!(0,XN.l)(EF.eventType)||null!==(0,Gu.g)(EF. … [truncated]
```

#### 1460. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15534)

```diff
-             Qk.eventType
+             EF.eventType
```

#### 1461. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15536` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15536) · [Before (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15536)

```diff
-             Qk.eventValue
+             EF.eventValue
```

#### 1462. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15538` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15538) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15538)

```diff
-           `,selection:Gp(Gk,Qk),score:(Hk.count/xk-tl)*hk}]}))))}function Cp(kk){var mk,Gk;if((null!==(mk=null===(Gk=kk.stats)||void 0===Gk?void 0:Gk.rankingWindow.uniquePlayers)&&void 0!==mk?mk:0)<ul)return[];const Qk=mp(kk,Cn(kk),ul),hk=Qp(kk,ul);return[...null===Qk?[]:[Qk],... … [truncated]
+           `,selection:xv(yF,EF),score:(pF.count/ZF-Wv)*VF}]}))))}function GQ(FF){var LF,yF;if((null!==(LF=null===(yF=FF.stats)||void 0===yF?void 0:yF.rankingWindow.uniquePlayers)&&void 0!==LF?LF:0)<gv)return[];const EF=Yv(FF,bC(FF),gv),VF=Tv(FF,gv);return[...null===EF?[]:[EF],... … [truncated]
```

#### 1463. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15540` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15540) · [Before (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15540)

```diff
-             mk[Gk - 1]
+             LF[yF - 1]
```

#### 1464. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15543)

```diff
-             kk
+             FF
```

#### 1465. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15545)

```diff
-           `])).some((kk=>Pp.test(kk)))&&!mk.some((kk=>Lp.test(kk)))}((0,gJ.n)(kk.to))&&kk.players>=Rp&&kk.players>=kk.fromPlayers*op));if(1!==hk.length)return null;const[ck]=hk;return{step:mk.from,fromPlayers:ck.fromPlayers,event:(0,gJ.n)(ck.to),players:ck.players}}function Tp(kk … [truncated]
+           `])).some((FF=>vQ.test(FF)))&&!LF.some((FF=>QQ.test(FF)))}((0,eu.k)(FF.to))&&FF.players>=bQ&&FF.players>=FF.fromPlayers*eQ));if(1!==VF.length)return null;const[UF]=VF;return{step:LF.from,fromPlayers:UF.fromPlayers,event:(0,eu.k)(UF.to),players:UF.players}}function aQ(FF … [truncated]
```

#### 1466. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15547-L15548` → after: `L15547-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15547-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15547-L15548) · [Before (L15547-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15547-L15548)

```diff
-             xk.params[hk]
-           })`;return Bj(ck,xk.callback,xk.params[mk],Gk,Hk,Qk)}}function Np(kk){return mk=>{const Gk=zj(mk,[]);return null!==Gk&&kk.test(Gk.code)?Gk:null}}const Wp=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Vp=new Set(["e … [truncated]
+             ZF.params[VF]
+           })`;return hr(UF,ZF.callback,ZF.params[LF],yF,pF,EF)}}function KQ(FF){return LF=>{const yF=sr(LF,[]);return null!==yF&&FF.test(yF.code)?yF:null}}const cQ=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),mQ=new Set(["e … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15550)

```diff
-             mk("and")
+             LF("and")
```

#### 1468. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15552) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15552)

```diff
-           `:", "],{code:Gk}]))}const Gq=3;const Qq=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,hq=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,cq=3,xq=.15,Hq=5,Jq=.1,dq=3,Zq=3,jq=2;function Mq( … [truncated]
+           `:", "],{code:yF}]))}const YQ=3;const xQ=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,TQ=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,iQ=3,dQ=.15,FM=5,LM=.1,yM=3,EM=3,VM=2;function UM( … [truncated]
```

#### 1469. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15554` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15554) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15554)

```diff
-             kk
+             FF
```

#### 1470. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15557) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15557)

```diff
-             mk
+             LF
```

#### 1471. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15559)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Xq(kk,mk){return kk.filter((kk=>kk.fromPlayers>=Math.max(Hq,mk*Jq)&&1-kk.reached/kk.fromPlayers>xq)).sort(((kk,mk)=>kk.reached/kk.fromPlayers-mk.reached/mk.fromPlayers||mk.fromPlayers-mk.reached-(kk.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function uM(FF,LF){return FF.filter((FF=>FF.fromPlayers>=Math.max(FM,LF*LM)&&1-FF.reached/FF.fromPlayers>dQ)).sort(((FF,LF)=>FF.reached/FF.fromPlayers-LF.reached/LF.fromPlayers||LF.fromPlayers-LF.reached-(FF.fro … [truncated]
```

#### 1472. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15561)

```diff
-             Jk.from.split(" / ").slice(0, -1).join(" / ")
+             uF.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1473. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15563` → after: `L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15563) · [Before (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15563)

```diff
-             kk.type
+             FF.type
```

#### 1474. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15565` → after: `L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15565) · [Before (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15565)

```diff
-           `,Qk=null!==(xk=ck.get(Gk))&&void 0!==xk?xk:{steps:[],firstPlayers:0,lastFrom:Jk.from,lastNumber:-1/0};Qk.steps.push({from:nq(Jk.from),to:nq(Jk.to),fromPlayers:Jk.fromPlayers,reached:Jk.players,isEnd:!1}),Qk.firstPlayers=Math.max(Qk.firstPlayers,Jk.fromPlayers),mk.to>Qk … [truncated]
+           `,EF=null!==(ZF=UF.get(yF))&&void 0!==ZF?ZF:{steps:[],firstPlayers:0,lastFrom:uF.from,lastNumber:-1/0};EF.steps.push({from:ZM(uF.from),to:ZM(uF.to),fromPlayers:uF.fromPlayers,reached:uF.players,isEnd:!1}),EF.firstPlayers=Math.max(EF.firstPlayers,uF.fromPlayers),LF.to>EF … [truncated]
```

#### 1475. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15567)

```diff
-             mk.type
+             LF.type
```

#### 1476. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15570)

```diff
-             mk.value
+             LF.value
```

#### 1477. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15572-L15573` → after: `L15572-L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15572-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15572-L15573) · [Before (L15572-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15572-L15573)

```diff
-           `)})),Gk=void 0===kk?Jk.steps:[...Jk.steps,{from:nq(kk.from),to:nq(kk.to),fromPlayers:kk.fromPlayers,reached:kk.players,isEnd:!0}];Gk.length>=cq&&Jk.firstPlayers>=mk&&(null===Hk||Jk.firstPlayers>Hk.firstPlayers)&&(Hk={steps:Gk,firstPlayers:Jk.firstPlayers})}return Hk}(k … [truncated]
-             mk.toLocaleString("en-US")
+           `)})),yF=void 0===FF?uF.steps:[...uF.steps,{from:ZM(FF.from),to:ZM(FF.to),fromPlayers:FF.fromPlayers,reached:FF.players,isEnd:!0}];yF.length>=iQ&&uF.firstPlayers>=LF&&(null===pF||uF.firstPlayers>pF.firstPlayers)&&(pF={steps:yF,firstPlayers:uF.firstPlayers})}return pF}(F … [truncated]
+             LF.toLocaleString("en-US")
```

#### 1478. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15575` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15575) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15575)

```diff
-             mk
+             LF
```

#### 1479. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15578)

```diff
-             Gk(kk.fromPlayers)
+             yF(FF.fromPlayers)
```

#### 1480. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15581-L15582` → after: `L15581-L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15581-L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15581-L15582) · [Before (L15581-L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15581-L15582)

```diff
-             Gk(kk.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,Nc.g)(mk,Qk,(0,Nc.m)("\\d,.")).length>0}(kk,Gk))).slice(0,"young"===Qk?0:me(Qk)?jq:Zq)}function Rq(kk,mk,Gk,Qk){const hk=me(Gk),ck=mk[0]===kk.steps[0],xk=Qk(ck?"Hardest steps":"Next hardest steps"),Hk="week"===kk.since?Qk("past week") … [truncated]
+             yF(FF.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,BU.f)(LF,EF,(0,BU.m)("\\d,.")).length>0}(FF,yF))).slice(0,"young"===EF?0:YC(EF)?VM:EM)}function eM(FF,LF,yF,EF){const VF=YC(yF),UF=LF[0]===FF.steps[0],ZF=EF(UF?"Hardest steps":"Next hardest steps"),pF="week"===FF.since?EF("past week") … [truncated]
```

#### 1481. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15584)

```diff
-             xk
+             ZF
```

#### 1482. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15586` → after: `L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15586) · [Before (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15586)

```diff
-             Hk
+             pF
```

#### 1483. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15589` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15589) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15589)

```diff
-             Qk("get to")
+             EF("get to")
```

#### 1484. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15592)

```diff
-             mk.to
+             LF.to
```

#### 1485. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15596)

```diff
-             kk.isFew ? `${(0,Bc.k)(ck)} ${Qk("of the")} ${(0,Bc.k)(mk.fromPlayers)}` : `${xk=ck,Hk=mk.fromPlayers,String(xk>0?Math.max(1,Math.round(xk/Hk*100)):0)} ${Qk("in 100")}`
+             FF.isFew ? `${(0,zU.m)(UF)} ${EF("of the")} ${(0,zU.m)(LF.fromPlayers)}` : `${ZF=UF,pF=LF.fromPlayers,String(ZF>0?Math.max(1,Math.round(ZF/pF*100)):0)} ${EF("in 100")}`
```

#### 1486. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15599)

```diff
-             Qk("players who get to")
+             EF("players who get to")
```

#### 1487. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15602)

```diff
-             mk.from
+             LF.from
```

#### 1488. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15605` → after: `L15605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15605) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15605)

```diff
-             Qk("don't")
+             EF("don't")
```

#### 1489. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15608` → after: `L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15608) · [Before (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15608)

```diff
-             hk
+             VF
```

#### 1490. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15610` → after: `L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15610) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15610)

```diff
-           `,Jk]}}var xk,Hk;const dk=kk.isFew?(0,Bc.k)(ck):`
+           `,uF]}}var ZF,pF;const HF=FF.isFew?(0,zU.m)(UF):`
```

#### 1491. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15612)

```diff
-             Math.round(ck / mk.fromPlayers * 100)
+             Math.round(UF / LF.fromPlayers * 100)
```

#### 1492. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15615) · [Before (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15615)

```diff
-             (0, Bc.k)(mk.fromPlayers)
+             (0, zU.m)(LF.fromPlayers)
```

#### 1493. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15618` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15618) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15618)

```diff
-             (0, Bc.k)(mk.reached)
+             (0, zU.m)(LF.reached)
```

#### 1494. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15621` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15621) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15621)

```diff
-             Qk("players")
+             EF("players")
```

#### 1495. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15623` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15623) · [Before (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15623)

```diff
-               dk
+               HF
```

#### 1496. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15626-L15627` → after: `L15626-L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15626-L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15626-L15627) · [Before (L15626-L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15626-L15627)

```diff
-               Qk("get no further")
-             }) `,Jk]}}))}}const Pq=10,Lq=.25,iq=.9,Iq=20,Tq=.15,vq=5,Sq=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,uq=3,Dq=3,aq=2,wq=5,Eq=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               EF("get no further")
+             }) `,uF]}}))}}const bM=10,vM=.25,QM=.9,MM=20,wM=.15,aM=5,RM=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,qM=3,gM=3,fM=2,tM=5,XM=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1497. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15629` → after: `L15629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15629) · [Before (L15629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15629)

```diff
-             kk.eventType
+             FF.eventType
```

#### 1498. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15632` → after: `L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15632) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15632)

```diff
-             Gk
+             yF
```

#### 1499. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15634` → after: `L15634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15634) · [Before (L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15634)

```diff
-           `))})))return null;const mk=Object.fromEntries(kk.values.map((kk=>{let{value:mk,players:Gk}=kk;return[mk,Gk]}))),Gk=jM({[kk.gameCategory]:{[kk.eventType]:mk}},vq)[0];if(void 0===Gk)return null;const Qk=Gk.steps.filter((kk=>kk.from.players>=vq&&1-kk.share>Tq)).sort(((kk, … [truncated]
+           `))})))return null;const LF=Object.fromEntries(FF.values.map((FF=>{let{value:LF,players:yF}=FF;return[LF,yF]}))),yF=uA({[FF.gameCategory]:{[FF.eventType]:LF}},aM)[0];if(void 0===yF)return null;const EF=yF.steps.filter((FF=>FF.from.players>=aM&&1-FF.share>wM)).sort(((FF, … [truncated]
```

#### 1500. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15636) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15636)

```diff
-             Xk
+             GF
```

#### 1501. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15638` → after: `L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15638) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15638)

```diff
-             Uk
+             eF
```

#### 1502. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15640)

```diff
-           `);var Xk,Uk;const gk="numbers"===Zk.kind?"eventValues":"spot"===Zk.kind?"heatmap":"playersPerEvent";return[{name:ek,eventType:mk.eventType,players:Hk,names:Kq(mk.eventType,mk.values.map((kk=>{let{value:mk}=kk;return mk}))),valueKeys:mk.values.flatMap((kk=>{let{value:mk … [truncated]
+           `);var GF,eF;const bF="numbers"===NF.kind?"eventValues":"spot"===NF.kind?"heatmap":"playersPerEvent";return[{name:JF,eventType:LF.eventType,players:pF,names:nM(LF.eventType,LF.values.map((FF=>{let{value:LF}=FF;return LF}))),valueKeys:LF.values.flatMap((FF=>{let{value:LF … [truncated]
```

#### 1503. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15642` → after: `L15642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15642) · [Before (L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15642)

```diff
-             (0, Bc.F)(mk)
+             (0, zU.I)(LF)
```

#### 1504. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15644` → after: `L15644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15644) · [Before (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15644)

```diff
-           `;return kk.names.some((kk=>{const mk=(0,Bc.F)(kk);return""!==mk&&(Gk.includes(`
+           `;return FF.names.some((FF=>{const LF=(0,zU.I)(FF);return""!==LF&&(yF.includes(`
```

#### 1505. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15646` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15646) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15646)

```diff
-             mk
+             LF
```

#### 1506. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15650` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15650) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15650)

```diff
-             mk
+             LF
```

#### 1507. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15654)

```diff
-             mk
+             LF
```

#### 1508. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15656` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15656) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15656)

```diff
-           es `))}))}function Nq(kk,mk){const Gk=kk.valueKeys.length<=mk.valueKeys.length?kk:mk,Qk=new Set(Gk===kk?mk.valueKeys:kk.valueKeys),hk=Gk.valueKeys.filter((kk=>Qk.has(kk))).length;return hk>0&&2*hk>=Gk.valueKeys.length}function Wq(kk,mk,Gk){const Qk="young"===mk,hk={stat … [truncated]
+           es `))}))}function KM(FF,LF){const yF=FF.valueKeys.length<=LF.valueKeys.length?FF:LF,EF=new Set(yF===FF?LF.valueKeys:FF.valueKeys),VF=yF.valueKeys.filter((FF=>EF.has(FF))).length;return VF>0&&2*VF>=yF.valueKeys.length}function cM(FF,LF,yF){const EF="young"===LF,VF={stat … [truncated]
```

#### 1509. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15658` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15658) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15658)

```diff
-             Vq(kk, Qk, ck, Gk)
+             mM(FF, EF, UF, yF)
```

#### 1510. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15662` → after: `L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15662) · [Before (L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15662)

```diff
-             (0, Bc.k)(hk.players)
+             (0, zU.m)(VF.players)
```

#### 1511. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15665) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15665)

```diff
-             Qk("players so far")
+             EF("players so far")
```

#### 1512. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15669)

```diff
-             (0, Bc.k)(hk.players)
+             (0, zU.m)(VF.players)
```

#### 1513. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15672)

```diff
-             Qk("players sent it")
+             EF("players sent it")
```

#### 1514. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15675` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15675) · [Before (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15675)

```diff
-             Gk
+             yF
```

#### 1515. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15679` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15679) · [Before (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15679)

```diff
-             hk
+             VF
```

#### 1516. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15681` → after: `L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15681) · [Before (L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15681)

```diff
-             (0, Bc.k)(ck)
+             (0, zU.m)(UF)
```

#### 1517. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15684)

```diff
-             0 === Gk || mk ? ` ${Qk("players")}` : ""
+             0 === yF || LF ? ` ${EF("players")}` : ""
```

#### 1518. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15688) · [Before (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15688)

```diff
-             kk.join(", ")
+             FF.join(", ")
```

#### 1519. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15691)

```diff
-             hk.hasMore ? ", \u2026" : ""
+             VF.hasMore ? ", \u2026" : ""
```

#### 1520. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15695` → after: `L15695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15695) · [Before (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15695)

```diff
-             ck
+             UF
```

#### 1521. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15697)

```diff
-             Gk
+             yF
```

#### 1522. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15700` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15700) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15700)

```diff
-             ck
+             UF
```

#### 1523. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15702` → after: `L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15702) · [Before (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15702)

```diff
-               Gk
+               yF
```

#### 1524. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15705` → after: `L15705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15705) · [Before (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15705)

```diff
-               hk.isFirstAndLast ? "" : `, ${Qk("most first")}`
+               VF.isFirstAndLast ? "" : `, ${EF("most first")}`
```

#### 1525. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15708` → after: `L15708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15708) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15708)

```diff
-             hk.to
+             VF.to
```

#### 1526. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15711` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15711) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15711)

```diff
-             Qk("or later")
+             EF("or later")
```

#### 1527. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15715) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15715)

```diff
-             (0, Bc.k)(hk.fromPlayers)
+             (0, zU.m)(VF.fromPlayers)
```

#### 1528. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15718) · [Before (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15718)

```diff
-             Qk("players got to")
+             EF("players got to")
```

#### 1529. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15721` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15721) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15721)

```diff
-             hk.from
+             VF.from
```

#### 1530. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15723` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15723) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15723)

```diff
-             Qk("only")
+             EF("only")
```

#### 1531. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15726` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15726) · [Before (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15726)

```diff
-             (0, Bc.k)(hk.reached)
+             (0, zU.m)(VF.reached)
```

#### 1532. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15729` → after: `L15729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15729) · [Before (L15729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15729)

```diff
-             Qk("got to")
+             EF("got to")
```

#### 1533. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15732` → after: `L15732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15732) · [Before (L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15732)

```diff
-             kk
+             FF
```

#### 1534. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15734` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15734) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15734)

```diff
-             Gk
+             yF
```

#### 1535. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15737)

```diff
-             hk.from
+             VF.from
```

#### 1536. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15740)

```diff
-             kk
+             FF
```

#### 1537. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15743)

```diff
-             Qk("loses the most")
+             EF("loses the most")
```

#### 1538. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15745` → after: `L15745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15745) · [Before (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15745)

```diff
-             (0, Bc.k)(hk.fromPlayers)
+             (0, zU.m)(VF.fromPlayers)
```

#### 1539. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15748` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15748) · [Before (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15748)

```diff
-             (0, Bc.k)(hk.reached)
+             (0, zU.m)(VF.reached)
```

#### 1540. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15751` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15751) · [Before (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15751)

```diff
-             Qk("players")
+             EF("players")
```

#### 1541. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15753` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15753) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15753)

```diff
-             Gk
+             yF
```

#### 1542. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15755)

```diff
-             Qk("few players")
+             EF("few players")
```

#### 1543. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15759) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15759)

```diff
-             Qk("the usual number is about")
+             EF("the usual number is about")
```

#### 1544. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15762)

```diff
-             mc(hk.median)
+             dV(VF.median)
```

#### 1545. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15764` → after: `L15764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15764) · [Before (L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15764)

```diff
-             Qk("this week")
+             EF("this week")
```

#### 1546. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15767` → after: `L15767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15767) · [Before (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15767)

```diff
-             Qk("the middle number this week is")
+             EF("the middle number this week is")
```

#### 1547. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15770` → after: `L15770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15770) · [Before (L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15770)

```diff
-             mc(hk.median)
+             dV(VF.median)
```

#### 1548. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15772)

```diff
-             Qk("and half are between")
+             EF("and half are between")
```

#### 1549. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15775` → after: `L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15775) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15775)

```diff
-             mc(hk.p25)
+             dV(VF.p25)
```

#### 1550. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15778` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15778) · [Before (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15778)

```diff
-             Qk("and")
+             EF("and")
```

#### 1551. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15781` → after: `L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15781) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15781)

```diff
-             mc(hk.p75)
+             dV(VF.p75)
```

#### 1552. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15783` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15783) · [Before (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15783)

```diff
-               (0, Bc.k)(hk.players)
+               (0, zU.m)(VF.players)
```

#### 1553. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15786)

```diff
-               Qk("players")
+               EF("players")
```

#### 1554. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15789` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15789) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15789)

```diff
-               kk
+               FF
```

#### 1555. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15792` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15792) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15792)

```diff
-             2 * hk.count > hk.total ? Qk("most happen near") : Qk("lots happen near")
+             2 * VF.count > VF.total ? EF("most happen near") : EF("lots happen near")
```

#### 1556. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15795` → after: `L15795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15795) · [Before (L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15795)

```diff
-             hk.x + kk
+             VF.x + FF
```

#### 1557. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15797) · [Before (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15797)

```diff
-             hk.z + kk
+             VF.z + FF
```

#### 1558. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15799` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15799) · [Before (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15799)

```diff
-             Qk("this week")
+             EF("this week")
```

#### 1559. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15802-L15805` → after: `L15802-L15805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15802-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15802-L15805) · [Before (L15802-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15802-L15805)

```diff
-             function(kk, mk) {
-               const Gk = mk > 0 ? Math.round(kk / mk * 100) : 0;
-               return String(kk > 0 ? Math.max(1, Gk) : 0)
-             }(hk.count, hk.total)
+             function(FF, LF) {
+               const yF = LF > 0 ? Math.round(FF / LF * 100) : 0;
+               return String(FF > 0 ? Math.max(1, yF) : 0)
+             }(VF.count, VF.total)
```

#### 1560. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15808` → after: `L15808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15808) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15808)

```diff
-             Qk("of every 100 in the past week happened at")
+             EF("of every 100 in the past week happened at")
```

#### 1561. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15811` → after: `L15811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15811) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15811)

```diff
-             hk.x
+             VF.x
```

#### 1562. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15814` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15814) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15814)

```diff
-             Qk("to")
+             EF("to")
```

#### 1563. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15817)

```diff
-             hk.x + kk
+             VF.x + FF
```

#### 1564. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15819` → after: `L15819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15819) · [Before (L15819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15819)

```diff
-             hk.z
+             VF.z
```

#### 1565. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15822` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15822) · [Before (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15822)

```diff
-             Qk("to")
+             EF("to")
```

#### 1566. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15825` → after: `L15825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15825) · [Before (L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15825)

```diff
-             hk.z + kk
+             VF.z + FF
```

#### 1567. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15827-L15829` → after: `L15827-L15829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15827-L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15827-L15829) · [Before (L15827-L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15827-L15829)

```diff
-           `}}}Gk(9588);const zq=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Aq=/(\d+(?:\.\d+)?)\s?%/g,yq=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|did … [truncated]
-             ",HC=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${xC}`,"
-             g "),JC=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
+           `}}}yF(9521);const hM=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,zM=/(\d+(?:\.\d+)?)\s?%/g,BM=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|did … [truncated]
+             ",Fw=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${dM}`,"
+             g "),Lw=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
```

#### 1568. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15845` → after: `L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15845) · [Before (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15845)

```diff
-             `]$/g,"")})),...(null!==(mk=kk.calls)&&void 0!==mk?mk:[]).flatMap((kk=>{let{strings:mk}=kk;return mk})),...(null!==(Gk=kk.messages)&&void 0!==Gk?Gk:[]).map((kk=>{let{text:mk}=kk;return mk})),...kk.playerText,...kk.events.flatMap((kk=>{let{eventType:mk,values:Gk}=kk;re … [truncated]
+             `]$/g,"")})),...(null!==(LF=FF.calls)&&void 0!==LF?LF:[]).flatMap((FF=>{let{strings:LF}=FF;return LF})),...(null!==(yF=FF.messages)&&void 0!==yF?yF:[]).map((FF=>{let{text:LF}=FF;return LF})),...FF.playerText,...FF.events.flatMap((FF=>{let{eventType:LF,values:yF}=FF;re … [truncated]
```

#### 1569. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15850` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15850) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15850)

```diff
-             }( ? ![\\w$])`).test(kk)||(0,Nc.g)(kk,new RegExp(`
+             }( ? ![\\w$])`).test(FF)||(0,BU.f)(FF,new RegExp(`
```

#### 1570. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15854` → after: `L15854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15854) · [Before (L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15854)

```diff
-             s *= ( ? ![ => ])`),Nc.o).length>0||qj(kk,mk)||new RegExp(`( ? : ^ | [{
+             s *= ( ? ![ => ])`),BU.q).length>0||br(FF,LF)||new RegExp(`( ? : ^ | [{
```

#### 1571. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15860` → after: `L15860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15860) · [Before (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15860)

```diff
-                 `,"m").test(kk)}const qC=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,CC=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                 `,"m").test(FF)}const Cw=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Jw=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1572. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15867` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15867) · [Before (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15867)

```diff
-                       if (null === kk || null === mk || void 0 === mk || kk.length > Bc.s || !kk.includes("/") || ! function(kk) {
+                       if (null === FF || null === LF || void 0 === LF || FF.length > zU.w || !FF.includes("/") || ! function(FF) {
```

#### 1573. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15875` → after: `L15875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15875) · [Before (L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15875)

```diff
-                           return !mk && !Gk && !(0, UJ.l)(kk)
+                           return !LF && !yF && !(0, Gu.j)(FF)
```

#### 1574. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15877` → after: `L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15877) · [Before (L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15877)

```diff
-                       const Qk = [...mk.playerText, ...(null !== (Gk = mk.messages) && void 0 !== Gk ? Gk : []).map((kk => {
+                       const EF = [...LF.playerText, ...(null !== (yF = LF.messages) && void 0 !== yF ? yF : []).map((FF => {
```

#### 1575. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15886-L15887` → after: `L15886-L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15886-L15887) · [Before (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15886-L15887)

```diff
-                         const kk = null !== (ck = null !== (xk = null !== (Hk = Jk[1]) && void 0 !== Hk ? Hk : Jk[2]) && void 0 !== xk ? xk : Jk[3]) && void 0 !== ck ? ck : Jk[4];
-                         for (const [mk] of(0, Nc.g)(kk, qC, (0, Nc.m)("\\w/:."))) {
+                         const FF = null !== (UF = null !== (ZF = null !== (pF = uF[1]) && void 0 !== pF ? pF : uF[2]) && void 0 !== ZF ? ZF : uF[3]) && void 0 !== UF ? UF : uF[4];
+                         for (const [LF] of(0, BU.f)(FF, Cw, (0, BU.m)("\\w/:."))) {
```

#### 1576. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15896` → after: `L15896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15896) · [Before (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15896)

```diff
-                       return `(?:${kk.split("|").map((kk=>`[${kk[0].toUpperCase()}${kk[0]}]${kk.slice(1)}`)).join("|")})`
+                       return `(?:${FF.split("|").map((FF=>`[${FF[0].toUpperCase()}${FF[0]}]${FF.slice(1)}`)).join("|")})`
```

#### 1577. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15901` → after: `L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15901) · [Before (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15901)

```diff
-                       TC = `${IC}(?:\\s+(?:${IC}|\\d{1,3}))*`,
+                       ww = `${Mw}(?:\\s+(?:${Mw}|\\d{1,3}))*`,
```

#### 1578. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15906-L15908` → after: `L15906-L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15906-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15906-L15908) · [Before (L15906-L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15906-L15908)

```diff
-                       aC = new RegExp(`\\b${LC}\\s+${iC}the\\s+((?:(?:${DC})\\s+){1,3}(?:[a-z]+\\s+)?(?:${vC}))\\b`, "gi"),
-                       wC = new RegExp(`\\b${LC}\\s+${iC}(?:(the|a|an)\\s+)?(${TC}(?:\\s+(?:${vC}))?)(?![\\w'\u2019-])`, "g"),
-                       EC = new RegExp(`\\b${PC("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${TC}(?:\\s+(?:${vC}))?|(?:(?:${DC}) … [truncated]
+                       fw = new RegExp(`\\b${vw}\\s+${Qw}the\\s+((?:(?:${gw})\\s+){1,3}(?:[a-z]+\\s+)?(?:${aw}))\\b`, "gi"),
+                       tw = new RegExp(`\\b${vw}\\s+${Qw}(?:(the|a|an)\\s+)?(${ww}(?:\\s+(?:${aw}))?)(?![\\w'\u2019-])`, "g"),
+                       Xw = new RegExp(`\\b${bw("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${ww}(?:\\s+(?:${aw}))?|(?:(?:${gw}) … [truncated]
```

#### 1579. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15920` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15920) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15920)

```diff
-                       return (null !== (mk = null === (Gk = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : "").trim()
+                       return (null !== (LF = null === (yF = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(FF)) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : "").trim()
```

#### 1580. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15924)

```diff
-                       return kk.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((kk => "" !== kk)).map((kk => kk.length > 4 && kk.endsWith("ies") ? `${kk.slice(0,-3)}y` : kk.length > 3 && /[^s]s$/.test(kk) ? kk.slice(0, -1) : kk))
+                       return FF.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((FF => "" !== FF)).map((FF => FF.length > 4 && FF.endsWith("ies") ? `${FF.slice(0,-3)}y` : FF.length > 3 && /[^s]s$/.test(FF) ? FF.slice(0, -1) : FF))
```

#### 1581. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15928-L15929` → after: `L15928-L15929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15928-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15928-L15929) · [Before (L15928-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15928-L15929)

```diff
-                       const Gk = mk.map((kk => kk.length > 2 && /[^aeiou]y$/.test(kk) ? `${(0,Bc.h)(kk.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(kk) ? `${(0,Bc.h)(kk.slice(0,-1))}(?:e?s|e)?` : `${(0,Bc.h)(kk)}(?:e?s)?`)).join("[\\s_-]*");
-                       return (0, Nc.g)(kk, new RegExp(`${Gk}(?![a-z\\d])`), (0, Nc.m)("a-z\\d")).length > 0
+                       const yF = LF.map((FF => FF.length > 2 && /[^aeiou]y$/.test(FF) ? `${(0,zU.k)(FF.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(FF) ? `${(0,zU.k)(FF.slice(0,-1))}(?:e?s|e)?` : `${(0,zU.k)(FF)}(?:e?s)?`)).join("[\\s_-]*");
+                       return (0, BU.f)(FF, new RegExp(`${yF}(?![a-z\\d])`), (0, BU.m)("a-z\\d")).length > 0
```

#### 1582. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15938` → after: `L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/116.js#L15938) · [Before (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/116.js#L15938)

```diff
-                         ck = new RegExp(`^(?:${vC})$`).test(hk) && Gk.length > 1 ? Gk.slice(0, -1) : Gk,
+                         UF = new RegExp(`^(?:${aw})$`).test(VF) && yF.length > 1 ? yF.slice(0, -1) : yF,
```
