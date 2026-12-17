# Changed — Bundle Modifications Report (Part 009 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `9 / 145` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (2879 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1124. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14226-L14231` → after: `L14226-L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14226-L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14226-L14231) · [Before (L14226-L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14226-L14231)

```diff
-         const AX = "\\d{1,3}(?:,\\d{3})+|\\d+",
-           RX = new RegExp(`\\bof (${AX}) players(?: \\([^)]*\\))? at (.+?), (${AX}) reached (.+?)(?: or a later one)? \\(`, "g"),
-           jX = new RegExp(`^- (.+?) \u2192 (.+?): (${AX}) of (${AX}) players\\b`),
-           eX = /\bsince logging began\b|\ball[- ]time\b/i,
-           yX = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${AX})(?= players\\b| \\(|\\s*$)`, "g"),
-           iX = /(\d+(?:\.\d+)?) times the median\b/g;
+         const Ez = "\\d{1,3}(?:,\\d{3})+|\\d+",
+           Bz = new RegExp(`\\bof (${Ez}) players(?: \\([^)]*\\))? at (.+?), (${Ez}) reached (.+?)(?: or a later one)? \\(`, "g"),
+           Zz = new RegExp(`^- (.+?) \u2192 (.+?): (${Ez}) of (${Ez}) players\\b`),
+           rz = /\bsince logging began\b|\ball[- ]time\b/i,
+           Yz = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Ez})(?= players\\b| \\(|\\s*$)`, "g"),
+           Iz = /(\d+(?:\.\d+)?) times the median\b/g;
```

#### 1125. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14233-L14234` → after: `L14233-L14234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14233-L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14233-L14234) · [Before (L14233-L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14233-L14234)

```diff
-         function YX(OO) {
-           return Number(OO.replace(/,/g, ""))
+         function Gz(UU) {
+           return Number(UU.replace(/,/g, ""))
```

#### 1126. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14237-L14238` → after: `L14237-L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14237-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14237-L14238) · [Before (L14237-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14237-L14238)

```diff
-         function WX(OO) {
-           return Zk(OO).trim().toLowerCase()
+         function hz(UU) {
+           return cT(UU).trim().toLowerCase()
```

#### 1127. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14241-L14246` → after: `L14241-L14246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14241-L14246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14241-L14246) · [Before (L14241-L14246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14241-L14246)

```diff
-         function fX(OO, DO) {
-           var MO, TO, SO, HO, IO;
-           const uO = null === (MO = OO[DO.event]) || void 0 === MO ? void 0 : MO.trim(),
-             kO = -1 === DO.value ? "" : null !== (TO = null === (SO = OO[DO.value]) || void 0 === SO ? void 0 : SO.trim()) && void 0 !== TO ? TO : "",
-             aO = new RegExp(`^(${AX})\\b`).exec(null !== (HO = null === (IO = OO[DO.players]) || void 0 === IO ? void 0 : IO.trim()) && void 0 !== HO ? HO : "");
-           return void 0 === uO || "" === uO || null === aO ? null : [YX(aO[1]), "" === kO ? uO : `${uO}: ${kO}`]
+         function Vz(UU, jU) {
+           var eU, nU, FU, OU, pU;
+           const KU = null === (eU = UU[jU.event]) || void 0 === eU ? void 0 : eU.trim(),
+             TU = -1 === jU.value ? "" : null !== (nU = null === (FU = UU[jU.value]) || void 0 === FU ? void 0 : FU.trim()) && void 0 !== nU ? nU : "",
+             wU = new RegExp(`^(${Ez})\\b`).exec(null !== (OU = null === (pU = UU[jU.players]) || void 0 === pU ? void 0 : pU.trim()) && void 0 !== OU ? OU : "");
+           return void 0 === KU || "" === KU || null === wU ? null : [Gz(wU[1]), "" === TU ? KU : `${KU}: ${TU}`]
```

#### 1128. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14249-L14256` → after: `L14249-L14256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14249-L14256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14249-L14256) · [Before (L14249-L14256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14249-L14256)

```diff
-         function NX(OO) {
-           const DO = new Map,
-             MO = new Map,
-             TO = new Set,
-             SO = (OO, DO) => {
-               var TO;
-               const SO = null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [];
-               SO.includes(DO) || MO.set(OO, [...SO, DO])
+         function yz(UU) {
+           const jU = new Map,
+             eU = new Map,
+             nU = new Set,
+             FU = (UU, jU) => {
+               var nU;
+               const FU = null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : [];
+               FU.includes(jU) || eU.set(UU, [...FU, jU])
```

#### 1129. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14258-L14259` → after: `L14258-L14259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14258-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14258-L14259) · [Before (L14258-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14258-L14259)

```diff
-             HO = OO => {
-               DO.set(`${WX(OO.from)} > ${WX(OO.to)}`, OO)
+             OU = UU => {
+               jU.set(`${hz(UU.from)} > ${hz(UU.to)}`, UU)
```

#### 1130. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14261-L14272` → after: `L14261-L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14261-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14261-L14272) · [Before (L14261-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14261-L14272)

```diff
-           let IO = null;
-           for (const uO of OO.split(/\r?\n/)) {
-             for (const DO of (0, oH.d)(uO, iX, oH.m)) TO.add(Number(DO[1]));
-             if (uO.startsWith("|")) {
-               const OO = uO.split("|"),
-                 DO = OO.findIndex((OO => eX.test(OO))),
-                 MO = OO.findIndex((OO => /^\s*event\s*$/i.test(OO)));
-               if (-1 !== DO && -1 !== MO) {
-                 IO = {
-                   event: MO,
-                   value: OO.findIndex((OO => /^\s*value\s*$/i.test(OO))),
-                   players: DO
+           let pU = null;
+           for (const KU of UU.split(/\r?\n/)) {
+             for (const jU of (0, vO.g)(KU, Iz, vO.o)) nU.add(Number(jU[1]));
+             if (KU.startsWith("|")) {
+               const UU = KU.split("|"),
+                 jU = UU.findIndex((UU => rz.test(UU))),
+                 eU = UU.findIndex((UU => /^\s*event\s*$/i.test(UU)));
+               if (-1 !== jU && -1 !== eU) {
+                 pU = {
+                   event: eU,
+                   value: UU.findIndex((UU => /^\s*value\s*$/i.test(UU))),
+                   players: jU
```

#### 1131. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14276-L14277` → after: `L14276-L14277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14276-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14276-L14277) · [Before (L14276-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14276-L14277)

```diff
-               const TO = null === IO ? null : fX(OO, IO);
-               null !== TO && SO(...TO);
+               const nU = null === pU ? null : Vz(UU, pU);
+               null !== nU && FU(...nU);
```

#### 1132. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14280-L14286` → after: `L14280-L14286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14280-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14280-L14286) · [Before (L14280-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14280-L14286)

```diff
-             IO = null;
-             const OO = jX.exec(uO);
-             null !== OO && HO({
-               from: OO[1],
-               to: OO[2],
-               fromPlayers: YX(OO[4]),
-               toPlayers: YX(OO[3])
+             pU = null;
+             const UU = Zz.exec(KU);
+             null !== UU && OU({
+               from: UU[1],
+               to: UU[2],
+               fromPlayers: Gz(UU[4]),
+               toPlayers: Gz(UU[3])
```

#### 1133. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14288-L14292` → after: `L14288-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14288-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14288-L14292) · [Before (L14288-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14288-L14292)

```diff
-             for (const DO of uO.matchAll(RX)) HO({
-               from: DO[2],
-               to: DO[4],
-               fromPlayers: YX(DO[1]),
-               toPlayers: YX(DO[3])
+             for (const jU of KU.matchAll(Bz)) OU({
+               from: jU[2],
+               to: jU[4],
+               fromPlayers: Gz(jU[1]),
+               toPlayers: Gz(jU[3])
```

#### 1134. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14294-L14296` → after: `L14294-L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14294-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14294-L14296) · [Before (L14294-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14294-L14296)

```diff
-             for (const DO of (0, oH.s)(uO, /\s+(?=[A-Z])/g, (0, oH.n)(".;")))
-               if (eX.test(DO))
-                 for (const OO of DO.matchAll(yX)) SO(YX(OO[2]), OO[1].trim())
+             for (const jU of (0, vO.s)(KU, /\s+(?=[A-Z])/g, (0, vO.p)(".;")))
+               if (rz.test(jU))
+                 for (const UU of jU.matchAll(Yz)) FU(Gz(UU[2]), UU[1].trim())
```

#### 1135. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14299-L14330` → after: `L14299-L14330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14299-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14299-L14330) · [Before (L14299-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14299-L14330)

```diff
-             steps: [...DO.values()],
-             allTimeEvents: MO,
-             ratios: TO
-           }
-         }
- 
-         function lX(OO) {
-           const DO = Zk(OO).trim(),
-             MO = DO.lastIndexOf(": ");
-           if (MO <= 0) return [DO];
-           const TO = DO.slice(0, MO),
-             SO = DO.slice(MO + 2);
-           return /^-?\d+$/.test(SO) ? [DO, ...(0, tH.J)(TO, SO)] : /[a-z]{3}/i.test(SO) ? [DO, SO] : [DO]
-         }
- 
-         function dX(OO, DO) {
- ... (16 more removed lines; see GitHub link above)
+             steps: [...jU.values()],
+             allTimeEvents: eU,
+             ratios: nU
+           }
+         }
+ 
+         function iz(UU) {
+           const jU = cT(UU).trim(),
+             eU = jU.lastIndexOf(": ");
+           if (eU <= 0) return [jU];
+           const nU = jU.slice(0, eU),
+             FU = jU.slice(eU + 2);
+           return /^-?\d+$/.test(FU) ? [jU, ...(0, xO.B)(nU, FU)] : /[a-z]{3}/i.test(FU) ? [jU, FU] : [jU]
+         }
+ 
+         function gz(UU, jU) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1136. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14332-L14338` → after: `L14332-L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14332-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14332-L14338) · [Before (L14332-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14332-L14338)

```diff
-               aO = MO.allTimeEvents.get(uO);
-             if (!kO || !DO.has(uO) || void 0 === aO) return [];
-             const QO = OO.slice(...(0, tH.M)(OO, HO)),
-               LO = new Set((0, oH.d)(QO, qX, hX).flatMap((OO => {
-                 var TO;
-                 const SO = YX(OO[1]);
-                 return DO.has(SO) ? (null !== (TO = MO.allTimeEvents.get(SO)) && void 0 !== TO ? TO : []).map(WX) : []
+               wU = eU.allTimeEvents.get(KU);
+             if (!TU || !jU.has(KU) || void 0 === wU) return [];
+             const qU = UU.slice(...(0, xO.C)(UU, OU)),
+               uU = new Set((0, vO.g)(qU, Qz, Cz).flatMap((UU => {
+                 var nU;
+                 const FU = Gz(UU[1]);
+                 return jU.has(FU) ? (null !== (nU = eU.allTimeEvents.get(FU)) && void 0 !== nU ? nU : []).map(hz) : []
```

#### 1137. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14340-L14343` → after: `L14340-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14340-L14343) · [Before (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14340-L14343)

```diff
-               gO = new Set(aO.map(WX)),
-               zO = MO.steps.find((OO => {
-                 const DO = dX(QO, OO.to) && !LO.has(WX(OO.to));
-                 return gO.has(WX(OO.from)) && (DO || (0, oH.d)(QO, new RegExp(`${OO.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, oH.k)("\\d,")).length > 0)
+               AU = new Set(wU.map(hz)),
+               lU = eU.steps.find((UU => {
+                 const jU = gz(qU, UU.to) && !uU.has(hz(UU.to));
+                 return AU.has(hz(UU.from)) && (jU || (0, vO.g)(qU, new RegExp(`${UU.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, vO.k)("\\d,")).length > 0)
```

#### 1138. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14345-L14348` → after: `L14345-L14348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14345-L14348) · [Before (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14345-L14348)

```diff
-             if (void 0 !== zO) return zO.fromPlayers === uO ? [] : [{
-               start: HO,
-               end: IO,
-               text: zO.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== lU) return lU.fromPlayers === KU ? [] : [{
+               start: OU,
+               end: pU,
+               text: lU.fromPlayers.toLocaleString("en-US")
```

#### 1139. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14350-L14362` → after: `L14350-L14362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14350-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14350-L14362) · [Before (L14350-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14350-L14362)

```diff
-             const EO = MO.steps.some((OO => [OO.from, OO.to].some((OO => function(OO, DO) {
-                 return lX(DO).some((DO => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,tH.G)(DO)}(?![\\w]|\\.\\d)`, "i").test(OO)))
-               }(QO, OO))))),
-               PO = MO.steps.some((OO => [OO.from, OO.to].some((OO => LO.has(WX(OO)) && dX(QO, OO)))));
-             if (!EO || PO || /\bthan\b/i.test(QO)) return [];
-             const xO = function(OO, DO, MO) {
-               const TO = OO.lastIndexOf("(", DO),
-                 SO = OO.indexOf(")", MO);
-               if (-1 !== TO && -1 !== SO && !OO.slice(TO, SO).includes(")")) {
-                 const DO = rX.exec(OO.slice(0, SO + 1));
-                 if (null !== DO && DO.index <= TO && DO.index + DO[0].length === SO + 1) return {
-                   start: DO.index,
-                   end: SO + 1,
+             const JU = eU.steps.some((UU => [UU.from, UU.to].some((UU => function(UU, jU) {
+                 return iz(jU).some((jU => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,xO.w)(jU)}(?![\\w]|\\.\\d)`, "i").test(UU)))
+               }(qU, UU))))),
+               WU = eU.steps.some((UU => [UU.from, UU.to].some((UU => uU.has(hz(UU)) && gz(qU, UU)))));
+             if (!JU || WU || /\bthan\b/i.test(qU)) return [];
+             const aU = function(UU, jU, eU) {
+               const nU = UU.lastIndexOf("(", jU),
+                 FU = UU.indexOf(")", eU);
+               if (-1 !== nU && -1 !== FU && !UU.slice(nU, FU).includes(")")) {
+                 const jU = mz.exec(UU.slice(0, FU + 1));
+                 if (null !== jU && jU.index <= nU && jU.index + jU[0].length === FU + 1) return {
+                   start: jU.index,
+                   end: FU + 1,
```

#### 1140. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14366-L14375` → after: `L14366-L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14366-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14366-L14375) · [Before (L14366-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14366-L14375)

```diff
-               if (!cX.test(OO.slice(MO))) return null;
-               const HO = JX.exec(OO.slice(0, DO)),
-                 IO = null === HO ? DO : HO.index,
-                 uO = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(OO.slice(0, IO)),
-                 kO = OO.slice(MO).replace(/^\s+(?:of\s+)?/i, ""),
-                 aO = OO.length - kO.length;
-               return uO ? {
-                 start: IO,
-                 end: aO + 1,
-                 text: kO.charAt(0).toUpperCase()
+               if (!kz.test(UU.slice(eU))) return null;
+               const OU = sz.exec(UU.slice(0, jU)),
+                 pU = null === OU ? jU : OU.index,
+                 KU = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(UU.slice(0, pU)),
+                 TU = UU.slice(eU).replace(/^\s+(?:of\s+)?/i, ""),
+                 wU = UU.length - TU.length;
+               return KU ? {
+                 start: pU,
+                 end: wU + 1,
+                 text: TU.charAt(0).toUpperCase()
```

#### 1141. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14377-L14378` → after: `L14377-L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14377-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14377-L14378) · [Before (L14377-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14377-L14378)

```diff
-                 start: IO,
-                 end: aO,
+                 start: pU,
+                 end: wU,
```

#### 1142. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14381-L14382` → after: `L14381-L14382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14381-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14381-L14382) · [Before (L14381-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14381-L14382)

```diff
-             }(OO, HO, IO);
-             return null === xO ? [] : [xO]
+             }(UU, OU, pU);
+             return null === aU ? [] : [aU]
```

#### 1143. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14385-L14395` → after: `L14385-L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14385-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14385-L14395) · [Before (L14385-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14385-L14395)

```diff
-         const mX = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           FX = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function tX(OO, DO, MO) {
-           return 0 === DO.ratios.size ? [] : (0, oH.d)(OO, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, oH.m).flatMap((TO => {
-             var SO;
-             const HO = TO.index + TO[0].length,
-               IO = mX.exec(OO.slice(HO)),
-               uO = MO.every((OO => {
-                 let [DO, MO] = OO;
-                 return MO <= TO.index || DO >= HO
+         const Mz = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           xz = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function vz(UU, jU, eU) {
+           return 0 === jU.ratios.size ? [] : (0, vO.g)(UU, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, vO.o).flatMap((nU => {
+             var FU;
+             const OU = nU.index + nU[0].length,
+               pU = Mz.exec(UU.slice(OU)),
+               KU = eU.every((UU => {
+                 let [jU, eU] = UU;
+                 return eU <= nU.index || jU >= OU
```

#### 1144. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14397-L14402` → after: `L14397-L14402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14397-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14397-L14402) · [Before (L14397-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14397-L14402)

```diff
-             if (null === IO || !uO || !DO.ratios.has(Number(TO[1]))) return [];
-             const kO = null !== (SO = IO[2]) && void 0 !== SO ? SO : "";
-             return ("" === kO || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(kO)) && ("" !== kO || FX.test(OO.slice(Math.max(0, TO.index - 80), TO.index))) ? [{
-               start: HO,
-               end: HO + IO[0].length,
-               text: `${IO[1]}as many${kO} as`
+             if (null === pU || !KU || !jU.ratios.has(Number(nU[1]))) return [];
+             const TU = null !== (FU = pU[2]) && void 0 !== FU ? FU : "";
+             return ("" === TU || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(TU)) && ("" !== TU || xz.test(UU.slice(Math.max(0, nU.index - 80), nU.index))) ? [{
+               start: OU,
+               end: OU + pU[0].length,
+               text: `${pU[1]}as many${TU} as`
```

#### 1145. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14406-L14432` → after: `L14406-L14432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14406-L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14406-L14432) · [Before (L14406-L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14406-L14432)

```diff
-         const oX = 50,
-           vX = Ak,
-           VX = 3,
-           bX = .1,
-           GX = .05,
-           nX = 2,
-           Op = 7,
-           Dp = 7,
-           Mp = 14,
-           Tp = 7,
-           Sp = 2;
- 
-         function Hp(OO) {
-           var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO;
-           const zO = Wz(OO),
-             EO = OO.stats,
- ... (11 more removed lines; see GitHub link above)
+         const Pz = 50,
+           dz = ET,
+           Uf = 3,
+           jf = .1,
+           ef = .05,
+           nf = 2,
+           Ff = 7,
+           Of = 7,
+           pf = 14,
+           Kf = 7,
+           Tf = 2;
+ 
+         function wf(UU) {
+           var jU, eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU;
+           const lU = hl(UU),
+             JU = UU.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1146. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14434-L14435` → after: `L14434-L14435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14434-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14434-L14435) · [Before (L14434-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14434-L14435)

```diff
-               isBranch: !OO.isChain,
-               isOrLater: OO.isOrLater,
+               isBranch: !UU.isChain,
+               isOrLater: UU.isOrLater,
```

#### 1147. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14438-L14446` → after: `L14438-L14446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14438-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14438-L14446) · [Before (L14438-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14438-L14446)

```diff
-             ZO = zO.progressions.flatMap((OO => {
-               const DO = DO => Kk(OO.eventType, DO);
-               return OO.steps.flatMap((MO => MO.reached !== MO.to.players ? [] : [{
-                 from: DO(MO.from.value),
-                 to: DO(MO.to.value),
-                 fromPlayers: MO.from.players,
-                 toPlayers: MO.to.players,
-                 share: 100 * MO.share,
-                 group: `${OO.gameCategory}/${OO.eventType}`,
+             DU = lU.progressions.flatMap((UU => {
+               const jU = jU => NT(UU.eventType, jU);
+               return UU.steps.flatMap((eU => eU.reached !== eU.to.players ? [] : [{
+                 from: jU(eU.from.value),
+                 to: jU(eU.to.value),
+                 fromPlayers: eU.from.players,
+                 toPlayers: eU.to.players,
+                 share: 100 * eU.share,
+                 group: `${UU.gameCategory}/${UU.eventType}`,
```

#### 1148. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14450-L14451` → after: `L14450-L14451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14450-L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14450-L14451) · [Before (L14450-L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14450-L14451)

```diff
-                   gameCategory: OO.gameCategory,
-                   eventType: OO.eventType,
+                   gameCategory: UU.gameCategory,
+                   eventType: UU.eventType,
```

#### 1149. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14456-L14457` → after: `L14456-L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14456-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14456-L14457) · [Before (L14456-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14456-L14457)

```diff
-           let KO = null;
-           if ("dropoff" === (null === wO || void 0 === wO ? void 0 : wO.kind)) KO = {
+           let RU = null;
+           if ("dropoff" === (null === tU || void 0 === tU ? void 0 : tU.kind)) RU = {
```

#### 1150. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14459` → after: `L14459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14459) · [Before (L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14459)

```diff
-             minute: wO.minute.minute
+             minute: tU.minute.minute
```

#### 1151. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14461` → after: `L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14461) · [Before (L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14461)

```diff
-           else if ("flowStep" === (null === wO || void 0 === wO ? void 0 : wO.kind)) KO = {
+           else if ("flowStep" === (null === tU || void 0 === tU ? void 0 : tU.kind)) RU = {
```

#### 1152. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14463-L14464` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14463-L14464) · [Before (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14463-L14464)

```diff
-             from: Zk(wO.step.from),
-             to: Zk(wO.step.to)
+             from: cT(tU.step.from),
+             to: cT(tU.step.to)
```

#### 1153. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14466` → after: `L14466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14466) · [Before (L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14466)

```diff
-           else if ("progressStep" === (null === wO || void 0 === wO ? void 0 : wO.kind)) {
+           else if ("progressStep" === (null === tU || void 0 === tU ? void 0 : tU.kind)) {
```

#### 1154. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14468-L14470` → after: `L14468-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14468-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14468-L14470) · [Before (L14468-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14468-L14470)

```diff
-               eventType: OO
-             } = wO.progression;
-             KO = {
+               eventType: UU
+             } = tU.progression;
+             RU = {
```

#### 1155. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14472-L14473` → after: `L14472-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14472-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14472-L14473) · [Before (L14472-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14472-L14473)

```diff
-               from: Kk(OO, wO.step.from.value),
-               to: Kk(OO, wO.step.to.value)
+               from: NT(UU, tU.step.from.value),
+               to: NT(UU, tU.step.to.value)
```

#### 1156. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14475` → after: `L14475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14475) · [Before (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14475)

```diff
-           } else "playsFalling" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (KO = {
+           } else "playsFalling" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (RU = {
```

#### 1157. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14478-L14481` → after: `L14478-L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14478-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14478-L14481) · [Before (L14478-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14478-L14481)

```diff
-           const UO = null === EO ? [] : (0, SD.X)(EO).slice(-Mp),
-             sO = null !== (IO = null === PO || void 0 === PO ? void 0 : PO.avgSessionMs) && void 0 !== IO ? IO : null,
-             AO = null !== (uO = null === PO || void 0 === PO ? void 0 : PO.sessionsPerPlayer) && void 0 !== uO ? uO : null,
-             RO = null !== (kO = null === PO || void 0 === PO ? void 0 : PO.avgDailyPlays) && void 0 !== kO ? kO : null;
+           const LU = null === JU ? [] : (0, Fj.cb)(JU).slice(-pf),
+             SU = null !== (pU = null === WU || void 0 === WU ? void 0 : WU.avgSessionMs) && void 0 !== pU ? pU : null,
+             cU = null !== (KU = null === WU || void 0 === WU ? void 0 : WU.sessionsPerPlayer) && void 0 !== KU ? KU : null,
+             NU = null !== (TU = null === WU || void 0 === WU ? void 0 : WU.avgDailyPlays) && void 0 !== TU ? TU : null;
```

#### 1158. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14483-L14488` → after: `L14483-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14483-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14483-L14488) · [Before (L14483-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14483-L14488)

```diff
-             dailyPlays: RO,
-             weeklyPlayers: null === EO || EO.rankingWindow.days !== Dp ? null : EO.rankingWindow.uniquePlayers,
-             sessions: null === XO || null === pO ? null : {
-               days: XO.days,
-               percents: pO.points.map((OO => OO.percent)),
-               typicalPercents: null !== (aO = null === (QO = OO.baseline) || void 0 === QO ? void 0 : QO.dropoffCurve.survivalPercents.map((OO => OO.p50))) && void 0 !== aO ? aO : []
+             dailyPlays: NU,
+             weeklyPlayers: null === JU || JU.rankingWindow.days !== Of ? null : JU.rankingWindow.uniquePlayers,
+             sessions: null === zU || null === fU ? null : {
+               days: zU.days,
+               percents: fU.points.map((UU => UU.percent)),
+               typicalPercents: null !== (wU = null === (qU = UU.baseline) || void 0 === qU ? void 0 : qU.dropoffCurve.survivalPercents.map((UU => UU.p50))) && void 0 !== wU ? wU : []
```

#### 1159. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14490-L14492` → after: `L14490-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14490-L14492) · [Before (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14490-L14492)

```diff
-             averageSessionMinutes: null === sO ? null : {
-               now: sO / 6e4,
-               typical: null === xO ? null : xO.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === SU ? null : {
+               now: SU / 6e4,
+               typical: null === aU ? null : aU.sessionMs.p50 / 6e4
```

#### 1160. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14494-L14497` → after: `L14494-L14497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14494-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14494-L14497) · [Before (L14494-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14494-L14497)

```diff
-             sessionsPerPlayer: null === AO || null === EO ? null : {
-               now: AO,
-               typical: null !== (LO = null === xO || void 0 === xO ? void 0 : xO.sessionsPerPlayer.p50) && void 0 !== LO ? LO : null,
-               days: EO.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === cU || null === JU ? null : {
+               now: cU,
+               typical: null !== (uU = null === aU || void 0 === aU ? void 0 : aU.sessionsPerPlayer.p50) && void 0 !== uU ? uU : null,
+               days: JU.sessionsPerPlayerWindowDays
```

#### 1161. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14499-L14501` → after: `L14499-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14499-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14499-L14501) · [Before (L14499-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14499-L14501)

```diff
-             playsPerDay: null === RO ? null : {
-               now: RO,
-               typical: "playsFalling" === (null === wO || void 0 === wO ? void 0 : wO.kind) ? wO.previous : null !== (gO = null === xO || void 0 === xO ? void 0 : xO.dailyPlays.p50) && void 0 !== gO ? gO : null
+             playsPerDay: null === NU ? null : {
+               now: NU,
+               typical: "playsFalling" === (null === tU || void 0 === tU ? void 0 : tU.kind) ? tU.previous : null !== (AU = null === aU || void 0 === aU ? void 0 : aU.dailyPlays.p50) && void 0 !== AU ? AU : null
```

#### 1162. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14504-L14505` → after: `L14504-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14504-L14505) · [Before (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14504-L14505)

```diff
-               plays: UO.flatMap((OO => null === OO.plays ? [] : [OO.plays])),
-               sessionMinutes: UO.flatMap((OO => null === OO.avgSessionMs ? [] : [OO.avgSessionMs / 6e4]))
+               plays: LU.flatMap((UU => null === UU.plays ? [] : [UU.plays])),
+               sessionMinutes: LU.flatMap((UU => null === UU.avgSessionMs ? [] : [UU.avgSessionMs / 6e4]))
```

#### 1163. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14507-L14513` → after: `L14507-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14507-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14507-L14513) · [Before (L14507-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14507-L14513)

```diff
-             flowSteps: CO,
-             progressSteps: ZO,
-             problem: KO,
-             deaths: cg(OO),
-             heatmapEvents: OO.heatmaps.map((OO => ({
-               gameCategory: OO.gameCategoryId,
-               eventTypes: [...new Set(OO.events.map((OO => OO.eventType)))]
+             flowSteps: HU,
+             progressSteps: DU,
+             problem: RU,
+             deaths: kA(UU),
+             heatmapEvents: UU.heatmaps.map((UU => ({
+               gameCategory: UU.gameCategoryId,
+               eventTypes: [...new Set(UU.events.map((UU => UU.eventType)))]
```

#### 1164. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14515-L14516` → after: `L14515-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14515-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14515-L14516) · [Before (L14515-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14515-L14516)

```diff
-             places: DX(OO),
-             loggedValues: VH(OO)
+             places: Oz(UU),
+             loggedValues: dO(UU)
```

#### 1165. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14520-L14523` → after: `L14520-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14520-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14520-L14523) · [Before (L14520-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14520-L14523)

```diff
-         function Ip(OO) {
-           return [...OO.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((OO => {
-             const DO = jM(OO[1]);
-             return null === DO ? [] : [DO.key]
+         function qf(UU) {
+           return [...UU.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((UU => {
+             const jU = Xe(UU[1]);
+             return null === jU ? [] : [jU.key]
```

#### 1166. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14527-L14529` → after: `L14527-L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14527-L14529) · [Before (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14527-L14529)

```diff
-         function kp(OO) {
-           const DO = OO => OO.flatMap((OO => [OO.text, ...DO(OO.children)]));
-           return OO.blocks.flatMap((OO => "paragraph" === OO.kind ? [OO.text] : "list" === OO.kind ? DO(OO.items) : []))
+         function uf(UU) {
+           const jU = UU => UU.flatMap((UU => [UU.text, ...jU(UU.children)]));
+           return UU.blocks.flatMap((UU => "paragraph" === UU.kind ? [UU.text] : "list" === UU.kind ? jU(UU.items) : []))
```

#### 1167. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14532-L14534` → after: `L14532-L14534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14532-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14532-L14534) · [Before (L14532-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14532-L14534)

```diff
-         function ap(OO, DO) {
-           const MO = (0, tH.g)(DO.toLowerCase());
-           return (0, oH.d)(OO.toLowerCase(), new RegExp(`${MO}(?![\\w])`), (0, oH.k)("\\w")).length > 0
+         function Af(UU, jU) {
+           const eU = (0, xO.h)(jU.toLowerCase());
+           return (0, vO.g)(UU.toLowerCase(), new RegExp(`${eU}(?![\\w])`), (0, vO.k)("\\w")).length > 0
```

#### 1168. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14537-L14541` → after: `L14537-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14537-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14537-L14541) · [Before (L14537-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14537-L14541)

```diff
-         function Qp(OO, DO, MO) {
-           var TO;
-           const SO = OO.filter((OO => ap(DO, OO.from) && ap(DO, OO.to))).sort(((OO, DO) => DO.fromPlayers - OO.fromPlayers)),
-             HO = null === MO || "flowStep" !== MO.kind && "progressStep" !== MO.kind ? void 0 : OO.find((OO => OO.from === MO.from && OO.to === MO.to));
-           return void 0 === HO || 0 !== SO.length && !SO.includes(HO) ? null !== (TO = SO[0]) && void 0 !== TO ? TO : null : HO
+         function lf(UU, jU, eU) {
+           var nU;
+           const FU = UU.filter((UU => Af(jU, UU.from) && Af(jU, UU.to))).sort(((UU, jU) => jU.fromPlayers - UU.fromPlayers)),
+             OU = null === eU || "flowStep" !== eU.kind && "progressStep" !== eU.kind ? void 0 : UU.find((UU => UU.from === eU.from && UU.to === eU.to));
+           return void 0 === OU || 0 !== FU.length && !FU.includes(OU) ? null !== (nU = FU[0]) && void 0 !== nU ? nU : null : OU
```

#### 1169. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14544-L14545` → after: `L14544-L14545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14544-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14544-L14545) · [Before (L14544-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14544-L14545)

```diff
-         function Lp(OO) {
-           return OO < 100 ? Math.max(10, 10 * Math.round(OO / 10)) : Number(OO.toPrecision(2))
+         function Jf(UU) {
+           return UU < 100 ? Math.max(10, 10 * Math.round(UU / 10)) : Number(UU.toPrecision(2))
```

#### 1170. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14548-L14549` → after: `L14548-L14549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14548-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14548-L14549) · [Before (L14548-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14548-L14549)

```diff
-         function gp(OO) {
-           return OO < 1e3 ? Math.round(OO) : Number(OO.toPrecision(2))
+         function Wf(UU) {
+           return UU < 1e3 ? Math.round(UU) : Number(UU.toPrecision(2))
```

#### 1171. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14552-L14554` → after: `L14552-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14552-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14552-L14554) · [Before (L14552-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14552-L14554)

```diff
-         function zp(OO, DO) {
-           const MO = Math.max(VX, null === DO ? 0 : (DO - OO) * bX);
-           return Math.min(99, Math.round(OO + MO))
+         function af(UU, jU) {
+           const eU = Math.max(Uf, null === jU ? 0 : (jU - UU) * jf);
+           return Math.min(99, Math.round(UU + eU))
```

#### 1172. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14557-L14558` → after: `L14557-L14558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14557-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14557-L14558) · [Before (L14557-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14557-L14558)

```diff
-         function Ep(OO, DO, MO) {
-           return OO + Math.max(OO * GX, null === DO ? 0 : (DO - OO) * bX, MO)
+         function zf(UU, jU, eU) {
+           return UU + Math.max(UU * ef, null === jU ? 0 : (jU - UU) * jf, eU)
```

#### 1173. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14560` → after: `L14560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14560) · [Before (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14560)

```diff
-         const Pp = {
+         const ff = {
```

#### 1174. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14571-L14575` → after: `L14571-L14575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14571-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14571-L14575) · [Before (L14571-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14571-L14575)

```diff
-           xp = `(\\d{1,2}|${Object.keys(Pp).join("|")})`,
-           Xp = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${xp}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${xp}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           pp = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${xp}[\\s-]*min(?:ute)?s?\\b|\\b${xp}[\\s-]*minute mark\\b`, "i"),
-           wp = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${xp}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           Cp = [2, 5, 10, 20, 30];
+           tf = `(\\d{1,2}|${Object.keys(ff).join("|")})`,
+           Hf = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${tf}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${tf}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           Df = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${tf}[\\s-]*min(?:ute)?s?\\b|\\b${tf}[\\s-]*minute mark\\b`, "i"),
+           Rf = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${tf}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           Lf = [2, 5, 10, 20, 30];
```

#### 1175. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14577-L14579` → after: `L14577-L14579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14577-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14577-L14579) · [Before (L14577-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14577-L14579)

```diff
-         function Zp(OO) {
-           var DO;
-           return null !== (DO = Pp[OO.toLowerCase()]) && void 0 !== DO ? DO : Number(OO)
+         function Sf(UU) {
+           var jU;
+           return null !== (jU = ff[UU.toLowerCase()]) && void 0 !== jU ? jU : Number(UU)
```

#### 1176. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14582-L14583` → after: `L14582-L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14582-L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14582-L14583) · [Before (L14582-L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14582-L14583)

```diff
-         function Kp(OO, DO) {
-           return null === DO || DO * OO < oX ? null : {
+         function Nf(UU, jU) {
+           return null === jU || jU * UU < Pz ? null : {
```

#### 1177. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14585-L14586` → after: `L14585-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14585-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14585-L14586) · [Before (L14585-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14585-L14586)

```diff
-             days: OO,
-             count: Lp(DO * OO),
+             days: UU,
+             count: Jf(jU * UU),
```

#### 1178. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14591-L14594` → after: `L14591-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14591-L14594) · [Before (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14591-L14594)

```diff
-         function Up(OO) {
-           if (OO.length < Tp) return null;
-           const DO = OO.slice(1).reduce(((DO, MO, TO) => DO + (MO - OO[TO]) ** 2), 0) / (2 * (OO.length - 1)),
-             MO = OO.slice(-Op);
+         function Xf(UU) {
+           if (UU.length < Kf) return null;
+           const jU = UU.slice(1).reduce(((jU, eU, nU) => jU + (eU - UU[nU]) ** 2), 0) / (2 * (UU.length - 1)),
+             eU = UU.slice(-Ff);
```

#### 1179. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14596-L14598` → after: `L14596-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14596-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14596-L14598) · [Before (L14596-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14596-L14598)

```diff
-             low: Math.min(...MO),
-             high: Math.max(...MO),
-             averageMargin: Sp * Math.sqrt(DO / Op)
+             low: Math.min(...eU),
+             high: Math.max(...eU),
+             averageMargin: Tf * Math.sqrt(jU / Ff)
```

#### 1180. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14602-L14603` → after: `L14602-L14603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14602-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14602-L14603) · [Before (L14602-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14602-L14603)

```diff
-         function sp(OO, DO) {
-           return null === OO || OO <= 0 || OO * Op < oX ? null : null !== DO ? {
+         function of(UU, jU) {
+           return null === UU || UU <= 0 || UU * Ff < Pz ? null : null !== jU ? {
```

#### 1181. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14605` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14605) · [Before (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14605)

```diff
-             days: Op,
+             days: Ff,
```

#### 1182. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14607-L14608` → after: `L14607-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14607-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14607-L14608) · [Before (L14607-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14607-L14608)

```diff
-               low: DO.low,
-               high: DO.high
+               low: jU.low,
+               high: jU.high
```

#### 1183. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14612` → after: `L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14612) · [Before (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14612)

```diff
-             days: Math.min(Op, Math.max(nX, Math.ceil(oX / OO))),
+             days: Math.min(Ff, Math.max(nf, Math.ceil(Pz / UU))),
```

#### 1184. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14617-L14627` → after: `L14617-L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14617-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14617-L14627) · [Before (L14617-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14617-L14627)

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
+         function Ef(UU, jU) {
+           var eU, nU;
+           const FU = (null !== UU && void 0 !== UU ? UU : "").split("\n").filter((UU => "" !== UU.trim())),
+             OU = 1 === FU.length ? (0, rw.f)(FU[0]) : null;
+           if (null === OU || null === jU) return null;
+           let pU = OU.path,
+             KU = null !== (eU = jU.get(pU)) && void 0 !== eU ? eU : null;
+           if (null === KU && !pU.includes(".")) {
+             const UU = [...jU].filter((UU => {
+               let [jU] = UU;
+               return jU.endsWith(`.${OU.path}`)
```

#### 1185. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14629` → after: `L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14629) · [Before (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14629)

```diff
-             IO = 1 === OO.length ? OO[0][0] : IO, uO = 1 === OO.length ? OO[0][1] : null
+             pU = 1 === UU.length ? UU[0][0] : pU, KU = 1 === UU.length ? UU[0][1] : null
```

#### 1186. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14631-L14634` → after: `L14631-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14631-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14631-L14634) · [Before (L14631-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14631-L14634)

```diff
-           const kO = null === uO ? null : null === (TO = (0, ea.i)(uO)) || void 0 === TO ? void 0 : TO.value,
-             aO = OO => OO.replace(/\s+/g, "");
-           if (null === uO || void 0 === kO || null === kO || aO(kO) === aO(HO.value)) return null;
-           const QO = IO.lastIndexOf(".");
+           const TU = null === KU ? null : null === (nU = (0, rw.f)(KU)) || void 0 === nU ? void 0 : nU.value,
+             wU = UU => UU.replace(/\s+/g, "");
+           if (null === KU || void 0 === TU || null === TU || wU(TU) === wU(OU.value)) return null;
+           const qU = pU.lastIndexOf(".");
```

#### 1187. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14636-L14637` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14636-L14637) · [Before (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14636-L14637)

```diff
-             line: uO,
-             inside: -1 === QO ? null : IO.slice(0, QO)
+             line: KU,
+             inside: -1 === qU ? null : pU.slice(0, qU)
```

#### 1188. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14641-L14646` → after: `L14641-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14641-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14641-L14646) · [Before (L14641-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14641-L14646)

```diff
-         function Rp(OO) {
-           var DO, MO;
-           const TO = null === OO ? null : null !== (DO = null !== (MO = (0, oH.d)(OO, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, oH.k)("\\w.,"))[0]) && void 0 !== MO ? MO : (0, oH.d)(OO, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === TO ? null : {
-             now: Number(TO[1].replace(/,/g, "")),
-             target: Number(TO[2].replace(/,/g, ""))
+         function Bf(UU) {
+           var jU, eU;
+           const nU = null === UU ? null : null !== (jU = null !== (eU = (0, vO.g)(UU, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, vO.k)("\\w.,"))[0]) && void 0 !== eU ? eU : (0, vO.g)(UU, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === nU ? null : {
+             now: Number(nU[1].replace(/,/g, "")),
+             target: Number(nU[2].replace(/,/g, ""))
```

#### 1189. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14650-L14651` → after: `L14650-L14651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14650-L14651) · [Before (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14650-L14651)

```diff
-         function jp(OO) {
-           return "playersStillPlaying" === OO ? "sessionDropoff" : OO
+         function Zf(UU) {
+           return "playersStillPlaying" === UU ? "sessionDropoff" : UU
```

#### 1190. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14654-L14656` → after: `L14654-L14656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14654-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14654-L14656) · [Before (L14654-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14654-L14656)

```diff
-         function ep(OO, DO, MO, TO) {
-           let SO = null;
-           if (null !== DO) SO = jp(DO.statKey) === jp(MO) ? Rp(DO.change) : null;
+         function rf(UU, jU, eU, nU) {
+           let FU = null;
+           if (null !== jU) FU = Zf(jU.statKey) === Zf(eU) ? Bf(jU.change) : null;
```

#### 1191. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14658-L14678` → after: `L14658-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14658-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14658-L14678) · [Before (L14658-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14658-L14678)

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
+             var OU;
+             const jU = uf(UU).find((UU => /\b(check|target|aim)\b/i.test(UU) && null !== Bf(UU)));
+             FU = null !== (OU = Bf(UU.target)) && void 0 !== OU ? OU : Bf(null !== jU && void 0 !== jU ? jU : null)
+           }
+           return null === FU || ! function(UU, jU) {
+             return Math.abs(UU - jU) <= (jU >= 10 ? Math.max(.5, .01 * jU) : .05) + 1e-9
+           }(FU.now, nU) || FU.target <= nU ? null : FU.target
+         }
+ 
+         function Yf(UU, jU, eU, nU) {
+           var FU, OU, pU;
+           const KU = function(UU, jU) {
+             const eU = null === UU.target ? void 0 : qf(UU.target)[0];
+             if (void 0 !== eU) return eU;
+             if (null !== jU) return jU.statKey;
+             const nU = uf(UU).find((UU => /\b(check|target|aim)\b/i.test(UU) && qf(UU).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1192. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14681-L14700` → after: `L14681-L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14681-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14681-L14700) · [Before (L14681-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14681-L14700)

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
+                 var FU, OU, pU;
+                 const UU = nU.sessions;
+                 if (null === UU) return null;
+                 const eU = function(UU) {
+                     var jU;
+                     if (null === UU) return null;
+                     if (/\bfirst minute\b/i.test(UU)) return 1;
+                     const eU = UU.replace(/\[\[[^\]]*\]\]/g, ""),
+                       nU = null !== (jU = (0, vO.g)(eU, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, vO.k)("\\w."))[0]) && void 0 !== jU ? jU : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(eU);
+                     return null === nU ? null : Number(nU[1])
+                   }(jU.target),
+                   KU = null === eU ? function(UU, jU) {
+                     var eU;
+                     if (null === UU) return null;
+                     const nU = UU => UU >= 1 && void 0 !== jU[UU],
+                       FU = Rf.exec(UU);
+ ... (4 more added lines; see GitHub link above)
```

#### 1193. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14704-L14711` → after: `L14704-L14711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14704-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14704-L14711) · [Before (L14704-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14704-L14711)

```diff
-                     for (const uO of Xp) {
-                       const DO = uO.exec(OO);
-                       if (null !== DO) {
-                         const OO = Zp(DO[1]),
-                           MO = Cp.find((DO => DO > OO && TO(DO)));
-                         return void 0 === MO ? null : {
-                           minutes: MO,
-                           after: OO
+                     for (const KU of Hf) {
+                       const jU = KU.exec(UU);
+                       if (null !== jU) {
+                         const UU = Sf(jU[1]),
+                           eU = Lf.find((jU => jU > UU && nU(jU)));
+                         return void 0 === eU ? null : {
+                           minutes: eU,
+                           after: UU
```

#### 1194. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14715-L14718` → after: `L14715-L14718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14715-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14715-L14718) · [Before (L14715-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14715-L14718)

```diff
-                     const HO = pp.exec(OO),
-                       IO = null === HO ? null : Zp(null !== (MO = HO[1]) && void 0 !== MO ? MO : HO[2]);
-                     return null !== IO && TO(IO) ? {
-                       minutes: IO,
+                     const OU = Df.exec(UU),
+                       pU = null === OU ? null : Sf(null !== (eU = OU[1]) && void 0 !== eU ? eU : OU[2]);
+                     return null !== pU && nU(pU) ? {
+                       minutes: pU,
```

#### 1195. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14721-L14726` → after: `L14721-L14726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14721-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14721-L14726) · [Before (L14721-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14721-L14726)

```diff
-                   }(DO.title, OO.percents) : null,
-                   kO = null !== (SO = null !== MO && void 0 !== MO ? MO : null === uO || void 0 === uO ? void 0 : uO.minutes) && void 0 !== SO ? SO : "dropoff" === (null === (HO = TO.problem) || void 0 === HO ? void 0 : HO.kind) ? TO.problem.minute : SD.m,
-                   aO = OO.percents[kO],
-                   QO = Kp(OO.days, TO.dailyPlays);
-                 return void 0 === aO || kO < 1 || null === QO ? null : {
-                   measure: null === uO || null === uO.after ? {
+                   }(jU.title, UU.percents) : null,
+                   TU = null !== (FU = null !== eU && void 0 !== eU ? eU : null === KU || void 0 === KU ? void 0 : KU.minutes) && void 0 !== FU ? FU : "dropoff" === (null === (OU = nU.problem) || void 0 === OU ? void 0 : OU.kind) ? nU.problem.minute : Fj.n,
+                   wU = UU.percents[TU],
+                   qU = Nf(UU.days, nU.dailyPlays);
+                 return void 0 === wU || TU < 1 || null === qU ? null : {
+                   measure: null === KU || null === KU.after ? {
```

#### 1196. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14728` → after: `L14728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14728) · [Before (L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14728)

```diff
-                     minutes: kO
+                     minutes: TU
```

#### 1197. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14731-L14732` → after: `L14731-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14731-L14732) · [Before (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14731-L14732)

```diff
-                     minutes: kO,
-                     after: uO.after
+                     minutes: TU,
+                     after: KU.after
```

#### 1198. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14734-L14736` → after: `L14734-L14736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14734-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14734-L14736) · [Before (L14734-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14734-L14736)

```diff
-                   now: Math.round(aO),
-                   helped: zp(aO, null !== (IO = OO.typicalPercents[kO]) && void 0 !== IO ? IO : null),
-                   wait: QO
+                   now: Math.round(wU),
+                   helped: af(wU, null !== (pU = UU.typicalPercents[TU]) && void 0 !== pU ? pU : null),
+                   wait: qU
```

#### 1199. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14740-L14745` → after: `L14740-L14745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14740-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14740-L14745) · [Before (L14740-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14740-L14745)

```diff
-                 const OO = Qp(TO.flowSteps, MO, TO.problem);
-                 if (null === OO || OO.fromPlayers < vX) return null;
-                 const DO = function(OO, DO, MO) {
-                     const TO = Math.max(DO.fromPlayers, ...OO.filter((OO => OO.group === DO.group)).map((OO => OO.fromPlayers)));
-                     return null === MO || MO <= 0 || TO <= MO ? {
-                       players: DO.fromPlayers,
+                 const UU = lf(nU.flowSteps, eU, nU.problem);
+                 if (null === UU || UU.fromPlayers < dz) return null;
+                 const jU = function(UU, jU, eU) {
+                     const nU = Math.max(jU.fromPlayers, ...UU.filter((UU => UU.group === jU.group)).map((UU => UU.fromPlayers)));
+                     return null === eU || eU <= 0 || nU <= eU ? {
+                       players: jU.fromPlayers,
```

#### 1200. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14748` → after: `L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14748) · [Before (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14748)

```diff
-                       players: DO.fromPlayers * MO / TO,
+                       players: jU.fromPlayers * eU / nU,
```

#### 1201. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14751-L14753` → after: `L14751-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14751-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14751-L14753) · [Before (L14751-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14751-L14753)

```diff
-                   }(TO.flowSteps, OO, TO.weeklyPlayers),
-                   SO = DO.isScaled && DO.players < 100 ? Math.round(DO.players) : Lp(DO.players),
-                   HO = {
+                   }(nU.flowSteps, UU, nU.weeklyPlayers),
+                   FU = jU.isScaled && jU.players < 100 ? Math.round(jU.players) : Jf(jU.players),
+                   OU = {
```

#### 1202. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14755-L14756` → after: `L14755-L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14755-L14756) · [Before (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14755-L14756)

```diff
-                     days: Dp,
-                     count: SO,
+                     days: Of,
+                     count: FU,
```

#### 1203. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14762-L14764` → after: `L14762-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14762-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14762-L14764) · [Before (L14762-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14762-L14764)

```diff
-                     from: OO.from,
-                     to: OO.to,
-                     isOrLater: OO.isOrLater
+                     from: UU.from,
+                     to: UU.to,
+                     isOrLater: UU.isOrLater
```

#### 1204. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14766-L14768` → after: `L14766-L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14766-L14768) · [Before (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14766-L14768)

```diff
-                   now: Math.round(OO.share),
-                   helped: zp(OO.share, Yp(TO.flowSteps, OO)),
-                   wait: HO
+                   now: Math.round(UU.share),
+                   helped: af(UU.share, Gf(nU.flowSteps, UU)),
+                   wait: OU
```

#### 1205. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14772-L14776)

```diff
-                 const OO = Qp(TO.progressSteps, MO, TO.problem);
-                 if (null === OO || OO.fromPlayers < vX) return null;
-                 const DO = zp(OO.share, Yp(TO.progressSteps, OO)),
-                   SO = null !== TO.weeklyPlayers ? 2 * TO.weeklyPlayers / Dp : null === TO.dailyPlays ? 1 / 0 : 2 * TO.dailyPlays,
-                   HO = Lp(Math.max(oX, Math.min(.1 * OO.fromPlayers, SO)));
+                 const UU = lf(nU.progressSteps, eU, nU.problem);
+                 if (null === UU || UU.fromPlayers < dz) return null;
+                 const jU = af(UU.share, Gf(nU.progressSteps, UU)),
+                   FU = null !== nU.weeklyPlayers ? 2 * nU.weeklyPlayers / Of : null === nU.dailyPlays ? 1 / 0 : 2 * nU.dailyPlays,
+                   OU = Jf(Math.max(Pz, Math.min(.1 * UU.fromPlayers, FU)));
```

#### 1206. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14780-L14783` → after: `L14780-L14783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14780-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14780-L14783) · [Before (L14780-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14780-L14783)

```diff
-                     from: OO.from,
-                     to: OO.to,
-                     fromPlayers: OO.fromPlayers,
-                     toPlayers: OO.toPlayers
+                     from: UU.from,
+                     to: UU.to,
+                     fromPlayers: UU.fromPlayers,
+                     toPlayers: UU.toPlayers
```

#### 1207. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14785-L14787` → after: `L14785-L14787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14785-L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14785-L14787) · [Before (L14785-L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14785-L14787)

```diff
-                   selection: OO.selection,
-                   now: Math.round(OO.share),
-                   helped: DO,
+                   selection: UU.selection,
+                   now: Math.round(UU.share),
+                   helped: jU,
```

#### 1208. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14790-L14794` → after: `L14790-L14794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14790-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14790-L14794) · [Before (L14790-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14790-L14794)

```diff
-                     at: OO.from,
-                     players: OO.fromPlayers + HO,
-                     more: HO,
-                     helpedAt: OO.to,
-                     helpedPlayers: ip(OO.toPlayers, DO, HO)
+                     at: UU.from,
+                     players: UU.fromPlayers + OU,
+                     more: OU,
+                     helpedAt: UU.to,
+                     helpedPlayers: If(UU.toPlayers, jU, OU)
```

#### 1209. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14799-L14804` → after: `L14799-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14799-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14799-L14804) · [Before (L14799-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14799-L14804)

```diff
-                 var uO;
-                 const OO = TO.playsPerDay,
-                   DO = Up(TO.dailySeries.plays),
-                   MO = sp(TO.dailyPlays, DO);
-                 if (null === OO || null === MO) return null;
-                 const SO = Math.max(Ep(OO.now, OO.typical, 1), OO.now + (null !== (uO = null === DO || void 0 === DO ? void 0 : DO.averageMargin) && void 0 !== uO ? uO : 0));
+                 var KU;
+                 const UU = nU.playsPerDay,
+                   jU = Xf(nU.dailySeries.plays),
+                   eU = of(nU.dailyPlays, jU);
+                 if (null === UU || null === eU) return null;
+                 const FU = Math.max(zf(UU.now, UU.typical, 1), UU.now + (null !== (KU = null === jU || void 0 === jU ? void 0 : jU.averageMargin) && void 0 !== KU ? KU : 0));
```

#### 1210. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14809-L14812` → after: `L14809-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14809-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14809-L14812) · [Before (L14809-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14809-L14812)

```diff
-                   now: Math.round(OO.now),
-                   helped: SO < 1e3 ? Math.round(SO) : Number(SO.toPrecision(3)),
-                   wait: "days" === MO.kind && null !== MO.swing ? {
-                     ...MO,
+                   now: Math.round(UU.now),
+                   helped: FU < 1e3 ? Math.round(FU) : Number(FU.toPrecision(3)),
+                   wait: "days" === eU.kind && null !== eU.swing ? {
+                     ...eU,
```

#### 1211. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14814-L14815` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14814-L14815) · [Before (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14814-L14815)

```diff
-                       low: gp(MO.swing.low),
-                       high: gp(MO.swing.high)
+                       low: Wf(eU.swing.low),
+                       high: Wf(eU.swing.high)
```

#### 1212. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14817` → after: `L14817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14817) · [Before (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14817)

```diff
-                   } : MO
+                   } : eU
```

#### 1213. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14821-L14826` → after: `L14821-L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14821-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14821-L14826) · [Before (L14821-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14821-L14826)

```diff
-                 var kO;
-                 const OO = TO.averageSessionMinutes,
-                   DO = Up(TO.dailySeries.sessionMinutes),
-                   MO = sp(TO.dailyPlays, DO);
-                 if (null === OO || null === MO) return null;
-                 const SO = OO => Math.round(10 * OO) / 10;
+                 var TU;
+                 const UU = nU.averageSessionMinutes,
+                   jU = Xf(nU.dailySeries.sessionMinutes),
+                   eU = of(nU.dailyPlays, jU);
+                 if (null === UU || null === eU) return null;
+                 const FU = UU => Math.round(10 * UU) / 10;
```

#### 1214. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14831-L14834` → after: `L14831-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14831-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14831-L14834) · [Before (L14831-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14831-L14834)

```diff
-                   now: SO(OO.now),
-                   helped: SO(Math.max(Ep(OO.now, OO.typical, .1), OO.now + (null !== (kO = null === DO || void 0 === DO ? void 0 : DO.averageMargin) && void 0 !== kO ? kO : 0))),
-                   wait: "days" === MO.kind && null !== MO.swing ? {
-                     ...MO,
+                   now: FU(UU.now),
+                   helped: FU(Math.max(zf(UU.now, UU.typical, .1), UU.now + (null !== (TU = null === jU || void 0 === jU ? void 0 : jU.averageMargin) && void 0 !== TU ? TU : 0))),
+                   wait: "days" === eU.kind && null !== eU.swing ? {
+                     ...eU,
```

#### 1215. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14836-L14837` → after: `L14836-L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14836-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14836-L14837) · [Before (L14836-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14836-L14837)

```diff
-                       low: SO(MO.swing.low),
-                       high: SO(MO.swing.high)
+                       low: FU(eU.swing.low),
+                       high: FU(eU.swing.high)
```

#### 1216. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14839` → after: `L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14839) · [Before (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14839)

```diff
-                   } : MO
+                   } : eU
```

#### 1217. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14843-L14846` → after: `L14843-L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14843-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14843-L14846) · [Before (L14843-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14843-L14846)

```diff
-                 const OO = TO.sessionsPerPlayer,
-                   DO = null === OO ? null : Kp(OO.days, TO.dailyPlays);
-                 if (null === OO || null === DO) return null;
-                 const MO = OO => Math.round(100 * OO) / 100;
+                 const UU = nU.sessionsPerPlayer,
+                   jU = null === UU ? null : Nf(UU.days, nU.dailyPlays);
+                 if (null === UU || null === jU) return null;
+                 const eU = UU => Math.round(100 * UU) / 100;
```

#### 1218. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14850` → after: `L14850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14850) · [Before (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14850)

```diff
-                     days: OO.days
+                     days: UU.days
```

#### 1219. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14852-L14854` → after: `L14852-L14854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14852-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14852-L14854) · [Before (L14852-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14852-L14854)

```diff
-                   now: MO(OO.now),
-                   helped: MO(OO.now + Math.max(.05, null === OO.typical ? 0 : (OO.typical - OO.now) * bX)),
-                   wait: DO
+                   now: eU(UU.now),
+                   helped: eU(UU.now + Math.max(.05, null === UU.typical ? 0 : (UU.typical - UU.now) * jf)),
+                   wait: jU
```

#### 1220. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14860-L14864` → after: `L14860-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14860-L14864) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14860-L14864)

```diff
-           }(uO, OO, [null !== (SO = OO.title) && void 0 !== SO ? SO : "", ...kp(OO), null !== (HO = OO.target) && void 0 !== HO ? HO : ""].join("\n"), DO);
-           if (null === kO) return null;
-           const aO = ep(OO, MO, uO, kO.now);
-           let QO = null === aO ? kO.helped : Math.min(kO.helped, aO);
-           if (null !== aO && aO - QO < (QO - kO.now) / 2 && (QO = aO), QO <= kO.now) return null;
+           }(KU, UU, [null !== (FU = UU.title) && void 0 !== FU ? FU : "", ...uf(UU), null !== (OU = UU.target) && void 0 !== OU ? OU : ""].join("\n"), jU);
+           if (null === TU) return null;
+           const wU = rf(UU, eU, KU, TU.now);
+           let qU = null === wU ? TU.helped : Math.min(TU.helped, wU);
+           if (null !== wU && wU - qU < (qU - TU.now) / 2 && (qU = wU), qU <= TU.now) return null;
```

#### 1221. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14866-L14870` → after: `L14866-L14870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14866-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14866-L14870) · [Before (L14866-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14866-L14870)

```diff
-             measure: LO
-           } = kO, gO = "players" === kO.wait.kind && "progressStep" === LO.kind ? {
-             ...kO.wait,
-             helpedPlayers: ip(LO.toPlayers, QO, kO.wait.more)
-           } : kO.wait;
+             measure: uU
+           } = TU, AU = "players" === TU.wait.kind && "progressStep" === uU.kind ? {
+             ...TU.wait,
+             helpedPlayers: If(uU.toPlayers, qU, TU.wait.more)
+           } : TU.wait;
```

#### 1222. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14872-L14878` → after: `L14872-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14872-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14872-L14878) · [Before (L14872-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14872-L14878)

```diff
-             statKey: uO,
-             ...kO,
-             selection: null !== (IO = kO.selection) && void 0 !== IO ? IO : null,
-             helped: QO,
-             goal: aO,
-             wait: gO,
-             undo: Ap(OO.code, TO)
+             statKey: KU,
+             ...TU,
+             selection: null !== (pU = TU.selection) && void 0 !== pU ? pU : null,
+             helped: qU,
+             goal: wU,
+             wait: AU,
+             undo: Ef(UU.code, nU)
```

#### 1223. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14882-L14883` → after: `L14882-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14882-L14883) · [Before (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14882-L14883)

```diff
-         function ip(OO, DO, MO) {
-           return Math.round(OO + DO / 100 * MO)
+         function If(UU, jU, eU) {
+           return Math.round(UU + jU / 100 * eU)
```

#### 1224. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14886-L14892` → after: `L14886-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14886-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14886-L14892) · [Before (L14886-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14886-L14892)

```diff
-         function Yp(OO, DO) {
-           return function(OO) {
-             if (0 === OO.length) return null;
-             const DO = [...OO].sort(((OO, DO) => OO - DO)),
-               MO = Math.floor(DO.length / 2);
-             return DO.length % 2 === 1 ? DO[MO] : (DO[MO - 1] + DO[MO]) / 2
-           }(OO.filter((OO => OO !== DO && OO.group === DO.group && !OO.isBranch && OO.fromPlayers >= vX)).map((OO => OO.share)))
+         function Gf(UU, jU) {
+           return function(UU) {
+             if (0 === UU.length) return null;
+             const jU = [...UU].sort(((UU, jU) => UU - jU)),
+               eU = Math.floor(jU.length / 2);
+             return jU.length % 2 === 1 ? jU[eU] : (jU[eU - 1] + jU[eU]) / 2
+           }(UU.filter((UU => UU !== jU && UU.group === jU.group && !UU.isBranch && UU.fromPlayers >= dz)).map((UU => UU.share)))
```

#### 1225. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14895-L14896` → after: `L14895-L14896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14895-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14895-L14896) · [Before (L14895-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14895-L14896)

```diff
-         function Wp(OO) {
-           return OO.toLocaleString("en-US", {
+         function hf(UU) {
+           return UU.toLocaleString("en-US", {
```

#### 1226. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14901-L14902` → after: `L14901-L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14901-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14901-L14902) · [Before (L14901-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14901-L14902)

```diff
-         function fp(OO, DO) {
-           return 1 === OO ? DO("last 1 minute or more") : `${DO("last")} ${OO} ${DO("minutes or more")}`
+         function Vf(UU, jU) {
+           return 1 === UU ? jU("last 1 minute or more") : `${jU("last")} ${UU} ${jU("minutes or more")}`
```

#### 1227. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14905` → after: `L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14905) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14905)

```diff
-         function Np(OO) {
+         function yf(UU) {
```

#### 1228. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14907-L14908` → after: `L14907-L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14907-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14907-L14908) · [Before (L14907-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14907-L14908)

```diff
-             stat: OO.statKey,
-             selection: OO.selection
+             stat: UU.statKey,
+             selection: UU.selection
```

#### 1229. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14912` → after: `L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14912) · [Before (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14912)

```diff
-         function lp(OO, DO) {
+         function gf(UU, jU) {
```

#### 1230. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14914-L14919` → after: `L14914-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14914-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14914-L14919) · [Before (L14914-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14914-L14919)

```diff
-             measure: MO,
-             now: TO,
-             wait: SO
-           } = OO, HO = "players" === SO.kind || 7 === SO.days ? DO("in a week") : `${DO("in")} ${SO.days} ${DO("days")}`;
-           let IO;
-           switch (MO.kind) {
+             measure: eU,
+             now: nU,
+             wait: FU
+           } = UU, OU = "players" === FU.kind || 7 === FU.days ? jU("in a week") : `${jU("in")} ${FU.days} ${jU("days")}`;
+           let pU;
+           switch (eU.kind) {
```

#### 1231. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14921` → after: `L14921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14921) · [Before (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14921)

```diff
-               IO = [`${DO("if more than")} ${TO} ${DO("in 100")} ${DO("sessions")} ${fp(MO.minutes,DO)}`];
+               pU = [`${jU("if more than")} ${nU} ${jU("in 100")} ${jU("sessions")} ${Vf(eU.minutes,jU)}`];
```

#### 1232. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14924-L14928` → after: `L14924-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14924-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14924-L14928) · [Before (L14924-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14924-L14928)

```diff
-               IO = [`${DO("if more players at")} `, {
-                 code: MO.from
-               }, ` ${DO("reach")} `, {
-                 code: MO.to
-               }, MO.isOrLater ? ` ${DO("or a later one")}` : "", ` ${DO("than now")} (${TO} ${DO("in 100")})`];
+               pU = [`${jU("if more players at")} `, {
+                 code: eU.from
+               }, ` ${jU("reach")} `, {
+                 code: eU.to
+               }, eU.isOrLater ? ` ${jU("or a later one")}` : "", ` ${jU("than now")} (${nU} ${jU("in 100")})`];
```

#### 1233. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14931` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14931) · [Before (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14931)

```diff
-               IO = [`${DO("if more players at")} ${MO.from} ${DO("reach")} ${MO.to} ${DO("than now")} (${TO} ${DO("in 100")})`];
+               pU = [`${jU("if more players at")} ${eU.from} ${jU("reach")} ${eU.to} ${jU("than now")} (${nU} ${jU("in 100")})`];
```

#### 1234. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14934` → after: `L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14934) · [Before (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14934)

```diff
-               IO = [DO("if most days have more plays than now")];
+               pU = [jU("if most days have more plays than now")];
```

#### 1235. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14937` → after: `L14937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14937) · [Before (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14937)

```diff
-               IO = [`${DO("if sessions last longer than now")} (${Wp(TO)} ${DO("minutes")})`];
+               pU = [`${jU("if sessions last longer than now")} (${hf(nU)} ${jU("minutes")})`];
```

#### 1236. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14940-L14963` → after: `L14940-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14940-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14940-L14963) · [Before (L14940-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14940-L14963)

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
+               pU = [jU("if players come back more often than now")]
+           }
+           return [`${jU("Check")} `, yf(UU), ` ${OU}: `, ...pU, `, ${jU("it helped")}.`]
+         }
+         const Qf = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           Cf = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           mf = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function kf(UU) {
+           return Qf.test(UU) || Cf.test(UU) && !mf.test(UU)
+         }
+ 
+         function sf(UU) {
+           let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const eU = UU.steps.filter((UU => kf(UU.text))),
+             nU = new Set(jU ? eU.slice(1) : eU);
+ ... (8 more added lines; see GitHub link above)
```

#### 1237. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14967-L15007` → after: `L14967-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14967-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L14967-L15007) · [Before (L14967-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L14967-L15007)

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
+             ...UU,
+             blocks: OU,
+             steps: UU.steps.filter(FU)
+           }
+         }
+         const bf = Ow,
+           Mf = 10,
+           xf = 3,
+           vf = 8,
+           Pf = /tutorial|onboarding/i,
+           df = /event|flow|heatmap|order players/i,
+           Ut = .15,
+           jt = .1,
+           et = 3,
+           nt = .25,
+           Ft = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1238. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15009` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15009) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15009)

```diff
-               SO = (OO, DO) => {
+               FU = (UU, jU) => {
```

#### 1239. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15011-L15015` → after: `L15011-L15015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15011-L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15011-L15015) · [Before (L15011-L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15011-L15015)

```diff
-                   from: Hw(OO.from),
-                   to: Hw(OO.to),
-                   isOrLater: OO.isOrLater,
-                   fromPlayers: OO.fromPlayers,
-                   lost: OO.lost,
+                   from: qt(UU.from),
+                   to: qt(UU.to),
+                   isOrLater: UU.isOrLater,
+                   fromPlayers: UU.fromPlayers,
+                   lost: UU.lost,
```

#### 1240. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15019-L15021` → after: `L15019-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15019-L15021) · [Before (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15019-L15021)

```diff
-                   share: OO.share,
-                   players: (MO = OO.fromPlayers, IO > 0 ? Math.min(MO, IO) : MO),
-                   later: DO
+                   share: UU.share,
+                   players: (eU = UU.fromPlayers, pU > 0 ? Math.min(eU, pU) : eU),
+                   later: jU
```

#### 1241. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15023` → after: `L15023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15023) · [Before (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15023)

```diff
-                 var MO
+                 var eU
```

#### 1242. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15025-L15032` → after: `L15025-L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15025-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15025-L15032) · [Before (L15025-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15025-L15032)

```diff
-               uO = [HO.step, HO.mostLost, OO.lowestShare].filter((OO => null !== OO && TO.includes(OO)));
-             return [...new Set(uO)].map((DO => {
-               const MO = function(OO, DO) {
-                   const MO = new Set([DO]),
-                     TO = [DO];
-                   for (; TO.length > 0;) {
-                     const DO = TO.shift();
-                     for (const SO of OO) SO.from !== DO || MO.has(SO.to) || (MO.add(SO.to), TO.push(SO.to))
+               KU = [OU.step, OU.mostLost, UU.lowestShare].filter((UU => null !== UU && nU.includes(UU)));
+             return [...new Set(KU)].map((jU => {
+               const eU = function(UU, jU) {
+                   const eU = new Set([jU]),
+                     nU = [jU];
+                   for (; nU.length > 0;) {
+                     const jU = nU.shift();
+                     for (const FU of UU) FU.from !== jU || eU.has(FU.to) || (eU.add(FU.to), nU.push(FU.to))
```

#### 1243. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15034-L15037` → after: `L15034-L15037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15034-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15034-L15037) · [Before (L15034-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15034-L15037)

```diff
-                   return MO
-                 }(OO.steps, DO.to),
-                 HO = TO.filter((OO => OO !== DO && MO.has(OO.from)));
-               return SO(DO, HO.map((OO => SO(OO, []))))
+                   return eU
+                 }(UU.steps, jU.to),
+                 OU = nU.filter((UU => UU !== jU && eU.has(UU.from)));
+               return FU(jU, OU.map((UU => FU(UU, []))))
```

#### 1244. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15040` → after: `L15040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15040) · [Before (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15040)

```diff
-           if ("progressStep" === (null === HO || void 0 === HO ? void 0 : HO.kind)) {
+           if ("progressStep" === (null === OU || void 0 === OU ? void 0 : OU.kind)) {
```

#### 1245. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15042-L15048` → after: `L15042-L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15042-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15042-L15048) · [Before (L15042-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15042-L15048)

```diff
-               progression: OO
-             } = HO, DO = OO.values[0].players, MO = OO.steps.filter((OO => OO.from.players >= DO * Vp)), TO = (MO, TO) => ({
-               from: Sw(OO.eventType, MO.from.value),
-               to: Sw(OO.eventType, MO.to.value),
-               isOrLater: MO.reached > MO.to.players,
-               fromPlayers: MO.from.players,
-               lost: MO.lost,
+               progression: UU
+             } = OU, jU = UU.values[0].players, eU = UU.steps.filter((UU => UU.from.players >= jU * jt)), nU = (eU, nU) => ({
+               from: wt(UU.eventType, eU.from.value),
+               to: wt(UU.eventType, eU.to.value),
+               isOrLater: eU.reached > eU.to.players,
+               fromPlayers: eU.from.players,
+               lost: eU.lost,
```

#### 1246. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15052-L15053` → after: `L15052-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15052-L15053) · [Before (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15052-L15053)

```diff
-                 gameCategory: OO.gameCategory,
-                 eventType: OO.eventType,
+                 gameCategory: UU.gameCategory,
+                 eventType: UU.eventType,
```

#### 1247. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15056-L15060` → after: `L15056-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15056-L15060) · [Before (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15056-L15060)

```diff
-               share: MO.share,
-               players: MO.from.players * Math.min(1, DO > 0 && IO > 0 ? IO / DO : 1),
-               later: TO
-             }), SO = [HO.step, HO.mostLost, OO.lowestShare].filter((OO => null !== OO && MO.includes(OO)));
-             return [...new Set(SO)].map((OO => TO(OO, MO.slice(MO.indexOf(OO) + 1).map((OO => TO(OO, []))))))
+               share: eU.share,
+               players: eU.from.players * Math.min(1, jU > 0 && pU > 0 ? pU / jU : 1),
+               later: nU
+             }), FU = [OU.step, OU.mostLost, UU.lowestShare].filter((UU => null !== UU && eU.includes(UU)));
+             return [...new Set(FU)].map((UU => nU(UU, eU.slice(eU.indexOf(UU) + 1).map((UU => nU(UU, []))))))
```

#### 1248. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15065-L15082` → after: `L15065-L15082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15065-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15065-L15082) · [Before (L15065-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15065-L15082)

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
+         function At(UU, jU) {
+           const eU = cT(UU);
+           return eU.startsWith(`${jU}: `) ? eU.slice(jU.length + 2) : null
+         }
+ 
+         function lt(UU, jU) {
+           var eU, nU;
+           const FU = function(UU) {
+             var jU, eU, nU, FU;
+             const OU = null !== (jU = null === (eU = UU.playerTotals) || void 0 === eU ? void 0 : eU.playerTotals) && void 0 !== jU ? jU : {},
+               pU = null !== (nU = null === (FU = UU.flow) || void 0 === FU ? void 0 : FU.edges) && void 0 !== nU ? nU : [];
+             let KU = null;
+             return XT(OU, ((jU, eU, nU) => {
+               var FU;
+               const OU = null === (FU = UU.worldCode) || void 0 === FU ? void 0 : FU.events.find((UU => UU.isLiteralType && UU.eventType === eU));
+               if (!Pf.test(eU) || void 0 === OU || null !== OU.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1249. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15084-L15085` → after: `L15084-L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15084-L15085) · [Before (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15084-L15085)

```diff
-                     value: DO,
-                     players: MO
+                     value: jU,
+                     players: eU
```

#### 1250. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15087-L15088` → after: `L15087-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15087-L15088) · [Before (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15087-L15088)

```diff
-                 })).sort(((OO, DO) => DO.players - OO.players)),
-                 aO = new Map(kO.map(((OO, DO) => {
+                 })).sort(((UU, jU) => jU.players - UU.players)),
+                 wU = new Map(TU.map(((UU, jU) => {
```

#### 1251. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15090-L15092` → after: `L15090-L15092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15090-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15090-L15092) · [Before (L15090-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15090-L15092)

```diff
-                     value: MO
-                   } = OO;
-                   return [MO, DO]
+                     value: eU
+                   } = UU;
+                   return [eU, jU]
```

#### 1252. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15094` → after: `L15094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15094) · [Before (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15094)

```diff
-                 QO = kO.every((OO => {
+                 qU = TU.every((UU => {
```

#### 1253. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15096-L15098` → after: `L15096-L15098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15096-L15098) · [Before (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15096-L15098)

```diff
-                     value: DO
-                   } = OO;
-                   return HO.values.includes(DO)
+                     value: jU
+                   } = UU;
+                   return OU.values.includes(jU)
```

#### 1254. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15100` → after: `L15100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15100) · [Before (L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15100)

```diff
-                 LO = kO.slice(1).every(((OO, DO) => {
+                 uU = TU.slice(1).every(((UU, jU) => {
```

#### 1255. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15102-L15104` → after: `L15102-L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15102-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15102-L15104) · [Before (L15102-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15102-L15104)

```diff
-                     players: MO
-                   } = OO;
-                   return MO < kO[DO].players
+                     players: eU
+                   } = UU;
+                   return eU < TU[jU].players
```

#### 1256. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15106-L15110` → after: `L15106-L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15106-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15106-L15110) · [Before (L15106-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15106-L15110)

```diff
-                 gO = IO.some((OO => {
-                   var DO, TO;
-                   const SO = aO.get(null !== (DO = uw(OO.from, MO)) && void 0 !== DO ? DO : ""),
-                     HO = aO.get(null !== (TO = uw(OO.to, MO)) && void 0 !== TO ? TO : "");
-                   return void 0 !== SO && void 0 !== HO && SO > HO
+                 AU = pU.some((UU => {
+                   var jU, nU;
+                   const FU = wU.get(null !== (jU = At(UU.from, eU)) && void 0 !== jU ? jU : ""),
+                     OU = wU.get(null !== (nU = At(UU.to, eU)) && void 0 !== nU ? nU : "");
+                   return void 0 !== FU && void 0 !== OU && FU > OU
```

#### 1257. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15112-L15116` → after: `L15112-L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15112-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15112-L15116) · [Before (L15112-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15112-L15116)

```diff
-                 zO = null === uO || kO[0].players > uO.values[0].players;
-               kO.length >= mp && QO && LO && !gO && zO && (uO = {
-                 gameCategory: DO,
-                 eventType: MO,
-                 values: kO
+                 lU = null === KU || TU[0].players > KU.values[0].players;
+               TU.length >= xf && qU && uU && !AU && lU && (KU = {
+                 gameCategory: jU,
+                 eventType: eU,
+                 values: TU
```

#### 1258. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15118-L15121` → after: `L15118-L15121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15118-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15118-L15121) · [Before (L15118-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15118-L15121)

```diff
-             })), uO
-           }(OO);
-           if (null === SO) return [];
-           const HO = null !== (MO = null === (TO = OO.stats) || void 0 === TO ? void 0 : TO.rankingWindow.uniquePlayers) && void 0 !== MO ? MO : 0,
+             })), KU
+           }(UU);
+           if (null === FU) return [];
+           const OU = null !== (eU = null === (nU = UU.stats) || void 0 === nU ? void 0 : nU.rankingWindow.uniquePlayers) && void 0 !== eU ? eU : 0,
```

#### 1259. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15123-L15129` → after: `L15123-L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15123-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15123-L15129) · [Before (L15123-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15123-L15129)

```diff
-               values: IO,
-               eventType: uO
-             } = SO,
-             kO = IO[0].players,
-             aO = {
-               gameCategory: SO.gameCategory,
-               eventType: uO,
+               values: pU,
+               eventType: KU
+             } = FU,
+             TU = pU[0].players,
+             wU = {
+               gameCategory: FU.gameCategory,
+               eventType: KU,
```

#### 1260. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15132-L15137` → after: `L15132-L15137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15132-L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15132-L15137) · [Before (L15132-L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15132-L15137)

```diff
-             QO = IO.slice(1).flatMap(((OO, MO) => {
-               const TO = IO[MO];
-               return TO.players >= DO && TO.players >= kO * Vp ? [{
-                 from: TO,
-                 to: OO,
-                 lost: TO.players - OO.players
+             qU = pU.slice(1).flatMap(((UU, eU) => {
+               const nU = pU[eU];
+               return nU.players >= jU && nU.players >= TU * jt ? [{
+                 from: nU,
+                 to: UU,
+                 lost: nU.players - UU.players
```

#### 1261. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15140-L15142` → after: `L15140-L15142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15140-L15142) · [Before (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15140-L15142)

```diff
-             LO = (OO, DO) => ({
-               from: OO.from.value,
-               to: OO.to.value,
+             uU = (UU, jU) => ({
+               from: UU.from.value,
+               to: UU.to.value,
```

#### 1262. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15144-L15145` → after: `L15144-L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15144-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15144-L15145) · [Before (L15144-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15144-L15145)

```diff
-               fromPlayers: OO.from.players,
-               lost: OO.lost,
+               fromPlayers: UU.from.players,
+               lost: UU.lost,
```

#### 1263. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15148-L15152` → after: `L15148-L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15148-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15148-L15152) · [Before (L15148-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15148-L15152)

```diff
-               selection: aO,
-               group: uO,
-               share: OO.to.players / OO.from.players,
-               players: OO.from.players * Math.min(1, kO > 0 && HO > 0 ? HO / kO : 1),
-               later: DO
+               selection: wU,
+               group: KU,
+               share: UU.to.players / UU.from.players,
+               players: UU.from.players * Math.min(1, TU > 0 && OU > 0 ? OU / TU : 1),
+               later: jU
```

#### 1264. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15154-L15159` → after: `L15154-L15159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15154-L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15154-L15159) · [Before (L15154-L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15154-L15159)

```diff
-             gO = [...QO].sort(((OO, DO) => DO.lost - OO.lost))[0],
-             zO = [...QO].sort(((OO, DO) => OO.to.players / OO.from.players - DO.to.players / DO.from.players))[0];
-           return [...new Set([gO, zO])].flatMap((OO => {
-             if (void 0 === OO) return [];
-             const DO = QO.slice(QO.indexOf(OO) + 1).map((OO => LO(OO, [])));
-             return [LO(OO, DO)]
+             AU = [...qU].sort(((UU, jU) => jU.lost - UU.lost))[0],
+             lU = [...qU].sort(((UU, jU) => UU.to.players / UU.from.players - jU.to.players / jU.from.players))[0];
+           return [...new Set([AU, lU])].flatMap((UU => {
+             if (void 0 === UU) return [];
+             const jU = qU.slice(qU.indexOf(UU) + 1).map((UU => uU(UU, [])));
+             return [uU(UU, jU)]
```

#### 1265. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15163)

```diff
-         function aw(OO, DO) {
+         function Jt(UU, jU) {
```

#### 1266. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15165-L15171` → after: `L15165-L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15165-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15165-L15171) · [Before (L15165-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15165-L15171)

```diff
-             share: MO,
-             players: TO,
-             later: SO,
-             ...HO
-           } = OO, IO = 1 - MO - vp;
-           return IO > 0 && TO >= DO && HO.fromPlayers >= DO ? {
-             ...HO,
+             share: eU,
+             players: nU,
+             later: FU,
+             ...OU
+           } = UU, pU = 1 - eU - Ut;
+           return pU > 0 && nU >= jU && OU.fromPlayers >= jU ? {
+             ...OU,
```

#### 1267. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15173)

```diff
-             score: IO * TO
+             score: pU * nU
```

#### 1268. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15177-L15182` → after: `L15177-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15177-L15182) · [Before (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15177-L15182)

```diff
-         function Qw(OO, DO, MO, TO, SO, HO) {
-           if (MO.length < mp || MO[0].players < TO) return null;
-           const IO = MO.slice(1).flatMap(((OO, DO) => {
-             const HO = MO[DO],
-               IO = SO > 0 ? Math.min(HO.players, SO) : HO.players;
-             return HO.players >= TO ? [(1 - Math.min(1, OO.players / HO.players) - vp) * IO] : []
+         function Wt(UU, jU, eU, nU, FU, OU) {
+           if (eU.length < xf || eU[0].players < nU) return null;
+           const pU = eU.slice(1).flatMap(((UU, jU) => {
+             const OU = eU[jU],
+               pU = FU > 0 ? Math.min(OU.players, FU) : OU.players;
+             return OU.players >= nU ? [(1 - Math.min(1, UU.players / OU.players) - Ut) * pU] : []
```

#### 1269. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15186-L15203` → after: `L15186-L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15186-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15186-L15203) · [Before (L15186-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15186-L15203)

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
+             eventType: UU,
+             order: jU,
+             values: eU.slice(0, vf),
+             hasMore: eU.length > vf,
+             selection: OU,
+             score: (0, TU.N)(pU, 0)
+           }
+         }
+ 
+         function zt(UU, jU, eU) {
+           var nU, FU, OU, pU;
+           const KU = null !== (nU = null === (FU = UU.stats) || void 0 === FU ? void 0 : FU.rankingWindow.uniquePlayers) && void 0 !== nU ? nU : 0,
+             TU = null !== (OU = null === (pU = jU.dropoff) || void 0 === pU ? void 0 : pU.mostAboveMedian) && void 0 !== OU ? OU : null;
+           if (null === TU || KU < eU) return null;
+           const wU = oA(TU);
+           if (null === wU.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1270. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15205-L15208` → after: `L15205-L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15205-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15205-L15208) · [Before (L15205-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15205-L15208)

```diff
-             minute: aO.minute,
-             ended: aO.endedPercent,
-             typicalEnded: aO.medianEndedPercent,
-             score: QO / 100 * uO
+             minute: wU.minute,
+             ended: wU.endedPercent,
+             typicalEnded: wU.medianEndedPercent,
+             score: qU / 100 * KU
```

#### 1271. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15212-L15213` → after: `L15212-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15212-L15213) · [Before (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15212-L15213)

```diff
-         function gw(OO, DO) {
-           const MO = 1 === OO.events.filter((OO => OO.eventType === DO.eventType)).length;
+         function ft(UU, jU) {
+           const eU = 1 === UU.events.filter((UU => UU.eventType === jU.eventType)).length;
```

#### 1272. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15215-L15217` → after: `L15215-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15215-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15215-L15217) · [Before (L15215-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15215-L15217)

```diff
-             gameCategory: OO.gameCategoryId,
-             eventType: DO.eventType,
-             eventValue: MO ? null : DO.eventValue
+             gameCategory: UU.gameCategoryId,
+             eventType: jU.eventType,
+             eventValue: eU ? null : jU.eventValue
```

#### 1273. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15221-L15225` → after: `L15221-L15225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15221-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15221-L15225) · [Before (L15221-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15221-L15225)

```diff
-         function zw(OO, DO) {
-           var MO, TO;
-           const SO = null !== (MO = null === (TO = OO.stats) || void 0 === TO ? void 0 : TO.rankingWindow.uniquePlayers) && void 0 !== MO ? MO : 0,
-             HO = [...OO.heatmaps].sort(((OO, DO) => DO.players.totalCount - OO.players.totalCount))[0];
-           if (void 0 === HO || SO < DO) return null;
+         function tt(UU, jU) {
+           var eU, nU;
+           const FU = null !== (eU = null === (nU = UU.stats) || void 0 === nU ? void 0 : nU.rankingWindow.uniquePlayers) && void 0 !== eU ? eU : 0,
+             OU = [...UU.heatmaps].sort(((UU, jU) => jU.players.totalCount - UU.players.totalCount))[0];
+           if (void 0 === OU || FU < jU) return null;
```

#### 1274. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15227-L15234` → after: `L15227-L15234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15227-L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15227-L15234) · [Before (L15227-L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15227-L15234)

```diff
-             areas: IO,
-             total: uO
-           } = mz(HO.players), kO = IO[0];
-           if (void 0 === kO || uO <= 0 || kO.count / uO < Gp) return null;
-           const aO = OO => ({
-               x: OO.x,
-               z: OO.z,
-               y: OO.busiestY
+             areas: pU,
+             total: KU
+           } = Ml(OU.players), TU = pU[0];
+           if (void 0 === TU || KU <= 0 || TU.count / KU < nt) return null;
+           const wU = UU => ({
+               x: UU.x,
+               z: UU.z,
+               y: UU.busiestY
```

#### 1275. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15236)

```diff
-             QO = kO.count / uO;
+             qU = TU.count / KU;
```

#### 1276. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15239-L15244` → after: `L15239-L15244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15239-L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15239-L15244) · [Before (L15239-L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15239-L15244)

```diff
-             category: HO.gameCategoryId,
-             square: aO(kO),
-             share: QO,
-             next: IO.slice(1, 1 + Ow).filter((OO => OO.count / uO >= np)).map((OO => ({
-               square: aO(OO),
-               share: OO.count / uO
+             category: OU.gameCategoryId,
+             square: wU(TU),
+             share: qU,
+             next: pU.slice(1, 1 + Ot).filter((UU => UU.count / KU >= Ft)).map((UU => ({
+               square: wU(UU),
+               share: UU.count / KU
```

#### 1277. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15247` → after: `L15247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15247) · [Before (L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15247)

```diff
-               gameCategory: HO.gameCategoryId,
+               gameCategory: OU.gameCategoryId,
```

#### 1278. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15251-L15267` → after: `L15251-L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15251-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15251-L15267) · [Before (L15251-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15251-L15267)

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
+             score: (qU - nt) * FU
+           }
+         }
+         const Ht = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           Dt = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function Rt(UU, jU) {
+           var eU, nU, FU, OU;
+           if (! function(UU) {
+               var jU, eU, nU, FU;
+               const OU = UU.worldCode;
+               return [...(null !== (jU = null === OU || void 0 === OU ? void 0 : OU.functions) && void 0 !== jU ? jU : []).map((UU => UU.name)), ...(null !== (eU = null === OU || void 0 === OU ? void 0 : OU.constants) && void 0 !== eU ? eU : []).map((UU => UU.name)), ...(null !== … [truncated]
+             }(UU)) return null;
+           const pU = UU.heatmaps.some((UU => UU.players.totalCount > 0 || UU.events.some((UU => UU.heatmap.totalCount > 0)))),
+             KU = UU.missing.some((UU => df.test(UU)));
+           if ((null !== (eU = null === (nU = UU.flow) || void 0 === nU ? void 0 : nU.edges.length) && void 0 !== eU ? eU : 0) > 0 || jU.progressions.length > 0 || pU || KU) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1279. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15270)

```diff
-             line: Hg(OO.worldCode, kO),
+             line: wA(UU.worldCode, TU),
```

#### 1280. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15275-L15288` → after: `L15275-L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15275-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15275-L15288) · [Before (L15275-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15275-L15288)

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
+         function Lt(UU) {
+           var jU, eU, nU, FU;
+           const OU = hl(UU),
+             pU = null !== (jU = null === (eU = UU.stats) || void 0 === eU ? void 0 : eU.rankingWindow.uniquePlayers) && void 0 !== jU ? jU : 0,
+             KU = pU >= Mf && pU < bf,
+             TU = KU ? Mf : bf,
+             wU = function(UU, jU) {
+               return UU.flatMap((UU => {
+                 const eU = Jt(UU, jU);
+                 if (null === eU) return [];
+                 const nU = UU.later.map((UU => Jt(UU, jU))).filter((UU => null !== UU && UU.lost >= eU.lost * Kt)).sort(((UU, jU) => jU.lost - UU.lost))[0];
+                 return [void 0 === nU ? eU : {
+                   ...eU,
+                   next: nU
```

#### 1281. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15290-L15295` → after: `L15290-L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15290-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15290-L15295) · [Before (L15290-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15290-L15295)

```diff
-               })).sort(((OO, DO) => DO.score - OO.score)).slice(0, Dw)
-             }([...Iw(OO, HO, kO), ...kw(OO, kO)], kO),
-             QO = null !== (TO = uO ? function(OO, DO, MO) {
-               var TO, SO;
-               const HO = Ug(null !== (TO = null === (SO = OO.playerTotals) || void 0 === SO ? void 0 : SO.playerTotals) && void 0 !== TO ? TO : {}, DO)[0];
-               if (void 0 === HO) return null;
+               })).sort(((UU, jU) => jU.score - UU.score)).slice(0, pt)
+             }([...ut(UU, OU, TU), ...lt(UU, TU)], TU),
+             qU = null !== (nU = KU ? function(UU, jU, eU) {
+               var nU, FU;
+               const OU = XA(null !== (nU = null === (FU = UU.playerTotals) || void 0 === FU ? void 0 : FU.playerTotals) && void 0 !== nU ? nU : {}, jU)[0];
+               if (void 0 === OU) return null;
```

#### 1282. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15297-L15298` → after: `L15297-L15298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15297-L15298) · [Before (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15297-L15298)

```diff
-                 eventType: IO
-               } = HO, uO = HO.values.map((OO => {
+                 eventType: pU
+               } = OU, KU = OU.values.map((UU => {
```

#### 1283. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15300-L15302` → after: `L15300-L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15300-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15300-L15302) · [Before (L15300-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15300-L15302)

```diff
-                   value: DO,
-                   players: MO
-                 } = OO;
+                   value: jU,
+                   players: eU
+                 } = UU;
```

#### 1284. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15304-L15305` → after: `L15304-L15305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15304-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15304-L15305) · [Before (L15304-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15304-L15305)

```diff
-                   name: Sw(IO, DO),
-                   players: MO
+                   name: wt(pU, jU),
+                   players: eU
```

#### 1285. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15307-L15309` → after: `L15307-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15307-L15309) · [Before (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15307-L15309)

```diff
-               })), kO = {
-                 gameCategory: HO.gameCategory,
-                 eventType: IO,
+               })), TU = {
+                 gameCategory: OU.gameCategory,
+                 eventType: pU,
```

#### 1286. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15311-L15313` → after: `L15311-L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15311-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15311-L15313) · [Before (L15311-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15311-L15313)

```diff
-               }, aO = Qw(IO, "number", uO, DO, MO, kO), QO = HO.steps.filter((OO => OO.from.players >= Tw && 1 - OO.share > vp)).sort(((OO, DO) => OO.share - DO.share || DO.lost - OO.lost))[0];
-               return "ladder" !== (null === aO || void 0 === aO ? void 0 : aO.kind) || void 0 === QO ? aO : {
-                 ...aO,
+               }, wU = Wt(pU, "number", KU, jU, eU, TU), qU = OU.steps.filter((UU => UU.from.players >= Tt && 1 - UU.share > Ut)).sort(((UU, jU) => UU.share - jU.share || jU.lost - UU.lost))[0];
+               return "ladder" !== (null === wU || void 0 === wU ? void 0 : wU.kind) || void 0 === qU ? wU : {
+                 ...wU,
```

#### 1287. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15315-L15319` → after: `L15315-L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15315-L15319) · [Before (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15315-L15319)

```diff
-                   from: Sw(IO, QO.from.value),
-                   to: Sw(IO, QO.to.value),
-                   fromPlayers: QO.from.players,
-                   reached: QO.reached,
-                   isOrLater: QO.reached > QO.to.players
+                   from: wt(pU, qU.from.value),
+                   to: wt(pU, qU.to.value),
+                   fromPlayers: qU.from.players,
+                   reached: qU.reached,
+                   isOrLater: qU.reached > qU.to.players
```

#### 1288. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15322-L15328` → after: `L15322-L15328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15322-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15322-L15328) · [Before (L15322-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15322-L15328)

```diff
-             }(OO, kO, IO) : null) && void 0 !== TO ? TO : 0 === aO.length ? function(OO, DO, MO) {
-               var TO, SO;
-               let HO = null;
-               return Uk(null !== (TO = null === (SO = OO.playerTotals) || void 0 === SO ? void 0 : SO.playerTotals) && void 0 !== TO ? TO : {}, ((OO, TO, SO) => {
-                 if (!tp.test(TO)) return;
-                 const IO = Qw(TO, "players", Object.entries(SO).map((OO => {
-                   let [DO, MO] = OO;
+             }(UU, TU, pU) : null) && void 0 !== nU ? nU : 0 === wU.length ? function(UU, jU, eU) {
+               var nU, FU;
+               let OU = null;
+               return XT(null !== (nU = null === (FU = UU.playerTotals) || void 0 === FU ? void 0 : FU.playerTotals) && void 0 !== nU ? nU : {}, ((UU, nU, FU) => {
+                 if (!Pf.test(nU)) return;
+                 const pU = Wt(nU, "players", Object.entries(FU).map((UU => {
+                   let [jU, eU] = UU;
```

#### 1289. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15330-L15331` → after: `L15330-L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15330-L15331) · [Before (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15330-L15331)

```diff
-                     name: DO,
-                     players: MO
+                     name: jU,
+                     players: eU
```

#### 1290. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15333-L15335` → after: `L15333-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15333-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15333-L15335) · [Before (L15333-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15333-L15335)

```diff
-                 })).sort(((OO, DO) => DO.players - OO.players)), DO, MO, {
-                   gameCategory: OO,
-                   eventType: TO,
+                 })).sort(((UU, jU) => jU.players - UU.players)), jU, eU, {
+                   gameCategory: UU,
+                   eventType: nU,
```

#### 1291. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15338-L15350` → after: `L15338-L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15338-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15338-L15350) · [Before (L15338-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15338-L15350)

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
+                 "ladder" === (null === pU || void 0 === pU ? void 0 : pU.kind) && (null === OU || pU.values[0].players > OU.values[0].players) && (OU = pU)
+               })), OU
+             }(UU, TU, pU) : null,
+             uU = null === qU ? wU : [qU],
+             AU = zt(UU, OU, TU),
+             lU = null !== (FU = function(UU, jU) {
+               var eU, nU;
+               const FU = null !== (eU = null === (nU = UU.stats) || void 0 === nU ? void 0 : nU.rankingWindow.uniquePlayers) && void 0 !== eU ? eU : 0;
+               if (FU < jU) return null;
+               let OU = null;
+               for (const pU of UU.heatmaps)
+                 for (const eU of pU.events) {
+                   if (!mq(eU.eventType) || null !== (0, ST.e)(eU.eventType, eU.eventValue, UU.worldCode)) continue;
```

#### 1292. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15352-L15355` → after: `L15352-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15352-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15352-L15355) · [Before (L15352-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15352-L15355)

```diff
-                     areas: TO,
-                     total: SO
-                   } = mz(MO.heatmap), uO = TO[0];
-                   void 0 === uO || SO < DO || uO.count / SO < Gp || null !== HO && uO.count <= HO.count || (HO = {
+                     areas: nU,
+                     total: FU
+                   } = Ml(eU.heatmap), KU = nU[0];
+                   void 0 === KU || FU < jU || KU.count / FU < nt || null !== OU && KU.count <= OU.count || (OU = {
```

#### 1293. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15357)

```diff
-                     category: IO.gameCategoryId,
+                     category: pU.gameCategoryId,
```

#### 1294. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15359-L15361` → after: `L15359-L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15359-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15359-L15361) · [Before (L15359-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15359-L15361)

```diff
-                       x: uO.x,
-                       z: uO.z,
-                       y: uO.busiestY
+                       x: KU.x,
+                       z: KU.z,
+                       y: KU.busiestY
```

#### 1295. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15363-L15366` → after: `L15363-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15363-L15366) · [Before (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15363-L15366)

```diff
-                     count: uO.count,
-                     total: SO,
-                     death: "" === MO.eventValue ? null : `${MO.eventType}: ${MO.eventValue}`,
-                     selection: gw(IO, MO)
+                     count: KU.count,
+                     total: FU,
+                     death: "" === eU.eventValue ? null : `${eU.eventType}: ${eU.eventValue}`,
+                     selection: ft(pU, eU)
```

#### 1296. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15369-L15371` → after: `L15369-L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15369-L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15369-L15371) · [Before (L15369-L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15369-L15371)

```diff
-               return null === HO ? null : {
-                 ...HO,
-                 score: (HO.count / HO.total - Gp) * SO
+               return null === OU ? null : {
+                 ...OU,
+                 score: (OU.count / OU.total - nt) * FU
```

#### 1297. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15373-L15384` → after: `L15373-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15373-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15373-L15384) · [Before (L15373-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15373-L15384)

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
+             }(UU, TU)) && void 0 !== FU ? FU : tt(UU, TU),
+             JU = null !== AU && (0 === uU.length || AU.score > uU[0].score) ? [AU, ...uU] : uU,
+             WU = (null === lU ? JU : [...JU, lU]).map((UU => KU ? {
+               ...UU,
+               fewPlayers: pU
+             } : UU)),
+             aU = Rt(UU, OU);
+           return null === aU ? WU : [...WU, aU]
+         }
+ 
+         function St(UU) {
+           return ` ${UU.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const ct=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Nt(UU,jU){const eU=St(jU);switch(UU.kind){case"step":{const jU=function(UU){var jU,eU;return null!==(jU … [truncated]
```

#### 1298. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15386) · [Before (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15386)

```diff
-             DO[1]
+             jU[1]
```

#### 1299. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15389) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15389)

```diff
-             DO[2]
+             jU[2]
```

#### 1300. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15391` → after: `L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15391) · [Before (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15391)

```diff
-           `]}(OO).some((OO=>function(OO,DO){const MO=pw(DO).trim();return""!==MO&&OO.includes(`
+           `]}(UU).some((UU=>function(UU,jU){const eU=St(jU).trim();return""!==eU&&UU.includes(`
```

#### 1301. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15393` → after: `L15393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15393) · [Before (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15393)

```diff
-             MO
+             eU
```

#### 1302. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15395) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15395)

```diff
-           `)}(MO,OO)));return TO(OO.to)||TO(OO.from)&&null!==DO&&MO.includes(`
+           `)}(eU,UU)));return nU(UU.to)||nU(UU.from)&&null!==jU&&eU.includes(`
```

#### 1303. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15397` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15397) · [Before (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15397)

```diff
-             DO
+             jU
```

#### 1304. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15399)

```diff
-           `)}case"deaths":case"place":{const{square:MO}=OO;return function(OO){return[...OO.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((OO=>({x:Number(OO[1]),z:Number(OO[2])})))}(DO).some((OO=>function(OO,DO){return OO.x>=DO.x&&OO.x<DO.x+rz&&OO.z>=D … [truncated]
+           `)}case"deaths":case"place":{const{square:eU}=UU;return function(UU){return[...UU.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((UU=>({x:Number(UU[1]),z:Number(UU[2])})))}(jU).some((UU=>function(UU,jU){return UU.x>=jU.x&&UU.x<jU.x+ml&&UU.z>=j … [truncated]
```

#### 1305. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15401)

```diff
-             TO
+             nU
```

#### 1306. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15405` → after: `L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15405) · [Before (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15405)

```diff
-             TO
+             nU
```

#### 1307. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15409` → after: `L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15409) · [Before (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15409)

```diff
-             TO
+             nU
```

#### 1308. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15413` → after: `L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15413) · [Before (L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15413)

```diff
-             TO
+             nU
```

#### 1309. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15417` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15417) · [Before (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15417)

```diff
-             OO
+             UU
```

#### 1310. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15419` → after: `L15419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15419) · [Before (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15419)

```diff
-           `)))}}}function Zw(OO,DO,MO){if("young"===MO){var TO;const MO=[OO.reduce(((OO,DO)=>"unseen"!==DO.kind&&(null===OO||DO.score>OO.score)?DO:OO),null),null!==(TO=OO.find((OO=>"unseen"===OO.kind)))&&void 0!==TO?TO:null].find((OO=>null!==OO&&!Cw(OO,DO)));return void 0===MO||n … [truncated]
+           `)))}}}function Xt(UU,jU,eU){if("young"===eU){var nU;const eU=[UU.reduce(((UU,jU)=>"unseen"!==jU.kind&&(null===UU||jU.score>UU.score)?jU:UU),null),null!==(nU=UU.find((UU=>"unseen"===UU.kind)))&&void 0!==nU?nU:null].find((UU=>null!==UU&&!Nt(UU,jU)));return void 0===eU||n … [truncated]
```

#### 1311. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15421)

```diff
-             OO
+             UU
```

#### 1312. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15424)

```diff
-             TO[2]
+             nU[2]
```

#### 1313. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15428)

```diff
-             OO
+             UU
```

#### 1314. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15431)

```diff
-             DO
+             jU
```

#### 1315. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15435)

```diff
-             OO.x
+             UU.x
```

#### 1316. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15438) · [Before (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15438)

```diff
-             OO.x + MO
+             UU.x + eU
```

#### 1317. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15440)

```diff
-             OO.z
+             UU.z
```

#### 1318. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15443` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15443) · [Before (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15443)

```diff
-             OO.z + MO
+             UU.z + eU
```

#### 1319. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15446` → after: `L15446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15446) · [Before (L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15446)

```diff
-             DO ? ` (height y ${OO.y})` : ""
+             jU ? ` (height y ${UU.y})` : ""
```

#### 1320. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15450)

```diff
-             OO.x + DO
+             UU.x + jU
```

#### 1321. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15452` → after: `L15452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15452) · [Before (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15452)

```diff
-             OO.z + DO
+             UU.z + jU
```

#### 1322. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15456) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15456)

```diff
-             DO("deaths")
+             jU("deaths")
```

#### 1323. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15458` → after: `L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15458) · [Before (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15458)

```diff
-           `];const MO=OO.indexOf(": "),TO=-1===MO?null:function(OO){const DO=OO.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((OO=>""!==OO));return DO.length>0&&DO.length<=3&&DO.every((OO=>/^[A-Za-z]+$/.test(OO)&&!/^[a-z]{3,}ed$/i.test(OO)&&!Rw.test(OO.toLowerCase()) … [truncated]
+           `];const eU=UU.indexOf(": "),nU=-1===eU?null:function(UU){const jU=UU.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((UU=>""!==UU));return jU.length>0&&jU.length<=3&&jU.every((UU=>/^[A-Za-z]+$/.test(UU)&&!/^[a-z]{3,}ed$/i.test(UU)&&!rt.test(UU.toLowerCase()) … [truncated]
```

#### 1324. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15460)

```diff
-             DO("deaths logged as")
+             jU("deaths logged as")
```

#### 1325. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15464)

```diff
-             TO
+             nU
```

#### 1326. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15467` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15467) · [Before (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15467)

```diff
-             DO("deaths")
+             jU("deaths")
```

#### 1327. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15471` → after: `L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15471) · [Before (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15471)

```diff
-             OO.to
+             UU.to
```

#### 1328. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15474` → after: `L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15474) · [Before (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15474)

```diff
-             MO("or later")
+             eU("or later")
```

#### 1329. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15478` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15478) · [Before (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15478)

```diff
-             (0, tH.d)(OO.group)
+             (0, xO.c)(UU.group)
```

#### 1330. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15480` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15480) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15480)

```diff
-             OO.from
+             UU.from
```

#### 1331. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15483) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15483)

```diff
-             OO.to
+             UU.to
```

#### 1332. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15487` → after: `L15487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15487) · [Before (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15487)

```diff
-             (0, tH.k)(OO.lost)
+             (0, xO.j)(UU.lost)
```

#### 1333. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15490` → after: `L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15490) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15490)

```diff
-             MO("of the")
+             eU("of the")
```

#### 1334. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15493)

```diff
-             (0, tH.k)(OO.fromPlayers)
+             (0, xO.j)(UU.fromPlayers)
```

#### 1335. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15496)

```diff
-             MO("players who reached")
+             eU("players who reached")
```

#### 1336. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15499)

```diff
-             OO.from
+             UU.from
```

#### 1337. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15502)

```diff
-             MO("didn't reach")
+             eU("didn't reach")
```

#### 1338. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15505) · [Before (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15505)

```diff
-             SO
+             FU
```

#### 1339. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15507)

```diff
-             kO
+             TU
```

#### 1340. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15510)

```diff
-             HO
+             OU
```

#### 1341. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15513` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15513) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15513)

```diff
-             MO("in 100 players who get to")
+             eU("in 100 players who get to")
```

#### 1342. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15516` → after: `L15516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15516) · [Before (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15516)

```diff
-             OO.from
+             UU.from
```

#### 1343. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15519` → after: `L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15519) · [Before (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15519)

```diff
-             MO("don't get to")
+             eU("don't get to")
```

#### 1344. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15522` → after: `L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15522) · [Before (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15522)

```diff
-             SO
+             FU
```

#### 1345. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15526` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15526) · [Before (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15526)

```diff
-             HO
+             OU
```

#### 1346. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15529)

```diff
-             MO("of every 100 players who reach")
+             eU("of every 100 players who reach")
```

#### 1347. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15532` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15532) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15532)

```diff
-             OO.from
+             UU.from
```

#### 1348. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15534)

```diff
-             (0, tH.k)(OO.fromPlayers)
+             (0, xO.j)(UU.fromPlayers)
```

#### 1349. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15536` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15536) · [Before (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15536)

```diff
-             MO("don't reach")
+             eU("don't reach")
```

#### 1350. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15539)

```diff
-             SO
+             FU
```

#### 1351. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15541) · [Before (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15541)

```diff
-             (0, tH.k)(OO.fromPlayers - OO.lost)
+             (0, xO.j)(UU.fromPlayers - UU.lost)
```

#### 1352. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15543)

```diff
-             kO
+             TU
```

#### 1353. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15547)

```diff
-             HO
+             OU
```

#### 1354. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15550)

```diff
-             MO("of every 100 players who reach")
+             eU("of every 100 players who reach")
```

#### 1355. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15553` → after: `L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15553) · [Before (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15553)

```diff
-             OO.from
+             UU.from
```

#### 1356. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15556` → after: `L15556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15556) · [Before (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15556)

```diff
-             MO("don't reach")
+             eU("don't reach")
```

#### 1357. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15559)

```diff
-             SO
+             FU
```

#### 1358. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15561)

```diff
-               (0, tH.k)(OO.lost)
+               (0, xO.j)(UU.lost)
```

#### 1359. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15564)

```diff
-               MO("of")
+               eU("of")
```

#### 1360. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15567)

```diff
-               (0, tH.k)(OO.fromPlayers)
+               (0, xO.j)(UU.fromPlayers)
```

#### 1361. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15569` → after: `L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15569) · [Before (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15569)

```diff
-               kO
+               TU
```

#### 1362. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15572) · [Before (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15572)

```diff
-             MO("in")
+             eU("in")
```

#### 1363. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15575` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15575) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15575)

```diff
-             OO.category
+             UU.category
```

#### 1364. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15579` → after: `L15579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15579) · [Before (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15579)

```diff
-             (0, tH.k)(OO.count)
+             (0, xO.j)(UU.count)
```

#### 1365. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15582)

```diff
-             MO("of")
+             eU("of")
```

#### 1366. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15585) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15585)

```diff
-             (0, tH.k)(OO.total)
+             (0, xO.j)(UU.total)
```

#### 1367. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15587)

```diff
-           `:null,IO=Kw(OO.count,OO.total),uO=jw(OO.death,MO);return DO?{label:2*OO.count>OO.total?MO("Most deaths"):MO("Many deaths"),parts:[null!==HO&&void 0!==HO?HO:`
+           `:null,pU=ot(UU.count,UU.total),KU=Yt(UU.death,eU);return jU?{label:2*UU.count>UU.total?eU("Most deaths"):eU("Many deaths"),parts:[null!==OU&&void 0!==OU?OU:`
```

#### 1368. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15589` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15589) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15589)

```diff
-             IO
+             pU
```

#### 1369. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15592)

```diff
-             MO("in 100")
+             eU("in 100")
```

#### 1370. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15596)

```diff
-             MO("happen near")
+             eU("happen near")
```

#### 1371. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15599)

```diff
-             Aw(OO.square)
+             Zt(UU.square)
```

#### 1372. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15602)

```diff
-             SO
+             FU
```

#### 1373. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15606)

```diff
-             MO("Death hotspot")
+             eU("Death hotspot")
```

#### 1374. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15609) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15609)

```diff
-             SO
+             FU
```

#### 1375. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15611` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15611) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15611)

```diff
-           `,parts:[null!==HO&&void 0!==HO?HO:`
+           `,parts:[null!==OU&&void 0!==OU?OU:`
```

#### 1376. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15613` → after: `L15613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15613) · [Before (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15613)

```diff
-             IO
+             pU
```

#### 1377. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15616` → after: `L15616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15616) · [Before (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15616)

```diff
-             MO("of every 100")
+             eU("of every 100")
```

#### 1378. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15620` → after: `L15620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15620) · [Before (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15620)

```diff
-             SO
+             FU
```

#### 1379. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15623` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15623) · [Before (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15623)

```diff
-             MO("in the past week happened at")
+             eU("in the past week happened at")
```

#### 1380. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15626` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15626) · [Before (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15626)

```diff
-             sw(OO.square)
+             Bt(UU.square)
```

#### 1381. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15630)

```diff
-             MO("in")
+             eU("in")
```

#### 1382. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15633` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15633) · [Before (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15633)

```diff
-             OO.category
+             UU.category
```

#### 1383. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15637` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15637) · [Before (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15637)

```diff
-             MO("near")
+             eU("near")
```

#### 1384. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15640)

```diff
-             Aw(OO.square)
+             Zt(UU.square)
```

#### 1385. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15643)

```diff
-             TO
+             nU
```

#### 1386. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15645) · [Before (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15645)

```diff
-             SO
+             FU
```

#### 1387. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15648` → after: `L15648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15648) · [Before (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15648)

```diff
-             MO("in 100 minutes of play")
+             eU("in 100 minutes of play")
```

#### 1388. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15652` → after: `L15652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15652) · [Before (L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15652)

```diff
-             sw(DO, !1)
+             Bt(jU, !1)
```

#### 1389. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15654)

```diff
-               Kw(TO, 1)
+               ot(nU, 1)
```

#### 1390. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15657) · [Before (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15657)

```diff
-               MO("of 100")
+               eU("of 100")
```

#### 1391. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15660` → after: `L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15660) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15660)

```diff
-             MO("Busiest place")
+             eU("Busiest place")
```

#### 1392. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15663)

```diff
-             TO
+             nU
```

#### 1393. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15667)

```diff
-             sw(OO.square)
+             Bt(UU.square)
```

#### 1394. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15669)

```diff
-             MO("with")
+             eU("with")
```

#### 1395. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15672)

```diff
-             SO
+             FU
```

#### 1396. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15675` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15675) · [Before (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15675)

```diff
-             MO("of every 100 minutes played")
+             eU("of every 100 minutes played")
```

#### 1397. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15678` → after: `L15678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15678) · [Before (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15678)

```diff
-             0 === HO.length ? "" : `; ${MO("next busiest")}: ${HO.join(", ")}`
+             0 === OU.length ? "" : `; ${eU("next busiest")}: ${OU.join(", ")}`
```

#### 1398. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15682)

```diff
-             TO
+             nU
```

#### 1399. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15684)

```diff
-             (0, tH.k)(SO)
+             (0, xO.j)(FU)
```

#### 1400. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15687)

```diff
-             0 === DO ? ` ${MO("players")}` : ""
+             0 === jU ? ` ${eU("players")}` : ""
```

#### 1401. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15691)

```diff
-             MO("Players per")
+             eU("Players per")
```

#### 1402. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15694)

```diff
-             OO.eventType
+             UU.eventType
```

#### 1403. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15697)

```diff
-             MO("event")
+             eU("event")
```

#### 1404. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15701` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15701) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15701)

```diff
-             MO("Players at each")
+             eU("Players at each")
```

#### 1405. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15704)

```diff
-             OO.eventType
+             UU.eventType
```

#### 1406. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15707) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15707)

```diff
-             Uw(HO.from, HO.to)
+             Et(OU.from, OU.to)
```

#### 1407. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15710` → after: `L15710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15710) · [Before (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15710)

```diff
-             HO.isOrLater ? ` ${MO("or later")}` : ""
+             OU.isOrLater ? ` ${eU("or later")}` : ""
```

#### 1408. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15713` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15713) · [Before (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15713)

```diff
-             MO("loses the most")
+             eU("loses the most")
```

#### 1409. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15715) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15715)

```diff
-             (0, tH.k)(HO.fromPlayers)
+             (0, xO.j)(OU.fromPlayers)
```

#### 1410. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15718) · [Before (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15718)

```diff
-             (0, tH.k)(HO.reached)
+             (0, xO.j)(OU.reached)
```

#### 1411. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15721` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15721) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15721)

```diff
-             MO("players")
+             eU("players")
```

#### 1412. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15725)

```diff
-             SO
+             FU
```

#### 1413. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15727` → after: `L15727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15727) · [Before (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15727)

```diff
-             DO.join(", ")
+             jU.join(", ")
```

#### 1414. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15730) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15730)

```diff
-             OO.hasMore ? ", \u2026" : ""
+             UU.hasMore ? ", \u2026" : ""
```

#### 1415. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15733` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15733) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15733)

```diff
-             IO
+             pU
```

#### 1416. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15737)

```diff
-             SO
+             FU
```

#### 1417. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15740)

```diff
-             MO("This line, first inside")
+             eU("This line, first inside")
```

#### 1418. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15743)

```diff
-             MO("would log it")
+             eU("would log it")
```

#### 1419. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15746)

```diff
-             MO("between minute")
+             eU("between minute")
```

#### 1420. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15749) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15749)

```diff
-             OO.minute - 1
+             UU.minute - 1
```

#### 1421. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15752` → after: `L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15752) · [Before (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15752)

```diff
-             MO("and")
+             eU("and")
```

#### 1422. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15755)

```diff
-             OO.minute
+             UU.minute
```

#### 1423. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15759) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15759)

```diff
-             MO("Minute")
+             eU("Minute")
```

#### 1424. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15762)

```diff
-             OO.minute
+             UU.minute
```

#### 1425. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15766) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15766)

```diff
-             OO.ended
+             UU.ended
```

#### 1426. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15769) · [Before (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15769)

```diff
-             MO("in 100 plays end")
+             eU("in 100 plays end")
```

#### 1427. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15772)

```diff
-             TO
+             nU
```

#### 1428. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15774) · [Before (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15774)

```diff
-             MO("most games")
+             eU("most games")
```

#### 1429. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15776` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15776) · [Before (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15776)

```diff
-             OO.typicalEnded
+             UU.typicalEnded
```

#### 1430. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15779) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15779)

```diff
-             OO.ended
+             UU.ended
```

#### 1431. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15782` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15782) · [Before (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15782)

```diff
-             MO("of every 100 sessions end")
+             eU("of every 100 sessions end")
```

#### 1432. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15785` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15785) · [Before (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15785)

```diff
-             TO
+             nU
```

#### 1433. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15788` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15788) · [Before (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15788)

```diff
-             MO("in a typical Bloxd game")
+             eU("in a typical Bloxd game")
```

#### 1434. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15790` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15790) · [Before (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15790)

```diff
-             OO.typicalEnded
+             UU.typicalEnded
```

#### 1435. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15793) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15793)

```diff
-             MO("do")
+             eU("do")
```

#### 1436. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15797) · [Before (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15797)

```diff
-             MO("Only")
+             eU("Only")
```

#### 1437. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15800` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15800) · [Before (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15800)

```diff
-             (0, tH.k)(OO.fewPlayers)
+             (0, xO.j)(UU.fewPlayers)
```

#### 1438. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15803` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15803) · [Before (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15803)

```diff
-             MO("players this week, so this is a hint.")
+             eU("players this week, so this is a hint.")
```

#### 1439. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15807` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15807) · [Before (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15807)

```diff
-             MO("Only")
+             eU("Only")
```

#### 1440. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15810` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15810) · [Before (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15810)

```diff
-             (0, tH.k)(OO.fewPlayers)
+             (0, xO.j)(UU.fewPlayers)
```

#### 1441. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15813` → after: `L15813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15813) · [Before (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15813)

```diff
-             MO("players this week, so this is a hint:")
+             eU("players this week, so this is a hint:")
```

#### 1442. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15817)

```diff
-             IO
+             pU
```

#### 1443. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15820)

```diff
-             SO
+             FU
```

#### 1444. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15822` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15822) · [Before (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15822)

```diff
-           `,...HO]:[IO,...TO.parts]}}function iw(OO,DO){var MO,TO;const SO=null!==(MO=null===(TO=OO.stats)||void 0===TO?void 0:TO.rankingWindow.uniquePlayers)&&void 0!==MO?MO:0;return OO.heatmaps.flatMap((MO=>MO.events.flatMap((TO=>{if(!rQ(TO.eventType)||null!==(0,Ck.j)(TO.eventT … [truncated]
+           `,...OU]:[pU,...nU.parts]}}function ht(UU,jU){var eU,nU;const FU=null!==(eU=null===(nU=UU.stats)||void 0===nU?void 0:nU.rankingWindow.uniquePlayers)&&void 0!==eU?eU:0;return UU.heatmaps.flatMap((eU=>eU.events.flatMap((nU=>{if(!mq(nU.eventType)||null!==(0,ST.e)(nU.eventT … [truncated]
```

#### 1445. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15824) · [Before (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15824)

```diff
-             TO.eventType
+             nU.eventType
```

#### 1446. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15826)

```diff
-             TO.eventValue
+             nU.eventValue
```

#### 1447. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15828` → after: `L15828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15828) · [Before (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15828)

```diff
-           `,selection:gw(MO,TO),score:(uO.count/IO-Gp)*SO}]}))))}function Yw(OO){var DO,MO;if((null!==(DO=null===(MO=OO.stats)||void 0===MO?void 0:MO.rankingWindow.uniquePlayers)&&void 0!==DO?DO:0)<Jp)return[];const TO=Lw(OO,Wz(OO),Jp),SO=zw(OO,Jp);return[...null===TO?[]:[TO],... … [truncated]
+           `,selection:ft(eU,nU),score:(KU.count/pU-nt)*FU}]}))))}function Vt(UU){var jU,eU;if((null!==(jU=null===(eU=UU.stats)||void 0===eU?void 0:eU.rankingWindow.uniquePlayers)&&void 0!==jU?jU:0)<bf)return[];const nU=zt(UU,hl(UU),bf),FU=tt(UU,bf);return[...null===nU?[]:[nU],... … [truncated]
```

#### 1448. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15830)

```diff
-             DO[MO - 1]
+             jU[eU - 1]
```

#### 1449. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15833` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15833) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15833)

```diff
-             OO
+             UU
```

#### 1450. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15835` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15835) · [Before (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15835)

```diff
-           `])).some((OO=>Nw.test(OO)))&&!DO.some((OO=>lw.test(OO)))}(Zk(OO.to))&&OO.players>=fw&&OO.players>=OO.fromPlayers*Ww));if(1!==SO.length)return null;const[HO]=SO;return{step:DO.from,fromPlayers:HO.fromPlayers,event:Zk(HO.to),players:HO.players}}function hw(OO){return OO. … [truncated]
+           `])).some((UU=>gt.test(UU)))&&!jU.some((UU=>Qt.test(UU)))}(cT(UU.to))&&UU.players>=it&&UU.players>=UU.fromPlayers*yt));if(1!==FU.length)return null;const[OU]=FU;return{step:jU.from,fromPlayers:OU.fromPlayers,event:cT(OU.to),players:OU.players}}function kt(UU){return UU. … [truncated]
```

#### 1451. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15837-L15838` → after: `L15837-L15838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15837-L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15837-L15838) · [Before (L15837-L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15837-L15838)

```diff
-             IO.params[SO]
-           })`;return Dg(HO,IO.callback,IO.params[DO],MO,uO,TO)}}function OC(OO){return DO=>{const MO=Hg(DO,[]);return null!==MO&&OO.test(MO.code)?MO:null}}const DC=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),MC=new Set(["e … [truncated]
+             pU.params[FU]
+           })`;return OA(OU,pU.callback,pU.params[jU],eU,KU,nU)}}function OH(UU){return jU=>{const eU=wA(jU,[]);return null!==eU&&UU.test(eU.code)?eU:null}}const pH=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),KH=new Set(["e … [truncated]
```

#### 1452. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15840` → after: `L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15840) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15840)

```diff
-             DO("and")
+             jU("and")
```

#### 1453. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15844` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15844) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15844)

```diff
-             OO
+             UU
```

#### 1454. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15847)

```diff
-             DO
+             jU
```

#### 1455. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15849` → after: `L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15849) · [Before (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15849)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function AC(OO,DO){return OO.filter((OO=>OO.fromPlayers>=Math.max(XC,DO*pC)&&1-OO.reached/OO.fromPlayers>xC)).sort(((OO,DO)=>OO.reached/OO.fromPlayers-DO.reached/DO.fromPlayers||DO.fromPlayers-DO.reached-(OO.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function BH(UU,jU){return UU.filter((UU=>UU.fromPlayers>=Math.max(RH,jU*LH)&&1-UU.reached/UU.fromPlayers>DH)).sort(((UU,jU)=>UU.reached/UU.fromPlayers-jU.reached/jU.fromPlayers||jU.fromPlayers-jU.reached-(UU.fro … [truncated]
```

#### 1456. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15851` → after: `L15851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15851) · [Before (L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15851)

```diff
-             kO.from.split(" / ").slice(0, -1).join(" / ")
+             TU.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1457. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15853` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15853) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15853)

```diff
-             OO.type
+             UU.type
```

#### 1458. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15855` → after: `L15855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15855) · [Before (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15855)

```diff
-           `,TO=null!==(IO=HO.get(MO))&&void 0!==IO?IO:{steps:[],firstPlayers:0,lastFrom:kO.from,lastNumber:-1/0};TO.steps.push({from:UC(kO.from),to:UC(kO.to),fromPlayers:kO.fromPlayers,reached:kO.players,isEnd:!1}),TO.firstPlayers=Math.max(TO.firstPlayers,kO.fromPlayers),DO.to>TO … [truncated]
+           `,nU=null!==(pU=OU.get(eU))&&void 0!==pU?pU:{steps:[],firstPlayers:0,lastFrom:TU.from,lastNumber:-1/0};nU.steps.push({from:oH(TU.from),to:oH(TU.to),fromPlayers:TU.fromPlayers,reached:TU.players,isEnd:!1}),nU.firstPlayers=Math.max(nU.firstPlayers,TU.fromPlayers),jU.to>nU … [truncated]
```

#### 1459. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15857) · [Before (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15857)

```diff
-             DO.type
+             jU.type
```

#### 1460. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15860` → after: `L15860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15860) · [Before (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15860)

```diff
-             DO.value
+             jU.value
```

#### 1461. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15862-L15863` → after: `L15862-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15862-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15862-L15863) · [Before (L15862-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15862-L15863)

```diff
-           `)})),MO=void 0===OO?kO.steps:[...kO.steps,{from:UC(OO.from),to:UC(OO.to),fromPlayers:OO.fromPlayers,reached:OO.players,isEnd:!0}];MO.length>=PC&&kO.firstPlayers>=DO&&(null===uO||kO.firstPlayers>uO.firstPlayers)&&(uO={steps:MO,firstPlayers:kO.firstPlayers})}return uO}(O … [truncated]
-             DO.toLocaleString("en-US")
+           `)})),eU=void 0===UU?TU.steps:[...TU.steps,{from:oH(UU.from),to:oH(UU.to),fromPlayers:UU.fromPlayers,reached:UU.players,isEnd:!0}];eU.length>=HH&&TU.firstPlayers>=jU&&(null===KU||TU.firstPlayers>KU.firstPlayers)&&(KU={steps:eU,firstPlayers:TU.firstPlayers})}return KU}(U … [truncated]
+             jU.toLocaleString("en-US")
```

#### 1462. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15865` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15865) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15865)

```diff
-             DO
+             jU
```

#### 1463. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15868` → after: `L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15868) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15868)

```diff
-             MO(OO.fromPlayers)
+             eU(UU.fromPlayers)
```

#### 1464. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15871-L15872` → after: `L15871-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15871-L15872) · [Before (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15871-L15872)

```diff
-             MO(OO.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,oH.d)(DO,TO,(0,oH.k)("\\d,.")).length>0}(OO,MO))).slice(0,"young"===TO?0:QE(TO)?ZC:CC)}function fC(OO,DO,MO,TO){const SO=QE(MO),HO=DO[0]===OO.steps[0],IO=TO(HO?"Hardest steps":"Next hardest steps"),uO="week"===OO.since?TO("past week") … [truncated]
+             eU(UU.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,vO.g)(jU,nU,(0,vO.k)("\\d,.")).length>0}(UU,eU))).slice(0,"young"===nU?0:JJ(nU)?NH:cH)}function yH(UU,jU,eU,nU){const FU=JJ(eU),OU=jU[0]===UU.steps[0],pU=nU(OU?"Hardest steps":"Next hardest steps"),KU="week"===UU.since?nU("past week") … [truncated]
```

#### 1465. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15874)

```diff
-             IO
+             pU
```

#### 1466. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15876` → after: `L15876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15876) · [Before (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15876)

```diff
-             uO
+             KU
```

#### 1467. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15879` → after: `L15879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15879) · [Before (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15879)

```diff
-             TO("get to")
+             nU("get to")
```

#### 1468. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15882) · [Before (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15882)

```diff
-             DO.to
+             jU.to
```

#### 1469. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15886` → after: `L15886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15886) · [Before (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15886)

```diff
-             OO.isFew ? `${(0,tH.k)(HO)} ${TO("of the")} ${(0,tH.k)(DO.fromPlayers)}` : `${IO=HO,uO=DO.fromPlayers,String(IO>0?Math.max(1,Math.round(IO/uO*100)):0)} ${TO("in 100")}`
+             UU.isFew ? `${(0,xO.j)(OU)} ${nU("of the")} ${(0,xO.j)(jU.fromPlayers)}` : `${pU=OU,KU=jU.fromPlayers,String(pU>0?Math.max(1,Math.round(pU/KU*100)):0)} ${nU("in 100")}`
```

#### 1470. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15889` → after: `L15889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15889) · [Before (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15889)

```diff
-             TO("players who get to")
+             nU("players who get to")
```

#### 1471. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15892` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15892) · [Before (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15892)

```diff
-             DO.from
+             jU.from
```

#### 1472. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15895) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15895)

```diff
-             TO("don't")
+             nU("don't")
```

#### 1473. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15898` → after: `L15898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15898) · [Before (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15898)

```diff
-             SO
+             FU
```

#### 1474. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15900` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15900) · [Before (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15900)

```diff
-           `,kO]}}var IO,uO;const aO=OO.isFew?(0,tH.k)(HO):`
+           `,TU]}}var pU,KU;const wU=UU.isFew?(0,xO.j)(OU):`
```

#### 1475. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15902` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15902) · [Before (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15902)

```diff
-             Math.round(HO / DO.fromPlayers * 100)
+             Math.round(OU / jU.fromPlayers * 100)
```

#### 1476. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15905` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15905) · [Before (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15905)

```diff
-             (0, tH.k)(DO.fromPlayers)
+             (0, xO.j)(jU.fromPlayers)
```

#### 1477. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15908)

```diff
-             (0, tH.k)(DO.reached)
+             (0, xO.j)(jU.reached)
```

#### 1478. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15911` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15911) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15911)

```diff
-             TO("players")
+             nU("players")
```

#### 1479. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15913` → after: `L15913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15913) · [Before (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15913)

```diff
-               aO
+               wU
```

#### 1480. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15916-L15917` → after: `L15916-L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15916-L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15916-L15917) · [Before (L15916-L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15916-L15917)

```diff
-               TO("get no further")
-             }) `,kO]}}))}}const NC=10,lC=.25,dC=.9,qC=20,hC=.15,rC=5,cC=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,JC=3,BC=3,mC=2,FC=5,tC=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               nU("get no further")
+             }) `,TU]}}))}}const iH=10,gH=.25,QH=.9,CH=20,mH=.15,kH=5,sH=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,bH=3,MH=3,xH=2,vH=5,PH=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1481. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15919` → after: `L15919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15919) · [Before (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15919)

```diff
-             OO.eventType
+             UU.eventType
```

#### 1482. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15922` → after: `L15922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15922) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15922)

```diff
-             MO
+             eU
```

#### 1483. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15924)

```diff
-           `))})))return null;const DO=Object.fromEntries(OO.values.map((OO=>{let{value:DO,players:MO}=OO;return[DO,MO]}))),MO=Ug({[OO.gameCategory]:{[OO.eventType]:DO}},rC)[0];if(void 0===MO)return null;const TO=MO.steps.filter((OO=>OO.from.players>=rC&&1-OO.share>hC)).sort(((OO, … [truncated]
+           `))})))return null;const jU=Object.fromEntries(UU.values.map((UU=>{let{value:jU,players:eU}=UU;return[jU,eU]}))),eU=XA({[UU.gameCategory]:{[UU.eventType]:jU}},kH)[0];if(void 0===eU)return null;const nU=eU.steps.filter((UU=>UU.from.players>=kH&&1-UU.share>mH)).sort(((UU, … [truncated]
```

#### 1484. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15926)

```diff
-             PO
+             WU
```

#### 1485. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15928) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15928)

```diff
-             xO
+             aU
```

#### 1486. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15930` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15930) · [Before (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15930)

```diff
-           `);var PO,xO;const XO="numbers"===QO.kind?"eventValues":"spot"===QO.kind?"heatmap":"playersPerEvent";return[{name:EO,eventType:DO.eventType,players:uO,names:VC(DO.eventType,DO.values.map((OO=>{let{value:DO}=OO;return DO}))),valueKeys:DO.values.flatMap((OO=>{let{value:DO … [truncated]
+           `);var WU,aU;const zU="numbers"===qU.kind?"eventValues":"spot"===qU.kind?"heatmap":"playersPerEvent";return[{name:JU,eventType:jU.eventType,players:KU,names:jD(jU.eventType,jU.values.map((UU=>{let{value:jU}=UU;return jU}))),valueKeys:jU.values.flatMap((UU=>{let{value:jU … [truncated]
```

#### 1487. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15932` → after: `L15932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15932) · [Before (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15932)

```diff
-             (0, tH.I)(DO)
+             (0, xO.z)(jU)
```

#### 1488. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15934` → after: `L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15934) · [Before (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15934)

```diff
-           `;return OO.names.some((OO=>{const DO=(0,tH.I)(OO);return""!==DO&&(MO.includes(`
+           `;return UU.names.some((UU=>{const jU=(0,xO.z)(UU);return""!==jU&&(eU.includes(`
```

#### 1489. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15936)

```diff
-             DO
+             jU
```

#### 1490. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15940` → after: `L15940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15940) · [Before (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15940)

```diff
-             DO
+             jU
```

#### 1491. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15944` → after: `L15944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15944) · [Before (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15944)

```diff
-             DO
+             jU
```

#### 1492. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15946` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15946) · [Before (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15946)

```diff
-           es `))}))}function OZ(OO,DO){const MO=OO.valueKeys.length<=DO.valueKeys.length?OO:DO,TO=new Set(MO===OO?DO.valueKeys:OO.valueKeys),SO=MO.valueKeys.filter((OO=>TO.has(OO))).length;return SO>0&&2*SO>=MO.valueKeys.length}function DZ(OO,DO,MO){const TO="young"===DO,SO={stat … [truncated]
+           es `))}))}function OD(UU,jU){const eU=UU.valueKeys.length<=jU.valueKeys.length?UU:jU,nU=new Set(eU===UU?jU.valueKeys:UU.valueKeys),FU=eU.valueKeys.filter((UU=>nU.has(UU))).length;return FU>0&&2*FU>=eU.valueKeys.length}function pD(UU,jU,eU){const nU="young"===jU,FU={stat … [truncated]
```

#### 1493. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15948` → after: `L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15948) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15948)

```diff
-             MZ(OO, TO, HO, MO)
+             KD(UU, nU, OU, eU)
```

#### 1494. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15952` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15952) · [Before (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15952)

```diff
-             (0, tH.k)(SO.players)
+             (0, xO.j)(FU.players)
```

#### 1495. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15955` → after: `L15955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15955) · [Before (L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15955)

```diff
-             TO("players so far")
+             nU("players so far")
```

#### 1496. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15959` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15959) · [Before (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15959)

```diff
-             (0, tH.k)(SO.players)
+             (0, xO.j)(FU.players)
```

#### 1497. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15962` → after: `L15962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15962) · [Before (L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15962)

```diff
-             TO("players sent it")
+             nU("players sent it")
```

#### 1498. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15965` → after: `L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15965) · [Before (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15965)

```diff
-             MO
+             eU
```

#### 1499. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15969)

```diff
-             SO
+             FU
```

#### 1500. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15971) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15971)

```diff
-             (0, tH.k)(HO)
+             (0, xO.j)(OU)
```

#### 1501. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15974` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15974) · [Before (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15974)

```diff
-             0 === MO || DO ? ` ${TO("players")}` : ""
+             0 === eU || jU ? ` ${nU("players")}` : ""
```

#### 1502. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15978) · [Before (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15978)

```diff
-             OO.join(", ")
+             UU.join(", ")
```

#### 1503. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15981` → after: `L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15981) · [Before (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15981)

```diff
-             SO.hasMore ? ", \u2026" : ""
+             FU.hasMore ? ", \u2026" : ""
```

#### 1504. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15985` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15985) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15985)

```diff
-             HO
+             OU
```

#### 1505. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15987` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15987) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15987)

```diff
-             MO
+             eU
```

#### 1506. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15990)

```diff
-             HO
+             OU
```

#### 1507. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15992` → after: `L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15992) · [Before (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15992)

```diff
-               MO
+               eU
```

#### 1508. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15995) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15995)

```diff
-               SO.isFirstAndLast ? "" : `, ${TO("most first")}`
+               FU.isFirstAndLast ? "" : `, ${nU("most first")}`
```

#### 1509. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15998` → after: `L15998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L15998) · [Before (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L15998)

```diff
-             SO.to
+             FU.to
```

#### 1510. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16001` → after: `L16001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16001) · [Before (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16001)

```diff
-             TO("or later")
+             nU("or later")
```

#### 1511. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16005` → after: `L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16005) · [Before (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16005)

```diff
-             (0, tH.k)(SO.fromPlayers)
+             (0, xO.j)(FU.fromPlayers)
```

#### 1512. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16008` → after: `L16008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16008) · [Before (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16008)

```diff
-             TO("players got to")
+             nU("players got to")
```

#### 1513. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16011` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16011) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16011)

```diff
-             SO.from
+             FU.from
```

#### 1514. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16013` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16013) · [Before (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16013)

```diff
-             TO("only")
+             nU("only")
```

#### 1515. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16016` → after: `L16016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16016) · [Before (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16016)

```diff
-             (0, tH.k)(SO.reached)
+             (0, xO.j)(FU.reached)
```

#### 1516. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16019) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16019)

```diff
-             TO("got to")
+             nU("got to")
```

#### 1517. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16022` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16022) · [Before (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16022)

```diff
-             OO
+             UU
```

#### 1518. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16024` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16024) · [Before (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16024)

```diff
-             MO
+             eU
```

#### 1519. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16027` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16027) · [Before (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16027)

```diff
-             SO.from
+             FU.from
```

#### 1520. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16030` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16030) · [Before (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16030)

```diff
-             OO
+             UU
```

#### 1521. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16033` → after: `L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16033) · [Before (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16033)

```diff
-             TO("loses the most")
+             nU("loses the most")
```

#### 1522. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16035` → after: `L16035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16035) · [Before (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16035)

```diff
-             (0, tH.k)(SO.fromPlayers)
+             (0, xO.j)(FU.fromPlayers)
```

#### 1523. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/122.js#L16038) · [Before (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/122.js#L16038)

```diff
-             (0, tH.k)(SO.reached)
+             (0, xO.j)(FU.reached)
```
