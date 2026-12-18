# Changed — Bundle Modifications Report (Part 011 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `11 / 133` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (2815 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1135. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14483-L14488` → after: `L14483-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14483-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14483-L14488) · [Before (L14483-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14483-L14488)

```diff
-             dailyPlays: RO,
-             weeklyPlayers: null === EO || EO.rankingWindow.days !== Dp ? null : EO.rankingWindow.uniquePlayers,
-             sessions: null === XO || null === pO ? null : {
-               days: XO.days,
-               percents: pO.points.map((OO => OO.percent)),
-               typicalPercents: null !== (aO = null === (QO = OO.baseline) || void 0 === QO ? void 0 : QO.dropoffCurve.survivalPercents.map((OO => OO.p50))) && void 0 !== aO ? aO : []
+             dailyPlays: ze,
+             weeklyPlayers: null === me || me.rankingWindow.days !== qX ? null : me.rankingWindow.uniquePlayers,
+             sessions: null === He || null === Xe ? null : {
+               days: He.days,
+               percents: Xe.points.map((ee => ee.percent)),
+               typicalPercents: null !== (se = null === (Qe = ee.baseline) || void 0 === Qe ? void 0 : Qe.dropoffCurve.survivalPercents.map((ee => ee.p50))) && void 0 !== se ? se : []
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14490-L14492` → after: `L14490-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14490-L14492) · [Before (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14490-L14492)

```diff
-             averageSessionMinutes: null === sO ? null : {
-               now: sO / 6e4,
-               typical: null === xO ? null : xO.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === je ? null : {
+               now: je / 6e4,
+               typical: null === ue ? null : ue.sessionMs.p50 / 6e4
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14494-L14497` → after: `L14494-L14497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14494-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14494-L14497) · [Before (L14494-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14494-L14497)

```diff
-             sessionsPerPlayer: null === AO || null === EO ? null : {
-               now: AO,
-               typical: null !== (LO = null === xO || void 0 === xO ? void 0 : xO.sessionsPerPlayer.p50) && void 0 !== LO ? LO : null,
-               days: EO.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === Ke || null === me ? null : {
+               now: Ke,
+               typical: null !== (xe = null === ue || void 0 === ue ? void 0 : ue.sessionsPerPlayer.p50) && void 0 !== xe ? xe : null,
+               days: me.sessionsPerPlayerWindowDays
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14499-L14501` → after: `L14499-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14499-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14499-L14501) · [Before (L14499-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14499-L14501)

```diff
-             playsPerDay: null === RO ? null : {
-               now: RO,
-               typical: "playsFalling" === (null === wO || void 0 === wO ? void 0 : wO.kind) ? wO.previous : null !== (gO = null === xO || void 0 === xO ? void 0 : xO.dailyPlays.p50) && void 0 !== gO ? gO : null
+             playsPerDay: null === ze ? null : {
+               now: ze,
+               typical: "playsFalling" === (null === de || void 0 === de ? void 0 : de.kind) ? de.previous : null !== (Re = null === ue || void 0 === ue ? void 0 : ue.dailyPlays.p50) && void 0 !== Re ? Re : null
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14504-L14505` → after: `L14504-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14504-L14505) · [Before (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14504-L14505)

```diff
-               plays: UO.flatMap((OO => null === OO.plays ? [] : [OO.plays])),
-               sessionMinutes: UO.flatMap((OO => null === OO.avgSessionMs ? [] : [OO.avgSessionMs / 6e4]))
+               plays: Ze.flatMap((ee => null === ee.plays ? [] : [ee.plays])),
+               sessionMinutes: Ze.flatMap((ee => null === ee.avgSessionMs ? [] : [ee.avgSessionMs / 6e4]))
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14507-L14513` → after: `L14507-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14507-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14507-L14513) · [Before (L14507-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14507-L14513)

```diff
-             flowSteps: CO,
-             progressSteps: ZO,
-             problem: KO,
-             deaths: cg(OO),
-             heatmapEvents: OO.heatmaps.map((OO => ({
-               gameCategory: OO.gameCategoryId,
-               eventTypes: [...new Set(OO.events.map((OO => OO.eventType)))]
+             flowSteps: Ve,
+             progressSteps: Fe,
+             problem: Se,
+             deaths: rR(ee),
+             heatmapEvents: ee.heatmaps.map((ee => ({
+               gameCategory: ee.gameCategoryId,
+               eventTypes: [...new Set(ee.events.map((ee => ee.eventType)))]
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14515-L14516` → after: `L14515-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14515-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14515-L14516) · [Before (L14515-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14515-L14516)

```diff
-             places: DX(OO),
-             loggedValues: VH(OO)
+             places: qH(ee),
+             loggedValues: Oy(ee)
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14520-L14523` → after: `L14520-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14520-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14520-L14523) · [Before (L14520-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14520-L14523)

```diff
-         function Ip(OO) {
-           return [...OO.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((OO => {
-             const DO = jM(OO[1]);
-             return null === DO ? [] : [DO.key]
+         function sX(ee) {
+           return [...ee.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ee => {
+             const Pe = WN(ee[1]);
+             return null === Pe ? [] : [Pe.key]
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14527-L14529` → after: `L14527-L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14527-L14529) · [Before (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14527-L14529)

```diff
-         function kp(OO) {
-           const DO = OO => OO.flatMap((OO => [OO.text, ...DO(OO.children)]));
-           return OO.blocks.flatMap((OO => "paragraph" === OO.kind ? [OO.text] : "list" === OO.kind ? DO(OO.items) : []))
+         function QX(ee) {
+           const Pe = ee => ee.flatMap((ee => [ee.text, ...Pe(ee.children)]));
+           return ee.blocks.flatMap((ee => "paragraph" === ee.kind ? [ee.text] : "list" === ee.kind ? Pe(ee.items) : []))
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14532-L14534` → after: `L14532-L14534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14532-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14532-L14534) · [Before (L14532-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14532-L14534)

```diff
-         function ap(OO, DO) {
-           const MO = (0, tH.g)(DO.toLowerCase());
-           return (0, oH.d)(OO.toLowerCase(), new RegExp(`${MO}(?![\\w])`), (0, oH.k)("\\w")).length > 0
+         function xX(ee, Pe) {
+           const Ne = (0, fy.f)(Pe.toLowerCase());
+           return (0, Iy.h)(ee.toLowerCase(), new RegExp(`${Ne}(?![\\w])`), (0, Iy.m)("\\w")).length > 0
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14537-L14541` → after: `L14537-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14537-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14537-L14541) · [Before (L14537-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14537-L14541)

```diff
-         function Qp(OO, DO, MO) {
-           var TO;
-           const SO = OO.filter((OO => ap(DO, OO.from) && ap(DO, OO.to))).sort(((OO, DO) => DO.fromPlayers - OO.fromPlayers)),
-             HO = null === MO || "flowStep" !== MO.kind && "progressStep" !== MO.kind ? void 0 : OO.find((OO => OO.from === MO.from && OO.to === MO.to));
-           return void 0 === HO || 0 !== SO.length && !SO.includes(HO) ? null !== (TO = SO[0]) && void 0 !== TO ? TO : null : HO
+         function RX(ee, Pe, Ne) {
+           var Me;
+           const qe = ee.filter((ee => xX(Pe, ee.from) && xX(Pe, ee.to))).sort(((ee, Pe) => Pe.fromPlayers - ee.fromPlayers)),
+             ye = null === Ne || "flowStep" !== Ne.kind && "progressStep" !== Ne.kind ? void 0 : ee.find((ee => ee.from === Ne.from && ee.to === Ne.to));
+           return void 0 === ye || 0 !== qe.length && !qe.includes(ye) ? null !== (Me = qe[0]) && void 0 !== Me ? Me : null : ye
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14544-L14545` → after: `L14544-L14545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14544-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14544-L14545) · [Before (L14544-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14544-L14545)

```diff
-         function Lp(OO) {
-           return OO < 100 ? Math.max(10, 10 * Math.round(OO / 10)) : Number(OO.toPrecision(2))
+         function LX(ee) {
+           return ee < 100 ? Math.max(10, 10 * Math.round(ee / 10)) : Number(ee.toPrecision(2))
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14548-L14549` → after: `L14548-L14549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14548-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14548-L14549) · [Before (L14548-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14548-L14549)

```diff
-         function gp(OO) {
-           return OO < 1e3 ? Math.round(OO) : Number(OO.toPrecision(2))
+         function mX(ee) {
+           return ee < 1e3 ? Math.round(ee) : Number(ee.toPrecision(2))
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14552-L14554` → after: `L14552-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14552-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14552-L14554) · [Before (L14552-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14552-L14554)

```diff
-         function zp(OO, DO) {
-           const MO = Math.max(VX, null === DO ? 0 : (DO - OO) * bX);
-           return Math.min(99, Math.round(OO + MO))
+         function hX(ee, Pe) {
+           const Ne = Math.max(bH, null === Pe ? 0 : (Pe - ee) * eX);
+           return Math.min(99, Math.round(ee + Ne))
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14557-L14558` → after: `L14557-L14558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14557-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14557-L14558) · [Before (L14557-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14557-L14558)

```diff
-         function Ep(OO, DO, MO) {
-           return OO + Math.max(OO * GX, null === DO ? 0 : (DO - OO) * bX, MO)
+         function uX(ee, Pe, Ne) {
+           return ee + Math.max(ee * PX, null === Pe ? 0 : (Pe - ee) * eX, Ne)
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14560` → after: `L14560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14560) · [Before (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14560)

```diff
-         const Pp = {
+         const HX = {
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14571-L14575` → after: `L14571-L14575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14571-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14571-L14575) · [Before (L14571-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14571-L14575)

```diff
-           xp = `(\\d{1,2}|${Object.keys(Pp).join("|")})`,
-           Xp = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xp}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xp}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           pp = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xp}[\\s-]*min(?:ute)?s?\\b|\\b${xp}[\\s-]*minute mark\\b`, "i"),
-           wp = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xp}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           Cp = [2, 5, 10, 20, 30];
+           XX = `(\\d{1,2}|${Object.keys(HX).join("|")})`,
+           dX = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${XX}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${XX}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           VX = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${XX}[\\s-]*min(?:ute)?s?\\b|\\b${XX}[\\s-]*minute mark\\b`, "i"),
+           FX = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${XX}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           SX = [2, 5, 10, 20, 30];
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14577-L14579` → after: `L14577-L14579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14577-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14577-L14579) · [Before (L14577-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14577-L14579)

```diff
-         function Zp(OO) {
-           var DO;
-           return null !== (DO = Pp[OO.toLowerCase()]) && void 0 !== DO ? DO : Number(OO)
+         function ZX(ee) {
+           var Pe;
+           return null !== (Pe = HX[ee.toLowerCase()]) && void 0 !== Pe ? Pe : Number(ee)
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14582-L14583` → after: `L14582-L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14582-L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14582-L14583) · [Before (L14582-L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14582-L14583)

```diff
-         function Kp(OO, DO) {
-           return null === DO || DO * OO < oX ? null : {
+         function jX(ee, Pe) {
+           return null === Pe || Pe * ee < cH ? null : {
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14585-L14586` → after: `L14585-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14585-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14585-L14586) · [Before (L14585-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14585-L14586)

```diff
-             days: OO,
-             count: Lp(DO * OO),
+             days: ee,
+             count: LX(Pe * ee),
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14591-L14594` → after: `L14591-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14591-L14594) · [Before (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14591-L14594)

```diff
-         function Up(OO) {
-           if (OO.length < Tp) return null;
-           const DO = OO.slice(1).reduce(((DO, MO, TO) => DO + (MO - OO[TO]) ** 2), 0) / (2 * (OO.length - 1)),
-             MO = OO.slice(-Op);
+         function KX(ee) {
+           if (ee.length < YX) return null;
+           const Pe = ee.slice(1).reduce(((Pe, Ne, Me) => Pe + (Ne - ee[Me]) ** 2), 0) / (2 * (ee.length - 1)),
+             Ne = ee.slice(-MX);
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14596-L14598` → after: `L14596-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14596-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14596-L14598) · [Before (L14596-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14596-L14598)

```diff
-             low: Math.min(...MO),
-             high: Math.max(...MO),
-             averageMargin: Sp * Math.sqrt(DO / Op)
+             low: Math.min(...Ne),
+             high: Math.max(...Ne),
+             averageMargin: tX * Math.sqrt(Pe / MX)
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14602-L14603` → after: `L14602-L14603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14602-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14602-L14603) · [Before (L14602-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14602-L14603)

```diff
-         function sp(OO, DO) {
-           return null === OO || OO <= 0 || OO * Op < oX ? null : null !== DO ? {
+         function zX(ee, Pe) {
+           return null === ee || ee <= 0 || ee * MX < cH ? null : null !== Pe ? {
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14605` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14605) · [Before (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14605)

```diff
-             days: Op,
+             days: MX,
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14607-L14608` → after: `L14607-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14607-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14607-L14608) · [Before (L14607-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14607-L14608)

```diff
-               low: DO.low,
-               high: DO.high
+               low: Pe.low,
+               high: Pe.high
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14612` → after: `L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14612) · [Before (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14612)

```diff
-             days: Math.min(Op, Math.max(nX, Math.ceil(oX / OO))),
+             days: Math.min(MX, Math.max(NX, Math.ceil(cH / ee))),
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14617-L14627` → after: `L14617-L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14617-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14617-L14627) · [Before (L14617-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14617-L14627)

```diff
-         function Ap(OO, DO) {
-           var MO, TO;
-           const SO = (null !== OO && void 0 !== OO ? OO : "").split("\n").filter((OO => "" !== OO.trim())),
-             HO = 1 === SO.length ? (0, ea.i)(SO[0]) : null;
-           if (null === HO || null === DO) return null;
-           let IO = HO.path,
-             uO = null !== (MO = DO.get(IO)) && void 0 !== MO ? MO : null;
-           if (null === uO && !IO.includes(".")) {
-             const OO = [...DO].filter((OO => {
-               let [DO] = OO;
-               return DO.endsWith(`.${HO.path}`)
+         function WX(ee, Pe) {
+           var Ne, Me;
+           const qe = (null !== ee && void 0 !== ee ? ee : "").split("\n").filter((ee => "" !== ee.trim())),
+             ye = 1 === qe.length ? (0, Ds.j)(qe[0]) : null;
+           if (null === ye || null === Pe) return null;
+           let Ye = ye.path,
+             te = null !== (Ne = Pe.get(Ye)) && void 0 !== Ne ? Ne : null;
+           if (null === te && !Ye.includes(".")) {
+             const ee = [...Pe].filter((ee => {
+               let [Pe] = ee;
+               return Pe.endsWith(`.${ye.path}`)
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14629` → after: `L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14629) · [Before (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14629)

```diff
-             IO = 1 === OO.length ? OO[0][0] : IO, uO = 1 === OO.length ? OO[0][1] : null
+             Ye = 1 === ee.length ? ee[0][0] : Ye, te = 1 === ee.length ? ee[0][1] : null
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14631-L14634` → after: `L14631-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14631-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14631-L14634) · [Before (L14631-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14631-L14634)

```diff
-           const kO = null === uO ? null : null === (TO = (0, ea.i)(uO)) || void 0 === TO ? void 0 : TO.value,
-             aO = OO => OO.replace(/\s+/g, "");
-           if (null === uO || void 0 === kO || null === kO || aO(kO) === aO(HO.value)) return null;
-           const QO = IO.lastIndexOf(".");
+           const le = null === te ? null : null === (Me = (0, Ds.j)(te)) || void 0 === Me ? void 0 : Me.value,
+             se = ee => ee.replace(/\s+/g, "");
+           if (null === te || void 0 === le || null === le || se(le) === se(ye.value)) return null;
+           const Qe = Ye.lastIndexOf(".");
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14636-L14637` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14636-L14637) · [Before (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14636-L14637)

```diff
-             line: uO,
-             inside: -1 === QO ? null : IO.slice(0, QO)
+             line: te,
+             inside: -1 === Qe ? null : Ye.slice(0, Qe)
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14641-L14646` → after: `L14641-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14641-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14641-L14646) · [Before (L14641-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14641-L14646)

```diff
-         function Rp(OO) {
-           var DO, MO;
-           const TO = null === OO ? null : null !== (DO = null !== (MO = (0, oH.d)(OO, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, oH.k)("\\w.,"))[0]) && void 0 !== MO ? MO : (0, oH.d)(OO, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === TO ? null : {
-             now: Number(TO[1].replace(/,/g, "")),
-             target: Number(TO[2].replace(/,/g, ""))
+         function kX(ee) {
+           var Pe, Ne;
+           const Me = null === ee ? null : null !== (Pe = null !== (Ne = (0, Iy.h)(ee, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Iy.m)("\\w.,"))[0]) && void 0 !== Ne ? Ne : (0, Iy.h)(ee, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === Me ? null : {
+             now: Number(Me[1].replace(/,/g, "")),
+             target: Number(Me[2].replace(/,/g, ""))
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14650-L14651` → after: `L14650-L14651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14650-L14651) · [Before (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14650-L14651)

```diff
-         function jp(OO) {
-           return "playersStillPlaying" === OO ? "sessionDropoff" : OO
+         function DX(ee) {
+           return "playersStillPlaying" === ee ? "sessionDropoff" : ee
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14654-L14656` → after: `L14654-L14656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14654-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14654-L14656) · [Before (L14654-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14654-L14656)

```diff
-         function ep(OO, DO, MO, TO) {
-           let SO = null;
-           if (null !== DO) SO = jp(DO.statKey) === jp(MO) ? Rp(DO.change) : null;
+         function JX(ee, Pe, Ne, Me) {
+           let qe = null;
+           if (null !== Pe) qe = DX(Pe.statKey) === DX(Ne) ? kX(Pe.change) : null;
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14658-L14678` → after: `L14658-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14658-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14658-L14678) · [Before (L14658-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14658-L14678)

```diff
-             var HO;
-             const DO = kp(OO).find((OO => /\b(check|target|aim)\b/i.test(OO) && null !== Rp(OO)));
-             SO = null !== (HO = Rp(OO.target)) && void 0 !== HO ? HO : Rp(null !== DO && void 0 !== DO ? DO : null)
-           }
-           return null === SO || ! function(OO, DO) {
-             return Math.abs(OO - DO) <= (DO >= 10 ? Math.max(.5, .01 * DO) : .05) + 1e-9
-           }(SO.now, TO) || SO.target <= TO ? null : SO.target
-         }
- 
-         function yp(OO, DO, MO, TO) {
-           var SO, HO, IO;
-           const uO = function(OO, DO) {
-             const MO = null === OO.target ? void 0 : Ip(OO.target)[0];
-             if (void 0 !== MO) return MO;
-             if (null !== DO) return DO.statKey;
-             const TO = kp(OO).find((OO => /\b(check|target|aim)\b/i.test(OO) && Ip(OO).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var ye;
+             const Pe = QX(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && null !== kX(ee)));
+             qe = null !== (ye = kX(ee.target)) && void 0 !== ye ? ye : kX(null !== Pe && void 0 !== Pe ? Pe : null)
+           }
+           return null === qe || ! function(ee, Pe) {
+             return Math.abs(ee - Pe) <= (Pe >= 10 ? Math.max(.5, .01 * Pe) : .05) + 1e-9
+           }(qe.now, Me) || qe.target <= Me ? null : qe.target
+         }
+ 
+         function vX(ee, Pe, Ne, Me) {
+           var qe, ye, Ye;
+           const te = function(ee, Pe) {
+             const Ne = null === ee.target ? void 0 : sX(ee.target)[0];
+             if (void 0 !== Ne) return Ne;
+             if (null !== Pe) return Pe.statKey;
+             const Me = QX(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && sX(ee).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14681-L14700` → after: `L14681-L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14681-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14681-L14700) · [Before (L14681-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14681-L14700)

```diff
-                 var SO, HO, IO;
-                 const OO = TO.sessions;
-                 if (null === OO) return null;
-                 const MO = function(OO) {
-                     var DO;
-                     if (null === OO) return null;
-                     if (/\bfirst minute\b/i.test(OO)) return 1;
-                     const MO = OO.replace(/\[\[[^\]]*\]\]/g, ""),
-                       TO = null !== (DO = (0, oH.d)(MO, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, oH.k)("\\w."))[0]) && void 0 !== DO ? DO : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(MO);
-                     return null === TO ? null : Number(TO[1])
-                   }(DO.target),
-                   uO = null === MO ? function(OO, DO) {
-                     var MO;
-                     if (null === OO) return null;
-                     const TO = OO => OO >= 1 && void 0 !== DO[OO],
-                       SO = wp.exec(OO);
- ... (4 more removed lines; see GitHub link above)
+                 var qe, ye, Ye;
+                 const ee = Me.sessions;
+                 if (null === ee) return null;
+                 const Ne = function(ee) {
+                     var Pe;
+                     if (null === ee) return null;
+                     if (/\bfirst minute\b/i.test(ee)) return 1;
+                     const Ne = ee.replace(/\[\[[^\]]*\]\]/g, ""),
+                       Me = null !== (Pe = (0, Iy.h)(Ne, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Iy.m)("\\w."))[0]) && void 0 !== Pe ? Pe : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Ne);
+                     return null === Me ? null : Number(Me[1])
+                   }(Pe.target),
+                   te = null === Ne ? function(ee, Pe) {
+                     var Ne;
+                     if (null === ee) return null;
+                     const Me = ee => ee >= 1 && void 0 !== Pe[ee],
+                       qe = FX.exec(ee);
+ ... (4 more added lines; see GitHub link above)
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14704-L14711` → after: `L14704-L14711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14704-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14704-L14711) · [Before (L14704-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14704-L14711)

```diff
-                     for (const uO of Xp) {
-                       const DO = uO.exec(OO);
-                       if (null !== DO) {
-                         const OO = Zp(DO[1]),
-                           MO = Cp.find((DO => DO > OO && TO(DO)));
-                         return void 0 === MO ? null : {
-                           minutes: MO,
-                           after: OO
+                     for (const te of dX) {
+                       const Pe = te.exec(ee);
+                       if (null !== Pe) {
+                         const ee = ZX(Pe[1]),
+                           Ne = SX.find((Pe => Pe > ee && Me(Pe)));
+                         return void 0 === Ne ? null : {
+                           minutes: Ne,
+                           after: ee
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14715-L14718` → after: `L14715-L14718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14715-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14715-L14718) · [Before (L14715-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14715-L14718)

```diff
-                     const HO = pp.exec(OO),
-                       IO = null === HO ? null : Zp(null !== (MO = HO[1]) && void 0 !== MO ? MO : HO[2]);
-                     return null !== IO && TO(IO) ? {
-                       minutes: IO,
+                     const ye = VX.exec(ee),
+                       Ye = null === ye ? null : ZX(null !== (Ne = ye[1]) && void 0 !== Ne ? Ne : ye[2]);
+                     return null !== Ye && Me(Ye) ? {
+                       minutes: Ye,
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14721-L14726` → after: `L14721-L14726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14721-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14721-L14726) · [Before (L14721-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14721-L14726)

```diff
-                   }(DO.title, OO.percents) : null,
-                   kO = null !== (SO = null !== MO && void 0 !== MO ? MO : null === uO || void 0 === uO ? void 0 : uO.minutes) && void 0 !== SO ? SO : "dropoff" === (null === (HO = TO.problem) || void 0 === HO ? void 0 : HO.kind) ? TO.problem.minute : SD.m,
-                   aO = OO.percents[kO],
-                   QO = Kp(OO.days, TO.dailyPlays);
-                 return void 0 === aO || kO < 1 || null === QO ? null : {
-                   measure: null === uO || null === uO.after ? {
+                   }(Pe.title, ee.percents) : null,
+                   le = null !== (qe = null !== Ne && void 0 !== Ne ? Ne : null === te || void 0 === te ? void 0 : te.minutes) && void 0 !== qe ? qe : "dropoff" === (null === (ye = Me.problem) || void 0 === ye ? void 0 : ye.kind) ? Me.problem.minute : qP.m,
+                   se = ee.percents[le],
+                   Qe = jX(ee.days, Me.dailyPlays);
+                 return void 0 === se || le < 1 || null === Qe ? null : {
+                   measure: null === te || null === te.after ? {
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14728` → after: `L14728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14728) · [Before (L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14728)

```diff
-                     minutes: kO
+                     minutes: le
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14731-L14732` → after: `L14731-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14731-L14732) · [Before (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14731-L14732)

```diff
-                     minutes: kO,
-                     after: uO.after
+                     minutes: le,
+                     after: te.after
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14734-L14736` → after: `L14734-L14736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14734-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14734-L14736) · [Before (L14734-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14734-L14736)

```diff
-                   now: Math.round(aO),
-                   helped: zp(aO, null !== (IO = OO.typicalPercents[kO]) && void 0 !== IO ? IO : null),
-                   wait: QO
+                   now: Math.round(se),
+                   helped: hX(se, null !== (Ye = ee.typicalPercents[le]) && void 0 !== Ye ? Ye : null),
+                   wait: Qe
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14740-L14745` → after: `L14740-L14745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14740-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14740-L14745) · [Before (L14740-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14740-L14745)

```diff
-                 const OO = Qp(TO.flowSteps, MO, TO.problem);
-                 if (null === OO || OO.fromPlayers < vX) return null;
-                 const DO = function(OO, DO, MO) {
-                     const TO = Math.max(DO.fromPlayers, ...OO.filter((OO => OO.group === DO.group)).map((OO => OO.fromPlayers)));
-                     return null === MO || MO <= 0 || TO <= MO ? {
-                       players: DO.fromPlayers,
+                 const ee = RX(Me.flowSteps, Ne, Me.problem);
+                 if (null === ee || ee.fromPlayers < aH) return null;
+                 const Pe = function(ee, Pe, Ne) {
+                     const Me = Math.max(Pe.fromPlayers, ...ee.filter((ee => ee.group === Pe.group)).map((ee => ee.fromPlayers)));
+                     return null === Ne || Ne <= 0 || Me <= Ne ? {
+                       players: Pe.fromPlayers,
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14748` → after: `L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14748) · [Before (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14748)

```diff
-                       players: DO.fromPlayers * MO / TO,
+                       players: Pe.fromPlayers * Ne / Me,
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14751-L14753` → after: `L14751-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14751-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14751-L14753) · [Before (L14751-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14751-L14753)

```diff
-                   }(TO.flowSteps, OO, TO.weeklyPlayers),
-                   SO = DO.isScaled && DO.players < 100 ? Math.round(DO.players) : Lp(DO.players),
-                   HO = {
+                   }(Me.flowSteps, ee, Me.weeklyPlayers),
+                   qe = Pe.isScaled && Pe.players < 100 ? Math.round(Pe.players) : LX(Pe.players),
+                   ye = {
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14755-L14756` → after: `L14755-L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14755-L14756) · [Before (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14755-L14756)

```diff
-                     days: Dp,
-                     count: SO,
+                     days: qX,
+                     count: qe,
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14762-L14764` → after: `L14762-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14762-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14762-L14764) · [Before (L14762-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14762-L14764)

```diff
-                     from: OO.from,
-                     to: OO.to,
-                     isOrLater: OO.isOrLater
+                     from: ee.from,
+                     to: ee.to,
+                     isOrLater: ee.isOrLater
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14766-L14768` → after: `L14766-L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14766-L14768) · [Before (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14766-L14768)

```diff
-                   now: Math.round(OO.share),
-                   helped: zp(OO.share, Yp(TO.flowSteps, OO)),
-                   wait: HO
+                   now: Math.round(ee.share),
+                   helped: hX(ee.share, AX(Me.flowSteps, ee)),
+                   wait: ye
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14772-L14776)

```diff
-                 const OO = Qp(TO.progressSteps, MO, TO.problem);
-                 if (null === OO || OO.fromPlayers < vX) return null;
-                 const DO = zp(OO.share, Yp(TO.progressSteps, OO)),
-                   SO = null !== TO.weeklyPlayers ? 2 * TO.weeklyPlayers / Dp : null === TO.dailyPlays ? 1 / 0 : 2 * TO.dailyPlays,
-                   HO = Lp(Math.max(oX, Math.min(.1 * OO.fromPlayers, SO)));
+                 const ee = RX(Me.progressSteps, Ne, Me.problem);
+                 if (null === ee || ee.fromPlayers < aH) return null;
+                 const Pe = hX(ee.share, AX(Me.progressSteps, ee)),
+                   qe = null !== Me.weeklyPlayers ? 2 * Me.weeklyPlayers / qX : null === Me.dailyPlays ? 1 / 0 : 2 * Me.dailyPlays,
+                   ye = LX(Math.max(cH, Math.min(.1 * ee.fromPlayers, qe)));
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14780-L14783` → after: `L14780-L14783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14780-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14780-L14783) · [Before (L14780-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14780-L14783)

```diff
-                     from: OO.from,
-                     to: OO.to,
-                     fromPlayers: OO.fromPlayers,
-                     toPlayers: OO.toPlayers
+                     from: ee.from,
+                     to: ee.to,
+                     fromPlayers: ee.fromPlayers,
+                     toPlayers: ee.toPlayers
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14785-L14787` → after: `L14785-L14787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14785-L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14785-L14787) · [Before (L14785-L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14785-L14787)

```diff
-                   selection: OO.selection,
-                   now: Math.round(OO.share),
-                   helped: DO,
+                   selection: ee.selection,
+                   now: Math.round(ee.share),
+                   helped: Pe,
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14790-L14794` → after: `L14790-L14794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14790-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14790-L14794) · [Before (L14790-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14790-L14794)

```diff
-                     at: OO.from,
-                     players: OO.fromPlayers + HO,
-                     more: HO,
-                     helpedAt: OO.to,
-                     helpedPlayers: ip(OO.toPlayers, DO, HO)
+                     at: ee.from,
+                     players: ee.fromPlayers + ye,
+                     more: ye,
+                     helpedAt: ee.to,
+                     helpedPlayers: pX(ee.toPlayers, Pe, ye)
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14799-L14804` → after: `L14799-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14799-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14799-L14804) · [Before (L14799-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14799-L14804)

```diff
-                 var uO;
-                 const OO = TO.playsPerDay,
-                   DO = Up(TO.dailySeries.plays),
-                   MO = sp(TO.dailyPlays, DO);
-                 if (null === OO || null === MO) return null;
-                 const SO = Math.max(Ep(OO.now, OO.typical, 1), OO.now + (null !== (uO = null === DO || void 0 === DO ? void 0 : DO.averageMargin) && void 0 !== uO ? uO : 0));
+                 var te;
+                 const ee = Me.playsPerDay,
+                   Pe = KX(Me.dailySeries.plays),
+                   Ne = zX(Me.dailyPlays, Pe);
+                 if (null === ee || null === Ne) return null;
+                 const qe = Math.max(uX(ee.now, ee.typical, 1), ee.now + (null !== (te = null === Pe || void 0 === Pe ? void 0 : Pe.averageMargin) && void 0 !== te ? te : 0));
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14809-L14812` → after: `L14809-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14809-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14809-L14812) · [Before (L14809-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14809-L14812)

```diff
-                   now: Math.round(OO.now),
-                   helped: SO < 1e3 ? Math.round(SO) : Number(SO.toPrecision(3)),
-                   wait: "days" === MO.kind && null !== MO.swing ? {
-                     ...MO,
+                   now: Math.round(ee.now),
+                   helped: qe < 1e3 ? Math.round(qe) : Number(qe.toPrecision(3)),
+                   wait: "days" === Ne.kind && null !== Ne.swing ? {
+                     ...Ne,
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14814-L14815` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14814-L14815) · [Before (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14814-L14815)

```diff
-                       low: gp(MO.swing.low),
-                       high: gp(MO.swing.high)
+                       low: mX(Ne.swing.low),
+                       high: mX(Ne.swing.high)
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14817` → after: `L14817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14817) · [Before (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14817)

```diff
-                   } : MO
+                   } : Ne
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14821-L14826` → after: `L14821-L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14821-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14821-L14826) · [Before (L14821-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14821-L14826)

```diff
-                 var kO;
-                 const OO = TO.averageSessionMinutes,
-                   DO = Up(TO.dailySeries.sessionMinutes),
-                   MO = sp(TO.dailyPlays, DO);
-                 if (null === OO || null === MO) return null;
-                 const SO = OO => Math.round(10 * OO) / 10;
+                 var le;
+                 const ee = Me.averageSessionMinutes,
+                   Pe = KX(Me.dailySeries.sessionMinutes),
+                   Ne = zX(Me.dailyPlays, Pe);
+                 if (null === ee || null === Ne) return null;
+                 const qe = ee => Math.round(10 * ee) / 10;
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14831-L14834` → after: `L14831-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14831-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14831-L14834) · [Before (L14831-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14831-L14834)

```diff
-                   now: SO(OO.now),
-                   helped: SO(Math.max(Ep(OO.now, OO.typical, .1), OO.now + (null !== (kO = null === DO || void 0 === DO ? void 0 : DO.averageMargin) && void 0 !== kO ? kO : 0))),
-                   wait: "days" === MO.kind && null !== MO.swing ? {
-                     ...MO,
+                   now: qe(ee.now),
+                   helped: qe(Math.max(uX(ee.now, ee.typical, .1), ee.now + (null !== (le = null === Pe || void 0 === Pe ? void 0 : Pe.averageMargin) && void 0 !== le ? le : 0))),
+                   wait: "days" === Ne.kind && null !== Ne.swing ? {
+                     ...Ne,
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14836-L14837` → after: `L14836-L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14836-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14836-L14837) · [Before (L14836-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14836-L14837)

```diff
-                       low: SO(MO.swing.low),
-                       high: SO(MO.swing.high)
+                       low: qe(Ne.swing.low),
+                       high: qe(Ne.swing.high)
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14839` → after: `L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14839) · [Before (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14839)

```diff
-                   } : MO
+                   } : Ne
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14843-L14846` → after: `L14843-L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14843-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14843-L14846) · [Before (L14843-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14843-L14846)

```diff
-                 const OO = TO.sessionsPerPlayer,
-                   DO = null === OO ? null : Kp(OO.days, TO.dailyPlays);
-                 if (null === OO || null === DO) return null;
-                 const MO = OO => Math.round(100 * OO) / 100;
+                 const ee = Me.sessionsPerPlayer,
+                   Pe = null === ee ? null : jX(ee.days, Me.dailyPlays);
+                 if (null === ee || null === Pe) return null;
+                 const Ne = ee => Math.round(100 * ee) / 100;
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14850` → after: `L14850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14850) · [Before (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14850)

```diff
-                     days: OO.days
+                     days: ee.days
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14852-L14854` → after: `L14852-L14854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14852-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14852-L14854) · [Before (L14852-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14852-L14854)

```diff
-                   now: MO(OO.now),
-                   helped: MO(OO.now + Math.max(.05, null === OO.typical ? 0 : (OO.typical - OO.now) * bX)),
-                   wait: DO
+                   now: Ne(ee.now),
+                   helped: Ne(ee.now + Math.max(.05, null === ee.typical ? 0 : (ee.typical - ee.now) * eX)),
+                   wait: Pe
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14860-L14864` → after: `L14860-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14860-L14864) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14860-L14864)

```diff
-           }(uO, OO, [null !== (SO = OO.title) && void 0 !== SO ? SO : "", ...kp(OO), null !== (HO = OO.target) && void 0 !== HO ? HO : ""].join("\n"), DO);
-           if (null === kO) return null;
-           const aO = ep(OO, MO, uO, kO.now);
-           let QO = null === aO ? kO.helped : Math.min(kO.helped, aO);
-           if (null !== aO && aO - QO < (QO - kO.now) / 2 && (QO = aO), QO <= kO.now) return null;
+           }(te, ee, [null !== (qe = ee.title) && void 0 !== qe ? qe : "", ...QX(ee), null !== (ye = ee.target) && void 0 !== ye ? ye : ""].join("\n"), Pe);
+           if (null === le) return null;
+           const se = JX(ee, Ne, te, le.now);
+           let Qe = null === se ? le.helped : Math.min(le.helped, se);
+           if (null !== se && se - Qe < (Qe - le.now) / 2 && (Qe = se), Qe <= le.now) return null;
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14866-L14870` → after: `L14866-L14870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14866-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14866-L14870) · [Before (L14866-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14866-L14870)

```diff
-             measure: LO
-           } = kO, gO = "players" === kO.wait.kind && "progressStep" === LO.kind ? {
-             ...kO.wait,
-             helpedPlayers: ip(LO.toPlayers, QO, kO.wait.more)
-           } : kO.wait;
+             measure: xe
+           } = le, Re = "players" === le.wait.kind && "progressStep" === xe.kind ? {
+             ...le.wait,
+             helpedPlayers: pX(xe.toPlayers, Qe, le.wait.more)
+           } : le.wait;
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14872-L14878` → after: `L14872-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14872-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14872-L14878) · [Before (L14872-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14872-L14878)

```diff
-             statKey: uO,
-             ...kO,
-             selection: null !== (IO = kO.selection) && void 0 !== IO ? IO : null,
-             helped: QO,
-             goal: aO,
-             wait: gO,
-             undo: Ap(OO.code, TO)
+             statKey: te,
+             ...le,
+             selection: null !== (Ye = le.selection) && void 0 !== Ye ? Ye : null,
+             helped: Qe,
+             goal: se,
+             wait: Re,
+             undo: WX(ee.code, Me)
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14882-L14883` → after: `L14882-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14882-L14883) · [Before (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14882-L14883)

```diff
-         function ip(OO, DO, MO) {
-           return Math.round(OO + DO / 100 * MO)
+         function pX(ee, Pe, Ne) {
+           return Math.round(ee + Pe / 100 * Ne)
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14886-L14892` → after: `L14886-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14886-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14886-L14892) · [Before (L14886-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14886-L14892)

```diff
-         function Yp(OO, DO) {
-           return function(OO) {
-             if (0 === OO.length) return null;
-             const DO = [...OO].sort(((OO, DO) => OO - DO)),
-               MO = Math.floor(DO.length / 2);
-             return DO.length % 2 === 1 ? DO[MO] : (DO[MO - 1] + DO[MO]) / 2
-           }(OO.filter((OO => OO !== DO && OO.group === DO.group && !OO.isBranch && OO.fromPlayers >= vX)).map((OO => OO.share)))
+         function AX(ee, Pe) {
+           return function(ee) {
+             if (0 === ee.length) return null;
+             const Pe = [...ee].sort(((ee, Pe) => ee - Pe)),
+               Ne = Math.floor(Pe.length / 2);
+             return Pe.length % 2 === 1 ? Pe[Ne] : (Pe[Ne - 1] + Pe[Ne]) / 2
+           }(ee.filter((ee => ee !== Pe && ee.group === Pe.group && !ee.isBranch && ee.fromPlayers >= aH)).map((ee => ee.share)))
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14895-L14896` → after: `L14895-L14896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14895-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14895-L14896) · [Before (L14895-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14895-L14896)

```diff
-         function Wp(OO) {
-           return OO.toLocaleString("en-US", {
+         function nX(ee) {
+           return ee.toLocaleString("en-US", {
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14901-L14902` → after: `L14901-L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14901-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14901-L14902) · [Before (L14901-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14901-L14902)

```diff
-         function fp(OO, DO) {
-           return 1 === OO ? DO("last 1 minute or more") : `${DO("last")} ${OO} ${DO("minutes or more")}`
+         function UX(ee, Pe) {
+           return 1 === ee ? Pe("last 1 minute or more") : `${Pe("last")} ${ee} ${Pe("minutes or more")}`
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14905` → after: `L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14905) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14905)

```diff
-         function Np(OO) {
+         function wX(ee) {
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14907-L14908` → after: `L14907-L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14907-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14907-L14908) · [Before (L14907-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14907-L14908)

```diff
-             stat: OO.statKey,
-             selection: OO.selection
+             stat: ee.statKey,
+             selection: ee.selection
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14912` → after: `L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14912) · [Before (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14912)

```diff
-         function lp(OO, DO) {
+         function EX(ee, Pe) {
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14914-L14919` → after: `L14914-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14914-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14914-L14919) · [Before (L14914-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14914-L14919)

```diff
-             measure: MO,
-             now: TO,
-             wait: SO
-           } = OO, HO = "players" === SO.kind || 7 === SO.days ? DO("in a week") : `${DO("in")} ${SO.days} ${DO("days")}`;
-           let IO;
-           switch (MO.kind) {
+             measure: Ne,
+             now: Me,
+             wait: qe
+           } = ee, ye = "players" === qe.kind || 7 === qe.days ? Pe("in a week") : `${Pe("in")} ${qe.days} ${Pe("days")}`;
+           let Ye;
+           switch (Ne.kind) {
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14921` → after: `L14921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14921) · [Before (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14921)

```diff
-               IO = [`${DO("if more than")} ${TO} ${DO("in 100")} ${DO("sessions")} ${fp(MO.minutes,DO)}`];
+               Ye = [`${Pe("if more than")} ${Me} ${Pe("in 100")} ${Pe("sessions")} ${UX(Ne.minutes,Pe)}`];
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14924-L14928` → after: `L14924-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14924-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14924-L14928) · [Before (L14924-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14924-L14928)

```diff
-               IO = [`${DO("if more players at")} `, {
-                 code: MO.from
-               }, ` ${DO("reach")} `, {
-                 code: MO.to
-               }, MO.isOrLater ? ` ${DO("or a later one")}` : "", ` ${DO("than now")} (${TO} ${DO("in 100")})`];
+               Ye = [`${Pe("if more players at")} `, {
+                 code: Ne.from
+               }, ` ${Pe("reach")} `, {
+                 code: Ne.to
+               }, Ne.isOrLater ? ` ${Pe("or a later one")}` : "", ` ${Pe("than now")} (${Me} ${Pe("in 100")})`];
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14931` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14931) · [Before (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14931)

```diff
-               IO = [`${DO("if more players at")} ${MO.from} ${DO("reach")} ${MO.to} ${DO("than now")} (${TO} ${DO("in 100")})`];
+               Ye = [`${Pe("if more players at")} ${Ne.from} ${Pe("reach")} ${Ne.to} ${Pe("than now")} (${Me} ${Pe("in 100")})`];
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14934` → after: `L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14934) · [Before (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14934)

```diff
-               IO = [DO("if most days have more plays than now")];
+               Ye = [Pe("if most days have more plays than now")];
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14937` → after: `L14937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14937) · [Before (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14937)

```diff
-               IO = [`${DO("if sessions last longer than now")} (${Wp(TO)} ${DO("minutes")})`];
+               Ye = [`${Pe("if sessions last longer than now")} (${nX(Me)} ${Pe("minutes")})`];
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14940-L14963` → after: `L14940-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14940-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14940-L14963) · [Before (L14940-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14940-L14963)

```diff
-               IO = [DO("if players come back more often than now")]
-           }
-           return [`${DO("Check")} `, Np(OO), ` ${HO}: `, ...IO, `, ${DO("it helped")}.`]
-         }
-         const dp = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           qp = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           hp = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function rp(OO) {
-           return dp.test(OO) || qp.test(OO) && !hp.test(OO)
-         }
- 
-         function cp(OO) {
-           let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const MO = OO.steps.filter((OO => rp(OO.text))),
-             TO = new Set(DO ? MO.slice(1) : MO);
- ... (8 more removed lines; see GitHub link above)
+               Ye = [Pe("if players come back more often than now")]
+           }
+           return [`${Pe("Check")} `, wX(ee), ` ${ye}: `, ...Ye, `, ${Pe("it helped")}.`]
+         }
+         const TX = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           oX = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           gX = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function GX(ee) {
+           return TX.test(ee) || oX.test(ee) && !gX.test(ee)
+         }
+ 
+         function rX(ee) {
+           let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const Ne = ee.steps.filter((ee => GX(ee.text))),
+             Me = new Set(Pe ? Ne.slice(1) : Ne);
+ ... (8 more added lines; see GitHub link above)
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L14967-L15007` → after: `L14967-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L14967-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L14967-L15007) · [Before (L14967-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L14967-L15007)

```diff
-             ...OO,
-             blocks: HO,
-             steps: OO.steps.filter(SO)
-           }
-         }
-         const Jp = Ma,
-           Bp = 10,
-           mp = 3,
-           Fp = 8,
-           tp = /tutorial|onboarding/i,
-           op = /event|flow|heatmap|order players/i,
-           vp = .15,
-           Vp = .1,
-           bp = 3,
-           Gp = .25,
-           np = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...ee,
+             blocks: ye,
+             steps: ee.steps.filter(qe)
+           }
+         }
+         const BX = Ns,
+           CX = 10,
+           fX = 3,
+           IX = 8,
+           iX = /tutorial|onboarding/i,
+           OX = /event|flow|heatmap|order players/i,
+           cX = .15,
+           aX = .1,
+           bX = 3,
+           ed = .25,
+           Pd = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15009` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15009) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15009)

```diff
-               SO = (OO, DO) => {
+               qe = (ee, Pe) => {
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15011-L15015` → after: `L15011-L15015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15011-L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15011-L15015) · [Before (L15011-L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15011-L15015)

```diff
-                   from: Hw(OO.from),
-                   to: Hw(OO.to),
-                   isOrLater: OO.isOrLater,
-                   fromPlayers: OO.fromPlayers,
-                   lost: OO.lost,
+                   from: td(ee.from),
+                   to: td(ee.to),
+                   isOrLater: ee.isOrLater,
+                   fromPlayers: ee.fromPlayers,
+                   lost: ee.lost,
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15019-L15021` → after: `L15019-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15019-L15021) · [Before (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15019-L15021)

```diff
-                   share: OO.share,
-                   players: (MO = OO.fromPlayers, IO > 0 ? Math.min(MO, IO) : MO),
-                   later: DO
+                   share: ee.share,
+                   players: (Ne = ee.fromPlayers, Ye > 0 ? Math.min(Ne, Ye) : Ne),
+                   later: Pe
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15023` → after: `L15023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15023) · [Before (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15023)

```diff
-                 var MO
+                 var Ne
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15025-L15032` → after: `L15025-L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15025-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15025-L15032) · [Before (L15025-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15025-L15032)

```diff
-               uO = [HO.step, HO.mostLost, OO.lowestShare].filter((OO => null !== OO && TO.includes(OO)));
-             return [...new Set(uO)].map((DO => {
-               const MO = function(OO, DO) {
-                   const MO = new Set([DO]),
-                     TO = [DO];
-                   for (; TO.length > 0;) {
-                     const DO = TO.shift();
-                     for (const SO of OO) SO.from !== DO || MO.has(SO.to) || (MO.add(SO.to), TO.push(SO.to))
+               te = [ye.step, ye.mostLost, ee.lowestShare].filter((ee => null !== ee && Me.includes(ee)));
+             return [...new Set(te)].map((Pe => {
+               const Ne = function(ee, Pe) {
+                   const Ne = new Set([Pe]),
+                     Me = [Pe];
+                   for (; Me.length > 0;) {
+                     const Pe = Me.shift();
+                     for (const qe of ee) qe.from !== Pe || Ne.has(qe.to) || (Ne.add(qe.to), Me.push(qe.to))
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15034-L15037` → after: `L15034-L15037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15034-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15034-L15037) · [Before (L15034-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15034-L15037)

```diff
-                   return MO
-                 }(OO.steps, DO.to),
-                 HO = TO.filter((OO => OO !== DO && MO.has(OO.from)));
-               return SO(DO, HO.map((OO => SO(OO, []))))
+                   return Ne
+                 }(ee.steps, Pe.to),
+                 ye = Me.filter((ee => ee !== Pe && Ne.has(ee.from)));
+               return qe(Pe, ye.map((ee => qe(ee, []))))
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15040` → after: `L15040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15040) · [Before (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15040)

```diff
-           if ("progressStep" === (null === HO || void 0 === HO ? void 0 : HO.kind)) {
+           if ("progressStep" === (null === ye || void 0 === ye ? void 0 : ye.kind)) {
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15042-L15048` → after: `L15042-L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15042-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15042-L15048) · [Before (L15042-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15042-L15048)

```diff
-               progression: OO
-             } = HO, DO = OO.values[0].players, MO = OO.steps.filter((OO => OO.from.players >= DO * Vp)), TO = (MO, TO) => ({
-               from: Sw(OO.eventType, MO.from.value),
-               to: Sw(OO.eventType, MO.to.value),
-               isOrLater: MO.reached > MO.to.players,
-               fromPlayers: MO.from.players,
-               lost: MO.lost,
+               progression: ee
+             } = ye, Pe = ee.values[0].players, Ne = ee.steps.filter((ee => ee.from.players >= Pe * aX)), Me = (Ne, Me) => ({
+               from: Yd(ee.eventType, Ne.from.value),
+               to: Yd(ee.eventType, Ne.to.value),
+               isOrLater: Ne.reached > Ne.to.players,
+               fromPlayers: Ne.from.players,
+               lost: Ne.lost,
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15052-L15053` → after: `L15052-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15052-L15053) · [Before (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15052-L15053)

```diff
-                 gameCategory: OO.gameCategory,
-                 eventType: OO.eventType,
+                 gameCategory: ee.gameCategory,
+                 eventType: ee.eventType,
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15056-L15060` → after: `L15056-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15056-L15060) · [Before (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15056-L15060)

```diff
-               share: MO.share,
-               players: MO.from.players * Math.min(1, DO > 0 && IO > 0 ? IO / DO : 1),
-               later: TO
-             }), SO = [HO.step, HO.mostLost, OO.lowestShare].filter((OO => null !== OO && MO.includes(OO)));
-             return [...new Set(SO)].map((OO => TO(OO, MO.slice(MO.indexOf(OO) + 1).map((OO => TO(OO, []))))))
+               share: Ne.share,
+               players: Ne.from.players * Math.min(1, Pe > 0 && Ye > 0 ? Ye / Pe : 1),
+               later: Me
+             }), qe = [ye.step, ye.mostLost, ee.lowestShare].filter((ee => null !== ee && Ne.includes(ee)));
+             return [...new Set(qe)].map((ee => Me(ee, Ne.slice(Ne.indexOf(ee) + 1).map((ee => Me(ee, []))))))
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15065-L15082` → after: `L15065-L15082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15065-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15065-L15082) · [Before (L15065-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15065-L15082)

```diff
-         function uw(OO, DO) {
-           const MO = Zk(OO);
-           return MO.startsWith(`${DO}: `) ? MO.slice(DO.length + 2) : null
-         }
- 
-         function kw(OO, DO) {
-           var MO, TO;
-           const SO = function(OO) {
-             var DO, MO, TO, SO;
-             const HO = null !== (DO = null === (MO = OO.playerTotals) || void 0 === MO ? void 0 : MO.playerTotals) && void 0 !== DO ? DO : {},
-               IO = null !== (TO = null === (SO = OO.flow) || void 0 === SO ? void 0 : SO.edges) && void 0 !== TO ? TO : [];
-             let uO = null;
-             return Uk(HO, ((DO, MO, TO) => {
-               var SO;
-               const HO = null === (SO = OO.worldCode) || void 0 === SO ? void 0 : SO.events.find((OO => OO.isLiteralType && OO.eventType === MO));
-               if (!tp.test(MO) || void 0 === HO || null !== HO.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function sd(ee, Pe) {
+           const Ne = Sl(ee);
+           return Ne.startsWith(`${Pe}: `) ? Ne.slice(Pe.length + 2) : null
+         }
+ 
+         function Qd(ee, Pe) {
+           var Ne, Me;
+           const qe = function(ee) {
+             var Pe, Ne, Me, qe;
+             const ye = null !== (Pe = null === (Ne = ee.playerTotals) || void 0 === Ne ? void 0 : Ne.playerTotals) && void 0 !== Pe ? Pe : {},
+               Ye = null !== (Me = null === (qe = ee.flow) || void 0 === qe ? void 0 : qe.edges) && void 0 !== Me ? Me : [];
+             let te = null;
+             return jl(ye, ((Pe, Ne, Me) => {
+               var qe;
+               const ye = null === (qe = ee.worldCode) || void 0 === qe ? void 0 : qe.events.find((ee => ee.isLiteralType && ee.eventType === Ne));
+               if (!iX.test(Ne) || void 0 === ye || null !== ye.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15084-L15085` → after: `L15084-L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15084-L15085) · [Before (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15084-L15085)

```diff
-                     value: DO,
-                     players: MO
+                     value: Pe,
+                     players: Ne
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15087-L15088` → after: `L15087-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15087-L15088) · [Before (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15087-L15088)

```diff
-                 })).sort(((OO, DO) => DO.players - OO.players)),
-                 aO = new Map(kO.map(((OO, DO) => {
+                 })).sort(((ee, Pe) => Pe.players - ee.players)),
+                 se = new Map(le.map(((ee, Pe) => {
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15090-L15092` → after: `L15090-L15092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15090-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15090-L15092) · [Before (L15090-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15090-L15092)

```diff
-                     value: MO
-                   } = OO;
-                   return [MO, DO]
+                     value: Ne
+                   } = ee;
+                   return [Ne, Pe]
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15094` → after: `L15094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15094) · [Before (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15094)

```diff
-                 QO = kO.every((OO => {
+                 Qe = le.every((ee => {
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15096-L15098` → after: `L15096-L15098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15096-L15098) · [Before (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15096-L15098)

```diff
-                     value: DO
-                   } = OO;
-                   return HO.values.includes(DO)
+                     value: Pe
+                   } = ee;
+                   return ye.values.includes(Pe)
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15100` → after: `L15100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15100) · [Before (L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15100)

```diff
-                 LO = kO.slice(1).every(((OO, DO) => {
+                 xe = le.slice(1).every(((ee, Pe) => {
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15102-L15104` → after: `L15102-L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15102-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15102-L15104) · [Before (L15102-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15102-L15104)

```diff
-                     players: MO
-                   } = OO;
-                   return MO < kO[DO].players
+                     players: Ne
+                   } = ee;
+                   return Ne < le[Pe].players
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15106-L15110` → after: `L15106-L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15106-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15106-L15110) · [Before (L15106-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15106-L15110)

```diff
-                 gO = IO.some((OO => {
-                   var DO, TO;
-                   const SO = aO.get(null !== (DO = uw(OO.from, MO)) && void 0 !== DO ? DO : ""),
-                     HO = aO.get(null !== (TO = uw(OO.to, MO)) && void 0 !== TO ? TO : "");
-                   return void 0 !== SO && void 0 !== HO && SO > HO
+                 Re = Ye.some((ee => {
+                   var Pe, Me;
+                   const qe = se.get(null !== (Pe = sd(ee.from, Ne)) && void 0 !== Pe ? Pe : ""),
+                     ye = se.get(null !== (Me = sd(ee.to, Ne)) && void 0 !== Me ? Me : "");
+                   return void 0 !== qe && void 0 !== ye && qe > ye
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15112-L15116` → after: `L15112-L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15112-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15112-L15116) · [Before (L15112-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15112-L15116)

```diff
-                 zO = null === uO || kO[0].players > uO.values[0].players;
-               kO.length >= mp && QO && LO && !gO && zO && (uO = {
-                 gameCategory: DO,
-                 eventType: MO,
-                 values: kO
+                 Le = null === te || le[0].players > te.values[0].players;
+               le.length >= fX && Qe && xe && !Re && Le && (te = {
+                 gameCategory: Pe,
+                 eventType: Ne,
+                 values: le
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15118-L15121` → after: `L15118-L15121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15118-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15118-L15121) · [Before (L15118-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15118-L15121)

```diff
-             })), uO
-           }(OO);
-           if (null === SO) return [];
-           const HO = null !== (MO = null === (TO = OO.stats) || void 0 === TO ? void 0 : TO.rankingWindow.uniquePlayers) && void 0 !== MO ? MO : 0,
+             })), te
+           }(ee);
+           if (null === qe) return [];
+           const ye = null !== (Ne = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== Ne ? Ne : 0,
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15123-L15129` → after: `L15123-L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15123-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15123-L15129) · [Before (L15123-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15123-L15129)

```diff
-               values: IO,
-               eventType: uO
-             } = SO,
-             kO = IO[0].players,
-             aO = {
-               gameCategory: SO.gameCategory,
-               eventType: uO,
+               values: Ye,
+               eventType: te
+             } = qe,
+             le = Ye[0].players,
+             se = {
+               gameCategory: qe.gameCategory,
+               eventType: te,
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15132-L15137` → after: `L15132-L15137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15132-L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15132-L15137) · [Before (L15132-L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15132-L15137)

```diff
-             QO = IO.slice(1).flatMap(((OO, MO) => {
-               const TO = IO[MO];
-               return TO.players >= DO && TO.players >= kO * Vp ? [{
-                 from: TO,
-                 to: OO,
-                 lost: TO.players - OO.players
+             Qe = Ye.slice(1).flatMap(((ee, Ne) => {
+               const Me = Ye[Ne];
+               return Me.players >= Pe && Me.players >= le * aX ? [{
+                 from: Me,
+                 to: ee,
+                 lost: Me.players - ee.players
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15140-L15142` → after: `L15140-L15142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15140-L15142) · [Before (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15140-L15142)

```diff
-             LO = (OO, DO) => ({
-               from: OO.from.value,
-               to: OO.to.value,
+             xe = (ee, Pe) => ({
+               from: ee.from.value,
+               to: ee.to.value,
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15144-L15145` → after: `L15144-L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15144-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15144-L15145) · [Before (L15144-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15144-L15145)

```diff
-               fromPlayers: OO.from.players,
-               lost: OO.lost,
+               fromPlayers: ee.from.players,
+               lost: ee.lost,
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15148-L15152` → after: `L15148-L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15148-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15148-L15152) · [Before (L15148-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15148-L15152)

```diff
-               selection: aO,
-               group: uO,
-               share: OO.to.players / OO.from.players,
-               players: OO.from.players * Math.min(1, kO > 0 && HO > 0 ? HO / kO : 1),
-               later: DO
+               selection: se,
+               group: te,
+               share: ee.to.players / ee.from.players,
+               players: ee.from.players * Math.min(1, le > 0 && ye > 0 ? ye / le : 1),
+               later: Pe
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15154-L15159` → after: `L15154-L15159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15154-L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15154-L15159) · [Before (L15154-L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15154-L15159)

```diff
-             gO = [...QO].sort(((OO, DO) => DO.lost - OO.lost))[0],
-             zO = [...QO].sort(((OO, DO) => OO.to.players / OO.from.players - DO.to.players / DO.from.players))[0];
-           return [...new Set([gO, zO])].flatMap((OO => {
-             if (void 0 === OO) return [];
-             const DO = QO.slice(QO.indexOf(OO) + 1).map((OO => LO(OO, [])));
-             return [LO(OO, DO)]
+             Re = [...Qe].sort(((ee, Pe) => Pe.lost - ee.lost))[0],
+             Le = [...Qe].sort(((ee, Pe) => ee.to.players / ee.from.players - Pe.to.players / Pe.from.players))[0];
+           return [...new Set([Re, Le])].flatMap((ee => {
+             if (void 0 === ee) return [];
+             const Pe = Qe.slice(Qe.indexOf(ee) + 1).map((ee => xe(ee, [])));
+             return [xe(ee, Pe)]
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15163)

```diff
-         function aw(OO, DO) {
+         function xd(ee, Pe) {
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15165-L15171` → after: `L15165-L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15165-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15165-L15171) · [Before (L15165-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15165-L15171)

```diff
-             share: MO,
-             players: TO,
-             later: SO,
-             ...HO
-           } = OO, IO = 1 - MO - vp;
-           return IO > 0 && TO >= DO && HO.fromPlayers >= DO ? {
-             ...HO,
+             share: Ne,
+             players: Me,
+             later: qe,
+             ...ye
+           } = ee, Ye = 1 - Ne - cX;
+           return Ye > 0 && Me >= Pe && ye.fromPlayers >= Pe ? {
+             ...ye,
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15173)

```diff
-             score: IO * TO
+             score: Ye * Me
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15177-L15182` → after: `L15177-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15177-L15182) · [Before (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15177-L15182)

```diff
-         function Qw(OO, DO, MO, TO, SO, HO) {
-           if (MO.length < mp || MO[0].players < TO) return null;
-           const IO = MO.slice(1).flatMap(((OO, DO) => {
-             const HO = MO[DO],
-               IO = SO > 0 ? Math.min(HO.players, SO) : HO.players;
-             return HO.players >= TO ? [(1 - Math.min(1, OO.players / HO.players) - vp) * IO] : []
+         function Rd(ee, Pe, Ne, Me, qe, ye) {
+           if (Ne.length < fX || Ne[0].players < Me) return null;
+           const Ye = Ne.slice(1).flatMap(((ee, Pe) => {
+             const ye = Ne[Pe],
+               Ye = qe > 0 ? Math.min(ye.players, qe) : ye.players;
+             return ye.players >= Me ? [(1 - Math.min(1, ee.players / ye.players) - cX) * Ye] : []
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15186-L15203` → after: `L15186-L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15186-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15186-L15203) · [Before (L15186-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15186-L15203)

```diff
-             eventType: OO,
-             order: DO,
-             values: MO.slice(0, Fp),
-             hasMore: MO.length > Fp,
-             selection: HO,
-             score: (0, kO.T)(IO, 0)
-           }
-         }
- 
-         function Lw(OO, DO, MO) {
-           var TO, SO, HO, IO;
-           const uO = null !== (TO = null === (SO = OO.stats) || void 0 === SO ? void 0 : SO.rankingWindow.uniquePlayers) && void 0 !== TO ? TO : 0,
-             kO = null !== (HO = null === (IO = DO.dropoff) || void 0 === IO ? void 0 : IO.mostAboveMedian) && void 0 !== HO ? HO : null;
-           if (null === kO || uO < MO) return null;
-           const aO = sg(kO);
-           if (null === aO.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: ee,
+             order: Pe,
+             values: Ne.slice(0, IX),
+             hasMore: Ne.length > IX,
+             selection: ye,
+             score: (0, le.N)(Ye, 0)
+           }
+         }
+ 
+         function Ld(ee, Pe, Ne) {
+           var Me, qe, ye, Ye;
+           const te = null !== (Me = null === (qe = ee.stats) || void 0 === qe ? void 0 : qe.rankingWindow.uniquePlayers) && void 0 !== Me ? Me : 0,
+             le = null !== (ye = null === (Ye = Pe.dropoff) || void 0 === Ye ? void 0 : Ye.mostAboveMedian) && void 0 !== ye ? ye : null;
+           if (null === le || te < Ne) return null;
+           const se = zR(le);
+           if (null === se.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15205-L15208` → after: `L15205-L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15205-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15205-L15208) · [Before (L15205-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15205-L15208)

```diff
-             minute: aO.minute,
-             ended: aO.endedPercent,
-             typicalEnded: aO.medianEndedPercent,
-             score: QO / 100 * uO
+             minute: se.minute,
+             ended: se.endedPercent,
+             typicalEnded: se.medianEndedPercent,
+             score: Qe / 100 * te
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15212-L15213` → after: `L15212-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15212-L15213) · [Before (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15212-L15213)

```diff
-         function gw(OO, DO) {
-           const MO = 1 === OO.events.filter((OO => OO.eventType === DO.eventType)).length;
+         function md(ee, Pe) {
+           const Ne = 1 === ee.events.filter((ee => ee.eventType === Pe.eventType)).length;
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15215-L15217` → after: `L15215-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15215-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15215-L15217) · [Before (L15215-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15215-L15217)

```diff
-             gameCategory: OO.gameCategoryId,
-             eventType: DO.eventType,
-             eventValue: MO ? null : DO.eventValue
+             gameCategory: ee.gameCategoryId,
+             eventType: Pe.eventType,
+             eventValue: Ne ? null : Pe.eventValue
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15221-L15225` → after: `L15221-L15225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15221-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15221-L15225) · [Before (L15221-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15221-L15225)

```diff
-         function zw(OO, DO) {
-           var MO, TO;
-           const SO = null !== (MO = null === (TO = OO.stats) || void 0 === TO ? void 0 : TO.rankingWindow.uniquePlayers) && void 0 !== MO ? MO : 0,
-             HO = [...OO.heatmaps].sort(((OO, DO) => DO.players.totalCount - OO.players.totalCount))[0];
-           if (void 0 === HO || SO < DO) return null;
+         function hd(ee, Pe) {
+           var Ne, Me;
+           const qe = null !== (Ne = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== Ne ? Ne : 0,
+             ye = [...ee.heatmaps].sort(((ee, Pe) => Pe.players.totalCount - ee.players.totalCount))[0];
+           if (void 0 === ye || qe < Pe) return null;
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15227-L15234` → after: `L15227-L15234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15227-L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15227-L15234) · [Before (L15227-L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15227-L15234)

```diff
-             areas: IO,
-             total: uO
-           } = mz(HO.players), kO = IO[0];
-           if (void 0 === kO || uO <= 0 || kO.count / uO < Gp) return null;
-           const aO = OO => ({
-               x: OO.x,
-               z: OO.z,
-               y: OO.busiestY
+             areas: Ye,
+             total: te
+           } = fL(ye.players), le = Ye[0];
+           if (void 0 === le || te <= 0 || le.count / te < ed) return null;
+           const se = ee => ({
+               x: ee.x,
+               z: ee.z,
+               y: ee.busiestY
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15236)

```diff
-             QO = kO.count / uO;
+             Qe = le.count / te;
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15239-L15244` → after: `L15239-L15244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15239-L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15239-L15244) · [Before (L15239-L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15239-L15244)

```diff
-             category: HO.gameCategoryId,
-             square: aO(kO),
-             share: QO,
-             next: IO.slice(1, 1 + Ow).filter((OO => OO.count / uO >= np)).map((OO => ({
-               square: aO(OO),
-               share: OO.count / uO
+             category: ye.gameCategoryId,
+             square: se(le),
+             share: Qe,
+             next: Ye.slice(1, 1 + Nd).filter((ee => ee.count / te >= Pd)).map((ee => ({
+               square: se(ee),
+               share: ee.count / te
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15247` → after: `L15247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15247) · [Before (L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15247)

```diff
-               gameCategory: HO.gameCategoryId,
+               gameCategory: ye.gameCategoryId,
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15251-L15267` → after: `L15251-L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15251-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15251-L15267) · [Before (L15251-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15251-L15267)

```diff
-             score: (QO - Gp) * SO
-           }
-         }
-         const Ew = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           Pw = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function xw(OO, DO) {
-           var MO, TO, SO, HO;
-           if (! function(OO) {
-               var DO, MO, TO, SO;
-               const HO = OO.worldCode;
-               return [...(null !== (DO = null === HO || void 0 === HO ? void 0 : HO.functions) && void 0 !== DO ? DO : []).map((OO => OO.name)), ...(null !== (MO = null === HO || void 0 === HO ? void 0 : HO.constants) && void 0 !== MO ? MO : []).map((OO => OO.name)), ...(null !== … [truncated]
-             }(OO)) return null;
-           const IO = OO.heatmaps.some((OO => OO.players.totalCount > 0 || OO.events.some((OO => OO.heatmap.totalCount > 0)))),
-             uO = OO.missing.some((OO => op.test(OO)));
-           if ((null !== (MO = null === (TO = OO.flow) || void 0 === TO ? void 0 : TO.edges.length) && void 0 !== MO ? MO : 0) > 0 || DO.progressions.length > 0 || IO || uO) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (Qe - ed) * qe
+           }
+         }
+         const ud = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           Hd = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function Xd(ee, Pe) {
+           var Ne, Me, qe, ye;
+           if (! function(ee) {
+               var Pe, Ne, Me, qe;
+               const ye = ee.worldCode;
+               return [...(null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.functions) && void 0 !== Pe ? Pe : []).map((ee => ee.name)), ...(null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.constants) && void 0 !== Ne ? Ne : []).map((ee => ee.name)), ...(null !== … [truncated]
+             }(ee)) return null;
+           const Ye = ee.heatmaps.some((ee => ee.players.totalCount > 0 || ee.events.some((ee => ee.heatmap.totalCount > 0)))),
+             te = ee.missing.some((ee => OX.test(ee)));
+           if ((null !== (Ne = null === (Me = ee.flow) || void 0 === Me ? void 0 : Me.edges.length) && void 0 !== Ne ? Ne : 0) > 0 || Pe.progressions.length > 0 || Ye || te) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15270)

```diff
-             line: Hg(OO.worldCode, kO),
+             line: tR(ee.worldCode, le),
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15275-L15288` → after: `L15275-L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15275-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15275-L15288) · [Before (L15275-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15275-L15288)

```diff
-         function Xw(OO) {
-           var DO, MO, TO, SO;
-           const HO = Wz(OO),
-             IO = null !== (DO = null === (MO = OO.stats) || void 0 === MO ? void 0 : MO.rankingWindow.uniquePlayers) && void 0 !== DO ? DO : 0,
-             uO = IO >= Bp && IO < Jp,
-             kO = uO ? Bp : Jp,
-             aO = function(OO, DO) {
-               return OO.flatMap((OO => {
-                 const MO = aw(OO, DO);
-                 if (null === MO) return [];
-                 const TO = OO.later.map((OO => aw(OO, DO))).filter((OO => null !== OO && OO.lost >= MO.lost * Mw)).sort(((OO, DO) => DO.lost - OO.lost))[0];
-                 return [void 0 === TO ? MO : {
-                   ...MO,
-                   next: TO
+         function dd(ee) {
+           var Pe, Ne, Me, qe;
+           const ye = nL(ee),
+             Ye = null !== (Pe = null === (Ne = ee.stats) || void 0 === Ne ? void 0 : Ne.rankingWindow.uniquePlayers) && void 0 !== Pe ? Pe : 0,
+             te = Ye >= CX && Ye < BX,
+             le = te ? CX : BX,
+             se = function(ee, Pe) {
+               return ee.flatMap((ee => {
+                 const Ne = xd(ee, Pe);
+                 if (null === Ne) return [];
+                 const Me = ee.later.map((ee => xd(ee, Pe))).filter((ee => null !== ee && ee.lost >= Ne.lost * qd)).sort(((ee, Pe) => Pe.lost - ee.lost))[0];
+                 return [void 0 === Me ? Ne : {
+                   ...Ne,
+                   next: Me
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15290-L15295` → after: `L15290-L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15290-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15290-L15295) · [Before (L15290-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15290-L15295)

```diff
-               })).sort(((OO, DO) => DO.score - OO.score)).slice(0, Dw)
-             }([...Iw(OO, HO, kO), ...kw(OO, kO)], kO),
-             QO = null !== (TO = uO ? function(OO, DO, MO) {
-               var TO, SO;
-               const HO = Ug(null !== (TO = null === (SO = OO.playerTotals) || void 0 === SO ? void 0 : SO.playerTotals) && void 0 !== TO ? TO : {}, DO)[0];
-               if (void 0 === HO) return null;
+               })).sort(((ee, Pe) => Pe.score - ee.score)).slice(0, Md)
+             }([...ld(ee, ye, le), ...Qd(ee, le)], le),
+             Qe = null !== (Me = te ? function(ee, Pe, Ne) {
+               var Me, qe;
+               const ye = KR(null !== (Me = null === (qe = ee.playerTotals) || void 0 === qe ? void 0 : qe.playerTotals) && void 0 !== Me ? Me : {}, Pe)[0];
+               if (void 0 === ye) return null;
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15297-L15298` → after: `L15297-L15298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15297-L15298) · [Before (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15297-L15298)

```diff
-                 eventType: IO
-               } = HO, uO = HO.values.map((OO => {
+                 eventType: Ye
+               } = ye, te = ye.values.map((ee => {
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15300-L15302` → after: `L15300-L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15300-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15300-L15302) · [Before (L15300-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15300-L15302)

```diff
-                   value: DO,
-                   players: MO
-                 } = OO;
+                   value: Pe,
+                   players: Ne
+                 } = ee;
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15304-L15305` → after: `L15304-L15305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15304-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15304-L15305) · [Before (L15304-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15304-L15305)

```diff
-                   name: Sw(IO, DO),
-                   players: MO
+                   name: Yd(Ye, Pe),
+                   players: Ne
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15307-L15309` → after: `L15307-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15307-L15309) · [Before (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15307-L15309)

```diff
-               })), kO = {
-                 gameCategory: HO.gameCategory,
-                 eventType: IO,
+               })), le = {
+                 gameCategory: ye.gameCategory,
+                 eventType: Ye,
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15311-L15313` → after: `L15311-L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15311-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15311-L15313) · [Before (L15311-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15311-L15313)

```diff
-               }, aO = Qw(IO, "number", uO, DO, MO, kO), QO = HO.steps.filter((OO => OO.from.players >= Tw && 1 - OO.share > vp)).sort(((OO, DO) => OO.share - DO.share || DO.lost - OO.lost))[0];
-               return "ladder" !== (null === aO || void 0 === aO ? void 0 : aO.kind) || void 0 === QO ? aO : {
-                 ...aO,
+               }, se = Rd(Ye, "number", te, Pe, Ne, le), Qe = ye.steps.filter((ee => ee.from.players >= yd && 1 - ee.share > cX)).sort(((ee, Pe) => ee.share - Pe.share || Pe.lost - ee.lost))[0];
+               return "ladder" !== (null === se || void 0 === se ? void 0 : se.kind) || void 0 === Qe ? se : {
+                 ...se,
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15315-L15319` → after: `L15315-L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15315-L15319) · [Before (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15315-L15319)

```diff
-                   from: Sw(IO, QO.from.value),
-                   to: Sw(IO, QO.to.value),
-                   fromPlayers: QO.from.players,
-                   reached: QO.reached,
-                   isOrLater: QO.reached > QO.to.players
+                   from: Yd(Ye, Qe.from.value),
+                   to: Yd(Ye, Qe.to.value),
+                   fromPlayers: Qe.from.players,
+                   reached: Qe.reached,
+                   isOrLater: Qe.reached > Qe.to.players
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15322-L15328` → after: `L15322-L15328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15322-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15322-L15328) · [Before (L15322-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15322-L15328)

```diff
-             }(OO, kO, IO) : null) && void 0 !== TO ? TO : 0 === aO.length ? function(OO, DO, MO) {
-               var TO, SO;
-               let HO = null;
-               return Uk(null !== (TO = null === (SO = OO.playerTotals) || void 0 === SO ? void 0 : SO.playerTotals) && void 0 !== TO ? TO : {}, ((OO, TO, SO) => {
-                 if (!tp.test(TO)) return;
-                 const IO = Qw(TO, "players", Object.entries(SO).map((OO => {
-                   let [DO, MO] = OO;
+             }(ee, le, Ye) : null) && void 0 !== Me ? Me : 0 === se.length ? function(ee, Pe, Ne) {
+               var Me, qe;
+               let ye = null;
+               return jl(null !== (Me = null === (qe = ee.playerTotals) || void 0 === qe ? void 0 : qe.playerTotals) && void 0 !== Me ? Me : {}, ((ee, Me, qe) => {
+                 if (!iX.test(Me)) return;
+                 const Ye = Rd(Me, "players", Object.entries(qe).map((ee => {
+                   let [Pe, Ne] = ee;
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15330-L15331` → after: `L15330-L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15330-L15331) · [Before (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15330-L15331)

```diff
-                     name: DO,
-                     players: MO
+                     name: Pe,
+                     players: Ne
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15333-L15335` → after: `L15333-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15333-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15333-L15335) · [Before (L15333-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15333-L15335)

```diff
-                 })).sort(((OO, DO) => DO.players - OO.players)), DO, MO, {
-                   gameCategory: OO,
-                   eventType: TO,
+                 })).sort(((ee, Pe) => Pe.players - ee.players)), Pe, Ne, {
+                   gameCategory: ee,
+                   eventType: Me,
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15338-L15350` → after: `L15338-L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15338-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15338-L15350) · [Before (L15338-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15338-L15350)

```diff
-                 "ladder" === (null === IO || void 0 === IO ? void 0 : IO.kind) && (null === HO || IO.values[0].players > HO.values[0].players) && (HO = IO)
-               })), HO
-             }(OO, kO, IO) : null,
-             LO = null === QO ? aO : [QO],
-             gO = Lw(OO, HO, kO),
-             zO = null !== (SO = function(OO, DO) {
-               var MO, TO;
-               const SO = null !== (MO = null === (TO = OO.stats) || void 0 === TO ? void 0 : TO.rankingWindow.uniquePlayers) && void 0 !== MO ? MO : 0;
-               if (SO < DO) return null;
-               let HO = null;
-               for (const IO of OO.heatmaps)
-                 for (const MO of IO.events) {
-                   if (!rQ(MO.eventType) || null !== (0, Ck.j)(MO.eventType, MO.eventValue, OO.worldCode)) continue;
+                 "ladder" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (null === ye || Ye.values[0].players > ye.values[0].players) && (ye = Ye)
+               })), ye
+             }(ee, le, Ye) : null,
+             xe = null === Qe ? se : [Qe],
+             Re = Ld(ee, ye, le),
+             Le = null !== (qe = function(ee, Pe) {
+               var Ne, Me;
+               const qe = null !== (Ne = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== Ne ? Ne : 0;
+               if (qe < Pe) return null;
+               let ye = null;
+               for (const Ye of ee.heatmaps)
+                 for (const Ne of Ye.events) {
+                   if (!GQ(Ne.eventType) || null !== (0, Fl.g)(Ne.eventType, Ne.eventValue, ee.worldCode)) continue;
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15352-L15355` → after: `L15352-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15352-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15352-L15355) · [Before (L15352-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15352-L15355)

```diff
-                     areas: TO,
-                     total: SO
-                   } = mz(MO.heatmap), uO = TO[0];
-                   void 0 === uO || SO < DO || uO.count / SO < Gp || null !== HO && uO.count <= HO.count || (HO = {
+                     areas: Me,
+                     total: qe
+                   } = fL(Ne.heatmap), te = Me[0];
+                   void 0 === te || qe < Pe || te.count / qe < ed || null !== ye && te.count <= ye.count || (ye = {
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15357)

```diff
-                     category: IO.gameCategoryId,
+                     category: Ye.gameCategoryId,
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15359-L15361` → after: `L15359-L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15359-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15359-L15361) · [Before (L15359-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15359-L15361)

```diff
-                       x: uO.x,
-                       z: uO.z,
-                       y: uO.busiestY
+                       x: te.x,
+                       z: te.z,
+                       y: te.busiestY
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15363-L15366` → after: `L15363-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15363-L15366) · [Before (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15363-L15366)

```diff
-                     count: uO.count,
-                     total: SO,
-                     death: "" === MO.eventValue ? null : `${MO.eventType}: ${MO.eventValue}`,
-                     selection: gw(IO, MO)
+                     count: te.count,
+                     total: qe,
+                     death: "" === Ne.eventValue ? null : `${Ne.eventType}: ${Ne.eventValue}`,
+                     selection: md(Ye, Ne)
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15369-L15371` → after: `L15369-L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15369-L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15369-L15371) · [Before (L15369-L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15369-L15371)

```diff
-               return null === HO ? null : {
-                 ...HO,
-                 score: (HO.count / HO.total - Gp) * SO
+               return null === ye ? null : {
+                 ...ye,
+                 score: (ye.count / ye.total - ed) * qe
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15373-L15384` → after: `L15373-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15373-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15373-L15384) · [Before (L15373-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15373-L15384)

```diff
-             }(OO, kO)) && void 0 !== SO ? SO : zw(OO, kO),
-             EO = null !== gO && (0 === LO.length || gO.score > LO[0].score) ? [gO, ...LO] : LO,
-             PO = (null === zO ? EO : [...EO, zO]).map((OO => uO ? {
-               ...OO,
-               fewPlayers: IO
-             } : OO)),
-             xO = xw(OO, HO);
-           return null === xO ? PO : [...PO, xO]
-         }
- 
-         function pw(OO) {
-           return ` ${OO.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const ww=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Cw(OO,DO){const MO=pw(DO);switch(OO.kind){case"step":{const DO=function(OO){var DO,MO;return null!==(DO … [truncated]
+             }(ee, le)) && void 0 !== qe ? qe : hd(ee, le),
+             me = null !== Re && (0 === xe.length || Re.score > xe[0].score) ? [Re, ...xe] : xe,
+             he = (null === Le ? me : [...me, Le]).map((ee => te ? {
+               ...ee,
+               fewPlayers: Ye
+             } : ee)),
+             ue = Xd(ee, ye);
+           return null === ue ? he : [...he, ue]
+         }
+ 
+         function Vd(ee) {
+           return ` ${ee.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Fd=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Sd(ee,Pe){const Ne=Vd(Pe);switch(ee.kind){case"step":{const Pe=function(ee){var Pe,Ne;return null!==(Pe … [truncated]
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15386) · [Before (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15386)

```diff
-             DO[1]
+             Pe[1]
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15389) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15389)

```diff
-             DO[2]
+             Pe[2]
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15391` → after: `L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15391) · [Before (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15391)

```diff
-           `]}(OO).some((OO=>function(OO,DO){const MO=pw(DO).trim();return""!==MO&&OO.includes(`
+           `]}(ee).some((ee=>function(ee,Pe){const Ne=Vd(Pe).trim();return""!==Ne&&ee.includes(`
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15393` → after: `L15393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15393) · [Before (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15393)

```diff
-             MO
+             Ne
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15395) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15395)

```diff
-           `)}(MO,OO)));return TO(OO.to)||TO(OO.from)&&null!==DO&&MO.includes(`
+           `)}(Ne,ee)));return Me(ee.to)||Me(ee.from)&&null!==Pe&&Ne.includes(`
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15397` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15397) · [Before (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15397)

```diff
-             DO
+             Pe
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15399)

```diff
-           `)}case"deaths":case"place":{const{square:MO}=OO;return function(OO){return[...OO.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((OO=>({x:Number(OO[1]),z:Number(OO[2])})))}(DO).some((OO=>function(OO,DO){return OO.x>=DO.x&&OO.x<DO.x+rz&&OO.z>=D … [truncated]
+           `)}case"deaths":case"place":{const{square:Ne}=ee;return function(ee){return[...ee.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ee=>({x:Number(ee[1]),z:Number(ee[2])})))}(Pe).some((ee=>function(ee,Pe){return ee.x>=Pe.x&&ee.x<Pe.x+GL&&ee.z>=P … [truncated]
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15401)

```diff
-             TO
+             Me
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15405` → after: `L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15405) · [Before (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15405)

```diff
-             TO
+             Me
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15409` → after: `L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15409) · [Before (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15409)

```diff
-             TO
+             Me
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15413` → after: `L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15413) · [Before (L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15413)

```diff
-             TO
+             Me
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15417` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15417) · [Before (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15417)

```diff
-             OO
+             ee
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15419` → after: `L15419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15419) · [Before (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15419)

```diff
-           `)))}}}function Zw(OO,DO,MO){if("young"===MO){var TO;const MO=[OO.reduce(((OO,DO)=>"unseen"!==DO.kind&&(null===OO||DO.score>OO.score)?DO:OO),null),null!==(TO=OO.find((OO=>"unseen"===OO.kind)))&&void 0!==TO?TO:null].find((OO=>null!==OO&&!Cw(OO,DO)));return void 0===MO||n … [truncated]
+           `)))}}}function Zd(ee,Pe,Ne){if("young"===Ne){var Me;const Ne=[ee.reduce(((ee,Pe)=>"unseen"!==Pe.kind&&(null===ee||Pe.score>ee.score)?Pe:ee),null),null!==(Me=ee.find((ee=>"unseen"===ee.kind)))&&void 0!==Me?Me:null].find((ee=>null!==ee&&!Sd(ee,Pe)));return void 0===Ne||n … [truncated]
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15421)

```diff
-             OO
+             ee
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15424)

```diff
-             TO[2]
+             Me[2]
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15428)

```diff
-             OO
+             ee
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15431)

```diff
-             DO
+             Pe
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15435)

```diff
-             OO.x
+             ee.x
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15438) · [Before (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15438)

```diff
-             OO.x + MO
+             ee.x + Ne
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15440)

```diff
-             OO.z
+             ee.z
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15443` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15443) · [Before (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15443)

```diff
-             OO.z + MO
+             ee.z + Ne
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15446` → after: `L15446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15446) · [Before (L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15446)

```diff
-             DO ? ` (height y ${OO.y})` : ""
+             Pe ? ` (height y ${ee.y})` : ""
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15450)

```diff
-             OO.x + DO
+             ee.x + Pe
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15452` → after: `L15452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15452) · [Before (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15452)

```diff
-             OO.z + DO
+             ee.z + Pe
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15456) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15456)

```diff
-             DO("deaths")
+             Pe("deaths")
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15458` → after: `L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15458) · [Before (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15458)

```diff
-           `];const MO=OO.indexOf(": "),TO=-1===MO?null:function(OO){const DO=OO.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((OO=>""!==OO));return DO.length>0&&DO.length<=3&&DO.every((OO=>/^[A-Za-z]+$/.test(OO)&&!/^[a-z]{3,}ed$/i.test(OO)&&!Rw.test(OO.toLowerCase()) … [truncated]
+           `];const Ne=ee.indexOf(": "),Me=-1===Ne?null:function(ee){const Pe=ee.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ee=>""!==ee));return Pe.length>0&&Pe.length<=3&&Pe.every((ee=>/^[A-Za-z]+$/.test(ee)&&!/^[a-z]{3,}ed$/i.test(ee)&&!kd.test(ee.toLowerCase()) … [truncated]
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15460)

```diff
-             DO("deaths logged as")
+             Pe("deaths logged as")
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15464)

```diff
-             TO
+             Me
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15467` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15467) · [Before (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15467)

```diff
-             DO("deaths")
+             Pe("deaths")
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15471` → after: `L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15471) · [Before (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15471)

```diff
-             OO.to
+             ee.to
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15474` → after: `L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15474) · [Before (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15474)

```diff
-             MO("or later")
+             Ne("or later")
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15478` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15478) · [Before (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15478)

```diff
-             (0, tH.d)(OO.group)
+             (0, fy.b)(ee.group)
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15480` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15480) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15480)

```diff
-             OO.from
+             ee.from
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15483) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15483)

```diff
-             OO.to
+             ee.to
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15487` → after: `L15487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15487) · [Before (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15487)

```diff
-             (0, tH.k)(OO.lost)
+             (0, fy.h)(ee.lost)
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15490` → after: `L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15490) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15490)

```diff
-             MO("of the")
+             Ne("of the")
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15493)

```diff
-             (0, tH.k)(OO.fromPlayers)
+             (0, fy.h)(ee.fromPlayers)
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15496)

```diff
-             MO("players who reached")
+             Ne("players who reached")
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15499)

```diff
-             OO.from
+             ee.from
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15502)

```diff
-             MO("didn't reach")
+             Ne("didn't reach")
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15505) · [Before (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15505)

```diff
-             SO
+             qe
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15507)

```diff
-             kO
+             le
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15510)

```diff
-             HO
+             ye
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15513` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15513) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15513)

```diff
-             MO("in 100 players who get to")
+             Ne("in 100 players who get to")
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15516` → after: `L15516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15516) · [Before (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15516)

```diff
-             OO.from
+             ee.from
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15519` → after: `L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15519) · [Before (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15519)

```diff
-             MO("don't get to")
+             Ne("don't get to")
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15522` → after: `L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15522) · [Before (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15522)

```diff
-             SO
+             qe
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15526` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15526) · [Before (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15526)

```diff
-             HO
+             ye
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15529)

```diff
-             MO("of every 100 players who reach")
+             Ne("of every 100 players who reach")
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15532` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15532) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15532)

```diff
-             OO.from
+             ee.from
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15534)

```diff
-             (0, tH.k)(OO.fromPlayers)
+             (0, fy.h)(ee.fromPlayers)
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15536` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15536) · [Before (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15536)

```diff
-             MO("don't reach")
+             Ne("don't reach")
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15539)

```diff
-             SO
+             qe
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15541) · [Before (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15541)

```diff
-             (0, tH.k)(OO.fromPlayers - OO.lost)
+             (0, fy.h)(ee.fromPlayers - ee.lost)
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15543)

```diff
-             kO
+             le
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15547)

```diff
-             HO
+             ye
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15550)

```diff
-             MO("of every 100 players who reach")
+             Ne("of every 100 players who reach")
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15553` → after: `L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15553) · [Before (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15553)

```diff
-             OO.from
+             ee.from
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15556` → after: `L15556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15556) · [Before (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15556)

```diff
-             MO("don't reach")
+             Ne("don't reach")
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15559)

```diff
-             SO
+             qe
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15561)

```diff
-               (0, tH.k)(OO.lost)
+               (0, fy.h)(ee.lost)
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15564)

```diff
-               MO("of")
+               Ne("of")
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15567)

```diff
-               (0, tH.k)(OO.fromPlayers)
+               (0, fy.h)(ee.fromPlayers)
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15569` → after: `L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15569) · [Before (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15569)

```diff
-               kO
+               le
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15572) · [Before (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15572)

```diff
-             MO("in")
+             Ne("in")
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15575` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15575) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15575)

```diff
-             OO.category
+             ee.category
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15579` → after: `L15579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15579) · [Before (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15579)

```diff
-             (0, tH.k)(OO.count)
+             (0, fy.h)(ee.count)
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15582)

```diff
-             MO("of")
+             Ne("of")
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15585) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15585)

```diff
-             (0, tH.k)(OO.total)
+             (0, fy.h)(ee.total)
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15587)

```diff
-           `:null,IO=Kw(OO.count,OO.total),uO=jw(OO.death,MO);return DO?{label:2*OO.count>OO.total?MO("Most deaths"):MO("Many deaths"),parts:[null!==HO&&void 0!==HO?HO:`
+           `:null,Ye=jd(ee.count,ee.total),te=Dd(ee.death,Ne);return Pe?{label:2*ee.count>ee.total?Ne("Most deaths"):Ne("Many deaths"),parts:[null!==ye&&void 0!==ye?ye:`
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15589` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15589) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15589)

```diff
-             IO
+             Ye
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15592)

```diff
-             MO("in 100")
+             Ne("in 100")
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15596)

```diff
-             MO("happen near")
+             Ne("happen near")
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15599)

```diff
-             Aw(OO.square)
+             Wd(ee.square)
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15602)

```diff
-             SO
+             qe
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15606)

```diff
-             MO("Death hotspot")
+             Ne("Death hotspot")
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15609) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15609)

```diff
-             SO
+             qe
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15611` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15611) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15611)

```diff
-           `,parts:[null!==HO&&void 0!==HO?HO:`
+           `,parts:[null!==ye&&void 0!==ye?ye:`
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15613` → after: `L15613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15613) · [Before (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15613)

```diff
-             IO
+             Ye
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15616` → after: `L15616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15616) · [Before (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15616)

```diff
-             MO("of every 100")
+             Ne("of every 100")
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15620` → after: `L15620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15620) · [Before (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15620)

```diff
-             SO
+             qe
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15623` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15623) · [Before (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15623)

```diff
-             MO("in the past week happened at")
+             Ne("in the past week happened at")
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15626` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15626) · [Before (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15626)

```diff
-             sw(OO.square)
+             zd(ee.square)
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15630)

```diff
-             MO("in")
+             Ne("in")
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15633` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15633) · [Before (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15633)

```diff
-             OO.category
+             ee.category
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15637` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15637) · [Before (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15637)

```diff
-             MO("near")
+             Ne("near")
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15640)

```diff
-             Aw(OO.square)
+             Wd(ee.square)
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15643)

```diff
-             TO
+             Me
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15645) · [Before (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15645)

```diff
-             SO
+             qe
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15648` → after: `L15648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15648) · [Before (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15648)

```diff
-             MO("in 100 minutes of play")
+             Ne("in 100 minutes of play")
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15652` → after: `L15652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15652) · [Before (L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15652)

```diff
-             sw(DO, !1)
+             zd(Pe, !1)
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15654)

```diff
-               Kw(TO, 1)
+               jd(Me, 1)
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15657) · [Before (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15657)

```diff
-               MO("of 100")
+               Ne("of 100")
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15660` → after: `L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15660) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15660)

```diff
-             MO("Busiest place")
+             Ne("Busiest place")
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15663)

```diff
-             TO
+             Me
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15667)

```diff
-             sw(OO.square)
+             zd(ee.square)
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15669)

```diff
-             MO("with")
+             Ne("with")
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15672)

```diff
-             SO
+             qe
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15675` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15675) · [Before (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15675)

```diff
-             MO("of every 100 minutes played")
+             Ne("of every 100 minutes played")
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15678` → after: `L15678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15678) · [Before (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15678)

```diff
-             0 === HO.length ? "" : `; ${MO("next busiest")}: ${HO.join(", ")}`
+             0 === ye.length ? "" : `; ${Ne("next busiest")}: ${ye.join(", ")}`
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15682)

```diff
-             TO
+             Me
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15684)

```diff
-             (0, tH.k)(SO)
+             (0, fy.h)(qe)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15687)

```diff
-             0 === DO ? ` ${MO("players")}` : ""
+             0 === Pe ? ` ${Ne("players")}` : ""
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15691)

```diff
-             MO("Players per")
+             Ne("Players per")
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15694)

```diff
-             OO.eventType
+             ee.eventType
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15697)

```diff
-             MO("event")
+             Ne("event")
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15701` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15701) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15701)

```diff
-             MO("Players at each")
+             Ne("Players at each")
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15704)

```diff
-             OO.eventType
+             ee.eventType
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15707) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15707)

```diff
-             Uw(HO.from, HO.to)
+             Kd(ye.from, ye.to)
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15710` → after: `L15710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15710) · [Before (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15710)

```diff
-             HO.isOrLater ? ` ${MO("or later")}` : ""
+             ye.isOrLater ? ` ${Ne("or later")}` : ""
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15713` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15713) · [Before (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15713)

```diff
-             MO("loses the most")
+             Ne("loses the most")
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15715) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15715)

```diff
-             (0, tH.k)(HO.fromPlayers)
+             (0, fy.h)(ye.fromPlayers)
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15718) · [Before (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15718)

```diff
-             (0, tH.k)(HO.reached)
+             (0, fy.h)(ye.reached)
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15721` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15721) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15721)

```diff
-             MO("players")
+             Ne("players")
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15725)

```diff
-             SO
+             qe
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15727` → after: `L15727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15727) · [Before (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15727)

```diff
-             DO.join(", ")
+             Pe.join(", ")
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15730) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15730)

```diff
-             OO.hasMore ? ", \u2026" : ""
+             ee.hasMore ? ", \u2026" : ""
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15733` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15733) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15733)

```diff
-             IO
+             Ye
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15737)

```diff
-             SO
+             qe
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15740)

```diff
-             MO("This line, first inside")
+             Ne("This line, first inside")
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15743)

```diff
-             MO("would log it")
+             Ne("would log it")
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15746)

```diff
-             MO("between minute")
+             Ne("between minute")
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15749) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15749)

```diff
-             OO.minute - 1
+             ee.minute - 1
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15752` → after: `L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15752) · [Before (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15752)

```diff
-             MO("and")
+             Ne("and")
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15755)

```diff
-             OO.minute
+             ee.minute
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15759) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15759)

```diff
-             MO("Minute")
+             Ne("Minute")
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15762)

```diff
-             OO.minute
+             ee.minute
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15766) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15766)

```diff
-             OO.ended
+             ee.ended
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15769) · [Before (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15769)

```diff
-             MO("in 100 plays end")
+             Ne("in 100 plays end")
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15772)

```diff
-             TO
+             Me
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15774) · [Before (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15774)

```diff
-             MO("most games")
+             Ne("most games")
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15776` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15776) · [Before (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15776)

```diff
-             OO.typicalEnded
+             ee.typicalEnded
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15779) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15779)

```diff
-             OO.ended
+             ee.ended
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15782` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15782) · [Before (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15782)

```diff
-             MO("of every 100 sessions end")
+             Ne("of every 100 sessions end")
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15785` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15785) · [Before (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15785)

```diff
-             TO
+             Me
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15788` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15788) · [Before (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15788)

```diff
-             MO("in a typical Bloxd game")
+             Ne("in a typical Bloxd game")
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15790` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15790) · [Before (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15790)

```diff
-             OO.typicalEnded
+             ee.typicalEnded
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15793) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15793)

```diff
-             MO("do")
+             Ne("do")
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15797) · [Before (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15797)

```diff
-             MO("Only")
+             Ne("Only")
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15800` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15800) · [Before (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15800)

```diff
-             (0, tH.k)(OO.fewPlayers)
+             (0, fy.h)(ee.fewPlayers)
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15803` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15803) · [Before (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15803)

```diff
-             MO("players this week, so this is a hint.")
+             Ne("players this week, so this is a hint.")
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15807` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15807) · [Before (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15807)

```diff
-             MO("Only")
+             Ne("Only")
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15810` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15810) · [Before (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15810)

```diff
-             (0, tH.k)(OO.fewPlayers)
+             (0, fy.h)(ee.fewPlayers)
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15813` → after: `L15813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15813) · [Before (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15813)

```diff
-             MO("players this week, so this is a hint:")
+             Ne("players this week, so this is a hint:")
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15817)

```diff
-             IO
+             Ye
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15820)

```diff
-             SO
+             qe
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15822` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15822) · [Before (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15822)

```diff
-           `,...HO]:[IO,...TO.parts]}}function iw(OO,DO){var MO,TO;const SO=null!==(MO=null===(TO=OO.stats)||void 0===TO?void 0:TO.rankingWindow.uniquePlayers)&&void 0!==MO?MO:0;return OO.heatmaps.flatMap((MO=>MO.events.flatMap((TO=>{if(!rQ(TO.eventType)||null!==(0,Ck.j)(TO.eventT … [truncated]
+           `,...ye]:[Ye,...Me.parts]}}function pd(ee,Pe){var Ne,Me;const qe=null!==(Ne=null===(Me=ee.stats)||void 0===Me?void 0:Me.rankingWindow.uniquePlayers)&&void 0!==Ne?Ne:0;return ee.heatmaps.flatMap((Ne=>Ne.events.flatMap((Me=>{if(!GQ(Me.eventType)||null!==(0,Fl.g)(Me.eventT … [truncated]
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15824) · [Before (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15824)

```diff
-             TO.eventType
+             Me.eventType
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15826)

```diff
-             TO.eventValue
+             Me.eventValue
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15828` → after: `L15828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15828) · [Before (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15828)

```diff
-           `,selection:gw(MO,TO),score:(uO.count/IO-Gp)*SO}]}))))}function Yw(OO){var DO,MO;if((null!==(DO=null===(MO=OO.stats)||void 0===MO?void 0:MO.rankingWindow.uniquePlayers)&&void 0!==DO?DO:0)<Jp)return[];const TO=Lw(OO,Wz(OO),Jp),SO=zw(OO,Jp);return[...null===TO?[]:[TO],... … [truncated]
+           `,selection:md(Ne,Me),score:(te.count/Ye-ed)*qe}]}))))}function Ad(ee){var Pe,Ne;if((null!==(Pe=null===(Ne=ee.stats)||void 0===Ne?void 0:Ne.rankingWindow.uniquePlayers)&&void 0!==Pe?Pe:0)<BX)return[];const Me=Ld(ee,nL(ee),BX),qe=hd(ee,BX);return[...null===Me?[]:[Me],... … [truncated]
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15830)

```diff
-             DO[MO - 1]
+             Pe[Ne - 1]
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15833` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15833) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15833)

```diff
-             OO
+             ee
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15835` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15835) · [Before (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15835)

```diff
-           `])).some((OO=>Nw.test(OO)))&&!DO.some((OO=>lw.test(OO)))}(Zk(OO.to))&&OO.players>=fw&&OO.players>=OO.fromPlayers*Ww));if(1!==SO.length)return null;const[HO]=SO;return{step:DO.from,fromPlayers:HO.fromPlayers,event:Zk(HO.to),players:HO.players}}function hw(OO){return OO. … [truncated]
+           `])).some((ee=>wd.test(ee)))&&!Pe.some((ee=>Ed.test(ee)))}(Sl(ee.to))&&ee.players>=Ud&&ee.players>=ee.fromPlayers*nd));if(1!==qe.length)return null;const[ye]=qe;return{step:Pe.from,fromPlayers:ye.fromPlayers,event:Sl(ye.to),players:ye.players}}function gd(ee){return ee. … [truncated]
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15837-L15838` → after: `L15837-L15838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15837-L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15837-L15838) · [Before (L15837-L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15837-L15838)

```diff
-             IO.params[SO]
-           })`;return Dg(HO,IO.callback,IO.params[DO],MO,uO,TO)}}function OC(OO){return DO=>{const MO=Hg(DO,[]);return null!==MO&&OO.test(MO.code)?MO:null}}const DC=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),MC=new Set(["e … [truncated]
+             Ye.params[qe]
+           })`;return MR(ye,Ye.callback,Ye.params[Pe],Ne,te,Me)}}function MV(ee){return Pe=>{const Ne=tR(Pe,[]);return null!==Ne&&ee.test(Ne.code)?Ne:null}}const qV=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),yV=new Set(["e … [truncated]
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15840` → after: `L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15840) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15840)

```diff
-             DO("and")
+             Pe("and")
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15844` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15844) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15844)

```diff
-             OO
+             ee
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15847)

```diff
-             DO
+             Pe
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15849` → after: `L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15849) · [Before (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15849)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function AC(OO,DO){return OO.filter((OO=>OO.fromPlayers>=Math.max(XC,DO*pC)&&1-OO.reached/OO.fromPlayers>xC)).sort(((OO,DO)=>OO.reached/OO.fromPlayers-DO.reached/DO.fromPlayers||DO.fromPlayers-DO.reached-(OO.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function kV(ee,Pe){return ee.filter((ee=>ee.fromPlayers>=Math.max(VV,Pe*FV)&&1-ee.reached/ee.fromPlayers>dV)).sort(((ee,Pe)=>ee.reached/ee.fromPlayers-Pe.reached/Pe.fromPlayers||Pe.fromPlayers-Pe.reached-(ee.fro … [truncated]
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15851` → after: `L15851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15851) · [Before (L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15851)

```diff
-             kO.from.split(" / ").slice(0, -1).join(" / ")
+             le.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15853` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15853) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15853)

```diff
-             OO.type
+             ee.type
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15855` → after: `L15855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15855) · [Before (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15855)

```diff
-           `,TO=null!==(IO=HO.get(MO))&&void 0!==IO?IO:{steps:[],firstPlayers:0,lastFrom:kO.from,lastNumber:-1/0};TO.steps.push({from:UC(kO.from),to:UC(kO.to),fromPlayers:kO.fromPlayers,reached:kO.players,isEnd:!1}),TO.firstPlayers=Math.max(TO.firstPlayers,kO.fromPlayers),DO.to>TO … [truncated]
+           `,Me=null!==(Ye=ye.get(Ne))&&void 0!==Ye?Ye:{steps:[],firstPlayers:0,lastFrom:le.from,lastNumber:-1/0};Me.steps.push({from:zV(le.from),to:zV(le.to),fromPlayers:le.fromPlayers,reached:le.players,isEnd:!1}),Me.firstPlayers=Math.max(Me.firstPlayers,le.fromPlayers),Pe.to>Me … [truncated]
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15857) · [Before (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15857)

```diff
-             DO.type
+             Pe.type
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15860` → after: `L15860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15860) · [Before (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15860)

```diff
-             DO.value
+             Pe.value
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15862-L15863` → after: `L15862-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15862-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15862-L15863) · [Before (L15862-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15862-L15863)

```diff
-           `)})),MO=void 0===OO?kO.steps:[...kO.steps,{from:UC(OO.from),to:UC(OO.to),fromPlayers:OO.fromPlayers,reached:OO.players,isEnd:!0}];MO.length>=PC&&kO.firstPlayers>=DO&&(null===uO||kO.firstPlayers>uO.firstPlayers)&&(uO={steps:MO,firstPlayers:kO.firstPlayers})}return uO}(O … [truncated]
-             DO.toLocaleString("en-US")
+           `)})),Ne=void 0===ee?le.steps:[...le.steps,{from:zV(ee.from),to:zV(ee.to),fromPlayers:ee.fromPlayers,reached:ee.players,isEnd:!0}];Ne.length>=XV&&le.firstPlayers>=Pe&&(null===te||le.firstPlayers>te.firstPlayers)&&(te={steps:Ne,firstPlayers:le.firstPlayers})}return te}(e … [truncated]
+             Pe.toLocaleString("en-US")
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15865` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15865) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15865)

```diff
-             DO
+             Pe
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15868` → after: `L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15868) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15868)

```diff
-             MO(OO.fromPlayers)
+             Ne(ee.fromPlayers)
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15871-L15872` → after: `L15871-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15871-L15872) · [Before (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15871-L15872)

```diff
-             MO(OO.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,oH.d)(DO,TO,(0,oH.k)("\\d,.")).length>0}(OO,MO))).slice(0,"young"===TO?0:QE(TO)?ZC:CC)}function fC(OO,DO,MO,TO){const SO=QE(MO),HO=DO[0]===OO.steps[0],IO=TO(HO?"Hardest steps":"Next hardest steps"),uO="week"===OO.since?TO("past week") … [truncated]
+             Ne(ee.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,Iy.h)(Pe,Me,(0,Iy.m)("\\d,.")).length>0}(ee,Ne))).slice(0,"young"===Me?0:Rm(Me)?jV:ZV)}function wV(ee,Pe,Ne,Me){const qe=Rm(Ne),ye=Pe[0]===ee.steps[0],Ye=Me(ye?"Hardest steps":"Next hardest steps"),te="week"===ee.since?Me("past week") … [truncated]
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15874)

```diff
-             IO
+             Ye
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15876` → after: `L15876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15876) · [Before (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15876)

```diff
-             uO
+             te
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15879` → after: `L15879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15879) · [Before (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15879)

```diff
-             TO("get to")
+             Me("get to")
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15882) · [Before (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15882)

```diff
-             DO.to
+             Pe.to
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15886` → after: `L15886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15886) · [Before (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15886)

```diff
-             OO.isFew ? `${(0,tH.k)(HO)} ${TO("of the")} ${(0,tH.k)(DO.fromPlayers)}` : `${IO=HO,uO=DO.fromPlayers,String(IO>0?Math.max(1,Math.round(IO/uO*100)):0)} ${TO("in 100")}`
+             ee.isFew ? `${(0,fy.h)(ye)} ${Me("of the")} ${(0,fy.h)(Pe.fromPlayers)}` : `${Ye=ye,te=Pe.fromPlayers,String(Ye>0?Math.max(1,Math.round(Ye/te*100)):0)} ${Me("in 100")}`
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15889` → after: `L15889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15889) · [Before (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15889)

```diff
-             TO("players who get to")
+             Me("players who get to")
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15892` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15892) · [Before (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15892)

```diff
-             DO.from
+             Pe.from
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15895) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15895)

```diff
-             TO("don't")
+             Me("don't")
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15898` → after: `L15898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15898) · [Before (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15898)

```diff
-             SO
+             qe
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15900` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15900) · [Before (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15900)

```diff
-           `,kO]}}var IO,uO;const aO=OO.isFew?(0,tH.k)(HO):`
+           `,le]}}var Ye,te;const se=ee.isFew?(0,fy.h)(ye):`
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15902` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15902) · [Before (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15902)

```diff
-             Math.round(HO / DO.fromPlayers * 100)
+             Math.round(ye / Pe.fromPlayers * 100)
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15905` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15905) · [Before (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15905)

```diff
-             (0, tH.k)(DO.fromPlayers)
+             (0, fy.h)(Pe.fromPlayers)
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15908)

```diff
-             (0, tH.k)(DO.reached)
+             (0, fy.h)(Pe.reached)
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15911` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15911) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15911)

```diff
-             TO("players")
+             Me("players")
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15913` → after: `L15913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15913) · [Before (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15913)

```diff
-               aO
+               se
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15916-L15917` → after: `L15916-L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15916-L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15916-L15917) · [Before (L15916-L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15916-L15917)

```diff
-               TO("get no further")
-             }) `,kO]}}))}}const NC=10,lC=.25,dC=.9,qC=20,hC=.15,rC=5,cC=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,JC=3,BC=3,mC=2,FC=5,tC=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               Me("get no further")
+             }) `,le]}}))}}const EV=10,TV=.25,oV=.9,gV=20,GV=.15,rV=5,BV=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,CV=3,fV=3,IV=2,iV=5,OV=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15919` → after: `L15919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15919) · [Before (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15919)

```diff
-             OO.eventType
+             ee.eventType
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15922` → after: `L15922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15922) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15922)

```diff
-             MO
+             Ne
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15924)

```diff
-           `))})))return null;const DO=Object.fromEntries(OO.values.map((OO=>{let{value:DO,players:MO}=OO;return[DO,MO]}))),MO=Ug({[OO.gameCategory]:{[OO.eventType]:DO}},rC)[0];if(void 0===MO)return null;const TO=MO.steps.filter((OO=>OO.from.players>=rC&&1-OO.share>hC)).sort(((OO, … [truncated]
+           `))})))return null;const Pe=Object.fromEntries(ee.values.map((ee=>{let{value:Pe,players:Ne}=ee;return[Pe,Ne]}))),Ne=KR({[ee.gameCategory]:{[ee.eventType]:Pe}},rV)[0];if(void 0===Ne)return null;const Me=Ne.steps.filter((ee=>ee.from.players>=rV&&1-ee.share>GV)).sort(((ee, … [truncated]
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15926)

```diff
-             PO
+             he
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15928) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15928)

```diff
-             xO
+             ue
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15930` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15930) · [Before (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15930)

```diff
-           `);var PO,xO;const XO="numbers"===QO.kind?"eventValues":"spot"===QO.kind?"heatmap":"playersPerEvent";return[{name:EO,eventType:DO.eventType,players:uO,names:VC(DO.eventType,DO.values.map((OO=>{let{value:DO}=OO;return DO}))),valueKeys:DO.values.flatMap((OO=>{let{value:DO … [truncated]
+           `);var he,ue;const He="numbers"===Qe.kind?"eventValues":"spot"===Qe.kind?"heatmap":"playersPerEvent";return[{name:me,eventType:Pe.eventType,players:te,names:bV(Pe.eventType,Pe.values.map((ee=>{let{value:Pe}=ee;return Pe}))),valueKeys:Pe.values.flatMap((ee=>{let{value:Pe … [truncated]
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15932` → after: `L15932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15932) · [Before (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15932)

```diff
-             (0, tH.I)(DO)
+             (0, fy.G)(Pe)
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15934` → after: `L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15934) · [Before (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15934)

```diff
-           `;return OO.names.some((OO=>{const DO=(0,tH.I)(OO);return""!==DO&&(MO.includes(`
+           `;return ee.names.some((ee=>{const Pe=(0,fy.G)(ee);return""!==Pe&&(Ne.includes(`
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15936)

```diff
-             DO
+             Pe
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15940` → after: `L15940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15940) · [Before (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15940)

```diff
-             DO
+             Pe
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15944` → after: `L15944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15944) · [Before (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15944)

```diff
-             DO
+             Pe
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15946` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15946) · [Before (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15946)

```diff
-           es `))}))}function OZ(OO,DO){const MO=OO.valueKeys.length<=DO.valueKeys.length?OO:DO,TO=new Set(MO===OO?DO.valueKeys:OO.valueKeys),SO=MO.valueKeys.filter((OO=>TO.has(OO))).length;return SO>0&&2*SO>=MO.valueKeys.length}function DZ(OO,DO,MO){const TO="young"===DO,SO={stat … [truncated]
+           es `))}))}function MF(ee,Pe){const Ne=ee.valueKeys.length<=Pe.valueKeys.length?ee:Pe,Me=new Set(Ne===ee?Pe.valueKeys:ee.valueKeys),qe=Ne.valueKeys.filter((ee=>Me.has(ee))).length;return qe>0&&2*qe>=Ne.valueKeys.length}function qF(ee,Pe,Ne){const Me="young"===Pe,qe={stat … [truncated]
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15948` → after: `L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15948) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15948)

```diff
-             MZ(OO, TO, HO, MO)
+             yF(ee, Me, ye, Ne)
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15952` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15952) · [Before (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15952)

```diff
-             (0, tH.k)(SO.players)
+             (0, fy.h)(qe.players)
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15955` → after: `L15955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15955) · [Before (L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15955)

```diff
-             TO("players so far")
+             Me("players so far")
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15959` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15959) · [Before (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15959)

```diff
-             (0, tH.k)(SO.players)
+             (0, fy.h)(qe.players)
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15962` → after: `L15962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15962) · [Before (L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15962)

```diff
-             TO("players sent it")
+             Me("players sent it")
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15965` → after: `L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15965) · [Before (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15965)

```diff
-             MO
+             Ne
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15969)

```diff
-             SO
+             qe
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15971) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15971)

```diff
-             (0, tH.k)(HO)
+             (0, fy.h)(ye)
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15974` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15974) · [Before (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15974)

```diff
-             0 === MO || DO ? ` ${TO("players")}` : ""
+             0 === Ne || Pe ? ` ${Me("players")}` : ""
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15978) · [Before (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15978)

```diff
-             OO.join(", ")
+             ee.join(", ")
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15981` → after: `L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15981) · [Before (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15981)

```diff
-             SO.hasMore ? ", \u2026" : ""
+             qe.hasMore ? ", \u2026" : ""
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15985` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15985) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15985)

```diff
-             HO
+             ye
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15987` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15987) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15987)

```diff
-             MO
+             Ne
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15990)

```diff
-             HO
+             ye
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15992` → after: `L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15992) · [Before (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15992)

```diff
-               MO
+               Ne
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15995) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15995)

```diff
-               SO.isFirstAndLast ? "" : `, ${TO("most first")}`
+               qe.isFirstAndLast ? "" : `, ${Me("most first")}`
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15998` → after: `L15998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R15998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L15998) · [Before (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L15998)

```diff
-             SO.to
+             qe.to
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16001` → after: `L16001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16001) · [Before (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16001)

```diff
-             TO("or later")
+             Me("or later")
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16005` → after: `L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16005) · [Before (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16005)

```diff
-             (0, tH.k)(SO.fromPlayers)
+             (0, fy.h)(qe.fromPlayers)
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16008` → after: `L16008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16008) · [Before (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16008)

```diff
-             TO("players got to")
+             Me("players got to")
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16011` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16011) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16011)

```diff
-             SO.from
+             qe.from
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16013` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16013) · [Before (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16013)

```diff
-             TO("only")
+             Me("only")
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16016` → after: `L16016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16016) · [Before (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16016)

```diff
-             (0, tH.k)(SO.reached)
+             (0, fy.h)(qe.reached)
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16019) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16019)

```diff
-             TO("got to")
+             Me("got to")
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16022` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16022) · [Before (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16022)

```diff
-             OO
+             ee
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16024` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16024) · [Before (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16024)

```diff
-             MO
+             Ne
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16027` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16027) · [Before (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16027)

```diff
-             SO.from
+             qe.from
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16030` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16030) · [Before (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16030)

```diff
-             OO
+             ee
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16033` → after: `L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16033) · [Before (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16033)

```diff
-             TO("loses the most")
+             Me("loses the most")
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16035` → after: `L16035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16035) · [Before (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16035)

```diff
-             (0, tH.k)(SO.fromPlayers)
+             (0, fy.h)(qe.fromPlayers)
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16038) · [Before (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16038)

```diff
-             (0, tH.k)(SO.reached)
+             (0, fy.h)(qe.reached)
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16041` → after: `L16041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16041) · [Before (L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16041)

```diff
-             TO("players")
+             Me("players")
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16043` → after: `L16043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16043) · [Before (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16043)

```diff
-             MO
+             Ne
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16045` → after: `L16045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16045) · [Before (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16045)

```diff
-             TO("few players")
+             Me("few players")
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16049` → after: `L16049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16049) · [Before (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16049)

```diff
-             TO("the usual number is about")
+             Me("the usual number is about")
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16052` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16052) · [Before (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16052)

```diff
-             HH(SO.median)
+             yy(qe.median)
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16054` → after: `L16054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16054) · [Before (L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16054)

```diff
-             TO("this week")
+             Me("this week")
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16057` → after: `L16057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16057) · [Before (L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16057)

```diff
-             TO("the middle number this week is")
+             Me("the middle number this week is")
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16060` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16060) · [Before (L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16060)

```diff
-             HH(SO.median)
+             yy(qe.median)
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16062` → after: `L16062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16062) · [Before (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16062)

```diff
-             TO("and half are between")
+             Me("and half are between")
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16065` → after: `L16065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16065) · [Before (L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16065)

```diff
-             HH(SO.p25)
+             yy(qe.p25)
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16068` → after: `L16068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16068) · [Before (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16068)

```diff
-             TO("and")
+             Me("and")
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16071` → after: `L16071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16071) · [Before (L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16071)

```diff
-             HH(SO.p75)
+             yy(qe.p75)
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16073` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16073) · [Before (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16073)

```diff
-               (0, tH.k)(SO.players)
+               (0, fy.h)(qe.players)
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16076` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16076) · [Before (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16076)

```diff
-               TO("players")
+               Me("players")
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16079` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16079) · [Before (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16079)

```diff
-               OO
+               ee
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16082` → after: `L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16082) · [Before (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16082)

```diff
-             2 * SO.count > SO.total ? TO("most happen near") : TO("lots happen near")
+             2 * qe.count > qe.total ? Me("most happen near") : Me("lots happen near")
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16085` → after: `L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16085) · [Before (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16085)

```diff
-             SO.x + OO
+             qe.x + ee
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16087` → after: `L16087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16087) · [Before (L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16087)

```diff
-             SO.z + OO
+             qe.z + ee
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16089` → after: `L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16089) · [Before (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16089)

```diff
-             TO("this week")
+             Me("this week")
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16092-L16095` → after: `L16092-L16095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16092-L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16092-L16095) · [Before (L16092-L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16092-L16095)

```diff
-             function(OO, DO) {
-               const MO = DO > 0 ? Math.round(OO / DO * 100) : 0;
-               return String(OO > 0 ? Math.max(1, MO) : 0)
-             }(SO.count, SO.total)
+             function(ee, Pe) {
+               const Ne = Pe > 0 ? Math.round(ee / Pe * 100) : 0;
+               return String(ee > 0 ? Math.max(1, Ne) : 0)
+             }(qe.count, qe.total)
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16098` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16098) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16098)

```diff
-             TO("of every 100 in the past week happened at")
+             Me("of every 100 in the past week happened at")
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16101` → after: `L16101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16101) · [Before (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16101)

```diff
-             SO.x
+             qe.x
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16104` → after: `L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16104) · [Before (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16104)

```diff
-             TO("to")
+             Me("to")
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16107` → after: `L16107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16107) · [Before (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16107)

```diff
-             SO.x + OO
+             qe.x + ee
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16109` → after: `L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16109) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16109)

```diff
-             SO.z
+             qe.z
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16112` → after: `L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16112) · [Before (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16112)

```diff
-             TO("to")
+             Me("to")
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16115` → after: `L16115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16115) · [Before (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16115)

```diff
-             SO.z + OO
+             qe.z + ee
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16117-L16119` → after: `L16117-L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16117-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16117-L16119) · [Before (L16117-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16117-L16119)

```diff
-           `}}}MO(9455);const TZ=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,SZ=/(\d+(?:\.\d+)?)\s?%/g,HZ=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|did … [truncated]
-             ",XZ=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${xZ}`,"
-             g "),pZ=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
+           `}}}Ne(9582);const YF=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,tF=/(\d+(?:\.\d+)?)\s?%/g,lF=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|did … [truncated]
+             ",VF=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${dF}`,"
+             g "),FF=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L16135` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/122.js#L16135) · [Before (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/122.js#L16135)

```diff
-             `]$/g,"")})),...(null!==(DO=OO.calls)&&void 0!==DO?DO:[]).flatMap((OO=>{let{strings:DO}=OO;return DO})),...(null!==(MO=OO.messages)&&void 0!==MO?MO:[]).map((OO=>{let{text:DO}=OO;return DO})),...OO.playerText,...OO.events.flatMap((OO=>{let{eventType:DO,values:MO}=OO;re … [truncated]
+             `]$/g,"")})),...(null!==(Pe=ee.calls)&&void 0!==Pe?Pe:[]).flatMap((ee=>{let{strings:Pe}=ee;return Pe})),...(null!==(Ne=ee.messages)&&void 0!==Ne?Ne:[]).map((ee=>{let{text:Pe}=ee;return Pe})),...ee.playerText,...ee.events.flatMap((ee=>{let{eventType:Pe,values:Ne}=ee;re … [truncated]
```
