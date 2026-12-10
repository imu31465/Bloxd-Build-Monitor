# Changed — Bundle Modifications Report (Part 006 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `6 / 73` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (422 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 417. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27850-L27909` → after: `L32670-L32696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32670-L32696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32670-L32696) · [Before (L27850-L27909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27850-L27909)

```diff
-     function ls(ss) {
-       return Zs.push(ss), () => {
-         Zs = Zs.filter((ws => ws !== ss))
-       }
-     }
- 
-     function Cs() {
-       if (0 === Zs.length) return;
-       const ss = Zs;
-       Zs = [];
-       for (const Gs of ss) try {
-         Gs()
-       } catch (ws) {
-         console.warn("[bloxd-previews] an after-draw callback threw", ws)
-       }
-     }
- ... (44 more removed lines; see GitHub link above)
+                             function Xr(rr, Wr) {
+                               const or = gr(rr.data.length, Wr);
+                               return rr.data.map(((rr, Wr) => ({
+                                 dateMs: or[Wr],
+                                 value: rr
+                               })))
+                             }
+                             const nr = 7,
+                               Sr = 12,
+                               Er = 48,
+                               Br = 8;
+ 
+                             function Nr(rr, Wr) {
+                               let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                               const mr = rr.reduce(((rr, Wr) => {
+                                 var or, mr, xr, Vr;
+ ... (11 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27911-L28108` → after: `L32698-L32700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32698-L32700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32698-L32700) · [Before (L27911-L28108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27911-L28108)

```diff
-     function Es(ss, ws) {
-       return {
-         ...cs(ss, ws),
-         help: ws ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
-       }
-     }
- 
-     function Ks(ss) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ss}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                             function Ur(rr, Wr) {
+                               return zr(Math.max(0, ...rr.map((rr => Wr(rr).length))))
+                             }
```

#### 419. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28110-L28355` → after: `L32702-L32731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32702-L32731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32702-L32731) · [Before (L28110-L28355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L28110-L28355)

```diff
-     function bs(ss) {
-       const ws = [],
-         Gs = new Set,
-         us = ss => {
-           if (Gs.has(ss)) return;
-           const ns = Ks[ss];
-           if (ns) {
-             Gs.add(ss);
-             for (const ss of ns.dependencies) us(ss);
-             ws.push(ss)
-           }
-         };
-       for (const ns of ss) us(ns);
-       return ws
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                             function zr(rr) {
+                               return Math.max(Er, Math.ceil(rr * nr) + Sr)
+                             }
+                             const Dr = [1, 2, 5],
+                               pr = 6;
+ 
+                             function Kr(rr, Wr) {
+                               if (!(rr > 0)) return;
+                               const or = 10 ** Math.floor(Math.log10(rr / pr)),
+                                 mr = Wr ? or : Math.max(1, or);
+                               let xr;
+                               for (const dr of [mr, 10 * mr])
+                                 for (const or of Dr) {
+                                   const mr = or * dr;
+                                   if (!Wr && !Number.isInteger(mr)) continue;
+                                   const Vr = Math.ceil(rr / mr - 1e-9);
+ ... (14 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28357-L28359` → after: `L32733-L32752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32733-L32752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32733-L32752) · [Before (L28357-L28359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L28357-L28359)

```diff
-     function Es(ss) {
-       return "string" !== typeof ss ? ss : Object.hasOwn(cs, ss) ? cs[ss] : null
-     }
+                             function Lr(rr, Wr) {
+                               const or = rr.reduce(((rr, Wr) => rr + Wr), 0);
+                               if (0 === or) return null;
+                               let mr = or;
+                               const xr = rr.map(((rr, Wr) => {
+                                 const xr = {
+                                   minute: Wr,
+                                   percent: mr / or * 100,
+                                   sessions: mr
+                                 };
+                                 return mr -= rr, xr
+                               }));
+                               return {
+                                 totalSessions: or,
+                                 maxBucketMinute: Wr,
+                                 points: xr
+ ... (4 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28361-L28363` → after: `L32754-L32757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32754-L32757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32754-L32757) · [Before (L28361-L28363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L28361-L28363)

```diff
-     function Ks(ss, ws, Gs) {
-       return Math.min(Gs, Math.max(ws, ss))
-     }
+                             function Fr(rr, Wr) {
+                               var or, mr;
+                               return null !== (or = null === (mr = rr[Wr]) || void 0 === mr ? void 0 : mr.percent) && void 0 !== or ? or : null
+                             }
```

#### 422. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28365-L28414` → after: `L32759-L32819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32759-L32819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32759-L32819) · [Before (L28365-L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L28365-L28414)

```diff
-     function bs(ss) {
-       const ws = Ks(ss.durationMs, 10, 500),
-         Gs = Ks(ss.attackMs, 0, ws),
-         {
-           intonation: ns
-         } = ss;
-       return {
-         waveform: us.includes(ss.waveform) ? ss.waveform : "sine",
-         pitchHz: Ks(ss.pitchHz, 20, 4e3),
-         glideSemitones: Ks(ss.glideSemitones, -24, 24),
-         durationMs: ws,
-         attackMs: Gs,
-         releaseMs: Ks(ss.releaseMs, 0, ws - Gs),
-         lowpassHz: null === ss.lowpassHz ? null : Ks(ss.lowpassHz, 20, 2e4),
-         volume: Ks(ss.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                             function ar(rr) {
+                               const Wr = rr.points.findIndex((rr => rr.percent <= 50));
+                               return {
+                                 percentStayedSessions: Fr(rr.points, lr),
+                                 percentLongSessions: Fr(rr.points, Qr),
+                                 medianMinute: -1 === Wr ? rr.maxBucketMinute : Wr
+                               }
+                             }
+ 
+                             function Cr(rr) {
+                               return `${Math.round(rr)}%`
+                             }
+ 
+                             function Ar(rr) {
+                               return `${rr.toFixed(1)}%`
+                             }
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/116.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/116.js#L4-L7)

```diff
-   7055: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ms,
-       g: () => Ms
+   6953: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => mr
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L9-L871` → after: `L8-L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L8-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/116.js#L8-L4573) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/116.js#L9-L871)

```diff
-     var us = Gs(1575),
-       ns = Gs(25);
-     var cs = Gs(418);
-     var Es = Gs(701);
-     var Ks = Gs(3853),
-       bs = Gs(7058),
-       os = Gs(7083),
-       Zs = Gs(7093);
-     class Us {
-       constructor(ss, ws, Gs, us, ns, cs) {
-         this.id = ss, this.type = ws, this.parameters = Gs, this.tearDownNotification = us, this.onDonePromise = ns, this.resolveRequest = cs
-       }
-     }
-     const Ps = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class xs {
-       constructor(ss, ws, Gs, us, ns, cs) {
- ... (847 more removed lines; see GitHub link above)
+     const mr = String.raw`export interface GameApi {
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
+ ... (4550 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L3)

```diff
- export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
+ export const ids = [117];
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L5-L33` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L4-L19) · [Before (L5-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L5-L33)

```diff
-   43308: (ss, ws, Gs) => {
-     var us = {
-       "./bedwars/bedwarsClient": 43312,
-       "./bridgeBattle/bridgeBattleClient": 43402,
-       "./buildAFactory2/buildAFactory2Client": 42447,
-       "./carDash/carDashClient": 43411,
-       "./classic/classicClient": 43416,
-       "./classic/smp2/smp2Client": 43425,
-       "./clutch/clutchClient": 43442,
-       "./containmentBreach/containmentBreachClient": 43445,
-       "./cooking/cookingClient": 43587,
-       "./defusal/defusalClient": 43593,
-       "./frontline/frontlineClient": 43597,
-       "./goalRush/goalRushClient": 43621,
-       "./greenville/greenvilleClient": 43627,
-       "./hideseek/hideseekClient": 43677,
- ... (13 more removed lines; see GitHub link above)
+   7050: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Ur,
+       f: () => zr
+     });
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(68),
+       Zr = or(1329),
+       dr = or(7052),
+       Rr = or(2286),
+       gr = or(3951),
+       Xr = or(7058),
+       nr = or(1425);
+     const Sr = new WeakMap;
+     let Er = 0;
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L36` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L22-L23) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L36)

```diff
-       return cs(ss).then(Gs)
+       let Wr = Sr.get(rr);
+       return void 0 === Wr && (Wr = Er++, Sr.set(rr, Wr)), Wr
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L40-L46` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L27-L40) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L40-L46)

```diff
-       return Promise.resolve().then((() => {
-         if (!Gs.o(us, ss)) {
-           var ws = new Error("Cannot find module '" + ss + "'");
-           throw ws.code = "MODULE_NOT_FOUND", ws
-         }
-         return us[ss]
-       }))
+       let {
+         piece: Wr
+       } = rr;
+       return "space" === Wr.kind ? (0, nr.jsx)(nr.Fragment, {
+         children: Wr.text
+       }) : (0, nr.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${Wr.delayMs}ms`
+         },
+         children: (0, nr.jsx)(dr.b, {
+           text: "icon" === Wr.kind ? `[[${Wr.icon}]]` : Wr.text
+         })
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L92-L93` → after: `L44-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L44-L66) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L92-L93)

```diff
-       var ws = cs(ss);
-       return Gs(ws)
+       let {
+         display: Wr
+       } = rr;
+       const {
+         selectedLanguage: or
+       } = (0, Zr.v)(), mr = (0, Vr.useMemo)((() => (0, Xr.b)((0, Xr.d)(Wr).plan.pieces)), [Wr, or.code]);
+       return (0, nr.jsxs)("div", {
+         className: xr()("Dialogue", {
+           DialogueAnimateIn: !1 !== Wr.animateIn
+         }),
+         children: [Wr.speakerName && (0, nr.jsx)(Rr.d, {
+           text: Wr.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, nr.jsx)("p", {
+           className: "DialogueLine",
+           children: mr.map(((rr, Wr) => 1 === rr.length && "space" === rr[0].kind ? rr[0].text : (0, nr.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L97-L101` → after: `L92-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L92-L116) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L97-L101)

```diff
-       if (!Gs.o(us, ss)) {
-         var ws = new Error("Cannot find module '" + ss + "'");
-         throw ws.code = "MODULE_NOT_FOUND", ws
-       }
-       return us[ss]
+       let {
+         text: Wr
+       } = rr;
+       const or = [];
+       let dr = "";
+       return (0, xr._b)(Wr).forEach(((rr, Wr) => {
+         if ("string" === typeof rr || !(0, Vr.d)(rr.icon)) return void(dr += "string" === typeof rr ? rr : rr.icon);
+         const xr = Math.max(0, dr.trimEnd().search(/\S{1,12}$/));
+         or.push((0, Zr.jsxs)(mr.Fragment, {
+           children: [dr.slice(0, xr), (0, Zr.jsxs)("span", {
+             className: "InlineIconTextGlue",
+             children: [dr.slice(xr), (0, Zr.jsx)("span", {
+               className: "InlineIconTextIcon",
+               role: "img",
+               "aria-label": rr.icon,
+               children: (0, Zr.jsx)(Vr.b, {
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L110-L186` → after: `L119-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L119-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L119-L158) · [Before (L110-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L110-L186)

```diff
-   43846: (ss, ws, Gs) => {
-     var us = [],
-       ns = [],
-       cs = [],
-       Es = [],
-       Ks = [],
-       bs = [],
-       os = [],
-       Zs = [],
-       Us = [],
-       Ps = [],
-       xs = [],
-       qs = [],
-       ks = Gs(11865).e,
-       Qs = 1e-5,
-       Ms = [0, 0, 0],
- ... (61 more removed lines; see GitHub link above)
+   6960: (rr, Wr, or) => {
+     or.d(Wr, {
+       f: () => Dr,
+       d: () => zr
+     });
+     var mr = or(68),
+       xr = or(1725),
+       Vr = or(2286),
+       Zr = or(6969),
+       dr = or(1425);
+     const Rr = (0, mr.memo)((function(rr) {
+       let {
+         initialParameters: Wr
+       } = rr;
+       const or = (0, mr.useRef)(null),
+         xr = (0, mr.useRef)(null),
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L188-L205` → after: `L160-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L160-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L160-L224) · [Before (L188-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L188-L205)

```diff
-         return Cs[0] = os, os < 0 ? -1 : bs
-       }(ss, ws, Gs, us, ns, cs, Es, es);
-       Ks >= 0 && Ks < zs && (zs = Ks, Os = Cs[0], Is = !0)
-     }
- 
-     function Ts(ss, ws, Gs, us) {
-       for (var ns = 0; ns < ys; ns++)
-         if (ms[ns] === ws && gs[ns] === Gs && rs[ns] === us) return Ds[ns];
-       var cs = ss(ws, Gs, us);
-       return ys < 32 && (ms[ys] = ws, gs[ys] = Gs, rs[ys] = us, Ds[ys] = cs, ys++), cs
-     }
- 
-     function hs(ss, ws, Gs, us) {
-       for (var Ks = Es[0], bs = Es[1], os = Es[2], Zs = ns[0] + Ks, Us = ns[1] + bs, Ps = ns[2] + os, xs = cs[0]; xs != Zs; xs += Ks)
-         for (var qs = cs[1]; qs != Us; qs += bs)
-           for (var ks = cs[2]; ks != Ps; ks += os) {
- ... (2 more removed lines; see GitHub link above)
+       }), [Br]), (0, dr.jsx)(dr.Fragment, {
+         children: (0, dr.jsxs)("div", {
+           className: "QTEProgressBarWrapper",
+           style: {
+             ...null !== Sr && {
+               "--scale": Sr
+             },
+             ...null !== Er && {
+               "--rotation": `${Er}deg`
+             }
+           },
+           children: [(0, dr.jsx)("progress", {
+             id: "catch",
+             max: 100,
+             className: "QTEProgressBar",
+             ref: or
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L207-L216` → after: `L226-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L226-L234) · [Before (L207-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L207-L216)

```diff
-     }
- 
-     function Ss(ss, ws, Gs, us, Ks, bs) {
-       for (var os = Es[0], Zs = 0 === ws ? ns[0] : cs[0], Us = ns[0] + os, Ps = Es[1], xs = 1 === ws ? ns[1] : cs[1], qs = ns[1] + Ps, ks = Es[2], Qs = 2 === ws ? ns[2] : cs[2], Ms = ns[2] + ks, ls = Zs; ls != Us; ls += os)
-         for (var Cs = xs; Cs != qs; Cs += Ps)
-           for (var ms = Qs; ms != Ms; ms += ks) {
-             var gs = ss(ls, Cs, ms);
-             if (!1 !== gs && null !== gs && void 0 !== gs) {
-               if (!Array.isArray(gs)) return Gs <= zs && (zs = Gs, Os = ws, Is = !1), !0;
-               Hs(gs, ls, Cs, ms, us, Ks, bs)
+         }), [zr, Er]), (0, dr.jsxs)("div", {
+           className: "QTETimedClick",
+           ref: or,
+           style: {
+             ...null !== Br && {
+               "--scale": Br
+             },
+             ...null !== Nr && {
+               "--rotation": `${Nr}deg`
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L219-L247` → after: `L308-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L308-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L308-L365) · [Before (L219-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L219-L247)

```diff
-       return !1
-     }
-     var ts = 1e8;
- 
-     function Rs(ss, ws, Gs, Ms, ls, Cs) {
-       var ms = os,
-         gs = Us,
-         rs = Ps,
-         Ds = qs;
-       Ws(ws, Gs), Cs || (Cs = Qs);
-       var Fs = function(ss, ws, Gs, os, Us, Ps) {
-         var qs = us,
-           Qs = cs,
-           Ms = Es,
-           ls = bs,
-           Cs = Zs,
- ... (13 more removed lines; see GitHub link above)
+         }), [Sr]), (0, dr.jsxs)("div", {
+           className: "QTEGravityBar",
+           children: [(0, dr.jsx)("div", {
+             className: "QTEGravityBarDescription",
+             children: (0, dr.jsx)(Vr.d, {
+               text: Xr
+             })
+           }), (0, dr.jsx)("progress", {
+             max: 100,
+             className: "QTEGravityBarProgress",
+             ref: Rr
+           }), (0, dr.jsxs)("div", {
+             className: "QTEGravityBarTrack",
+             children: [(0, dr.jsx)("div", {
+               className: "QTEGravityBarCatchZone",
+               ref: or
+ ... (42 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L249-L256` → after: `L367-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L367-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L367-L455) · [Before (L249-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L249-L256)

```diff
-           if (-1 === Os) break;
-           var Ts = zs;
-           ms += gs = Ts * Fs;
-           var ts = Ms[rs = Os],
-             Rs = xs;
-           for (Ds = 0; Ds < 3; Ds++) {
-             var Ws = Gs[Ds] * Ts;
-             os[Ds] += Ws, Us[Ds] += Ws, Rs[Ds] = Gs[Ds] - Ws
+         }), [Nr]), (0, dr.jsxs)("div", {
+           className: "QTEPrecisionBarWrapper",
+           style: {
+             ...!(0, Br.E)(Xr) && {
+               "--scale": Xr
+             },
+             ...!(0, Br.E)(nr) && {
+               "--rotation": `${nr}deg`
+             }
+           },
+           children: [gr && (0, dr.jsx)(Vr.d, {
+             text: [{
+               icon: gr
+             }],
+             className: "QTEPrecisionBarIcon"
+           }), (0, dr.jsxs)("div", {
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L258-L272` → after: `L457-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L457-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L457-L502) · [Before (L258-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L258-L272)

```diff
-           var Ls = Is ? ks : 1;
-           if (ts > 0 ? Us[rs] = Math.round(Us[rs] * Ls) / Ls : os[rs] = Math.round(os[rs] * Ls) / Ls, ws(ms, rs, ts, Rs)) return ms;
-           if (0 === Ts && Rs[rs] === Gs[rs]) throw Vs("left", Rs, rs);
-           for (Ds = 0; Ds < 3; Ds++) Gs[Ds] = Rs[Ds];
-           if (gs = 0, 0 === (Fs = Bs(Gs, os, Us, Ps))) return ms
-         }
-         for (ms += Fs, Ds = 0; Ds < 3; Ds++) os[Ds] += Gs[Ds], Us[Ds] += Gs[Ds];
-         return ms
-       }(ss, Ms, ms, gs, rs, Cs);
-       if (!ls) {
-         for (var Hs = 0; Hs < 3; Hs++) Ds[Hs] = Gs[Hs] > 0 ? rs[Hs] - ws.max[Hs] : gs[Hs] - ws.base[Hs];
-         ws.translate(Ds)
-       }
-       return Fs
-     }
+         }), [zr]), (0, dr.jsxs)("div", {
+           className: "QTERhythmClickWrapper",
+           children: [(0, dr.jsx)("div", {
+             className: "QTERhythmClickProgress",
+             children: xr.map(((rr, Wr) => (0, dr.jsx)("div", {
+               className: "QTERhythmClickDot" + ("success" === rr ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
+             }, Wr)))
+           }), (0, dr.jsxs)("div", {
+             className: "QTERhythmClickCircleContainer",
+             children: [(0, dr.jsxs)("svg", {
+               className: "QTERhythmClickSvg",
+               viewBox: "0 0 200 200",
+               children: [(0, dr.jsx)("circle", {
+                 className: "QTERhythmClickInnerCircle",
+                 cx: "100",
+                 cy: "100",
+ ... (30 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L274-L279` → after: `L504-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L504-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L504-L530) · [Before (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L274-L279)

```diff
-     function Ws(ss, ws) {
-       for (var Gs = os, us = Us, ns = Ps, cs = 0; cs < 3; cs++) Gs[cs] = +ws[cs], ns[cs] = +ss.max[cs], us[cs] = +ss.base[cs];
-       for (var Es = 0; Es < 3; Es++) {
-         if (!(Number.isFinite(Gs[Es]) && Math.abs(Gs[Es]) <= ts)) throw Vs("dir", Gs, Es);
-         if (!(Number.isFinite(us[Es]) && Math.abs(us[Es]) <= ts)) throw Vs("base", us, Es);
-         if (!(Number.isFinite(ns[Es]) && Math.abs(ns[Es]) <= ts)) throw Vs("max", ns, Es)
+     function zr(rr) {
+       let {
+         qte: Wr
+       } = rr;
+       switch (Wr.type) {
+         case "progressBar":
+           return (0, dr.jsx)(Rr, {
+             initialParameters: Wr.parameters
+           });
+         case "timedClick":
+           return (0, dr.jsx)(Sr, {
+             initialParameters: Wr.parameters
+           });
+         case "gravityBar":
+           return (0, dr.jsx)(Er, {
+             initialParameters: Wr.parameters
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L282-L286` → after: `L533-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L533-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L533-L549) · [Before (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L282-L286)

```diff
- 
-     function Vs(ss, ws, Gs) {
-       return new Error("BLOXD VOXEL-SWEEP: non-terminating sweep rejected - " + ss + "[" + Gs + "]=" + ws[Gs] + " " + ss + "=[" + ws[0] + "," + ws[1] + "," + ws[2] + "]")
-     }
-     Rs.checkInput = Ws, ss.exports = Rs
+     const Dr = (0, mr.memo)((function() {
+       const [rr, Wr] = (0, mr.useState)({
+         type: null,
+         parameters: null,
+         state: null,
+         isActive: !1
+       });
+       return (0, xr.e)("qteStateUpdated", (rr => {
+         Wr(rr)
+       })), rr.isActive && rr.type ? (0, dr.jsx)("div", {
+         className: "QTE",
+         "data-camera-keeper": "",
+         children: (0, dr.jsx)(zr, {
+           qte: rr
+         })
+       }) : null
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L288` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L551) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L288)

```diff
-   43905: (ss, ws, Gs) => {
+   6969: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L291-L292` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L554) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L291-L292)

```diff
-       g: () => cs,
-       j: () => ns
+       g: () => Rr
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L294-L335` → after: `L556-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L556-L563) · [Before (L294-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L294-L335)

```diff
-     const us = 6e3;
- 
-     function ns(ss, ws) {
-       return [Math.floor(ss[0] / ws) * ws, Math.floor(ss[1] / ws) * ws, Math.floor(ss[2] / ws) * ws]
-     }
- 
-     function cs(ss) {
-       const ws = (null !== ss && void 0 !== ss ? ss : "").match(/-?\d+(?:\.\d+)?/g);
-       return ws && ws.length >= 3 ? [Number(ws[0]), Number(ws[1]), Number(ws[2])] : null
-     }
- 
-     function Es(ss, ws) {
-       return ss === ws ? String(ss) : `${ss}-${ws}`
-     }
- 
-     function Ks(ss, ws, Gs, us) {
- ... (26 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1443),
+       Vr = or(6977);
+     const Zr = {
+         getState: () => Vr.b.getCurrentState(),
+         onFrame: xr.Q
+       },
+       dr = (0, mr.createContext)(Zr);
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L337-L364` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L565-L566) · [Before (L337-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L337-L364)

```diff
-     function bs(ss, ws, Gs, ns) {
-       let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us;
-       const bs = [ss[0] + ws - 1, ss[1] + ws - 1, ss[2] + ws - 1],
-         os = null !== ns && ns.every(((ws, Gs) => Math.floor(ws) >= ss[Gs] && Math.floor(ws) <= bs[Gs])),
-         Zs = [`The chunk from ${ss.join(" ")} to ${bs.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== ns && Zs.push(`The player's feet are at ${ns.map(Math.floor).join(" ")}, ${os?"in this chunk":"outside this chunk"}.`);
-       const Us = [];
-       for (let us = ss[1]; us <= bs[1]; us++) {
-         const ns = Ks(ss, ws, us, Gs).join("; "),
-           cs = Us[Us.length - 1];
-         (null === cs || void 0 === cs ? void 0 : cs.boxes) === ns ? cs.to = us : Us.push({
-           from: us,
-           to: us,
-           boxes: ns
-         })
-       }
- ... (12 more removed lines; see GitHub link above)
+     function Rr() {
+       return (0, mr.useContext)(dr)
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L367-L375` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L569) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L367-L375)

```diff
-   43912: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us,
-       d: () => ns
-     });
-     const us = "The world isn't loaded, so no blocks can be seen.",
-       ns = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43305: (ss, ws, Gs) => {
+   7058: (rr, Wr, or) => {
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L379-L387` → after: `L574-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L574-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L574-L593) · [Before (L379-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L379-L387)

```diff
-     var us = Gs(2110),
-       ns = Gs(1618),
-       cs = Gs(67),
-       Es = Gs(1294),
-       Ks = Gs.n(Es),
-       bs = Gs(1733),
-       os = Gs(100);
-     const Zs = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
-       Us = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];
+     var mr = or(7061),
+       xr = or(412);
+     const Vr = 120,
+       Zr = 260,
+       dr = 1.15,
+       Rr = 1.2,
+       gr = 2,
+       Xr = 1.08,
+       nr = .8,
+       Sr = .95,
+       Er = 8,
+       Br = "[\"')\\]\u300d\u300f\uff09]*",
+       Nr = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
+       Ur = new RegExp(`[?\uff1f]${Br}$`),
+       zr = new RegExp(`[!\uff01]${Br}$`),
+       Dr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L390` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L596-L598) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L390)

```diff
-       return "webm" === ss ? Zs : Us
+       let Wr = 2166136261;
+       for (let or = 0; or < rr.length; or++) Wr ^= rr.charCodeAt(or), Wr = Math.imul(Wr, 16777619);
+       return (Wr >>> 0) / 4294967295 * 2 - 1
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L394-L396` → after: `L602-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L602-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L602-L615) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L394-L396)

```diff
-       for (const ws of ss)
-         if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(ws)) return ws;
-       return null
+       var Wr;
+       if (Kr.test(rr)) return 1;
+       const or = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         mr = or.replace(/[^0-9]/g, "");
+       if (mr.length > 0 && !/\p{L}/u.test(or)) return Math.min(mr.length, 4);
+       const xr = null !== (Wr = or.match(lr)) && void 0 !== Wr ? Wr : [];
+       if (0 === xr.length) {
+         var Vr, Zr;
+         const rr = null !== (Vr = null === (Zr = or.match(/\p{L}/gu)) || void 0 === Zr ? void 0 : Zr.length) && void 0 !== Vr ? Vr : 0;
+         return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), Er)
+       }
+       const dr = or.replace(/[^\p{L}]/gu, ""),
+         Rr = xr.length > 1 && "e" === xr.at(-1) && dr.endsWith("e") && !dr.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
+       return Math.min(xr.length - (Rr ? 1 : 0), Er)
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L400` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L619) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L400)

```diff
-       return null !== xs(Ps(ss))
+       return rr.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L413-L414` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L622-L624) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L413-L414)

```diff
-     function Ms() {
-       return qs("webm") ? "webm" : qs("mp4") ? "mp4" : "webm"
+     function Cr(rr) {
+       const Wr = rr.replace(/[^\p{L}]/gu, "");
+       return Wr.length >= 2 && Wr === Wr.toUpperCase() && Wr !== Wr.toLowerCase()
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L417-L702` → after: `L627-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L627-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L627-L669) · [Before (L417-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L417-L702)

```diff
-     function ls(ss) {
-       let {
-         cards: ws
-       } = ss;
-       return (0, ks.jsx)("div", {
-         className: "ReplayVideoExportOptionCards",
-         children: ws.map((ss => (0, ks.jsxs)("div", {
-           className: "ReplayVideoExportOptionColumn",
-           children: [(0, ks.jsx)("div", {
-             className: Ks()("ReplayVideoExportOptionCard", {
-               Selected: ss.selected,
-               Disabled: ss.disabled
-             }),
-             onClick: () => {
-               ss.disabled || ss.onSelect()
-             },
- ... (270 more removed lines; see GitHub link above)
+     function Ar(rr, Wr) {
+       var or;
+       const Er = Wr && (0, mr.m)(Wr),
+         Br = null !== (or = null === Er || void 0 === Er ? void 0 : Er.syllableMs) && void 0 !== or ? or : mr.d,
+         pr = function(rr) {
+           const Wr = [];
+           for (const mr of (0, xr._b)(rr))
+             if ("string" === typeof mr)
+               for (const rr of mr.split(/(\s+)/)) {
+                 if ("" === rr) continue;
+                 if (/^\s+$/.test(rr)) {
+                   Wr.push({
+                     kind: "space",
+                     text: rr
+                   });
+                   continue
+ ... (27 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L704-L834` → after: `L671-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L671-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L671-L677) · [Before (L704-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L704-L834)

```diff
-         }(Es.format);
-         Ms = new MediaRecorder(ls, {
-           mimeType: ws,
-           videoBitsPerSecond: 8e6
-         }), Ms.ondataavailable = ss => {
-           ss.data.size > 0 && Qs.push(ss.data)
-         };
-         const Gs = new Promise((ss => {
-           Ms.onstop = () => {
-             ss()
-           }
-         }));
-         await (null === (Ds = cs.seekSettled) || void 0 === Ds ? void 0 : Ds.call(cs));
-         const [bs] = Us.getVideoTracks();
-         Ms.start(250), cs.play();
-         const os = await
- ... (115 more removed lines; see GitHub link above)
+         }(rr),
+         lr = [];
+       let Ar = [];
+       for (const mr of pr) "space" !== mr.kind && (Ar.push(mr), Nr.test(mr.text) && (lr.push(Ar), Ar = []));
+       lr.push(Ar);
+       const fr = [];
+       let wr = 0;
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L836-L839` → after: `L679-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L679-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L679-L707) · [Before (L836-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L836-L839)

```diff
-         const ws = os(ss, Us, Gs, cs, Ps + cs.atMs / 1e3, Zs * cs.level, (() => {
-           xs.delete(ws), 0 === xs.size && (Us.disconnect(), Es())
-         }));
-         xs.add(ws)
+         var Or, kr;
+         const rr = null !== (Or = null === (kr = mr.at(-1)) || void 0 === kr ? void 0 : kr.text) && void 0 !== Or ? Or : "",
+           Wr = Ur.test(rr),
+           or = zr.test(rr),
+           xr = mr.map((rr => "word" === rr.kind ? Fr(rr.text) : 1)),
+           pr = xr.findLastIndex((rr => rr > 0));
+         for (const [Ur, zr] of mr.entries()) {
+           const rr = "word" === zr.kind,
+             mr = xr[Ur];
+           zr.delayMs = wr;
+           for (let xr = 0; Er && xr < mr; xr++) {
+             const {
+               intonation: Vr
+             } = Er;
+             let Zr = pr > 0 ? -Vr.declineSemitones * (Ur / pr) : 0;
+             Zr += Qr(`${ar(zr.text)}|${xr}`) * Vr.variationSemitones;
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L841-L846` → after: `L709-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L709-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L709-L719) · [Before (L841-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L841-L846)

```diff
-       return () => {
-         const ws = ss.currentTime;
-         Us.gain.setTargetAtTime(0, ws, bs);
-         for (const ss of xs) try {
-           ss.stop(ws + 5 * bs)
-         } catch {}
+       return {
+         pieces: pr.map((rr => "space" === rr.kind ? rr : "icon" === rr.kind ? {
+           kind: "icon",
+           icon: rr.text,
+           delayMs: rr.delayMs
+         } : {
+           kind: "word",
+           text: rr.text,
+           delayMs: rr.delayMs
+         })),
+         blips: fr
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L849-L875` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L722-L724) · [Before (L849-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L849-L875)

```diff
- 
-     function Us(ss, ws) {
-       var Gs;
-       const cs = us.Howler.ctx,
-         Es = us.Howler.masterGain;
-       if (!cs || !Es || !ns.e.get("soundOnFromAd")) return () => {};
-       const Ks = us.Howler;
-       return null === (Gs = Ks._autoResume) || void 0 === Gs || Gs.call(Ks), Zs(cs, Es, ss, ws, ns.e.get("soundVolume"), (() => {
-         var ss;
-         null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
-       }))
-     }
-   },
-   43883: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ks,
- ... (11 more removed lines; see GitHub link above)
+     var fr = or(1329),
+       wr = or(1383),
+       Or = or(2330);
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L878-L906` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L727-L729) · [Before (L878-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L878-L906)

```diff
-       return (0, us.f)(ns.e.get("_spectatorHud"), ss, ns.e.get(ss))
-     }
-     var Es = Gs(25),
-       Ks = Gs(2349);
-     const bs = (0, Ks.l)((function() {
-         var ss, ws, Gs, us;
-         return {
-           health: null !== (ss = cs("_health")) && void 0 !== ss ? ss : null,
-           maxHealth: null !== (ws = cs("_totalMaxHealth")) && void 0 !== ws ? ws : null,
-           shield: null !== (Gs = cs("_shield")) && void 0 !== Gs ? Gs : null,
-           maxShield: null !== (us = cs("maxShield")) && void 0 !== us ? us : null
-         }
-       }), [], (0, Ks.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
-       os = [{
-         canFly: !1,
-         flying: !1
- ... (13 more removed lines; see GitHub link above)
+       if ("string" === typeof rr) return rr;
+       const Wr = wr.h.get().getCurrentLanguageCode();
+       return (0, fr.p)(Wr, rr.translationKey, (0, fr.n)(rr.params, Or.c.shown))
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L915-L927` → after: `L736-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L736-L737) · [Before (L915-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L915-L927)

```diff
-         watch: ws => (0, Es.n)("shotPlayer", (Gs => {
-           let {
-             playerId: us,
-             damage: ns,
-             wasCrit: cs,
-             oU: Es
-           } = Gs;
-           ss(us) && ws({
-             damage: ns,
-             wasCrit: cs,
-             oU: Es
-           })
-         }))
+         plan: Ar(kr(rr.line), or),
+         synth: or
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L932-L957` → after: `L742-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L742-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L742-L746) · [Before (L932-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L932-L957)

```diff
-       return (0, Ks.c)("chat", (ws => {
-         let {
-           serverChatMsgId: Gs,
-           worldCodeLineId: us,
-           content: ns,
-           chatterEId: cs,
-           chatterObjectsToReplay: Es
-         } = ws;
-         return {
-           serverChatMsgId: null !== Gs && void 0 !== Gs ? Gs : null,
-           worldCodeLineId: null !== us && void 0 !== us ? us : null,
-           content: ns,
-           author: cs ? ss(cs) : null,
-           hiddenFromReplay: !0 === Es
-         }
-       }))
- ... (10 more removed lines; see GitHub link above)
+       const Wr = [];
+       let or = [];
+       for (const [xr, Vr] of rr.entries()) {
+         var mr;
+         "space" === Vr.kind && (" " !== Vr.text || "icon" !== (null === (mr = rr[xr + 1]) || void 0 === mr ? void 0 : mr.kind)) ? (or.length > 0 && Wr.push(or), Wr.push([Vr]), or = []) : or.push(Vr)
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L959-L981` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L748) · [Before (L959-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L959-L981)

```diff
-     }
- 
-     function Qs(ss) {
-       return [{
-         translationKey: `touchKeys:${ss}`
-       }]
-     }
-     const Ms = {
-       open: Qs("open"),
-       close: Qs("close"),
-       milk: Qs("milk"),
-       shear: Qs("shear"),
-       tame: Qs("tame"),
-       feed: Qs("feed"),
-       ride: Qs("ride")
-     };
- ... (7 more removed lines; see GitHub link above)
+       return or.length > 0 && Wr.push(or), Wr
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L984` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L751) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L984)

```diff
-   42706: (ss, ws, Gs) => {
+   6977: (rr, Wr, or) => {
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L986-L1048` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L753-L754) · [Before (L986-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L986-L1048)

```diff
-       d: () => Vx
-     });
-     var us = {};
-     Gs.r(us), Gs.d(us, {
-       BloxdWasmFetchError: () => OE.c,
-       BloxdWasmHttpError: () => OE.d,
-       BloxdWasmIntegrityError: () => OE.f,
-       BloxdWasmTimeoutError: () => OE.g,
-       MAX_RETRY_AFTER_MS: () => OE.l,
-       PROMISE_HOOK_CODES: () => IE.d,
-       RETRY_DELAYS_MS: () => OE.n,
-       STALL_TIMEOUT_MS: () => OE.o,
-       WASM_HOOKS_ENFORCED: () => hE.e,
-       WasmBufferView: () => TE.d,
-       bloxdTextureWasmUrl: () => HE.b,
-       bloxdWasmCore: () => zE.e,
- ... (47 more removed lines; see GitHub link above)
+       b: () => Kr,
+       e: () => zr
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1050-L1325` → after: `L756-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L756-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L756-L766) · [Before (L1050-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1050-L1325)

```diff
-     Gs(40396);
-     var ns = Gs(39726),
-       cs = Gs(11897),
-       Es = Gs(39731),
-       Ks = Gs(418);
- 
-     function bs(ss, ws) {
-       return {
-         item: ss,
-         scale: ws,
-         billboard: arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         thrownRole: !0
-       }
-     }
-     var os = Gs(37090),
-       Zs = Gs(11861),
- ... (260 more removed lines; see GitHub link above)
+     var mr = or(1565),
+       xr = or(25);
+     var Vr = or(423);
+     var Zr = or(699);
+     var dr = or(3903),
+       Rr = or(6985),
+       gr = or(7008),
+       Xr = or(7020);
+     class nr {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         this.id = rr, this.type = Wr, this.parameters = or, this.tearDownNotification = mr, this.onDonePromise = xr, this.resolveRequest = Vr
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1328-L1358` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L769) · [Before (L1328-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1328-L1358)

```diff
- 
-     function Pw(ss) {
-       return ss.flatMap((ss => {
-         var ws;
-         return "string" === typeof ss ? [ss] : [ss.nodeName, ...Pw(null !== (ws = ss.children) && void 0 !== ws ? ws : [])]
-       }))
-     }
- 
-     function xw(ss, ws, Gs) {
-       ws.name = `${Gs}SkeletalVehicleMat`;
-       const us = (0, zs.hb)(ws);
-       (0, zs.G)(us), (0, Jw.e)(ws, (() => {
-         (0, Ew.e)(us, ss), (0, Ys.d)(us, !0)
-       })), (0, Jw.h)(ws)
-     }
-     const qw = {
- ... (15 more removed lines; see GitHub link above)
+     const Sr = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1360-L1416` → after: `L771-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L771-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L771-L777) · [Before (L1360-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1360-L1416)

```diff
-       constructor() {
-         this.bloxd = void 0, this.YZ = void 0
-       }
-       static sourcesFor(ss) {
-         const ws = Qw.sourcesByScene.get(ss);
-         if (ws) return ws;
-         const Gs = {
-           boxes: new Map,
-           particleEmitter: null
-         };
-         return Qw.sourcesByScene.set(ss, Gs), (0, Ns.d)(ss, (() => {
-           for (const ss of [...Gs.boxes.values(), Gs.particleEmitter]) null === ss || void 0 === ss || ss._rebuild()
-         })), Gs
-       }
-       init(ss) {
-         this.bloxd = ss, this.YZ = ss.YZ;
- ... (41 more removed lines; see GitHub link above)
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         this.id = rr, this.type = Wr, this.parameters = or, this.resolveRequest = mr, this.onDonePromise = xr, this.tearDownNotification = Vr, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
+         const Zr = zr[Wr];
+         if (!Zr) throw console.error(`No QTE implementation registered for type: ${Wr}`), new Error(`No QTE implementation registered for type: ${Wr}`);
+         this.implementation = new Zr(or, (rr => {
+           this.isCompleted = !0, this.resolveRequest(rr)
+         }), this.tearDownNotification), this.setupInputHandlers()
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1418-L1428` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L779-L780) · [Before (L1418-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1418-L1428)

```diff
-       addNoticeboardText(ss, ws, Gs) {
-         const {
-           anchor: us,
-           rot: ns,
-           width: Ks,
-           height: bs
-         } = ss;
-         this.removeBoard(...us);
-         const {
-           faceOffset: os
-         } = cs.i.find((ws => {
+       setupInputHandlers() {
+         this.mouseSub = xr.l.subscribe("QTEMouseState", (rr => {
```

#### 40. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1430` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L782) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1430)

```diff
-             root: Gs
+             isDown: Wr
```

#### 41. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1432-L1442` → after: `L784-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L784-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L784-L792) · [Before (L1432-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1432-L1442)

```diff
-           return Gs === this.bloxd.getMetaInfo(ss.rootId).rootName
-         })), [Zs, , Us] = cs.t[ns][1], [Ps, xs] = cs.j[ns], qs = os + .01, ks = [.5 + Zs * (Ks - 1) / 2 + Ps * qs, .5 - (bs - 1) / 2, .5 + Us * (Ks - 1) / 2 + xs * qs];
-         ws = (0, Es.k)(ws, Gs, Ks, bs);
-         const Qs = (0, Es.s)(Ks, bs),
-           Ms = Math.min(256, 1024 / Math.max(Qs.width, Qs.height));
-         this.addBoardTextEntity(us, 25 + Math.max(Ks, bs), (() => {
-           const ss = this.createBoardTextPlane(ws, Gs, Qs.width, Qs.height, Ms);
-           return ss.rotation = new ds.AP(0, (ns + 1) * Math.PI / 2, 0), {
-             mesh: ss,
-             offset: ks
-           }
+           this.isCompleted || this.implementation.handleMouseInput(Wr)
+         })), this.stopInputActions = (0, gr.j)((rr => {
+           this.isCompleted || !Sr.has(rr.action) && !(0, gr.f)(rr) || this.implementation.handleMouseInput(rr.down)
+         })), this.tickSub = xr.l.subscribe("noaTick", (rr => {
+           if (this.isCompleted) return;
+           const Wr = rr / 1e3;
+           this.implementation.handleTick(Wr)
+         })), this.stopShellTicks = (0, Rr.E)((() => {
+           this.isCompleted || this.implementation.handleTick(dr.r / 1e3)
```

#### 42. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1445-L1531` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L795-L797) · [Before (L1445-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1445-L1531)

```diff
-       createBoardTextPlane(ss, ws, Gs, us, cs) {
-         const {
-           Vo: Ks
-         } = this.YZ, {
-           Zq: bs
-         } = Ks, os = Math.round(cs * Gs), Zs = Math.round(cs * us), Us = (0, fs.h)(this.YZ, "BoardDynamicTexture", os, Zs, {
-           mipped: ms.g.trilinear,
-           unmipped: ms.g.bilinear
-         }), Ps = (0, Cs.u)(Ks, "BoardPlane", (0, gs.g)({
-           width: Gs,
-           height: us
-         })), xs = cs / 256, qs = (0, rs.j)(Us);
-         ns.c.fontSize = Es.c[ws].ingameFontSize * xs, ns.c.fontWeight = "bold", ns.c.font = "'Jetbrains Mono', monospace", hs.featureFlags.canSeePlayerWrittenText && ns.c.drawText(qs, ss, 0, (-10 - 7 * ws) * xs, os, Zs), (0, fs.o)(Us);
-         const {
-           mirror: ks
-         } = (0, as.c)({
- ... (71 more removed lines; see GitHub link above)
+       cleanup() {
+         var rr, Wr;
+         this.mouseSub && (xr.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (rr = this.stopInputActions) || void 0 === rr || rr.call(this), this.stopInputActions = null, null === (Wr = this.stopShellTicks) || void 0 === Wr || Wr.call(this), this.stopShellTicks = nu … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1533-L1546` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L799-L800) · [Before (L1533-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1533-L1546)

```diff
-       newParticleSystem(ss, ws) {
-         const Gs = Math.ceil("manualEmitCount" in ws ? ws.manualEmitCount : ws.emitRate * ws.maxLifeTime),
-           us = this.YZ.Vo.j_(`${ws.texture}|minLifetime${ws.minLifeTime}`, Gs);
-         if (us.texture = (0, ms.r)(ss, (0, ks.g)(ws.texture)), "timeFraction" in ws.colorGradients[0])
-           for (const ns of ws.colorGradients) {
-             const ss = ns.maxColor ? (0, Ts.k)(ns.maxColor) : void 0;
-             us.addColorGradient(ns.timeFraction, (0, Ts.k)(ns.minColor), ss)
-           } else {
-             const ss = .99;
-             us.addColorGradient(1, (0, Ts.o)(255, 255, 255, ss), (0, Ts.o)(255, 255, 255, 1)), us.useRampGradients = !0, us.addColorRemapGradient(0, ss, 1), us.addColorRemapGradient(1, ss, 1), Hs.b.applyRampColoursToPSystem(us, ws.colorGradients.map((ss => ss.color)))
-           }
-         us.blendMode = ws.blendMode, us.minLifeTime = ws.minLifeTime, us.maxLifeTime = ws.maxLifeTime, us.minEmitPower = ws.minEmitPower, us.maxEmitPower = ws.maxEmitPower, us.minSize = ws.minSize, us.maxSize = ws.maxSize, us.gravity = new ds.AP(ws.gravity[0], ws.gravity[1], ws.g … [truncated]
-         for (const ns of ws.velocityGradients) us.addVelocityGradient(ns.timeFraction, ns.factor, ns.factor2);
-         return us
+       async waitUntilDone() {
+         await this.onDonePromise
```

#### 44. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1548-L1552` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L802-L803) · [Before (L1548-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1548-L1552)

```diff
-       newSingleBurstParticleSystem(ss) {
-         const ws = this.YZ.Vo.RY(),
-           Gs = this.newParticleSystem(ws, ss);
-         (0, Ts.A)(this.YZ, Gs), Gs.createBoxEmitter(new ds.AP(Math.min(ss.dir1[0], ss.dir2[0]), Math.min(ss.dir1[1], ss.dir2[1]), Math.min(ss.dir1[2], ss.dir2[2])), new ds.AP(Math.max(ss.dir1[0], ss.dir2[0]), Math.max(ss.dir1[1], ss.dir2[1]), Math.max(ss.dir1[2], ss.dir2[2])), ne … [truncated]
-         new Hs.c(Gs, ss.maxLifeTime).emitAmount(ss.manualEmitCount), this.bloxd.client.gameRecorder.recordParticleEffectPlayed(ss)
+       getState() {
+         return this.implementation.getState()
```

#### 45. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1554-L1559` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L805-L806) · [Before (L1554-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1554-L1559)

```diff
-       tryRetainParticleShader(ss) {
-         if (ss instanceof Fs.b) return !1;
-         const ws = `${ss.blendMode}|${ss.useRampGradients}`,
-           Gs = Qw.warmParticleShaderKeys,
-           us = this.YZ.Vo.RY();
-         return Qw.warmedForScene !== us && (Qw.warmedForScene = us, Gs.clear()), !(Gs.has(ws) || Gs.size >= Qw.MAX_WARM_PARTICLE_SHADERS) && (Gs.add(ws), !0)
+       tearDown() {
+         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
```

#### 46. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1561-L1672` → after: `L808-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L808-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L808-L818) · [Before (L1561-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1561-L1672)

```diff
-       getEntityMesh(ss, ws, Gs) {
-         const us = this.YZ.Vo.RY();
-         if ("BloxdBlock" === ss) {
-           var ns, cs, Es;
-           const ss = Array.isArray(ws.size) ? ws.size[1] : ws.size,
-             us = null !== (ns = ws.meshOffset) && void 0 !== ns ? ns : ls().sq(0, ss / 2, 0),
-             Ks = ss + .3,
-             bs = Uw(this.YZ, ws.blockName, ws.size);
-           if ("number" === typeof bs) return Gs(bs), {
-             mN: bs,
-             mesh: null,
-             meshOffset: us,
-             nameYOffset: Ks
-           };
-           if (null !== bs) {
-             return {
- ... (96 more removed lines; see GitHub link above)
+     }
+     const Br = new mr.b,
+       Nr = new Map;
+     let Ur = null;
+     const zr = {
+       progressBar: class {
+         constructor(rr, Wr, or) {
+           var mr, xr, Vr, Zr;
+           this.resolveRequest = Wr, this.tearDownNotification = or, this.progress = 0, this.Ox = void 0, this.kx = void 0, this.hx = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const dr = rr;
+           this.Ox = null !== (mr = dr.Ox) && void 0 !== mr ? mr : .075, this.kx = null !== (xr = dr.kx) && void 0 !== xr ? xr : 1, this.progress = null !== (Vr = dr.wx) && void 0 !== Vr ? Vr : 30, this.hx = null !== (Zr = dr.hx) && void 0 !== Zr && Zr, this.parameters = dr
```

#### 47. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1674-L1760` → after: `L820-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L820-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L820-L840) · [Before (L1674-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1674-L1760)

```diff
-         if ("Leaderboard" === ss) {
-           var ys, Fs, Hs, Ts, Rs;
-           const ss = ws.eId,
-             us = function(ss, ws, Gs, us) {
-               var ns, cs;
-               let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-               const Ks = ss.RY(),
-                 bs = Math.min(4096, Ks.NP().getCaps().maxTextureSize),
-                 os = (0, Ss.h)(ws, bs),
-                 {
-                   width: Zs,
-                   height: Us
-                 } = os,
-                 Ps = (0, rs.k)(Ks, "Leaderboard", {
-                   width: os.pixelWidth,
-                   height: os.pixelHeight,
- ... (71 more removed lines; see GitHub link above)
+         handleMouseInput(rr) {
+           rr && !this.isCompleted && (this.clickCount++, this.progress += this.kx, this.progress >= 100 && this.complete(!0))
+         }
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.Ox, this.hx && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
+         }
+         complete(rr) {
+           this.isCompleted = !0, this.resolveRequest(rr)
+         }
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1763` → after: `L843-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L843-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L843-L848) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1763)

```diff
-         if ("ParticleEmitter" === ss) {
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       timedClick: class {
+         constructor(rr, Wr, or) {
```

#### 49. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1765-L1777` → after: `L850-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L850-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L850-L873) · [Before (L1765-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1765-L1777)

```diff
-           const {
-             particleSystem: ss,
-             mesh: us
-           } = this.getParticleEmitter(ws, ws.eId, ws.nodeName);
-           if ((0, ts.H)(ws.eId)) console.error("No eId specified for mesh particle system, will not be possible to update it");
-           else {
-             var Vs;
-             (0, ts.H)(this.bloxd.meshParticleSystems[ws.eId]) && (this.bloxd.meshParticleSystems[ws.eId] = {});
-             const Gs = null !== (Vs = ws.nodeName) && void 0 !== Vs ? Vs : "__root__";
-             this.bloxd.meshParticleSystems[ws.eId][Gs] = ss, ss.onDispose = () => {
-               var ss, us;
-               (0, ts.H)(null === this || void 0 === this || null === (ss = this.bloxd) || void 0 === ss || null === (us = ss.meshParticleSystems) || void 0 === us ? void 0 : us[ws.eId]) || (delete this.bloxd.meshParticleSystems[ws.eId][Gs], 0 === Object.keys(this.bloxd.meshPartic … [truncated]
-             }
+           this.resolveRequest = Wr, this.tearDownNotification = or, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = rr, this.timeWindowMs = null !== (mr = this.parameters.Ix) && void … [truncated]
+         }
+         handleMouseInput(rr) {
+           if (!rr || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(rr) {
+           this.isCompleted = !0, this.resolveRequest(rr)
+         }
+         getState() {
+           const rr = Date.now() - this.startTime,
+             Wr = Math.max(0, this.timeWindowMs - rr);
+ ... (8 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1779-L1783` → after: `L875-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L875-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L875-L936) · [Before (L1779-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1779-L1783)

```diff
-           return this.YZ.Vo.qq(us), Gs(us), {
-             mN: null,
-             mesh: us,
-             meshOffset: null !== (Ws = ws.meshOffset) && void 0 !== Ws ? Ws : ls().sq(0, ws.height / 2, 0),
-             nameYOffset: ws.height + .3
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       gravityBar: class {
+         constructor(rr, Wr, or) {
+           var mr;
+           this.resolveRequest = Wr, this.tearDownNotification = or, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const xr = rr;
+           this.parameters = {
+             ...xr,
+             qx: Vr.c.clamp(xr.qx, .05, 1)
+           }, this.progress = null !== (mr = xr.wx) && void 0 !== mr ? mr : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(rr) {
+ ... (46 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1786` → after: `L939-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L939-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L939-L944) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1786)

```diff
-         if ("Person" === ss) {
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       precisionBar: class {
+         constructor(rr, Wr, or) {
```

#### 52. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1788-L1800` → after: `L946-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L946-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L946-L964) · [Before (L1788-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1788-L1800)

```diff
-           const ss = this.YZ.Vo.lN,
-             us = (0, Bs.k)("Player");
-           ss.Rm(us, !0), ss.setPosition(us, 0, 0, 0), ss.setRotationEuler(us, 0, 0, 0), ss.set(us, "aOpacity", 1), ss.x_(us, "aOpacity", 1);
-           const ns = null === (Ls = (0, Ps.n)("head", null === (ps = ws.textures) || void 0 === ps ? void 0 : ps.head)) || void 0 === Ls ? void 0 : Ls.personModel;
-           for (const ws in null === ns || void 0 === ns ? void 0 : ns.nodePositions) {
-             const [Gs, cs, Es] = ns.nodePositions[ws];
-             ss.setNodePosition(us, ss.getNamedNode(us, ws), Gs, cs, Es)
-           }
-           const cs = null !== (vs = ws.size) && void 0 !== vs ? vs : 1;
-           ss.setScale(us, cs, cs, -cs);
-           for (const Gs of xs.c) {
-             var sw;
-             Bs.e.Player.meshApi.updatePlayerCosmetic(null, us, Gs, null === (sw = ws.textures) || void 0 === sw ? void 0 : sw[Gs])
+           this.resolveRequest = Wr, this.tearDownNotification = or, this.startTime = void 0, this.speed = void 0, this.Px = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const gr = rr;
+           this.parameters = {
+             ...gr,
+             speed: null !== (mr = gr.speed) && void 0 !== mr ? mr : .5,
+             Px: Vr.c.clamp(gr.Px, .05, 1),
+             label: null !== (xr = gr.label) && void 0 !== xr ? xr : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (Zr = gr.icon) && void 0 !== Zr ? Zr : null,
+             scale: null !== (dr = gr.scale) && void 0 !== dr ? dr : 1,
+             rotation: null !== (Rr = gr.rotation) && void 0 !== Rr ? Rr : 0
+           }, this.speed = this.parameters.speed, this.Px = this.parameters.Px, this.startTime = Date.now()
+         }
+         handleMouseInput(rr) {
+           if (rr) {
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1802-L1806` → after: `L966-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L966-L984) · [Before (L1802-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1802-L1806)

```diff
-           return Gs(us), {
-             mN: us,
-             mesh: null,
-             meshOffset: null !== (fs = ws.meshOffset) && void 0 !== fs ? fs : ls().sq(0, 0, 0),
-             nameYOffset: (null !== (is = null === ns || void 0 === ns ? void 0 : ns.height) && void 0 !== is ? is : qs.i.ek) * cs + .5
+         }
+         handleTick() {
+           this.isCompleted || this.updateMarkerPosition()
+         }
+         updateMarkerPosition() {
+           const rr = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
+           this.markerPosition = rr <= .5 ? 2 * rr : 2 - 2 * rr
+         }
+         complete(rr) {
+           this.isCompleted = !0, this.resolveRequest(rr)
+         }
+         getState() {
+           return this.updateMarkerPosition(), {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1812-L1823` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L987-L988) · [Before (L1812-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1812-L1823)

```diff
-       }
-       getParticleEmitter(ss, ws, Gs) {
-         const us = `ParticleEmitter|${JSON.stringify(ss)}`,
-           ns = this.YZ.Vo.RY(),
-           cs = Qw.sourcesFor(ns);
-         if (!cs.particleEmitter) {
-           const ss = (0, Cs.u)(this.YZ.Vo, `${us}EntityMesh`, (0, gs.d)({
-             width: 1,
-             height: 1,
-             depth: 1
-           }));
-           ss.visibility = 0, ss.XP = !0, ss.iP = !0, ss.Rm(!1), ss.Pq = !1, (0, Is.g)(ss) || ss.RY().vN(ss), (0, vs.h)(ss), cs.particleEmitter = ss
+         tearDown() {
+           this.tearDownNotification()
```

#### 55. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1825-L1831` → after: `L990-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L990-L993) · [Before (L1825-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1825-L1831)

```diff
-         const Es = cs.particleEmitter.createInstance(`${us}EntityMeshInstance`);
-         Es.Ro.set(ss.width, ss.height, ss.depth), Es.Pq = !1, Es.position.set(0, 0, 0);
-         const Ks = this.newMeshParticleSystem(Es, ss);
-         if ((0, ts.H)(ss.dir1) || (Ks.direction1._x = ss.dir1[0], Ks.direction1._y = ss.dir1[1], Ks.direction1._z = ss.dir1[2]), (0, ts.H)(ss.dir2) || (Ks.direction2._x = ss.dir2[0], Ks.direction2._y = ss.dir2[1], Ks.direction2._z = ss.dir2[2]), "ring" === ss.emitterShape && (Ks. … [truncated]
-           Ks.start();
-           const ss = this.getLatestParticleSystemUpdate(ws, Gs);
-           (0, ts.H)(ss) || (0, Ts.b)(Ks, ss)
+       },
+       rhythmClick: class {
+         constructor(rr, Wr, or) {
+           this.resolveRequest = Wr, this.tearDownNotification = or, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = rr, this.shrinkStartT … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1833-L1835` → after: `L995-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L995-L1001) · [Before (L1833-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1833-L1835)

```diff
-         return {
-           particleSystem: Ks,
-           mesh: Es
+         handleMouseInput(rr) {
+           if (!rr || this.isCompleted) return;
+           const Wr = this.getOuterCircleProgress();
+           if (Wr <= this.parameters.oV && Wr >= -this.parameters.oV) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.rV) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
```

#### 57. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1837-L1887` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1003-L1004) · [Before (L1837-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1837-L1887)

```diff
-       }
-     }
-     Qw.sourcesByScene = new WeakMap, Qw.MAX_WARM_PARTICLE_SHADERS = 12, Qw.warmParticleShaderKeys = new Set, Qw.warmedForScene = null;
-     var Mw = Gs(42022),
-       lw = Gs(41),
-       Cw = Gs(1428),
-       mw = Gs(676),
-       gw = Gs(6310),
-       rw = Gs(41639),
-       Dw = Gs(41768),
-       yw = Gs(394),
-       Fw = Gs(119),
-       zw = Gs(42207),
-       Ow = Gs(3436),
-       Iw = Gs(43822);
-     class ew extends Ow.EventEmitter {
- ... (35 more removed lines; see GitHub link above)
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, Zr.E)(this.parameters.mV) && this.misses > this.parameters.mV ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 58. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1889-L1947` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1006-L1008) · [Before (L1889-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1889-L1947)

```diff
-       }
-       I5(ss) {
-         this.element.appendChild(ss)
-       }
-       rV() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         ss || (this.YZ.camera.o5 = !0), this.SF.Dk = !!ss && this.T_
-       }
-       S_(ss) {
-         this.SF.L_ = !!ss && this.R_ && this.T_
-       }
-       get Q_() {
-         return this.k_.Q_
-       }
-       get M_() {
-         return this.k_.M_
- ... (43 more removed lines; see GitHub link above)
+         handleTick() {
+           if (this.isCompleted) return;
+           this.getOuterCircleProgress() < -this.parameters.oV && this.handleMiss()
```

#### 59. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1949-L2041` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1010-L1011) · [Before (L1949-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L1949-L2041)

```diff
-       }
-     }
-     var hw = Gs(5229),
-       Sw = Gs.n(hw),
-       tw = Gs(43832),
-       Rw = Gs.n(tw);
-     var Ww = Gs(43837),
-       Vw = Gs(431);
-     class Lw {
-       constructor(ss, ws, Gs, us, ns, cs, Es) {
-         this.SZ = new Ww(ss.base, ss.vec), this.aj = ws, this.N7 = !0, this.friction = Gs, this.restitution = us, this.gravityMultiplier = ns, this.AZ = cs, this.R7 = !!Es, this.cU = -1, this.fluidDrag = -1, this.fluidDragVert = -1, this.fluidDragHoriz = -1, this.iZ = null, this. … [truncated]
-       }
-       loadFromCopy(ss) {
-         this.SZ.base[0] = ss.SZ.base[0], this.SZ.base[1] = ss.SZ.base[1], this.SZ.base[2] = ss.SZ.base[2], this.SZ.vec[0] = ss.SZ.vec[0], this.SZ.vec[1] = ss.SZ.vec[1], this.SZ.vec[2] = ss.SZ.vec[2], this.SZ.max[0] = ss.SZ.max[0], this.SZ.max[1] = ss.SZ.max[1], this.SZ.max[2] = s … [truncated]
-       }
-       loadStateFromCopy(ss) {
- ... (77 more removed lines; see GitHub link above)
+         getOuterCircleProgress() {
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.WV
```

#### 60. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2043-L2087` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1013-L1014) · [Before (L2043-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L2043-L2087)

```diff
-         this.setStamp(this.nextStamp(Gs)), this.suppliedSinceSync = !0
-       }
-       stampWithin(ss) {
-         return Math.max(0, this.clockMs() - Math.ceil(ss))
-       }
-       evictTo(ss, ws) {
-         this.Xo.evict(4294967295, ws), this.Xo.TU() > ss && (this.capEvicted += this.Xo.evict(ss, ws))
-       }
-       clockMs() {
-         return Math.floor(performance.now() - this.startMs)
-       }
-       nextStamp(ss) {
-         return Math.max(this.stamp - ss >= 1e3 ? this.stamp : this.stamp + 1, ss)
-       }
-       idleBefore(ss) {
-         return Math.max(0, ss - 1e3 * this.idleSeconds)
- ... (29 more removed lines; see GitHub link above)
+         complete(rr) {
+           this.isCompleted = !0, this.resolveRequest(rr)
```

#### 61. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2089-L28259` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1016) · [Before (L2089-L28259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L2089-L28259)

```diff
-         ss.markBloxdWasmFailed(Gs);
-         const {
-           prefix: ws,
-           suffix: Es
-         } = sG, os = new iw(`${ws}${us}: ${ns} ${Ks?"trapped":"threw"} (${bs})${Es}`);
-         throw cs.fatal(os), os
-       }
-       Ks && ss.markBloxdWasmFailed(Gs);
-       const os = `${Es}${Ks?", and wasm is off from now on":""}`;
-       GG(`${us} ${Ks?"trap":"error"}`, (() => new Error(`wasm physics: ${us}: ${ns} ${Ks?"trapped":"threw"} (${bs}), so ${os}`)), cs, !Ks)
-     }
- 
-     function GG(ss, ws, Gs, us) {
-       var ns;
-       let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Aw;
-       const Es = performance.now(),
- ... (26155 more removed lines; see GitHub link above)
+         getState() {
```

#### 62. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28261-L29089` → after: `L1018-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1018-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1018-L1027) · [Before (L28261-L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L28261-L29089)

```diff
-             renderDistance: null !== (Gs = null === Ks || void 0 === Ks ? void 0 : Ks.oV[0]) && void 0 !== Gs ? Gs : null,
-             renderDistanceVertical: null !== (us = null === Ks || void 0 === Ks ? void 0 : Ks.oV[1]) && void 0 !== us ? us : null,
-             knownChunks: null !== (ns = null === Ks || void 0 === Ks ? void 0 : Ks.mq.count()) && void 0 !== ns ? ns : null,
-             liveParticleSystems: null !== (cs = null === Es || void 0 === Es ? void 0 : Es.Vo.REs()) && void 0 !== cs ? cs : null,
-             joinsInPage: ws,
-             ...(0, sn.b)(),
-             ...(0, wn.d)(ss)
-           }
-         }(Gs.gameNameWithVariation, cs)));
-       let Ks = !1;
-       try {
-         const ss = qs.d.hasPlayedFirstGame ? await qs.d.playOnSubsequentGame(ns, ws) : await qs.d.playOnFirstGame(ns, ws);
-         return Ks = !ss.isError(), ss
-       } finally {
-         Ks || Es.end()
-       }
- ... (813 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               rV: this.parameters.rV,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 63. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29093-L29107` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1030-L1031) · [Before (L29093-L29107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29093-L29107)

```diff
-         if (++this.updates >= 30 && (this.updates = 0, Us ||= 3 * Ps < 2 * this.visibleCount && 2 * this.recordedCount > 3 * (Ps + 4)), Us) {
-           this.recordedOn = Es, this.updates = 0, this.visibleCount = Ps;
-           let us = 0;
-           const Zs = 8;
-           for (let Es = 1; Es < this.top; Es++) {
-             let Us = bs[Es];
-             if (0 === Us) {
-               const us = cs[3 * Es],
-                 Ks = cs[3 * Es + 1],
-                 bs = cs[3 * Es + 2];
-               Us = gs(ss, us * Gs - ws[0] - Zs, Ks * Gs - ws[1] - Zs, bs * Gs - ws[2] - Zs, Gs + 2 * Zs, .25, Gs) && (null === ns || ns.isDrawn(us, Ks, bs)) ? 1 : 0
-             }
-             os[Es] = Us, us += Us & Ks[Es]
-           }
-           this.recordedCount = us
+         tearDown() {
+           this.tearDownNotification()
```

#### 64. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29111` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1034) · [Before (L29111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29111)

```diff
-     }
+     };
```

#### 65. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29113-L29115` → after: `L1036-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1036-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1036-L1041) · [Before (L29113-L29115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29113-L29115)

```diff
-     function Cs(ss) {
-       var ws;
-       return null === (ws = ss.uq) || void 0 === ws ? void 0 : ws.VGs
+     function Dr() {
+       (0, Xr.h)(dr.y.Qte, Ur ? dr.y.Qte : 0), Ur ? xr.l.Un("qteStateUpdated", Ur.getState()) : xr.l.Un("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 66. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29117-L29126` → after: `L1043-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1043-L1045) · [Before (L29117-L29126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29117-L29126)

```diff
- 
-     function ms(ss, ws, Gs, us, ns, cs) {
-       let Es = 0,
-         Ks = !1,
-         bs = 0,
-         os = 0,
-         Zs = 0;
-       for (let Us = 0; Us < Gs; Us++) {
-         const Gs = ws[Us];
-         1 === us[ss[Us]] && (Ks && Zs - os <= ns || (Ks && (cs[2 * Es] = bs, cs[2 * Es + 1] = os - bs, Es++), Ks = !0, bs = Zs), os = Gs), Zs = Gs
+     class pr {
+       constructor(rr, Wr) {
+         this.resultPromise = rr, this.tearDownQTE = Wr
```

#### 67. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29128-L29130` → after: `L1047-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1047-L1049) · [Before (L29128-L29130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29128-L29130)

```diff
-       if (Ks) {
-         if (0 === Es && 0 === bs && os === Zs) return -1;
-         cs[2 * Es] = bs, cs[2 * Es + 1] = os - bs, Es++
+       static create(rr, Wr, or) {
+         const mr = Promise.race([rr, Wr]);
+         return new pr(mr, or)
```

#### 68. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29132-L29143` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1051-L1052) · [Before (L29132-L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29132-L29143)

```diff
-       return Es
-     }
- 
-     function gs(ss, ws, Gs, us, ns, cs, Es) {
-       let Ks = 0;
-       for (let bs = 0; bs < 24; bs += 4) {
-         const os = ss[bs],
-           Zs = ss[bs + 1],
-           Us = ss[bs + 2],
-           Ps = os * (os >= 0 ? ws + ns : ws) + Zs * (Zs >= 0 ? Gs + ns : Gs) + Us * (Us >= 0 ? us + ns : us) + ss[bs + 3];
-         0 === bs && (Ks = Math.max(Ps, 0));
-         if (Ps + (4 === bs ? Es : bs >= 8 ? cs * Ks : 0) < 0) return !1
+       async getResult() {
+         return await this.resultPromise
```

#### 69. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29147-L29163` → after: `L1055-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1055-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1055-L1068) · [Before (L29147-L29163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29147-L29163)

```diff
-     const rs = 1e-4;
- 
-     function Ds(ss, ws, Gs, us, ns, cs, Es) {
-       const Ks = (Gs.x + us.x) / 2,
-         bs = (Gs.y + us.y) / 2,
-         os = (Gs.z + us.z) / 2,
-         Zs = (us.x - Gs.x) / 2,
-         Us = (us.y - Gs.y) / 2,
-         Ps = (us.z - Gs.z) / 2;
-       for (let xs = 0; xs < 3; xs++) {
-         const Gs = 0 === xs ? ns : 1 === xs ? cs : Es,
-           us = ss[ws + xs],
-           qs = ss[ws + 4 + xs],
-           ks = ss[ws + 8 + xs],
-           Qs = us * Ks + qs * bs + ks * os + ss[ws + 12 + xs],
-           Ms = Math.abs(us) * Zs + Math.abs(qs) * Us + Math.abs(ks) * Ps;
- ... (1 more removed lines; see GitHub link above)
+     class Kr {
+       static queueQTE(rr, Wr, or) {
+         let mr, xr;
+         const Vr = new Promise((rr => {
+             mr = rr
+           })),
+           Zr = new Promise((rr => {
+             xr = () => {
+               rr("qteTornDown")
+             }
+           })),
+           dr = Promise.race([Vr, Zr]).then((() => {})),
+           Rr = new nr(rr, Wr, or, xr, dr, mr);
+         return Nr.set(rr, Rr), Br.enqueue(Rr), Ur || this.processNextQTE(), pr.create(Vr, Zr, xr)
```

#### 70. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29165-L29195` → after: `L1070-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1070-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1070-L1082) · [Before (L29165-L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29165-L29195)

```diff
-       return !0
-     }
- 
-     function ys(ss) {
-       var ws;
-       const Gs = ss.material,
-         us = null !== (ws = Gs.Ous) && void 0 !== ws ? ws : [Gs];
-       for (const ns of us)
-         if (ns && ns.needAlphaBlendingForMesh(ss)) return !1;
-       return !0
-     }
- 
-     function Fs(ss) {
-       if (!ss.computeWorldMatrix(!0).isIdentity()) return null;
-       const ws = ss.getVerticesData("position");
-       if (!ws || ws.length < 3) return null;
- ... (15 more removed lines; see GitHub link above)
+       static async processNextQTE() {
+         if (Ur || Br.Mn()) return void(Br.Mn() && Ur && (Ur = null, Dr()));
+         const rr = await Br.dequeue();
+         if (!Nr.has(rr.id)) return void await this.processNextQTE();
+         Nr.delete(rr.id);
+         const Wr = new Er(rr.id, rr.type, rr.parameters, rr.resolveRequest, rr.onDonePromise, rr.tearDownNotification);
+         Ur = Wr, Dr();
+         try {
+           await Wr.waitUntilDone()
+         } catch (or) {
+           console.error("Error while waiting for QTE to resolve:", or.stack)
+         }
+         Ur === Wr && (Ur.cleanup(), Ur = null, Dr()), await this.processNextQTE()
```

#### 71. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29197-L29199` → after: `L1084-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1084-L1087) · [Before (L29197-L29199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29197-L29199)

```diff
-       return {
-         min: Gs,
-         max: us
+       static cancelQTE(rr) {
+         if (Ur && Ur.id === rr) return Ur.tearDown(), Ur = null, Dr(), void this.processNextQTE();
+         const Wr = Nr.get(rr);
+         Wr && (Nr.delete(rr), Wr.tearDownNotification())
```

#### 72. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29201-L29295` → after: `L1089-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1089-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1089-L1100) · [Before (L29201-L29295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29201-L29295)

```diff
-     }
-   },
-   42771: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs,
-       d: () => ns,
-       f: () => bs,
-       j: () => Us
-     });
-     var us = Gs(41183);
-     const ns = 0,
-       cs = 3,
-       Es = 4,
-       Ks = new Map([
-         [ns, us.b.ALPHA_ONEONE],
-         [1, us.b.ALPHA_COMBINE],
- ... (79 more removed lines; see GitHub link above)
+       static getCurrentState() {
+         return Ur ? Ur.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
+         }
+       }
+       static reset() {
+         Ur && (Ur.tearDown(), Ur = null), Nr.forEach(((rr, Wr) => {
+           this.cancelQTE(Wr)
+         })), Br.emptyQueue(), Nr.clear(), Dr()
```

#### 73. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29299-L29320` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1104) · [Before (L29299-L29320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29299-L29320)

```diff
-   42813: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => bs,
-       d: () => Es,
-       e: () => cs,
-       f: () => Ks,
-       h: () => os,
-       j: () => us,
-       l: () => qs,
-       p: () => Us,
-       s: () => Zs,
-       v: () => Ps,
-       w: () => ks
-     });
-     const us = [128, 64, 128],
-       ns = [us[0] / 2, us[1] / 2, us[2] / 2],
- ... (6 more removed lines; see GitHub link above)
+   7040: (rr, Wr, or) => {
```

#### 74. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29322-L29359` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1106) · [Before (L29322-L29359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29322-L29359)

```diff
-       return [Math.floor(ss[0]) - ns[0], Math.floor(ss[1]) - ns[1], Math.floor(ss[2]) - ns[2]]
-     }
- 
-     function Us(ss, ws) {
-       const Gs = us,
-         ns = {
-           lo: [0, 0, 0],
-           size: [Gs[0], Gs[1], Gs[2]]
-         };
-       if (!ss) return [ns];
-       const cs = [];
-       for (let us = 0; us < 3; us++) {
-         const Es = ws[us] - ss[us];
-         if (Math.abs(Es) >= Gs[us]) return [ns];
-         if (0 === Es) continue;
-         const Ks = [0, 0, 0],
- ... (22 more removed lines; see GitHub link above)
+       return `#${[0,1,2].map((Wr=>Math.round(Math.min(255,Math.max(0,rr[Wr]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 75. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29364-L29405` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1110) · [Before (L29364-L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29364-L29405)

```diff
-       const ws = Math.hypot(ss[0], ss[1], ss[2]);
-       if (ws < 1e-4) return [...xs];
-       const Gs = ss[1] >= 0 ? 1 : -1;
-       return [Gs * ss[0] / ws, Gs * ss[1] / ws, Gs * ss[2] / ws]
-     }
- 
-     function ks(ss, ws, Gs) {
-       if (Gs.length > bs) throw new Error(`Sun shadows: ${Gs.length} volume boxes, past ${bs}`);
-       const us = new DataView(ss, 0, os);
-       for (let cs = 0; cs < 3; cs++) us.setFloat32(4 * cs, ws[cs], !0);
-       us.setUint32(12, Gs.length, !0);
-       let ns = 0;
-       return Gs.forEach(((ss, ws) => {
-         let {
-           lo: Gs,
-           size: cs
- ... (26 more removed lines; see GitHub link above)
+       return [parseInt(rr.slice(1, 3), 16), parseInt(rr.slice(3, 5), 16), parseInt(rr.slice(5, 7), 16)]
```

#### 76. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29408` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1113) · [Before (L29408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29408)

```diff
-       c: () => cs,
+       b: () => xr,
```

#### 77. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29412-L29444` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1117) · [Before (L29412-L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29412-L29444)

```diff
-   42808: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ns,
-       f: () => cs,
-       g: () => us
-     });
-     const us = {
-         texture: 20,
-         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
-         size: 512,
-         workgroups: 64,
-         bindings: {
-           out: 0
-         },
-         entries: {
-           bake: "bloxdSkyCellsBake"
- ... (17 more removed lines; see GitHub link above)
+   7061: (rr, Wr, or) => {
```

#### 78. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29447-L29479` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1120) · [Before (L29447-L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29447-L29479)

```diff
-       e: () => Us
-     });
-     var us = Gs(11861),
-       ns = Gs(11889),
-       cs = Gs(11912);
-     const Es = [0, 0, 0, 1, 1, 1],
-       Ks = (0, ns.b)([
-         [2, 0, 2, 6, 6, 6]
-       ]),
-       bs = (0, ns.b)([
-         [3, 0, 3, 5, 5, 5]
-       ]),
-       os = (0, ns.b)([
-         [3, 3, 3, 5, 8, 5]
-       ]),
-       Zs = [0, 1, 2, 3].map((ss => (0, ns.b)((0, ns.j)([
- ... (17 more removed lines; see GitHub link above)
+       h: () => mr,
```

#### 79. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29481` → after: `L1122-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1122-L1123) · [Before (L29481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29481)

```diff
-       m: () => Es
+       m: () => Rr,
+       p: () => Zr
```

#### 80. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29483-L29484` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1125-L1126) · [Before (L29483-L29484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29483-L29484)

```diff
-     const us = ["starter_path", "portal_first"],
-       ns = "Iron Pickaxe",
+     const mr = ["sine", "triangle", "square", "sawtooth"],
+       xr = 55,
```

#### 81. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29486-L29531` → after: `L1128-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1128-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1128-L1262) · [Before (L29486-L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29486-L29531)

```diff
-         starter_path: {
-           title: "Starter Path",
-           steps: [{
-             key: "sell",
-             goal: "sell",
-             text: "Sell your dirt at Instant Sell",
-             icon: "Dirt"
-           }, {
-             key: "portal",
-             goal: "portal",
-             text: "Jump into the portal to go out into the world",
-             icon: "Compass"
-           }, {
-             key: "logs",
-             goal: "logs",
-             amount: 4,
- ... (30 more removed lines; see GitHub link above)
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+             exclaimLiftSemitones: 1.5
+           },
+           syllableMs: 60
+ ... (119 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L29536-L38943` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1267) · [Before (L29536-L38943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L29536-L38943)

```diff
-       return "logs" === ss.goal ? ss.amount : 1
-     }
-     const Ks = [{
-       title: "Starter Path done!",
-       text: "+100 gold. The world is yours.",
-       icon: "Gold Coin"
-     }, {
-       title: "Starter kit",
-       text: "A pickaxe, an axe and food to get you going",
-       icon: "Wood Pickaxe"
-     }, {
-       title: "Come back tomorrow",
-       text: `A free ${ns} is waiting for you`,
-       icon: ns
-     }, {
-       title: "Welcome back!",
- ... (9392 more removed lines; see GitHub link above)
+       return "string" !== typeof rr ? rr : Object.hasOwn(Vr, rr) ? Vr[rr] : null
```

#### 83. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L38947-L38990` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1271) · [Before (L38947-L38990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L38947-L38990)

```diff
-       return {
-         [ss]: [{
-           requires: [{
-             items: [ws],
-             amt: Gs
-           }],
-           produces: 4,
-           station: "Artisan Bench"
-         }]
-       }
-     }
- 
-     function Zs(ss, ws) {
-       return os(ss, ws, 3)
-     }
- 
- ... (28 more removed lines; see GitHub link above)
+       return Math.min(or, Math.max(Wr, rr))
```

#### 84. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L39007-L39019` → after: `L1275-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1275-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1275-L1279) · [Before (L39007-L39019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L39007-L39019)

```diff
-       var ws;
-       return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : ss
-     }
-   },
-   42776: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
-     });
-     var us = Gs(3018);
-     const ns = ["none", "idle", "now"];
- 
-     function cs() {
-       const ss = () => (0, us.y)();
+       const Wr = dr(rr.durationMs, 10, 500),
+         or = dr(rr.attackMs, 0, Wr),
+         {
+           intonation: xr
+         } = rr;
```

#### 85. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L39021-L39025` → after: `L1281-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1281-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1281-L1293) · [Before (L39021-L39025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L39021-L39025)

```diff
-         memoryBytes: () => (0, us.r)().buffer.byteLength,
-         reserveUpFront: ws => ss().sZ(ws),
-         reserveAhead: ws => ss().Ao(ws),
-         setCeiling: ws => {
-           ss().wZ(ws)
+         waveform: mr.includes(rr.waveform) ? rr.waveform : "sine",
+         pitchHz: dr(rr.pitchHz, 20, 4e3),
+         glideSemitones: dr(rr.glideSemitones, -24, 24),
+         durationMs: Wr,
+         attackMs: or,
+         releaseMs: dr(rr.releaseMs, 0, Wr - or),
+         lowpassHz: null === rr.lowpassHz ? null : dr(rr.lowpassHz, 20, 2e4),
+         volume: dr(rr.volume, 0, 2),
+         intonation: {
+           variationSemitones: dr(xr.variationSemitones, 0, 6),
+           declineSemitones: dr(xr.declineSemitones, 0, 12),
+           questionRiseSemitones: dr(xr.questionRiseSemitones, 0, 12),
+           exclaimLiftSemitones: dr(xr.exclaimLiftSemitones, 0, 12)
```

#### 86. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L39027-L39052` → after: `L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/117.js#L1295) · [Before (L39027-L39052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/117.js#L39027-L39052)

```diff
-         lowWater: () => ns[ss().Lo()] ?? "none",
-         stats: () => function(ss) {
-           const ws = new Uint32Array((0, us.r)().buffer, ss, 17),
-             Gs = ss => ws[ss] ?? 0,
-             ns = ss => ({
-               upFront: Gs(ss),
-               ahead: Gs(ss + 1),
-               onDemandInFrame: Gs(ss + 2),
-               onDemand: Gs(ss + 3)
-             });
-           return {
-             memoryBytes: Gs(0),
-             initialBytes: Gs(1),
-             liveBytes: Gs(2),
-             peakLiveBytes: Gs(3),
-             headroomBytes: Gs(4),
- ... (10 more removed lines; see GitHub link above)
+         syllableMs: dr(rr.syllableMs, 25, 200)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L4)

```diff
-   43172: (ss, ws, Gs) => {
+   40599: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L6)

```diff
-       d: () => Es,
+       c: () => xr,
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L9-L59` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L9-L14) · [Before (L9-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L9-L59)

```diff
-     var us = Gs(42455);
-     const ns = {
-         now: () => performance.now(),
-         after: (ss, ws) => {
-           const Gs = setTimeout(ws, ss);
-           return () => {
-             clearTimeout(Gs)
-           }
-         }
-       },
-       cs = us.c / us.f * 1e3 + 200;
-     class Es {
-       constructor(ss, ws, Gs) {
-         this.send = ss, this.isSuspended = ws, this.clock = Gs, this.sentAt = [], this.held = [], this.cancelFlush = null
-       }
-       push(ss, ws) {
- ... (35 more removed lines; see GitHub link above)
+     const mr = 3,
+       xr = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L63-L110` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L17) · [Before (L63-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L63-L110)

```diff
-   42704: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs,
-       f: () => ns
-     });
-     const us = new Map;
- 
-     function ns(ss, ws) {
-       us.set(ss, ws)
-     }
- 
-     function cs(ss) {
-       return ss ? us.get(ss) : void 0
-     }
-   },
-   43886: (ss, ws, Gs) => {
- ... (32 more removed lines; see GitHub link above)
+   40608: (rr, Wr, or) => {
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L113-L1076` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L20) · [Before (L113-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L113-L1076)

```diff
-       g: () => cs,
-       k: () => us
-     });
-     const ns = 4,
-       cs = 3
-   },
-   43230: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ns,
-       e: () => cs
-     });
-     var us = Gs(418);
-     const ns = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", " … [truncated]
-     class cs {
-       constructor(ss) {
-         this.importGame = ss, this.loads = new Map, this.loaded = new Map
- ... (948 more removed lines; see GitHub link above)
+       i: () => xr
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1078-L1114` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L22) · [Before (L1078-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1078-L1114)

```diff
-     var us = Gs(43252),
-       ns = Gs(43236);
-     const cs = us.j,
-       Es = us.r,
-       Ks = us.m;
- 
-     function bs(ss, ws, Gs, us) {
-       return Number.isFinite(ss) ? Math.min(Gs, Math.max(ws, ss)) : us
-     }
- 
-     function os(ss, ws, Gs) {
-       return void 0 !== ss && Number.isFinite(ss) ? Math.min(Gs, Math.max(ws, ss)) : void 0
-     }
- 
-     function Zs(ss) {
-       const ws = us.q.maxCoordinate;
- ... (21 more removed lines; see GitHub link above)
+     let mr = () => null;
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1117-L1120` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L25) · [Before (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1117-L1120)

```diff
-       if (!(0, ns.o)(ss, 3)) return;
-       const ws = Math.max(Math.abs(ss[0]), Math.abs(ss[1]), Math.abs(ss[2])),
-         Gs = Math.hypot(ss[0] / ws, ss[1] / ws, ss[2] / ws);
-       return 0 === ws || ws * Gs < us.q.minDirectionLength ? void 0 : [ss[0] / ws / Gs, ss[1] / ws / Gs, ss[2] / ws / Gs]
+       mr = rr
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1241` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L29) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1241)

```diff
-       return Number.isFinite(ss) ? ss : ws
+       return mr(rr, Wr)
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1300` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L32) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1300)

```diff
-   43181: (ss, ws, Gs) => {
+   6985: (rr, Wr, or) => {
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1302-L1433` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L34-L35) · [Before (L1302-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1302-L1433)

```diff
-       c: () => Es
-     });
-     var us = Gs(3961),
-       ns = Gs.n(us);
-     const cs = [1, 1, 1];
- 
-     function Es(ss) {
-       if (!ss) return [...cs];
-       try {
-         const [ws, Gs, us] = ns()(ss).rgb().array();
-         return [ws / 255, Gs / 255, us / 255]
-       } catch (ws) {
-         return console.warn(`Invalid groundArrowPath colour "${ss}":`, ws), [...cs]
-       }
-     }
-   },
- ... (116 more removed lines; see GitHub link above)
+       D: () => Lr,
+       E: () => Cr,
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1437-L1446` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L41-L48) · [Before (L1437-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1437-L1446)

```diff
-       P: () => Fs,
-       d: () => ys,
-       g: () => ms,
-       j: () => Bs,
-       k: () => es,
-       m: () => Ms,
-       q: () => rs,
-       s: () => Cs,
-       t: () => gs,
-       x: () => zs
+       Q: () => ar,
+       e: () => Fr,
+       i: () => Kr,
+       l: () => Or,
+       n: () => wr,
+       r: () => zr,
+       v: () => lr,
+       z: () => pr
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1448` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L50) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1448)

```diff
-     var us = Gs(7064);
+     var mr = or(6992);
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1457` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L59) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1457)

```diff
-       cs = null !== ss && void 0 !== ss ? ss : ns
+       Vr = null !== rr && void 0 !== rr ? rr : xr
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1549` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L151) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1549)

```diff
-       const cs = (0, us.l)(ws),
+       const Vr = (0, mr.i)(Wr),
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1581-L1618` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L183) · [Before (L1581-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1581-L1618)

```diff
-   7083: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => bs,
-       e: () => cs,
-       i: () => Ks
-     });
-     var us = Gs(3853),
-       ns = Gs(7089);
- 
-     function cs(ss) {
-       let {
-         action: ws,
-         flags: Gs
-       } = ss;
-       return "mid-fire" === ws && 0 !== (Gs & us.e.AltLeftClick)
-     }
- ... (22 more removed lines; see GitHub link above)
+   7016: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1622-L1624` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L186-L189) · [Before (L1622-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1622-L1624)

```diff
-       f: () => Es,
-       h: () => us,
-       j: () => Ks
+       e: () => Vr,
+       g: () => Zr,
+       k: () => mr,
+       o: () => dr
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1898` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L463) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1898)

```diff
-   7093: (ss, ws, Gs) => {
+   7020: (rr, Wr, or) => {
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1900-L1902` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L465-L467) · [Before (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1900-L1902)

```diff
-       c: () => Ks,
-       e: () => Es,
-       f: () => os
+       d: () => dr,
+       g: () => Zr,
+       h: () => gr
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1904-L1905` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L469-L470) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1904-L1905)

```diff
-     var us = Gs(3853),
-       ns = Gs(3858);
+     var mr = or(3903),
+       xr = or(3911);
```

#### 20. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1916` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L481) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1916)

```diff
-           ns !== ws && (ws = ns, ss(us.l.UiCapture, us.D.Keyboard, 0, 0, ns ? us.D.Keyboard : 0))
+           xr !== Wr && (Wr = xr, rr(mr.h.UiCapture, mr.y.Keyboard, 0, 0, xr ? mr.y.Keyboard : 0))
```

#### 21. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1940` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L505) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1940)

```diff
-       bs.set(us, (null !== (Gs = bs.get(us)) && void 0 !== Gs ? Gs : 0) & ~ss | ws & ss);
+       Rr.set(mr, (null !== (or = Rr.get(mr)) && void 0 !== or ? or : 0) & ~rr | Wr & rr);
```

#### 22. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1943-L2112` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L508) · [Before (L1943-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L1943-L2112)

```diff
-       return (0, ns.I)(ss, cs & ss)
-     }
-   },
-   43164: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ns
-     });
-     var us = Gs(838);
- 
-     function ns(ss, ws, Gs, ns, cs, Es, Ks, bs, os, Zs, Us) {
-       const Ps = us.i.zo,
-         xs = cs - Gs;
-       let qs = xs * (Es - ns);
-       Zs.fill(0, 0, qs);
-       for (let us = Math.floor((bs - 1) / Ps);
-         (us + 1) * Ps > Ks; us--) {
- ... (154 more removed lines; see GitHub link above)
+       return (0, xr.B)(rr, Vr & rr)
```

#### 23. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L2115` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L511) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L2115)

```diff
-   43301: (ss, ws, Gs) => {
+   11969: (rr, Wr, or) => {
```

#### 24. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L2120-L2187` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/118.js#L516-L518) · [Before (L2120-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/118.js#L2120-L2187)

```diff
-     var us = Gs(418),
-       ns = Gs(6265);
-     const cs = new Set(ns.o),
-       Es = new Map;
- 
-     function Ks(ss, ws) {
-       let Gs = Es.get(ws);
-       void 0 === Gs && (Gs = new Map, Es.set(ws, Gs));
-       let ns = Gs.get(ss);
-       return void 0 === ns && (ns = `${ss}${(0,us.A)(ws)}`, Gs.set(ss, ns)), ns
-     }
-   },
-   43252: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       D: () => Ks,
-       e: () => Us,
- ... (52 more removed lines; see GitHub link above)
+     var mr = or(11896);
+     const xr = "Air",
+       Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119];
+ export const ids = [119, 120];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L4)

```diff
-   7058: (ss, ws, Gs) => {
+   7003: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7-L9` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L9-L18) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L7-L9)

```diff
-       C: () => Is,
-       G: () => ls,
-       K: () => Es,
+       Bb: () => tr,
+       F: () => mr,
+       Fb: () => vr,
+       Gb: () => er,
+       H: () => Vr,
+       Hb: () => zr,
+       I: () => lr,
+       L: () => rW,
+       Lb: () => Dr,
+       M: () => Sr,
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11` → after: `L20-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L20-L657) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L11)

```diff
-       P: () => Fs,
+       Nb: () => Or,
+       Q: () => nr,
+       Rb: () => wr,
+       U: () => Xr,
+       Ub: () => Ir,
+       Vb: () => Tr,
+       X: () => Rr,
+       Y: () => Qr,
+       Yb: () => Mr,
+       ab: () => gr,
+       b: () => Kr,
+       dc: () => Hr,
+       e: () => pr,
+       eb: () => Ur,
+       g: () => Pr,
+       hb: () => Nr,
+ ... (622 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13-L16` → after: `L659-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L659-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L659-L681) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L13-L16)

```diff
-       g: () => ms,
-       j: () => Bs,
-       k: () => es,
-       m: () => Ms,
+       e: () => Ur,
+       ed: () => mr.Bb,
+       fc: () => ar,
+       gb: () => mr.x,
+       ge: () => Yr,
+       h: () => Nr,
+       hc: () => er,
+       id: () => mr.Fb,
+       ie: () => Tr,
+       jd: () => mr.Gb,
+       kb: () => mr.B,
+       kc: () => Or,
+       ke: () => gW,
+       l: () => nW,
+       ld: () => jr,
+       nc: () => fr,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L18-L20` → after: `L683-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L683-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L683-L698) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L18-L20)

```diff
-       s: () => Cs,
-       t: () => gs,
-       x: () => zs
+       qe: () => Lr,
+       rd: () => mr.Ub,
+       sc: () => kr,
+       sd: () => mr.Yb,
+       t: () => mr.g,
+       tb: () => mr.F,
+       tc: () => lr,
+       uc: () => RW,
+       ue: () => sr,
+       w: () => BW,
+       wb: () => mr.H,
+       wc: () => Kr,
+       wd: () => mr.$b,
+       yd: () => mr.dc,
+       ye: () => Gr,
+       z: () => wr
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22` → after: `L700-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L700-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L700-L708) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L22)

```diff
-     var us = Gs(7064);
+     var mr = or(7003),
+       xr = or(3903);
+     const Vr = Math.round(1e3 / mr.pc),
+       Zr = 4,
+       dr = 2;
+ 
+     function Rr() {
+       return crypto.getRandomValues(new Uint32Array(dr))
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24-L28` → after: `L710-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L710-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L710-L727) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L24-L28)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
-     };
-     let cs = ns;
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       Xr = 16,
+       nr = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       Sr = 3,
+       Er = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L31-L45` → after: `L730-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L730-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L730-L766) · [Before (L31-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L31-L45)

```diff
-       cs = null !== ss && void 0 !== ss ? ss : ns
-     }
- 
-     function Ks() {
-       return cs
-     }
-     const bs = new Set,
-       os = new Set;
-     let Zs = -1;
-     const Us = new Set,
-       Ps = new Set;
-     let xs = 0,
-       qs = 0;
-     const ks = new Set,
-       Qs = new Set;
+       return (rr.nametagsHidden ? Qr.NametagsHidden : 0) | (rr.crouchToggle ? Qr.CrouchToggle : 0) | (rr.bhopDisabled ? Qr.BhopDisabled : 0) | (rr.disableBobbing ? Qr.DisableBobbing : 0) | (null !== rr.ezTowering ? Qr.EzTowering : 0) | ("jump" === rr.ezTowering ? Qr.EzTowerJump : … [truncated]
+     }
+     const Nr = {
+         Flags: 0,
+         PhysicsVersion: 1,
+         InbuiltOverwritten: 2,
+         AltComplete: 3,
+         ProbeUsedProp: 4
+       },
+       Ur = {
+         Ready: 1,
+         SendFnReplaced: 2,
+         Butto: 4,
+         IdentityChanged: 32,
+         CheckFuncHit: 128,
+         OriginStackHit: 256
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L48-L49` → after: `L769-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L769-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L769-L966) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L48-L49)

```diff
-       return bs.add(ss), () => {
-         bs.delete(ss)
+       const Wr = {
+         off: 0,
+         lit: Er.CellLight,
+         all: Er.CellLight | Er.CellLightUnlit
+       } [rr.cellLight];
+       return (rr.showFog ? Er.ShowFog : 0) | (rr.lighting ? Er.Lighting : 0) | (rr.chunkFade ? Er.ChunkFade : 0) | Wr
+     }
+     const lr = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       Qr = {
+         NametagsHidden: 1,
+ ... (182 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L155-L435` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L970) · [Before (L155-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L155-L435)

```diff
-   7089: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ns,
-       d: () => cs,
-       f: () => Es,
-       h: () => us,
-       j: () => Ks
-     });
-     const us = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
-         F5: 7,
- ... (265 more removed lines; see GitHub link above)
+   6992: (rr, Wr, or) => {
```

#### 12. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L441` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L976) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L441)

```diff
-     let us = null;
+     var mr = or(6995);
```

#### 13. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L444` → after: `L979-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L979-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L979-L991) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L444)

```diff
-       us = ss
+       return "none" !== rr
+     }
+ 
+     function Vr(rr, Wr) {
+       if (!rr) return "none";
+       switch (Wr) {
+         case mr.kb.Drawn:
+           return "drawn";
+         case mr.kb.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L448-L697` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/119.js#L995) · [Before (L448-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/119.js#L448-L697)

```diff
-       us === ss && (us = null)
-     }
- 
-     function Es() {
-       var ss;
-       null === (ss = us) || void 0 === ss || ss()
-     }
-   },
-   7093: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ks,
-       e: () => Es,
-       f: () => os
-     });
-     var us = Gs(3853),
-       ns = Gs(3858);
- ... (234 more removed lines; see GitHub link above)
+       return "drawn" === rr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L4)

```diff
-   7080: (ss, ws, Gs) => {
+   7003: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13-L14` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L13-L15) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L13-L14)

```diff
-       Ib: () => Ms,
-       J: () => us,
+       H: () => Vr,
+       Hb: () => zr,
+       I: () => lr,
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L20-L21) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L18-L21)

```diff
-       O: () => ww,
-       Ob: () => Is,
-       Pb: () => Ws,
-       Qb: () => fs,
+       Nb: () => Or,
+       Q: () => nr,
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L25-L26) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L27)

```diff
-       Wb: () => zs,
+       Vb: () => Tr,
+       X: () => Rr,
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30-L34` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L29-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L30-L34)

```diff
-       Z: () => Zs,
-       Zb: () => Xs,
-       _: () => bs,
-       bb: () => rs,
-       cc: () => sw,
+       ab: () => gr,
+       b: () => Kr,
+       dc: () => Hr,
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L37-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L34-L37) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L37-L38)

```diff
-       h: () => ls,
-       ib: () => Qs,
+       g: () => Pr,
+       hb: () => Nr,
+       hc: () => Ar,
+       i: () => Lr,
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L40-L43` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L39-L41) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L40-L43)

```diff
-       k: () => is,
-       kb: () => Bs,
-       mb: () => Ts,
-       n: () => ms,
+       kc: () => fr,
+       m: () => ir,
+       nb: () => cr,
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L45-L47` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L43-L47) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L45-L47)

```diff
-       ob: () => hs,
-       pb: () => Hs,
-       r: () => qs,
+       oc: () => sr,
+       p: () => Cr,
+       pc: () => xr,
+       qb: () => br,
+       t: () => yr,
```

#### 9. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L52-L54` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L52-L55) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L52-L54)

```diff
-       xb: () => as,
-       yb: () => ps,
-       z: () => ys
+       w: () => Fr,
+       wb: () => Yr,
+       x: () => Zr,
+       xb: () => ur
```

#### 10. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L159` → after: `L160-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L160-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L160-L168) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L159)

```diff
-         Emptied: 6
+         Emptied: 6,
+         Stale: 7,
+         Audit: 8
+       },
+       Dr = {
+         Empty: 1,
+         OldGeneration: 2,
+         Waiting: 4,
+         KeptLast: 8
```

#### 11. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L355` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/120.js#L364) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/120.js#L355)

```diff
-       as = 2,
+       ur = 2,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L2)

```diff
- export const ids = [121];
+ export const ids = [120, 121];
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L17` → after: `L4-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L4-L517) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L4-L17)

```diff
-   40160: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Zs,
-       f: () => Ks,
-       i: () => os,
-       k: () => bs,
-       o: () => Cs
-     });
-     var us = Gs(710),
-       ns = Gs(2110),
-       cs = Gs(7080);
-     class Es {
-       constructor(ss, ws) {
-         this.width = ss, this.capacity = ws, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * ws)
+   42535: (rr, Wr, or) => {
+     var mr = {
+       "./67/67_Atlas.png": 29721,
+       "./67/67_Model.glb": 36094,
+       "./67/67_Reconstructed.glb": 36102,
+       "./67/variations/0_67_default.png": 29726,
+       "./Armour Collector/Armour Collector_Atlas.png": 29728,
+       "./Armour Collector/Armour Collector_Model.glb": 36108,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 36115,
+       "./Armour Collector/variations/0_armour collector_default.png": 29734,
+       "./Bear/BearSaddle_Atlas.png": 29743,
+       "./Bear/Bear_Atlas.png": 29745,
+       "./Bear/Bear_Model.glb": 36119,
+       "./Bear/variations/0_bear_default.png": 29748,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 29750,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 36124,
+ ... (498 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L19-L24` → after: `L519-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L519-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L519-L557) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L19-L24)

```diff
-       push(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Gs = this.data,
-           us = this.next * this.width;
-         for (let ns = 0; ns < this.width; ns++) Gs[us + ns] = ss[ws + ns];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       return mr[rr]
+     }
+     xr.keys = function() {
+       return Object.keys(mr)
+     }, xr.resolve = Vr, rr.exports = xr, xr.id = 42535
+   },
+   43172: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => Vr
+     });
+     var mr = or(43174),
+       xr = or.n(mr);
+ 
+     function Vr(rr) {
+       var Wr = [],
+         or = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26-L33` → after: `L559-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L559-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L559-L587) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L26-L33)

```diff
-       rows() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const Gs = [],
-           us = (this.next - this.size + this.capacity) % this.capacity;
-         for (let ns = 0; ns < this.size; ns++) {
-           const cs = (us + ns) % this.capacity * this.width;
-           this.data[cs + ss] >= ws && Gs.push(Array.from(this.data.subarray(cs, cs + this.width)))
+       return {
+         name: "collideEntities",
+         order: 70,
+         state: {
+           Bxr: !1,
+           lT: 1,
+           aT: 1,
+           callback: null,
+           rT: 0,
+           XT: 0
+         },
+         mw: null,
+         XM: null,
+         system: function(Zr, dr) {
+           for (var Rr = rr.Vk, gr = 0; gr < dr.length; gr++) {
+             var Xr = dr[gr].Txr,
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L35` → after: `L589-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L589-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L589-L597) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L35)

```diff
-         return Gs
+       };
+ 
+       function Zr(rr, Wr) {
+         var or = (rr[3] - rr[0]) / 2,
+           mr = rr[0] + or,
+           xr = rr[2] + or,
+           Vr = dr(mr, Wr[0], Wr[3]) - mr,
+           Zr = dr(xr, Wr[2], Wr[5]) - xr;
+         return Vr * Vr + Zr * Zr <= or * or
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L37-L38` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L599-L601) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L37-L38)

```diff
-       lines() {
-         return this.rows().map((ss => ss.join(",")))
+ 
+       function dr(rr, Wr, or) {
+         return rr < Wr ? Wr : rr > or ? or : rr
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L41-L75` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L604-L605) · [Before (L41-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L41-L75)

```diff
-     const Ks = 16,
-       bs = {
-         idle: 0,
-         Uo: 1,
-         EY: 2,
-         JY: 3,
-         Lq: 4
-       },
-       os = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
-       },
-       Zs = {
-         lockGained: 1,
- ... (19 more removed lines; see GitHub link above)
+   },
+   43233: (rr, Wr, or) => {
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L77-L81` → after: `L607-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L607-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L607-L623) · [Before (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L77-L81)

```diff
-       return "js" === ss ? Zs.jsClient : Zs.wasmClient
-     }
-     class ls {
-       constructor() {
-         this.steps = new Es(Ks, Us), this.events = new Es(xs.length, Us), this.frames = new Es(qs.length, Us), this.cameraSets = new Es(cs.h, 256), this.changes = new Es(Qs.length, 256)
+       return {
+         name: "collideTerrain",
+         order: 0,
+         state: {
+           callback: null
+         },
+         mw: function(Wr, or) {
+           var mr = rr.entities;
+           mr.RVr(Wr) && (mr.gVr(Wr).body.OB = function(or) {
+             var mr = rr.Vk.XVr(Wr).callback;
+             mr && mr(or, Wr)
+           })
+         },
+         XM: function(Wr, or) {
+           var mr = rr.entities;
+           mr.RVr(Wr) && (mr.gVr(Wr).body.OB = null)
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L84-L86` → after: `L626-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L626-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L626-L642) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L84-L86)

```diff
-     const Cs = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(xs.length), this.startedClient = null, this.startedAtMs = 0
+     or.r(Wr), or.d(Wr, {
+       default: () => mr
+     })
+   },
+   43254: (rr, Wr, or) => {
+     function mr(rr) {
+       return {
+         name: "nVr",
+         order: 99,
+         state: {
+           dL: 1.5
+         },
+         mw: null,
+         XM: null,
+         system: function(Wr, or) {
+           for (var mr = rr.camera.Y5, Vr = 0; Vr < or.length; Vr++) xr(or[Vr], mr, rr)
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L88-L89` → after: `L644-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L644-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L644-L652) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L88-L89)

```diff
-       get client() {
-         return this.startedClient
+     }
+ 
+     function xr(rr, Wr, or) {
+       if (or.Vk.SVr(rr.Txr)) {
+         var mr = or.Vk.N_(rr.Txr).mesh;
+         if (mr.metadata) {
+           var xr = Wr < rr.dL;
+           or.Yn.qmr(mr, !xr)
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L91-L92` → after: `L654-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L654-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L654-L685) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L91-L92)

```diff
-       start(ss, ws) {
-         this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : ws && this.allocate()
+     }
+     or.r(Wr), or.d(Wr, {
+       default: () => mr
+     })
+   },
+   43241: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => Vr
+     });
+     var mr = or(440),
+       xr = or.n(mr);
+ 
+     function Vr(rr) {
+       let Wr = 0;
+       const or = xr().create(),
+         mr = xr().create();
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L94-L95` → after: `L687-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L687-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L687-L715) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L94-L95)

```diff
-       lockGained() {
-         this.allocate(), this.change(Zs.lockGained)
+       return {
+         name: "JC",
+         order: rr.room ? 50 : 97,
+         state: {
+           pS: 0,
+           offset: null,
+           Dxr: null,
+           DVr: !0,
+           UVr: null,
+           NVr: !1,
+           EVr: 0
+         },
+         mw: function(or, mr) {
+           mr.offset = mr.offset ? xr().clone(mr.offset) : xr().create();
+           const Zr = rr.Vk.txr(or);
+           Zr && (Zr.vxr = !1, xr().set(Zr.nU, 0, 0, 0), xr().set(Zr.pVr, 0, 0, 0), xr().set(Zr.KVr, 0, 0, 0)), Wr++, Vr(mr, !1), Wr++, Vr(mr, !0)
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L97-L98` → after: `L717-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L717-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L717-L740) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L97-L98)

```diff
-       allocate() {
-         null === this.rings && (this.rings = new ls, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
+     }
+   },
+   43262: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => pr
+     });
+     var mr = or(440),
+       xr = or.n(mr),
+       Vr = or(42769),
+       Zr = or(42658),
+       dr = or(42771),
+       Rr = or(42675),
+       gr = or(43107);
+     const Xr = new Map,
+       nr = new Float32Array(3);
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L100` → after: `L742-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L742-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L742-L760) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L100)

```diff
-       step(ss, ws) {
+     }
+ 
+     function Er(rr) {
+       let Wr = Xr.get(rr);
+       return Wr || (Wr = {
+         atEntityPos: Sr(),
+         atMeshCentre: Sr()
+       }, Xr.set(rr, Wr)), Wr
+     }
+ 
+     function Br(rr, Wr, or) {
+       Wr.frame = (0, Rr.h)();
+       const mr = (0, gr.f)();
+       Wr.version === mr && Wr.x === or[0] && Wr.y === or[1] && Wr.z === or[2] || (Wr.levels.set((0, Vr.h)(rr, or)), Wr.x = or[0], Wr.y = or[1], Wr.z = or[2], Wr.version = mr)
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L102` → after: `L762-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L762-L764) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L102)

```diff
-         ss[ws + 6] !== bs.Lq && (null === (Gs = this.rings) || void 0 === Gs || Gs.steps.push(ss, ws))
+         const xr = rr.Vk.GK(Wr),
+           Vr = null === (mr = rr.Vk.N_(Wr)) || void 0 === mr ? void 0 : mr.offset;
+         Vr ? (nr[0] = xr[0] + Vr[0], nr[1] = xr[1] + Vr[1], nr[2] = xr[2] + Vr[2], Br(rr, or, nr)) : Br(rr, or, xr)
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L104-L106` → after: `L766-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L766-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L766-L842) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L104-L106)

```diff
-       cameraSet(ss, ws) {
-         var Gs;
-         null === (Gs = this.rings) || void 0 === Gs || Gs.cameraSets.push(ss, ws)
+       return or.levels
+     }
+     var Ur = or(42790);
+ 
+     function zr(rr, Wr) {
+       const or = Wr.rmr || Wr;
+       void 0 === or.Cxr?.aLightLevels && (or.Oxr("aLightLevels", 4), or.Cxr.aLightLevels = (0, Vr.m)());
+       const {
+         Cxr: mr
+       } = Wr;
+       !mr || void 0 !== mr.aLightLevels && null !== mr.aLightLevels && mr.aLightLevels !== or.Cxr?.aLightLevels || (mr.aLightLevels = (0, Vr.m)()), rr.Yn.QVr && or.material && rr.Yn.QVr(or.material)
+     }
+ 
+     function Dr(rr, Wr) {
+       const or = (0, Vr.j)(Wr);
+       for (const mr of or) zr(rr, mr);
+ ... (61 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L108-L112` → after: `L844-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L844-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L844-L858) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L108-L112)

```diff
-       mouseMove(ss, ws) {
-         const Gs = this.rings;
-         if (null === Gs) return;
-         const us = this.sample;
-         us[0] = ss.timeStamp, us[1] = performance.now(), us[2] = ss.movementX, us[3] = ss.movementY, us[4] = ws ? 1 : 0, Gs.events.push(us)
+     }
+   },
+   43163: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       PhysicsState: () => Vr,
+       default: () => Zr,
+       setFloatingYValue: () => gr,
+       eVr: () => Rr,
+       IVr: () => Xr
+     });
+     var mr = or(440),
+       xr = or.n(mr);
+     class Vr {
+       constructor() {
+         this.body = null, this.PW = null, this.oE = null
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L114-L118` → after: `L860-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L860-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L860-L889) · [Before (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L114-L118)

```diff
-       frame(ss, ws, Gs, us) {
-         const ns = this.rings;
-         if (null === ns || us === os.none) return;
-         const cs = this.sample;
-         cs[0] = performance.now(), cs[1] = ss, cs[2] = ws, cs[3] = Gs, cs[4] = us, ns.frames.push(cs)
+     }
+ 
+     function Zr(rr) {
+       return {
+         name: "physics",
+         order: 40,
+         state: new Vr,
+         mw: function(Wr, or) {
+           or.oE = rr, or.PW = null, or.body = rr.physics.GB(), Rr(or, rr.Vk.m_(or.Txr))
+         },
+         XM: function(Wr, or) {
+           if (rr.Vk.hasPosition(or.Txr)) {
+             var mr = rr.Vk.m_(or.Txr);
+             Xr(or, mr), nr(or, mr, 0, !1)
+           }
+           rr.physics.tB(or.body)
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L120-L122` → after: `L891-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L891-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L891-L927) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L120-L122)

```diff
-       change(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.changeAt(performance.now(), ss, ws)
+     }
+     var dr = xr().create();
+ 
+     function Rr(rr, Wr) {
+       var or = rr.body.zB,
+         mr = Wr.ZVr;
+       xr().copy(or.base, mr), xr().set(or.vec, Wr.width, Wr.height, Wr.width), xr().add(or.max, or.base, or.vec), gr(rr, Wr, rr.PW)
+     }
+ 
+     function gr(rr, Wr, or) {
+       rr.PW = or;
+       const mr = Wr.JB ?? rr.oE.JB;
+       rr.body.JVr = null !== or ? or - mr[1] : null
+     }
+ 
+     function Xr(rr, Wr) {
+ ... (21 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L124-L128` → after: `L929-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L929-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L929-L949) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L124-L128)

```diff
-       changeAt(ss, ws, Gs) {
-         const us = this.rings;
-         if (null === us) return;
-         const ns = this.sample;
-         ns[0] = ss, ns[1] = ws, ns[2] = Gs, us.changes.push(ns)
+     }
+ 
+     function Vr(rr) {
+       return {
+         name: "position",
+         order: 41,
+         state: new xr,
+         mw: function(Wr, or) {
+           var xr = [0, 0, 0];
+           or.position && mr.copy(xr, or.position), or.position = xr, or.ixr = mr.create(), or.R_ = mr.create(), or.ZVr = new Float32Array(6), rr.kmr(or.position, null, or.ixr), mr.copy(or.R_, or.ixr), Zr(or)
+         },
+         XM: null,
+         system: function(Wr, or) {
+           for (var mr = 0; mr < or.length; mr++) {
+             var xr = or[mr],
+               Vr = xr.JB ?? rr.JB,
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L130-L133` → after: `L951-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L951-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L951-L976) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L130-L133)

```diff
-       dumpText() {
-         var ss, ws;
-         const Gs = this.rings;
-         return [`look records (${this.startedClient}): ${Ps.join(",")}`, ...null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${xs.join(",")}`, ...null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.event … [truncated]
+     }
+ 
+     function Zr(rr) {
+       var Wr = rr.width / 2,
+         or = rr.ixr,
+         mr = rr.ZVr;
+       mr[0] = or[0] - Wr, mr[1] = or[1], mr[2] = or[2] - Wr, mr[3] = or[0] + Wr, mr[4] = or[1] + rr.height, mr[5] = or[2] + Wr
+     }
+   },
+   43166: (rr, Wr, or) => {
+     function mr(rr) {
+       var Wr = "HVr";
+       return {
+         name: Wr,
+         order: 99,
+         state: {
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L135-L172` → after: `L978-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L978-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L978-L1019) · [Before (L135-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L135-L172)

```diff
-       toJson(ss, ws) {
-         var Gs;
-         const ns = ss - 6e4,
-           cs = this.rings,
-           Es = function(ss, ws) {
-             var Gs;
-             let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const cs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.rows(us, ns)) && void 0 !== Gs ? Gs : [];
-             return {
-               columns: ws,
-               fromMs: 0 === cs.length ? null : cs[0][us],
-               rows: cs
-             }
-           };
-         return {
-           version: us.e,
- ... (22 more removed lines; see GitHub link above)
+     }
+     or.r(Wr), or.d(Wr, {
+       default: () => mr
+     })
+   },
+   42739: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => jr,
+       g: () => sr,
+       i: () => yr,
+       l: () => Yr,
+       o: () => ir,
+       p: () => XW,
+       s: () => Pr,
+       w: () => rW
+     });
+ ... (26 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L175-L179` → after: `L1022-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1022-L1023) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L175-L179)

```diff
-       save(ss) {
-         const ws = JSON.stringify(this.toJson(performance.now(), ss));
-         (0, ns.b)(new Blob([ws], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+       clear() {
+         this.pending.length = 0
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L199-L200` → after: `L1027-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1027-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1027-L1033) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L199-L200)

```diff
-     function Ks(ss) {
-       return (0, cs.E)(ss).toFixed(1)
+     function Sr(rr, Wr, or, mr, xr, Vr) {
+       if ("number" !== typeof or) {
+         for (let mr = 0; mr < or.length; mr++)
+           if (!Er(rr[Wr + mr], or[mr])) return !1;
+         return !0
+       }
+       return !!Er(rr[Wr], or) && (void 0 === mr || !!Er(rr[Wr + 1], mr) && (void 0 === xr || !!Er(rr[Wr + 2], xr) && (void 0 === Vr || Er(rr[Wr + 3], Vr))))
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L204` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1037-L1038) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L204)

```diff
-       return `camera set by ${Es.get(ss[ws+1])}: heading ${`${Ks(ss[ws+2])} -> ${Ks(ss[ws+4])}`} deg, pitch ${`${Ks(ss[ws+3])} -> ${Ks(ss[ws+5])}`} deg, at ${ss[ws].toFixed(1)} ms`
+       const or = Math.fround(Wr);
+       return rr === or && (0 !== or || 1 / rr === 1 / or)
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L209-L210` → after: `L1041-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1041-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1041-L1049) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L209-L210)

```diff
-     function Us(ss) {
-       return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
+     function Br(rr, Wr, or, mr) {
+       const xr = rr.getBuffer();
+       if (!xr || !rr.isUpdatable()) return;
+       const Vr = rr._engine;
+       Vr.Wk >= 2 ? (Nr(Vr, xr, Wr, or, mr), Ur(Vr)) : rr.updateDirectly(Wr.subarray(or, mr), or)
+     }
+ 
+     function Nr(rr, Wr, or, mr, xr) {
+       rr.bindArrayBuffer(Wr), rr._gl.bufferSubData(rr._gl.ARRAY_BUFFER, mr * Float32Array.BYTES_PER_ELEMENT, or, mr, xr - mr)
```

#### 27. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L214` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1053) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L214)

```diff
-       return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
+       rr._cachedVertexBuffers = null
```

#### 28. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L217-L218` → after: `L1056-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1056-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1056-L1094) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L217-L218)

```diff
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.EY = 0, this.pastLimit = 0, this.lockSkips = 0, this.Lq = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+       constructor(rr) {
+         this.engine = rr, this.pages = []
+       }
+       static forEngine(rr) {
+         const Wr = rr;
+         if (!(Wr.Wk >= 2) || !Dr.test(Wr.getGlInfo().renderer)) return null;
+         let or = pr.get(rr);
+         if (!or) {
+           const mr = new zr(Wr);
+           or = mr, pr.set(rr, mr);
+           const xr = rr.xmr.add((() => {
+             for (const rr of mr.pages) rr.restore()
+           }));
+           rr.k_.addOnce((() => {
+             rr.xmr.remove(xr), mr.dispose(), pr.delete(rr)
+           }))
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L220-L221` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1096-L1097) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.EY > 0 || this.dropped > 0 || this.cameraSets > 0
+       servesEngine(rr) {
+         return rr === this.engine
```

#### 30. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L223-L224` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1099-L1100) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       upload() {
+         for (const rr of this.pages) rr.upload()
```

#### 31. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L226-L227` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1102-L1103) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       get pageCount() {
+         return this.pages.length
```

#### 32. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L229-L230` → after: `L1105-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1105-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1105-L1116) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L229-L230)

```diff
-       hasEvent() {
-         return this.EY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       dispose() {
+         for (const rr of this.pages) rr.dispose();
+         this.pages.length = 0
+       }
+     }
+     const Dr = /Direct3D11|D3D11/,
+       pr = new WeakMap;
+ 
+     function Kr(rr, Wr, or, mr, xr) {
+       if (!(xr <= mr)) {
+         if (Wr < 0 || Wr + (xr - mr) > rr.size) throw new Error(`ThinInstanceArena: write of ${xr-mr} floats at ${Wr} overruns a ${rr.size}-float slot`);
+         rr.page.write(rr.start + Wr, or, mr, xr)
```

#### 33. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L234-L238` → after: `L1120-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1120-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1120-L1153) · [Before (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L234-L238)

```diff
-       constructor() {
-         var ss = this;
-         this.topicOn = (0, ns.p)("look"), this.remote = (0, ns.q)(), this.tally = new xs, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ws) {
-           let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (os.o.step(ws, Gs), !ss.topicOn) return;
+       constructor(rr, Wr) {
+         this.engine = rr, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(Wr), this.free = [0, Wr], this.buffer = new((0, Xr.d)().ArenaBuffer)(rr, this.data, !1, 0, !1, !0)
+       }
+       take(rr) {
+         const Wr = this.free;
+         for (let or = 0; or < Wr.length; or += 2)
+           if (Wr[or + 1] >= rr) {
+             const mr = Wr[or];
+             return Wr[or + 1] === rr ? Wr.splice(or, 2) : (Wr[or] += rr, Wr[or + 1] -= rr), mr
+           } return -1
+       }
+       give(rr, Wr) {
+         const or = this.free;
+         let mr = 0;
+         for (; mr < or.length && or[mr] < rr;) mr += 2;
+         or.splice(mr, 0, rr, Wr), mr + 2 < or.length && or[mr] + or[mr + 1] === or[mr + 2] && (or[mr + 1] += or[mr + 3], or.splice(mr + 2, 2)), mr >= 2 && or[mr - 2] + or[mr - 1] === or[mr] && (or[mr - 1] += or[mr + 1], or.splice(mr, 2))
+ ... (18 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L240-L300` → after: `L1155-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1155-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1155-L1158) · [Before (L240-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L240-L300)

```diff
-             ns = ws[Gs + 1],
-             cs = ws[Gs + 2],
-             Es = ws[Gs + 3],
-             Ks = ws[Gs + 4],
-             bs = ws[Gs + 5],
-             Zs = ws[Gs + 6],
-             xs = ws[Gs + 7],
-             qs = ws[Gs + 8],
-             ks = ws[Gs + 9],
-             Qs = ss.tally;
-           switch (Qs.frames++, Qs.menuFrames += ws[Gs + 10], Qs.frozenFrames += ws[Gs + 11], Qs.locklessFrames += ws[Gs + 12], Qs.unpointedDrops += ws[Gs + 13], Qs.menuDrops += ws[Gs + 14], Qs.frozenDrops += ws[Gs + 15], Zs) {
-             case os.k.idle:
-               return void Qs.idle++;
-             case os.k.Lq:
-               return void Qs.Lq++;
-             case os.k.JY:
- ... (45 more removed lines; see GitHub link above)
+             mr = rr[Zr + 1];
+           let xr = or.length;
+           for (or.push(Wr, mr); xr > 0 && or[xr - 2] > Wr;) or[xr] = or[xr - 2], or[xr + 1] = or[xr - 1], xr -= 2;
+           or[xr] = Wr, or[xr + 1] = mr
```

#### 35. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L303-L308` → after: `L1167-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1167-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1167-L1189) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L303-L308)

```diff
-       start(ss, ws) {
-         if (os.o.start(ss, null !== document.pointerLockElement), this.takes = ws, this.topicOn) {
-           const {
-             screen: ws
-           } = window;
-           (0, ns.l)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${ws.width}x${ws.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+       restore() {
+         this.runs.length = 0, this.buffer.restore()
+       }
+       dispose() {
+         this.buffer.dispose()
+       }
+     }
+     const lr = "matrix";
+     class Qr {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         let Zr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         this.callbacks = Wr, this.initialCapacity = or, this.capacityIsConst = mr, this.strides = xr, this.flushQueue = Vr, this.nextId = 0, this.pickable = void 0, this.arena = void 0, this.idToMetadata = {}, this.meshVariations = {}, this.bounds = void 0, this.tempBuffers = {}, … [truncated]
+         const dr = rr.p_(),
+           Rr = Qr.tempVector.set(Math.abs(dr.minimum.x), Math.abs(dr.minimum.y), Math.abs(dr.minimum.z));
+         if (Rr.maximizeInPlaceFromFloats(Math.abs(dr.maximum.x), Math.abs(dr.maximum.y), Math.abs(dr.maximum.z)), this.bounds = {
+             sphere: {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L310-L319` → after: `L1191-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1191-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1191-L1209) · [Before (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L310-L319)

```diff
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const ss of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ss, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
-           this.topicOn && !this.remote && (0, ns.i)("look", (() => os.o.dumpText()))
+         this.meshVariations[Qr.DEFAULT_MESH_VARIATION_NAME] = new Fr(rr, or, mr, this.strides, Vr, this.arena)
+       }
+       instantiate(rr) {
+         const Wr = this.nextId++,
+           or = this.meshVariations[Qr.DEFAULT_MESH_VARIATION_NAME];
+         return or.registerThinInstance(Wr), this.idToMetadata[Wr] = {
+           objectId: rr,
+           meshVariation: or
+         }, Wr
+       }
+       delete() {
+         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+         for (const mr of Wr) {
+           const rr = this.idToMetadata[mr];
+           if (void 0 === rr) throw new Error(`ThinInstanceMesh.remove: ${mr} not found`);
+           const {
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L322-L324` → after: `L1212-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1212-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1212-L1217) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L322-L324)

```diff
-       outlier(ss) {
-         const ws = this.tally;
-         ws.outliers >= 20 ? ws.suppressed++ : (ws.outliers++, (0, ns.l)("look", ss))
+       clear() {
+         this.nextId = 0;
+         for (const rr in this.meshVariations) {
+           this.meshVariations[rr].clear()
+         }
+         for (const rr in this.idToMetadata) delete this.idToMetadata[rr]
```

#### 38. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L326-L328` → after: `L1219-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1219-L1220) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L326-L328)

```diff
-       eventOutlier(ss) {
-         const ws = this.tally;
-         ws.eventLines >= 10 ? ws.suppressed++ : (ws.eventLines++, (0, ns.l)("look", ss))
+       has(rr) {
+         return void 0 !== this.idToMetadata[rr]
```

#### 39. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L330-L335` → after: `L1222-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1222-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1222-L1225) · [Before (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L330-L335)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const ss = this.takes.look();
-         if (ss.length >= Zs) {
-           this.counted(os.e.stepsLost, ss[0]), this.counted(os.e.droppedCopies, ss[1]);
-           for (let ws = Zs; ws + os.f <= ss.length; ws += os.f) this.record(ss, ws)
+       count() {
+         let rr = 0;
+         for (const Wr in this.meshVariations) {
+           rr += this.meshVariations[Wr].numRegisteredThinInstances()
```

#### 40. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L337-L340` → after: `L1227-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1227-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1227-L1273) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L337-L340)

```diff
-         const ws = this.takes.cameraSets();
-         if (ws.length >= us.e) {
-           this.counted(os.e.cameraSetsLost, ws[0]);
-           for (let ss = us.e; ss + us.h <= ws.length; ss += us.h) os.o.cameraSet(ws, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(bs(ws, ss)))
+         return rr
+       }
+       YF(rr, Wr) {
+         if ("boolean" !== typeof Wr) throw new Error(`ThinInstanceMesh.setEnabled: ${rr} given ${Wr}, not a boolean`);
+         const or = this.idToMetadata[rr];
+         if (void 0 === or) throw new Error(`ThinInstanceMesh.setEnabled: ${rr} not found`);
+         const {
+           meshVariation: mr
+         } = or;
+         mr.YF(rr, Wr)
+       }
+       configureMeshVariation(rr, Wr) {
+         if (this.hasMeshVariationBeenConfigured(rr)) throw new Error(`Failed to configure mesh variation ${rr} since it is already configured`);
+         const or = this.meshVariations[Qr.DEFAULT_MESH_VARIATION_NAME].mesh,
+           mr = or.clone(`${or.name}_${rr}`, null, !0);
+         mr.makeGeometryUnique(), mr.metadata = {}, mr.parent = null, mr.YF(!1), this.callbacks.YVr(mr), Wr(mr), this.meshVariations[rr] = new Fr(mr, this.initialCapacity, this.capacityIsConst, this.strides, this.flushQueue, this.arena)
+ ... (31 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L343-L344` → after: `L1277-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1277-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1277-L1285) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L343-L344)

```diff
-       droppedCopy() {
-         this.counted(os.e.droppedCopies, 1)
+       set(rr, Wr, or, mr, xr, Vr) {
+         const Zr = this.idToMetadata[rr];
+         if (void 0 === Zr) throw new Error(`ThinInstanceMesh.set: ${rr} not found`);
+         const dr = this.strides[Wr];
+         ar(Wr, dr, "number" !== typeof or ? or.length : arguments.length - 2);
+         const {
+           meshVariation: Rr
+         } = Zr;
+         Rr.set(rr, Wr, or, mr, xr, Vr)
```

#### 42. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L346-L350` → after: `L1287-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1287-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1287-L1290) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L346-L350)

```diff
-       counted(ss, ws) {
-         if (0 === ws) return;
-         if (os.o.change(ss, ws), !this.topicOn) return;
-         const Gs = this.tally;
-         ss === os.e.droppedCopies ? Gs.dropped += ws : ss === os.e.stepsLost ? Gs.lost += ws : Gs.cameraSetsLost += ws
+       setMatrix(rr, Wr) {
+         const or = this.idToMetadata[rr];
+         if (void 0 === or) throw new Error(`ThinInstanceMesh.setMatrix: ${rr} not found`);
+         or.meshVariation.setMatrix(rr, Wr)
```

#### 43. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L352-L353` → after: `L1292-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1292-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1292-L1319) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L352-L353)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       requeueVariations() {
+         for (const rr in this.meshVariations) this.meshVariations[rr].enqueue()
+       }
+       hasKind(rr) {
+         return rr in this.strides
+       }
+       getMesh(rr) {
+         const Wr = this.idToMetadata[rr];
+         if (void 0 === Wr) throw new Error(`ThinInstanceMesh.getMesh: ${rr} not found`);
+         return Wr.meshVariation.mesh
+       }
+       pickModel(rr) {
+         var Wr, or, mr, xr, Vr;
+         const Zr = this.idToMetadata[rr].meshVariation.mesh;
+         if ((0, dr.g)(Zr)) return Zr.parts.geometry;
+         const Rr = null === (Wr = Zr.geometry) || void 0 === Wr ? void 0 : Wr.model;
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L356-L409` → after: `L1322-L17034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L1322-L17034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L1322-L17034) · [Before (L356-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L356-L409)

```diff
-     let ks = null;
- 
-     function Qs(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return ks ??= new qs, ks.start(ss, ws), ks.record
-     }
- 
-     function Ms() {
-       var ss;
-       null === (ss = ks) || void 0 === ss || ss.endTake()
-     }
- 
-     function ls() {
-       var ss;
-       null === (ss = ks) || void 0 === ss || ss.droppedCopy()
-     }
- ... (38 more removed lines; see GitHub link above)
+     Qr.DEFAULT_MESH_VARIATION_NAME = "__DEFAULT__", Qr.tempVector = new xr.l;
+     class Fr {
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         var Zr, dr, gr;
+         this.mesh = rr, this.capacityIsConst = or, this.strides = mr, this.flushQueue = xr, this.arena = Vr, this.isEnabled = !1, this.batch = void 0, this.baseOffsets = {}, this.interleavedBuffer = null, this.sVr = void 0, this.matrixSlot = null, this.interleavedSlot = null, thi … [truncated]
+         const Xr = this.mesh.pD();
+         this.sVr = null !== (Zr = null === (dr = (gr = Xr).yVr) || void 0 === dr ? void 0 : dr.call(gr, this.mesh, this.batch.kinds)) && void 0 !== Zr ? Zr : null;
+         const nr = this.sVr ? null : Xr,
+           Sr = null === nr || void 0 === nr ? void 0 : nr.xmr.add((() => {
+             this.markAllForUpload()
+           }));
+         this.mesh.k_.addOnce((() => {
+           var rr, Wr;
+           null === nr || void 0 === nr || nr.xmr.remove(null !== Sr && void 0 !== Sr ? Sr : null), this.releaseSlots(), null === (rr = this.interleavedBuffer) || void 0 === rr || rr.dispose(), null === (Wr = this.sVr) || void 0 === Wr || Wr.release(), (0, Rr.g)(this.batch)
+         })), this.baseOffsets[lr] = 0;
+         for (const {
+ ... (15697 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L414-L415` → after: `L18890-L21638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR18890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L18890-L21638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L18890-L21638) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L414-L415)

```diff
-       bb: () => rs,
-       cc: () => sw,
+       bb: () => wr,
+       db: () => tr,
+       e: () => Xr,
+       eb: () => er,
+       g: () => ar,
+       gb: () => Vr,
+       h: () => Er,
+       jb: () => Rr,
+       k: () => Sr,
+       l: () => Ir,
+       p: () => Lr,
+       t: () => Kr,
+       v: () => Ar,
+       z: () => lr
+     });
+     var mr = or(42562);
+ ... (2733 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L417` → after: `L21640-L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR21640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L21640-L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L21640-L22386) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L417)

```diff
-       eb: () => os,
+       f: () => xr
+     })
+   },
+   42711: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Xr,
+       f: () => gr,
+       h: () => Rr,
+       k: () => dr,
+       m: () => Zr,
+       o: () => Vr
+     });
+     const mr = new Float64Array(7);
+ 
+     function xr(rr, Wr, or) {
+       Wr[or] = rr.x, Wr[or + 1] = rr.y, Wr[or + 2] = rr.z
+ ... (731 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L419-L424` → after: `L22388-L22389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22388-L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22388-L22389) · [Before (L419-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L419-L424)

```diff
-       ib: () => Qs,
-       jb: () => ks,
-       k: () => is,
-       kb: () => Bs,
-       mb: () => Ts,
-       n: () => ms,
+       j: () => dr,
+       l: () => mr,
```

#### 48. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L429-L430` → after: `L22392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22392) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L429-L430)

```diff
-       tb: () => Ss,
-       u: () => Fs,
+       t: () => Sr,
```

#### 49. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L432-L435` → after: `L22394-L22401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22394-L22401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22394-L22401) · [Before (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L432-L435)

```diff
-       vb: () => Ns,
-       xb: () => as,
-       yb: () => ps,
-       z: () => ys
+       x: () => Xr
+     })
+   },
+   42704: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr,
+       g: () => dr,
+       j: () => Rr
```

#### 50. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L437-L636` → after: `L22403-L22563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22403-L22563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22403-L22563) · [Before (L437-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L437-L636)

```diff
-     const us = 32,
-       ns = 33.333333333333336,
-       cs = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (184 more removed lines; see GitHub link above)
+     var mr = or(42711),
+       xr = or(42720),
+       Vr = or(42722);
+     const Zr = {
+       visible: 1,
+       alwaysSelect: 2,
+       textPlane: 4,
+       pickable: 8,
+       isVisible: 16
+     };
+     class dr {
+       constructor(rr, Wr, or, mr) {
+         this.owner = rr, this.geometry = Wr, this.zS = or, this.materials = mr, this.gpu = []
+       }
+     }
+     class Rr {
+ ... (145 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L639-L646` → after: `L22566-L22571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22566-L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22566-L22571) · [Before (L639-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L639-L646)

```diff
-         EntityInfo: 1,
-         EntityTable: 2,
-         CoreErrors: 4,
-         Other: 8,
-         NetSession: 16,
-         ItemsUi: 32,
-         PlayerHud: 64,
-         GameCalls: 128
+         live: 1,
+         enabled: 2,
+         infiniteDistance: 4,
+         static: 8,
+         copied: 16,
+         mesh: 32
```

#### 52. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L648-L650` → after: `L22573-L22780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22573-L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22573-L22780) · [Before (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L648-L650)

```diff
-       Fs = 4,
-       zs = 4,
-       Os = 65535,
+       Zr = [0, 0, 0, 1];
+     class dr {
+       constructor() {
+         this.capacity = 0, this.liveCount = 0, this.parent = new Int32Array(0), this.position = new Float64Array(0), this.rotation = new Float64Array(0), this.un = new Float64Array(0), this.WS = new Float32Array(0), this.flags = new Uint8Array(0), this.billboard = new Uint8Array( … [truncated]
+       }
+       create() {
+         let rr, Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         return this.freeCount > 0 ? rr = this.free[--this.freeCount] : (this.rows === this.capacity && this.grow(Math.max(16, 2 * this.capacity)), rr = this.rows++), this.parent[rr] = Wr, this.position.fill(0, 3 * rr, 3 * rr + 3), this.rotation.set(Zr, 4 * rr), this.un.fill(1, 3  … [truncated]
+       }
+       dispose(rr) {
+         0 !== (this.flags[rr] & Vr.live) && (this.flags[rr] = 0, this.sources[rr] = null, this.enabled[rr] = 0, this.wE[this.disposedCount + this.pendingCount++] = rr, this.orderStale = !0, this.liveCount--)
+       }
+       setParent(rr, Wr) {
+         this.parent[rr] = Wr, this.YG[rr] = 1, this.orderStale = !0
+       }
+       setPosition(rr, Wr, or, mr) {
+ ... (192 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L652-L662` → after: `L22782-L22785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22782-L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22782-L22785) · [Before (L652-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L652-L662)

```diff
-         Open: 1,
-         TooLarge: 2,
-         NothingStaged: 3,
-         NotPlayback: 4,
-         NotOpen: 5,
-         BadValue: 6,
-         Crop: 7,
-         NotLive: 8,
-         ModuleLoad: 9,
-         ModuleTrap: 10,
-         Port: 11
+         atlasTexture: null,
+         numTexturesInAtlas: xr.e,
+         textureOffsets: Vr.c,
+         isArmourVisibleByDefault: !1
```

#### 54. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L665-L670` → after: `L22788-L23480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22788-L23480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L22788-L23480) · [Before (L665-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L665-L670)

```diff
-         Busy: 0,
-         Range: 1,
-         OtherBody: 2,
-         TooLarge: 3,
-         Corrupt: 4,
-         Ended: 5
+         Player: {
+           handler: "Lifeform",
+           meshMetadata: {
+             type: "humanoidMesh",
+             isClientAuth: !0,
+             walkingLegSwingDuration: Zr,
+             defaultRotationsPerSecond: .5,
+             childrenNodeParams: [{
+               nodeName: "HeadMesh",
+               softTolerance: Xr,
+               hardTolerance: Xr,
+               rotationsPerSecond: 1e3
+             }],
+             meshNamesWithVisibleBackFaces: ["HairMesh"],
+             meshNamesWithHairLayer: ["HeadMesh"]
+           },
+ ... (677 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L678-L686` → after: `L23483-L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23483-L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23483-L23494) · [Before (L678-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L678-L686)

```diff
-         FilePartDone: 526,
-         FileDone: 527,
-         Control: 528,
-         Prefs: 529,
-         Option: 530,
-         FlyingText: 531,
-         PlayerKilled: 532,
-         Killfeed: 533,
-         Session: 534
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 1.8,
+           height: 2.6
+         },
+         eyeHeight: 2.3,
+         rideHeight: 2.3,
+         nn: .5,
+         Exr: !1
```

#### 56. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L689-L692` → after: `L23497-L23508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23497-L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23497-L23508) · [Before (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L689-L692)

```diff
-         ToggleRecording: 0,
-         SaveClip: 1,
-         ViewerOpened: 2,
-         ViewerClosed: 3
+         physicsBodyDimensions: {
+           width: mr.c.lE,
+           height: mr.c.QE
+         },
+         hitBoxDimensions: {
+           width: mr.c.lE + .4,
+           height: mr.c.QE + .6
+         },
+         eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+         rideHeight: mr.c.QE - .3,
+         nn: .5,
+         Exr: !1
```

#### 57. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L695-L697` → after: `L23511-L23522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23511-L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23511-L23522) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L695-L697)

```diff
-         Clip: 0,
-         Recording: 1,
-         Edited: 2
+         physicsBodyDimensions: {
+           width: .5,
+           height: .95
+         },
+         hitBoxDimensions: {
+           width: 1.6,
+           height: 1.1
+         },
+         eyeHeight: .9,
+         rideHeight: .5,
+         nn: .5,
+         Exr: !1
```

#### 58. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L700-L715` → after: `L23525-L23536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23525-L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23525-L23536) · [Before (L700-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L700-L715)

```diff
-         RecordingStarted: 0,
-         RecordingStopped: 1,
-         RecordingDiscarded: 2,
-         ClipSaved: 3,
-         ClipEmpty: 4,
-         ClippingNotOn: 5,
-         Disallowed: 6,
-         ClippingOn: 7,
-         ClippingOff: 8,
-         LimitReached: 9,
-         ClipSettingsChanged: 10,
-         SaveBusy: 11,
-         CloseViewerFirst: 12,
-         FileDiscarded: 13,
-         SaveFailed: 14,
-         RecordingTurnedOff: 15
+         physicsBodyDimensions: {
+           width: .5,
+           height: 1.8
+         },
+         hitBoxDimensions: {
+           width: 1.7,
+           height: 1.9
+         },
+         eyeHeight: 1.3,
+         rideHeight: 1.3,
+         nn: .5,
+         Exr: !1
```

#### 59. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L718-L721` → after: `L23539-L23550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23539-L23550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23539-L23550) · [Before (L718-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L718-L721)

```diff
-         Cleared: 0,
-         Text: 1,
-         Int: 2,
-         Double: 3
+         physicsBodyDimensions: {
+           width: .5,
+           height: 1.9
+         },
+         hitBoxDimensions: {
+           width: 1.5,
+           height: 2.1
+         },
+         eyeHeight: 1.9,
+         rideHeight: 1,
+         nn: .5,
+         Exr: !1
```

#### 60. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L725-L727` → after: `L23553-L23564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23553-L23564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23553-L23564) · [Before (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L725-L727)

```diff
-         FlyingText: 1,
-         PlayerKilled: 2,
-         Killfeed: 3
+         physicsBodyDimensions: {
+           width: .5,
+           height: 1.9
+         },
+         hitBoxDimensions: {
+           width: 1.5,
+           height: 2.4
+         },
+         eyeHeight: 2,
+         rideHeight: 1.8,
+         nn: .5,
+         Exr: !1
```

#### 61. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L730-L734` → after: `L23567-L24139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23567-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L23567-L24139) · [Before (L730-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L730-L734)

```diff
-         None: 0,
-         Paused: 1,
-         Playing: 2,
-         Cropping: 3,
-         Loading: 4
+         Player: {
+           defaultName: "Player",
+           physicsBodyDimensions: {
+             width: mr.c.lE,
+             height: mr.c.QE
+           },
+           hitBoxDimensions: {
+             width: mr.c.lE + .4,
+             height: mr.c.QE + .6
+           },
+           eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
+           rideHeight: mr.c.QE - .1,
+           nn: xr.e.nn,
+           Exr: !0
+         },
+         Pig: {
+ ... (557 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L736-L741` → after: `L24141-L24177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L24141-L24177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L24141-L24177) · [Before (L736-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L736-L741)

```diff
-       as = 2,
-       fs = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
+       Zr = Object.fromEntries(Object.entries(Vr).map((rr => {
+         let [Wr, or] = rr;
+         return [Wr, {
+           reconstructionSchema: or,
+           nodeNameAliases: dr(or)
+         }]
+       })));
+ 
+     function dr(rr) {
+       const Wr = {};
+       for (const or of rr) Rr(or, Wr);
+       return Wr
+     }
+ 
+     function Rr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+ ... (21 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L743-L756` → after: `L24179-L24189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR24179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L24179-L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L24179-L24189) · [Before (L743-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L743-L756)

```diff
-       Ns = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       Xs = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
-         AddedId: 65534,
-         MaxAdded: 32,
-         CubeFaces: 6,
-         Failed: 0
+       Cow: {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         },
+         cream: {
+           atlasIdx1: 1,
+           atlasIdx2: 1,
+           atlasIdx3: 1
+         }
```

#### 64. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L758-L783` → after: `L24191-L24271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR24191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L24191-L24271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L24191-L24271) · [Before (L758-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L758-L783)

```diff
-       As = {
-         Bytes: 88,
-         Inclination: 0,
-         Turbidity: 1,
-         Luminance: 2,
-         Rayleigh: 3,
-         MieCoefficient: 4,
-         MieDirectionalG: 5,
-         Distance: 6,
-         Azimuth: 7,
-         Params: 8,
-         SunPosition: 256,
-         CameraOffsetX: 512,
-         CameraOffsetY: 1024,
-         CameraOffsetZ: 2048,
-         Up: 4096,
- ... (10 more removed lines; see GitHub link above)
+       Sheep: {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         },
+         black: {
+           atlasIdx1: 1,
+           atlasIdx2: 1,
+           atlasIdx3: 1
+         },
+         red: {
+           atlasIdx1: 2,
+           atlasIdx2: 2,
+           atlasIdx3: 2
+         },
+ ... (65 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L785-L941` → after: `L24273-L26974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR24273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L24273-L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L24273-L26974) · [Before (L785-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L785-L941)

```diff
-       ds = {
-         None: 0,
-         InputOverCapacity: 1,
-         InputTruncated: 2,
-         InputUnknownKind: 3,
-         InputNonFinite: 4,
-         NetOverCapacity: 16,
-         NetTruncated: 17,
-         NetOversize: 18,
-         NetBadKind: 19,
-         NetConnUnknown: 20,
-         NetConnBackwards: 21,
-         WorkerOverCapacity: 32,
-         WorkerTruncated: 33,
-         WorkerUnknownKind: 34,
-         TimeNonFinite: 48,
- ... (141 more removed lines; see GitHub link above)
+       Horse: {
+         default: {
+           atlasIdx1: 0,
+           atlasIdx2: 0,
+           atlasIdx3: 0
+         },
+         black: {
+           atlasIdx1: 1,
+           atlasIdx2: 1,
+           atlasIdx3: 1
+         },
+         brown: {
+           atlasIdx1: 2,
+           atlasIdx2: 2,
+           atlasIdx3: 2
+         },
+ ... (2686 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L945-L968` → after: `L26977-L27017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L26977-L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L26977-L27017) · [Before (L945-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L945-L968)

```diff
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
-         LeaveValues: 85,
-         CustomAnalyticsEvent: 31,
- ... (8 more removed lines; see GitHub link above)
+         in_sine: rr => 1 - Math.cos(rr * (Math.PI / 2)),
+         out_sine: rr => Math.sin(rr * (Math.PI / 2)),
+         in_out_sine: rr => -.5 * (Math.cos(Math.PI * rr) - 1),
+         in_quad: rr => rr * rr,
+         out_quad: rr => rr * (2 - rr),
+         in_out_quad: rr => rr < .5 ? 2 * rr * rr : (4 - 2 * rr) * rr - 1,
+         in_cubic: rr => rr * rr * rr,
+         out_cubic: rr => (rr - 1) * (rr - 1) * (rr - 1) + 1,
+         in_out_cubic: rr => rr < .5 ? 4 * rr * rr * rr : (rr - 1) * (2 * rr - 2) * (2 * rr - 2) + 1,
+         in_quart: rr => rr * rr * rr * rr,
+         out_quart: rr => 1 - (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1),
+         in_out_quart: rr => rr < .5 ? 8 * rr * rr * rr * rr : 1 - 8 * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1),
+         in_quint: rr => rr * rr * rr * rr * rr,
+         out_quint: rr => 1 + (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1),
+         in_out_quint: rr => rr < .5 ? 16 * rr * rr * rr * rr * rr : 1 + 16 * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1) * (rr - 1),
+         in_expo: rr => 0 === rr ? 0 : 2 ** (10 * (rr - 1)),
+ ... (25 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L970` → after: `L27019-L27707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27019-L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/121.js#L27019-L27707) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/121.js#L970)

```diff
-       ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
+       Xr = rr => ((rr + 180) % 360 + 180) % 360,
+       nr = rr => ({
+         arity: 1,
+         apply: Wr => rr(Wr)
+       }),
+       Sr = rr => ({
+         arity: 2,
+         apply: (Wr, or) => rr(Wr, or)
+       }),
+       Er = rr => ({
+         arity: 3,
+         apply: rr
+       }),
+       Br = rr => ({
+         arity: 1,
+         apply: Wr => rr(Wr * xr.d)
+ ... (673 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L134` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L4-L10) · [Before (L4-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L4-L134)

```diff
-   55004: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       CLASSIC_MAX_PLAYERS: () => Ts.b,
-       DOCS_AGENT_PART_CHARS: () => Vw.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Vw.d,
-       DOCS_LLMS_TXT_PATH: () => Vw.e,
-       DOCS_LLMS_TXT_URL: () => Vw.i,
-       ROOT_LLMS_TXT_PATH: () => Vw.l,
-       allGamemodeSettings: () => us.d,
-       arcadeModeStaticConfig: () => ks.b,
-       arenaStaticConfig: () => jw,
-       backroomsStaticConfig: () => Kw.d,
-       battleBoxStaticConfig: () => Uw,
-       bedwarsStaticConfig: () => es.c,
-       bloxdAggregatorConfig: () => Ks.d,
-       bloxdPreprodAggregatorConfig: () => bs.c,
- ... (115 more removed lines; see GitHub link above)
+   37360: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr,
+       d: () => Zr,
+       f: () => Rr,
+       i: () => gr,
+       m: () => dr
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L136-L372` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L12-L40) · [Before (L136-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L136-L372)

```diff
-     var us = Gs(123),
-       ns = Gs(40374),
-       cs = Gs(1275),
-       Es = Gs(1286),
-       Ks = Gs(1267),
-       bs = Gs(1257),
-       os = Gs(1265),
-       Zs = Gs(1253),
-       Us = Gs(1247),
-       Ps = Gs(131),
-       xs = Gs(165),
-       qs = Gs(140),
-       ks = Gs(147),
-       Qs = Gs(153),
-       Ms = Gs(156),
-       ls = Gs(169),
- ... (221 more removed lines; see GitHub link above)
+     var mr = or(103),
+       xr = or(2106);
+     const Vr = ".bloxdreplay",
+       Zr = "application/octet-stream";
+ 
+     function dr() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Vr}`
+     }
+ 
+     function Rr() {
+       return !(0, mr.isMobileApp)()
+     }
+ 
+     function gr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dr();
+       return (0, xr.d)(new Blob([rr], {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L375-L385` → after: `L67-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L67-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L67-L173) · [Before (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L375-L385)

```diff
-         type: "Racing",
-         title: "Rush Racing",
-         description: "Compete against other players in a fast-paced racing game!",
-         smallPicture: "racing_thumbnail_compressed",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
+         },
+ ... (91 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L387-L404` → after: `L175-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L175-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L175-L291) · [Before (L387-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L387-L404)

```diff
-       gw = {
-         title: "Prison",
-         type: "Roleplay",
-         description: "Survive in maximum security prison!",
-         smallPicture: "prison_thumbnail",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         firebaseConfig: {
-           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-           projectId: "bloxd-ee1aa",
-           storageBucket: "bloxd-ee1aa.appspot.com",
-           messagingSenderId: "758847442742",
-           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
-           measurementId: "G-3NHZG8TJSS"
- ... (2 more removed lines; see GitHub link above)
+       dr = new Set(Object.values(Zr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));
+ 
+     function Rr(rr) {
+       return rr instanceof Error && dr.has(rr.message) ? rr.message : void 0
+     }
+ 
+     function gr(rr) {
+       mr.l.Un("hideBottomMessage", rr.text)
+     }
+ 
+     function Xr(rr) {
+       var Wr;
+       const or = null !== (Wr = rr.timeoutMs) && void 0 !== Wr ? Wr : "Error" === rr.type ? xr : Vr;
+       mr.l.Un("showBottomMessage", {
+         message: rr.text,
+         timeoutLength: or,
+ ... (101 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L406-L413` → after: `L293-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L293-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L293-L605) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L406-L413)

```diff
-     var rw = Gs(1871),
-       Dw = Gs(1879),
-       yw = Gs(5872),
-       Fw = Gs(5879),
-       zw = Gs(1875),
-       Ow = Gs(4596),
-       Iw = Gs(1842),
-       ew = Gs(1895);
+       return [...rr].sort(((rr, Wr) => xr(rr) - xr(Wr) || ((rr, Wr) => {
+         const or = mr.get(rr.name),
+           xr = mr.get(Wr.name);
+         return void 0 === or || void 0 === xr ? (void 0 === or ? 1 : 0) - (void 0 === xr ? 1 : 0) : Number(Wr.haveIngredients) - Number(rr.haveIngredients) || or - xr
+       })(rr, Wr)))
+     }
+ 
+     function Kr(rr, Wr, or) {
+       const mr = [...Wr.keys()].sort(((rr, or) => Wr.get(rr) - Wr.get(or)));
+       return rr.forEach(((xr, Vr) => {
+         const Zr = or(xr);
+         Wr.has(Zr) || (mr.splice(0 === Vr ? 0 : mr.indexOf(or(rr[Vr - 1])) + 1, 0, Zr), Wr.set(Zr, -1))
+       })), mr.forEach(((rr, or) => {
+         Wr.set(rr, or)
+       })), [...rr].sort(((rr, mr) => Wr.get(or(rr)) - Wr.get(or(mr))))
+     }
+ ... (297 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L416` → after: `L608-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L608-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L608-L642) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L416)

```diff
-       return `<${ss}><h2>${(0,Iw.e)(ws)}</h2>${Gs}</${ss}>`
+       const mr = 1 - or;
+       return 3 * (mr * mr) * rr + 6 * mr * or * (Wr - rr) + 3 * (or * or) * (1 - Wr)
+     }
+ 
+     function Xr(rr, Wr) {
+       const or = dr(rr);
+       if (0 === or || 1 === or) return or;
+       const mr = dr(Wr[0]),
+         xr = Wr[1],
+         Vr = dr(Wr[2]),
+         Zr = Wr[3];
+       if (mr === xr && Vr === Zr) return or;
+       let Xr = or,
+         nr = !1;
+       for (let Sr = 0; Sr < 8; Sr++) {
+         const rr = Rr(mr, Vr, Xr) - or;
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L420` → after: `L646-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L646-L657) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L420)

```diff
-       return ss.map((ss => `<p>${(0,Iw.e)(ss)}</p>`)).join("")
+       switch (rr) {
+         case "linear":
+           return mr;
+         case "easeIn":
+           return xr;
+         case "easeOut":
+           return Vr;
+         case "easeInOut":
+           return Zr;
+         default:
+           return rr
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L424` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L688) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L424)

```diff
-       return `<ul>${ss.map((ss=>`<li>${ss}</li>`)).join("")}</ul>`
+       gr = rr
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L427-L428` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L691-L693) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L427-L428)

```diff
-     function hw(ss) {
-       return Tw(ss.map(Iw.e))
+     function nr() {
+       const rr = gr;
+       return gr = null, rr
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L431-L436` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L696-L697) · [Before (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L431-L436)

```diff
-     function Sw(ss, ws) {
-       return Tw(ss.similarGames.map((ss => {
-         var Gs, ns;
-         const cs = null !== (Gs = null === (ns = ew.c[ss]) || void 0 === ns ? void 0 : ns.name) && void 0 !== Gs ? Gs : ws(us.d[ss].title);
-         return `<a href="${(0,Iw.e)((0,Iw.v)(ss))}">${(0,Iw.e)(cs)}</a>`
-       })))
+     function Sr(rr) {
+       return "refetchCode" === rr || "devDownloadJson" === rr || rr.startsWith("Plugin")
```

#### 11. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L438-L443` → after: `L699-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L699-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L699-L742) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L438-L443)

```diff
-     async function tw(ss, ws) {
-       const Gs = (0, Iw.y)(ss);
-       if (!Gs) return null;
-       const us = await (0, ew.e)(Gs),
-         ns = (0, ew.d)(us),
-         cs = us.faq.map((ss => {
+ 
+     function Er(rr, Wr) {
+       if ("refetchCode" !== rr)
+         if ("Plugin|WorldBuilder|WorldLinked" !== rr)
+           if ("Plugin|MobAiPlugin|ShowPetUi" !== rr)
+             if (rr !== Zr.i)
+               if (rr !== mr)
+                 if (rr !== Vr.f) Promise.all([or.e(141), or.e(136), or.e(147)]).then((() => or(53606))).then((or => {
+                   let {
+                     runClientGameMessage: mr
+                   } = or;
+                   mr(rr, Wr)
+                 })).catch((Wr => {
+                   console.error(`Game message ${rr} failed`, Wr)
+                 }));
+                 else {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L445-L446` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L744) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L445-L446)

```diff
-             question: ws,
-             answer: Gs
+             openSeasonPassRewardsCreditedPopup: Wr
```

#### 13. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L448-L450` → after: `L746-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L746-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L746-L760) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L448-L450)

```diff
-           return `<h3>${(0,Iw.e)(ws)}</h3><p>${(0,Iw.e)(Gs)}</p>`
-         })).join("");
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,Iw.e)(us.name)}</h1><p>${(0,Iw.e)(us.description)}</p></header>`,Bw("section",ns.whatIs,Hw(us.whatIs)),Bw("section",ns.howToPlay,Hw(us.howToPlay)) … [truncated]
+           Wr(mr)
+         })).catch((Wr => {
+           console.error(`Game message ${rr} failed`, Wr)
+         }))
+       } else(0, dr.d)() && Promise.all([or.e(281), or.e(313), or.e(260)]).then((() => or(42313))).then((rr => {
+         let {
+           achievementClientState: or
+         } = rr;
+         or.applyServerMessage(Wr)
+       })).catch((rr => {
+         console.error("Achievements message failed", rr)
+       }));
+       else Rr.l.Un("showPetUi", Wr);
+       else Rr.l.Un("WorldLinkedSchematic", Wr);
+       else Rr.l.Un("refetchCode")
```

#### 14. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L456` → after: `L763-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L763-L771) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L456)

```diff
-   7095: (ss, ws, Gs) => {
+   40616: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       return rr.size === Wr.size && [...rr].every((rr => Wr.has(rr)))
+     }
+     or.d(Wr, {
+       c: () => mr
+     })
+   },
+   7008: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L463-L467` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L814) · [Before (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L463-L467)

```diff
-       o: () => Qs,
-       q: () => Zs,
-       s: () => Us,
-       t: () => ks,
-       w: () => xs
+       m: () => nr
```

#### 16. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L469-L474` → after: `L816-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L816-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L816-L842) · [Before (L469-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L469-L474)

```diff
-     var us = Gs(746);
-     const ns = 24e3,
-       cs = "/docs/llms.txt",
-       Es = `${us.e}${cs}`,
-       Ks = "/llms.txt",
-       bs = "/docs/llms-full.txt";
+     var mr = or(20),
+       xr = or(3903),
+       Vr = or(3911),
+       Zr = or(3919),
+       dr = or(4074),
+       Rr = or(25);
+     let gr = !1;
+     const Xr = [0, 0];
+ 
+     function nr(rr, Wr) {
+       if (gr = 0 !== rr || 0 !== Wr, (0, Zr.b)() && gr) return !1;
+       const or = (0, Vr.v)(xr.h.Joystick, 0, rr, Wr, 0);
+       return or && (Xr[0] = rr, Xr[1] = Wr), or
+     }
+ 
+     function Sr() {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L477` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L845) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L477)

```diff
-       return ss || "index"
+       return rr.classList.contains("TouchKeyHit") && Ur() ? null : rr.firstElementChild
```

#### 18. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L481` → after: `L849-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L849-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L849-L866) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L481)

```diff
-       return `/docs/${os(ss)}.md`
+       return rr.classList.contains("TouchKeyHit") && !rr.classList.contains("CanvasZone") ? {
+         whole: !Ur(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: zr(Br(rr))
+       }
+     }
+ 
+     function Ur() {
+       return document.documentElement.classList.contains(dr.i)
+     }
+ 
+     function zr(rr) {
+       return !(rr instanceof HTMLElement) || rr.offsetWidth <= 0 || rr.offsetHeight <= 0 ? null : {
+         width: rr.offsetWidth,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L485` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L870-L871) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L485)

```diff
-       return `/docs/${os(ss)}/${ws+1}.md`
+       const or = rr => Math.min(65535, Math.round(4 * rr));
+       return (or(rr) | or(Wr) << 16) >>> 0
```

#### 20. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L490-L493` → after: `L875-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L875-L878) · [Before (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L490-L493)

```diff
-       const ws = Ps.exec(ss);
-       return null === ws ? null : {
-         name: ws[1],
-         part: void 0 === ws[2] ? null : Number(ws[2])
+       return {
+         x: rr.left + rr.width / 2,
+         y: rr.top + rr.height / 2,
+         radius: Math.min(rr.width, rr.height) / 2
```

#### 21. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L496` → after: `L881-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L881-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L881-L955) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L496)

```diff
-     const qs = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+     const Kr = new class {
+       constructor(rr) {
+         this.write = rr, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         Wr ? this.elements.set(rr, {
+           element: Wr,
+           hidden: or
+         }) : this.elements.delete(rr), this.measureOne(rr)
+       }
+       measure() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+ ... (59 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L499-L502` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L958) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L499-L502)

```diff
-       const ws = qs.exec(ss);
-       if (null === ws) return null;
-       const [, Gs = "", us] = ws;
-       return void 0 === us ? Zs(Gs) : Us(Gs, Number(us) - 1)
+       return "object" === typeof rr && null !== rr && !Array.isArray(rr)
```

#### 23. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L506` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L962) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L506)

```diff
-       return `/docsHtml/${os(ss)}.html`
+       return Zr(rr) && Vr.includes(rr.achKind) ? rr : (console.warn("Ignored a malformed achievements message"), null)
```

#### 24. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L509` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L965) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L509)

```diff
-   40374: (ss, ws, Gs) => {
+   37396: (rr, Wr, or) => {
```

#### 25. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L511` → after: `L967-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L967-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L967-L970) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L511)

```diff
-       e: () => ns
+       e: () => nr,
+       g: () => Zr,
+       i: () => gr,
+       k: () => Rr
```

#### 26. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L513` → after: `L972-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L972-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L972-L1047) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L513)

```diff
-     var us = Gs(123);
+     var mr = or(423);
+     const xr = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       Vr = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L516-L517` → after: `L1050-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1050-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/122.js#L1050-L1211) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/122.js#L516-L517)

```diff
-       var ws, Gs;
-       return null !== (ws = null === (Gs = (0, us.k)(ss)) || void 0 === Gs ? void 0 : Gs.defaultListedVariation) && void 0 !== ws ? ws : ss
+       var Wr;
+       return null !== (Wr = Vr[rr]) && void 0 !== Wr ? Wr : {
+         translationKey: ""
+       }
+     }
+     const dr = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+ ... (146 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L24` → after: `L4-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/123.js#L4-L102) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/123.js#L4-L24)

```diff
-   7143: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       Howl: () => ns.Howl,
-       Howler: () => ns.Howler,
-       howlerOutput: () => bs,
-       howlerResumed: () => Ds,
-       musicOutput: () => ms,
-       readyAudioContext: () => Fs,
-       resumeHowler: () => rs,
-       whenAudioOutput: () => Qs
-     });
-     var us, ns = Gs(7147),
-       cs = Gs(5767),
-       Es = Gs(6523);
-     const Ks = ns.Howler,
-       bs = Ks;
- ... (5 more removed lines; see GitHub link above)
+   42058: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       g: () => Zr
+     });
+     var mr = or(25);
+     let xr = !1;
+ 
+     function Vr() {
+       return xr
+     }
+ 
+     function Zr(rr) {
+       xr !== rr && (xr = rr, mr.l.Un("replayViewer|videoExportChanged"))
+     }
+   },
+ ... (83 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L26-L40` → after: `L104-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L104-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/123.js#L104-L263) · [Before (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/123.js#L26-L40)

```diff
-       "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
-       try {
-         us = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const ns = us.createGain();
-       ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
-     }
-     Ks._mobileUnloaded = !0;
-     const Zs = Ks.volume.bind(ns.Howler);
-     Ks.volume = function() {
-       return os(), Zs(...arguments)
+       return Sr = null !== or && null !== Xr && (0, Vr.e)(Wr, dr) && function(rr, Wr, or) {
+           const xr = (0, mr.Zb)(rr),
+             Vr = (0, mr.Zb)(Wr),
+             Zr = (0, mr.Ub)(rr),
+             dr = (0, mr.Ub)(Wr);
+           return !(xr !== Vr || !or) || xr === Vr && Zr === dr
+         }(Xr, rr, nr) ? or : (0, xr.h)(), (0, Vr.l)(Wr, dr, Sr), Wr.setItem(Rr, rr),
+         function() {
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).removeItem(gr)
+         }(Wr), Sr
+     }
+   },
+   42118: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Xr,
+       c: () => Zr,
+ ... (144 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L42-L177` → after: `L265-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L265-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/123.js#L265-L272) · [Before (L42-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/123.js#L42-L177)

```diff
-     const Us = Ks.mute.bind(ns.Howler);
-     Ks.mute = ss => (os(), Us(ss));
-     const Ps = ns.Howl.prototype,
-       xs = Ps.init;
-     Ps.init = function(ss) {
-       return os(), xs.call(this, ss)
-     };
-     let qs = [];
-     const ks = Ks._setup;
- 
-     function Qs(ss) {
-       Ks.ctx && Ks.masterGain ? ss() : qs.push(ss)
-     }
- 
-     function Ms() {
-       for (; Ks._html5AudioPool.length < Ks.html5PoolSize;) {
- ... (120 more removed lines; see GitHub link above)
+ 
+     function xr(rr) {
+       mr = rr
+     }
+ 
+     function Vr() {
+       return mr
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [123, 124];
+ export const ids = [124];
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   40187: (ss, ws, Gs) => {
+   52845: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L7` → after: `L6-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L6-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L6-L134) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L6-L7)

```diff
-       countDecodesAs: () => Us,
-       decodedAudio: () => Ps
+       CLASSIC_MAX_PLAYERS: () => hr.e,
+       DOCS_AGENT_PART_CHARS: () => eW.b,
+       DOCS_LLMS_FULL_TXT_PATH: () => eW.e,
+       DOCS_LLMS_TXT_PATH: () => eW.h,
+       DOCS_LLMS_TXT_URL: () => eW.k,
+       ROOT_LLMS_TXT_PATH: () => eW.m,
+       allGamemodeSettings: () => mr.c,
+       arcadeModeStaticConfig: () => Nr.c,
+       arenaStaticConfig: () => ZW,
+       backroomsStaticConfig: () => VW.d,
+       battleBoxStaticConfig: () => XW,
+       bedwarsStaticConfig: () => wr.c,
+       bloxdAggregatorConfig: () => dr.d,
+       bloxdPreprodAggregatorConfig: () => Rr.c,
+       bloxdStagingAggregatorConfig: () => gr.c,
+       bridgeBattleStaticConfig: () => vr.e,
+ ... (113 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L13` → after: `L136-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L136-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L136-L190) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L9-L13)

```diff
-     var us = Gs(5374),
-       ns = Gs(7143);
-     const cs = ns.Howler,
-       Es = new Map;
-     let Ks = 0;
+     var mr = or(125),
+       xr = or(40266),
+       Vr = or(1222),
+       Zr = or(1234),
+       dr = or(1220),
+       Rr = or(1208),
+       gr = or(1217),
+       Xr = or(1199),
+       nr = or(1195),
+       Sr = or(133),
+       Er = or(164),
+       Br = or(142),
+       Nr = or(145),
+       Ur = or(152),
+       zr = or(159),
+       Dr = or(172),
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15-L19` → after: `L192-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L192-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L192-L482) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L15-L19)

```diff
-         song: 0,
-         sound: 0
-       },
-       os = new WeakMap,
-       Zs = new WeakSet;
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       dW = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+ ... (275 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L22-L29` → after: `L485-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L485-L493) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L22-L29)

```diff
-       return os.set(ss, ws), ss
-     }
- 
-     function Ps() {
-       return {
-         bytes: Ks,
-         songsDecoded: bs.song,
-         soundsDecoded: bs.sound
+       return `/docs/${gr(rr)}/${Wr+1}.md`
+     }
+     const Sr = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
+ 
+     function Er(rr) {
+       const Wr = Sr.exec(rr);
+       return null === Wr ? null : {
+         name: Wr[1],
+         part: void 0 === Wr[2] ? null : Number(Wr[2])
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L32-L74` → after: `L496-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L496-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L496-L506) · [Before (L32-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L32-L74)

```diff
- 
-     function xs(ss) {
-       if (Zs.has(ss)) return;
-       Zs.add(ss);
-       const ws = 1 === ss.decodeAudioData.length,
-         Gs = ss.decodeAudioData.bind(ss);
-       ss.decodeAudioData = (ss, us, ns) => {
-         const Zs = ss => {
-           const ws = cs._howls.filter((ss => "loaded" !== ss._state));
-           try {
-             null === us || void 0 === us || us(ss)
-           } finally {
-             const Gs = ws.find((ss => "loaded" === ss._state));
-             void 0 !== Gs && "string" === typeof Gs._src && function(ss, ws, Gs) {
-               var us;
-               Ks += Gs - (null !== (us = Es.get(ws)) && void 0 !== us ? us : 0), Es.set(ws, Gs);
- ... (27 more removed lines; see GitHub link above)
+     const Br = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+ 
+     function Nr(rr) {
+       const Wr = Br.exec(rr);
+       if (null === Wr) return null;
+       const [, or = "", mr] = Wr;
+       return void 0 === mr ? Xr(or) : nr(or, Number(mr) - 1)
+     }
+ 
+     function Ur(rr) {
+       return `/docsHtml/${gr(rr)}.html`
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L77-L86` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L509-L511) · [Before (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L77-L86)

```diff
-   7143: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       Howl: () => ns.Howl,
-       Howler: () => ns.Howler,
-       howlerOutput: () => bs,
-       howlerResumed: () => Ds,
-       musicOutput: () => ms,
-       readyAudioContext: () => Fs,
-       resumeHowler: () => rs,
-       whenAudioOutput: () => Qs
+   40266: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => xr
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L88-L94` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L513-L515) · [Before (L88-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L88-L94)

```diff
-     var us, ns = Gs(7147),
-       cs = Gs(5767),
-       Es = Gs(6523);
-     const Ks = ns.Howler,
-       bs = Ks;
- 
-     function os() {
+     var mr = or(125);
+ 
+     function xr(rr) {
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L96-L250` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/124.js#L517-L518) · [Before (L96-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/124.js#L96-L250)

```diff
-       if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
-       const Gs = navigator.audioSession;
-       let us;
-       "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
-       try {
-         us = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const ns = us.createGain();
-       ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
-     }
-     Ks._mobileUnloaded = !0;
-     const Zs = Ks.volume.bind(ns.Howler);
- ... (139 more removed lines; see GitHub link above)
+       return null !== (Wr = null === (or = (0, mr.k)(rr)) || void 0 === or ? void 0 : or.defaultListedVariation) && void 0 !== Wr ? Wr : rr
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [123, 124, 125];
+ export const ids = [125];
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L4-L7)

```diff
-   40187: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       countDecodesAs: () => Us,
-       decodedAudio: () => Ps
+   39711: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => dr,
+       d: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L9-L13` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L9-L63) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L9-L13)

```diff
-     var us = Gs(5374),
-       ns = Gs(7143);
-     const cs = ns.Howler,
-       Es = new Map;
-     let Ks = 0;
+     var mr = or(5640);
+     let xr = null,
+       Vr = null;
+ 
+     function Zr() {
+       return Vr ??= or.e(273).then((() => or(39555))).then((rr => {
+         let {
+           ITEM_SPRITES: Wr,
+           ITEM_SPRITES_WITHOUT_FILE: or,
+           ITEM_FILES_WITHOUT_SPRITE: Vr
+         } = rr;
+         xr = function(rr, Wr, or) {
+           const xr = new Set,
+             Vr = (0, mr.A)(Wr);
+           let Zr = 0;
+           for (const [mr, dr] of rr.entries()) mr === Vr[Zr] ? Zr++ : xr.add(dr);
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L15-L16` → after: `L65-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L65-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L65-L81) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L15-L16)

```diff
-         song: 0,
-         sound: 0
+         redTeam: Vr.g,
+         blueTeam: Ur.h,
+         greenTeam: pr.f,
+         yellowTeam: zr.c,
+         cyanTeam: Rr.c,
+         whiteTeam: Er.faPlus,
+         pinkTeam: Xr.g,
+         grayTeam: nr.f,
+         blackTeam: Nr.e,
+         orangeTeam: Dr.d,
+         lilacTeam: Zr.d,
+         purpleTeam: Sr.h,
+         magentaTeam: dr.e,
+         brownTeam: mr.g,
+         limeTeam: xr.faBolt,
+         lightGrayTeam: gr.g,
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L18-L19` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L83) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L18-L19)

```diff
-       os = new WeakMap,
-       Zs = new WeakSet;
+       lr = Object.fromEntries(Object.values(Lr).map((rr => [Qr(rr), rr])));
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L21-L22` → after: `L85-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L85-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L85-L101) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L21-L22)

```diff
-     function Us(ss, ws) {
-       return os.set(ss, ws), ss
+     function Qr(rr) {
+       return `team-${rr.iconName}`
+     }
+     const Fr = new Map;
+     for (const [Or, kr] of Object.entries(Lr)) {
+       const rr = Qr(kr),
+         Wr = Kr.E[Or];
+       Wr && Fr.set(Wr.toLowerCase(), {
+         icon: rr,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L25-L29` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L106-L109) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L25-L29)

```diff
-     function Ps() {
-       return {
-         bytes: Ks,
-         songsDecoded: bs.song,
-         soundsDecoded: bs.sound
+     function Ar(rr) {
+       if (rr !== ar) {
+         ar = rr;
+         for (const rr of Cr) rr()
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L34-L58` → after: `L114-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L114-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L114-L120) · [Before (L34-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L34-L58)

```diff
-       if (Zs.has(ss)) return;
-       Zs.add(ss);
-       const ws = 1 === ss.decodeAudioData.length,
-         Gs = ss.decodeAudioData.bind(ss);
-       ss.decodeAudioData = (ss, us, ns) => {
-         const Zs = ss => {
-           const ws = cs._howls.filter((ss => "loaded" !== ss._state));
-           try {
-             null === us || void 0 === us || us(ss)
-           } finally {
-             const Gs = ws.find((ss => "loaded" === ss._state));
-             void 0 !== Gs && "string" === typeof Gs._src && function(ss, ws, Gs) {
-               var us;
-               Ks += Gs - (null !== (us = Es.get(ws)) && void 0 !== us ? us : 0), Es.set(ws, Gs);
-               const ns = os.get(ss);
-               void 0 !== ns && bs[ns]++
- ... (9 more removed lines; see GitHub link above)
+       var Wr;
+       return "string" === typeof rr && ar && null !== (Wr = Fr.get(rr.toLowerCase())) && void 0 !== Wr ? Wr : null
+     }
+ 
+     function wr(rr) {
+       return Cr.add(rr), () => {
+         Cr.delete(rr)
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L77-L85` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L124) · [Before (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L77-L85)

```diff
-   40228: (ss, ws, Gs) => {
-     async function us(ss) {
-       const ws = await fetch(ss, {
-         priority: "low"
-       });
-       if (!ws.ok) throw new Error(`Fetching ${ss} failed: HTTP ${ws.status}`);
-       const Gs = ws.body.getReader();
-       for (; !(await Gs.read()).done;);
-     }
+   39614: (rr, Wr, or) => {
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L87-L99` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L126-L127) · [Before (L87-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L87-L99)

```diff
-       e: () => us
-     })
-   },
-   7143: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       Howl: () => ns.Howl,
-       Howler: () => ns.Howler,
-       howlerOutput: () => bs,
-       howlerResumed: () => Ds,
-       musicOutput: () => ms,
-       readyAudioContext: () => Fs,
-       resumeHowler: () => rs,
-       whenAudioOutput: () => Qs
+       e: () => xr,
+       i: () => Zr
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L101-L136` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L129) · [Before (L101-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L101-L136)

```diff
-     var us, ns = Gs(7147),
-       cs = Gs(5767),
-       Es = Gs(6523);
-     const Ks = ns.Howler,
-       bs = Ks;
- 
-     function os() {
-       var ss, ws;
-       if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
-       const Gs = navigator.audioSession;
-       let us;
-       "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
-       try {
-         us = new AudioContext({
-           sampleRate: 44100
-         })
- ... (20 more removed lines; see GitHub link above)
+     var mr = or(10315);
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L139` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L132-L137) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L139)

```diff
-       Ks.ctx && Ks.masterGain ? ss() : qs.push(ss)
+       const [Wr, or, , , mr] = rr.icon;
+       return {
+         width: Wr,
+         height: or,
+         path: "string" === typeof mr ? mr : mr.join(" ")
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L142-L153` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L143-L145) · [Before (L142-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L142-L153)

```diff
-     function Ms() {
-       for (; Ks._html5AudioPool.length < Ks.html5PoolSize;) {
-         const ss = new Audio;
-         ss._unlocked = !0, Ks._releaseHtml5Audio(ss)
-       }
-       for (const ws of Ks._howls)
-         if (!ws._webAudio)
-           for (const Gs of ws._getSoundIds()) {
-             var ss;
-             const us = null === (ss = ws._soundById(Gs)) || void 0 === ss ? void 0 : ss._node;
-             us && !us._unlocked && (us._unlocked = !0, us.load())
-           }
+     function Zr(rr) {
+       var Wr;
+       return null !== (Wr = Vr.get(rr)) && void 0 !== Wr ? Wr : null
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L155-L201` → after: `L147-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L147-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L147-L153) · [Before (L155-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L155-L201)

```diff
-     Ks._setup = function() {
-       if (null === ks || void 0 === ks || ks.call(this), Ks.ctx && Ks.masterGain && qs.length > 0) {
-         const ws = qs;
-         qs = [];
-         for (const Gs of ws) try {
-           Gs()
-         } catch (ss) {
-           console.error("Audio output waiter failed", ss)
-         }
-       }
-     }, (0, Es.l)() && (Ks._unlockAudio = () => {
-       const ss = Ks.ctx;
-       if (Ks._audioUnlocked || !ss) return;
-       Ks.autoUnlock = !1;
-       const ws = ss.createBuffer(1, 1, 22050);
-       Ks._scratchBuffer = ws;
- ... (31 more removed lines; see GitHub link above)
+   },
+   39686: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Xr,
+       e: () => Rr,
+       f: () => dr,
+       j: () => gr
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L203-L204` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L155-L158) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L203-L204)

```diff
-     let ls = 0;
-     const Cs = null === (us = Ks._autoSuspend) || void 0 === us ? void 0 : us.bind(ns.Howler);
+     var mr = or(2336);
+     let xr = null,
+       Vr = 0;
+     const Zr = new Set;
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L207-L233` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L161) · [Before (L207-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L207-L233)

```diff
-       Fs();
-       const {
-         ctx: ss,
-         masterGain: ws
-       } = Ks;
-       return ss && ws ? {
-         ctx: ss,
-         destination: ws,
-         holdAwake: ss => {
-           var ws, Gs;
-           (ls += ss ? 1 : -1, ss) ? null === (ws = Ks._autoResume) || void 0 === ws || ws.call(Ks): null === (Gs = Ks._autoSuspend) || void 0 === Gs || Gs.call(Ks)
-         },
-         sleep: () => {
-           var ws;
-           if (ls > 0 || "suspending" === Ks.state || "running" !== ss.state) return;
-           gs(), null === (ws = Ks._autoSuspend) || void 0 === ws || ws.call(Ks);
- ... (11 more removed lines; see GitHub link above)
+       return xr
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L237` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L165) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L237)

```diff
-       Ks._suspendTimer && (clearTimeout(Ks._suspendTimer), Ks._suspendTimer = null)
+       return Vr
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L240-L245` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L168-L170) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L240-L245)

```diff
-     function rs() {
-       const ss = Ks.ctx;
-       if (ss && "running" !== ss.state) {
-         if ("suspending" === Ks.state) return Ks._resumeAfterSuspend = !0, void ss.resume().catch((() => {}));
-         gs(), ss.resume().then(ys, (() => {}))
-       }
+     function gr(rr) {
+       xr = rr, Vr++, (0, mr.d)();
+       for (const Wr of Zr) Wr()
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L248-L249` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L173-L174) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L248-L249)

```diff
-     function Ds() {
-       "suspending" !== Ks.state ? ys() : Ks._resumeAfterSuspend = !0
+     function Xr(rr) {
+       Zr.add(rr)
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L253-L256` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L187-L189) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L253-L256)

```diff
-       var ss;
-       Ks.state = "running";
-       for (const ws of Ks._howls) ws._emit("resume");
-       null === (ss = Ks._autoSuspend) || void 0 === ss || ss.call(Ks)
+       return xr ??= or.e(84).then((() => or(43476))).catch((rr => {
+         throw xr = null, rr
+       })), xr
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L260-L261` → after: `L193-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L193-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L193-L198) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L260-L261)

```diff
-       var ss;
-       (Ks.volume(), Ks.ctx && Ks.autoUnlock) && (null === (ss = Ks._unlockAudio) || void 0 === ss || ss.call(Ks))
+       return Vr ??= Promise.all([Zr(), (0, mr.d)()]).then((rr => {
+         let [Wr] = rr;
+         return Wr
+       }), (rr => {
+         throw Vr = null, rr
+       })), Vr
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L265-L284` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L201) · [Before (L265-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L265-L284)

```diff
-   40213: (ss, ws, Gs) => {
-     function us(ss, ws) {
-       let {
-         afterJoin: Gs,
-         joining: us,
-         idle: ns,
-         fetchFile: cs,
-         Kc: Es = () => !1
-       } = ws;
-       const Ks = ws => {
-         ws >= ss.length || Es() || Gs((() => {
-           ns((() => {
-             Es() || (us() ? Ks(ws) : cs(ss[ws]).catch((() => {})).finally((() => {
-               Ks(ws + 1)
-             })))
-           }))
- ... (4 more removed lines; see GitHub link above)
+   39619: (rr, Wr, or) => {
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L301-L302` → after: `L205-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L205-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L205-L225) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L301-L302)

```diff
-     const us = 4;
-     let ns = null;
+     var mr = or(7047),
+       xr = or(1398),
+       Vr = or(682),
+       Zr = or(2389),
+       dr = or(39624),
+       Rr = or(39612);
+     const gr = 10,
+       Xr = 3,
+       nr = 3,
+       Sr = [{
+         healthFraction: .25,
+         colour: "#ff0000"
+       }, {
+         healthFraction: .5,
+         colour: "#ffaa00"
+       }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L305-L307` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L228) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L305-L307)

```diff
-       return ns = ss, () => {
-         ns === ss && (ns = null)
-       }
+       return "object" !== typeof rr || null === rr || Array.isArray(rr) ? void 0 : rr
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L310-L311` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L232-L233) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L310-L311)

```diff
-     function Es() {
-       return null !== ns
+     function zr(rr, Wr) {
+       return "string" === typeof rr ? (0, Rr.o)(rr, Wr) : Wr
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L314-L319` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L236-L237) · [Before (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L314-L319)

```diff
-     function Ks(ss, ws, Gs, cs) {
-       const Es = function(ss, ws) {
-         return "randomCannon" === ss || "randomFirecracker" === ss ? "explosion" : ss.startsWith("gun") ? /_shot_|^headshot/.test(ws) ? "combat" : null : ss.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(ws) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(ss, ws);
-       if (null === Es || !ns) return;
-       Gs * Gs + cs * cs >= us && ns(Es, Math.PI / 2 - Math.atan2(cs, Gs))
+     function Dr(rr) {
+       return zr(rr.width, Xr)
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L321-L336` → after: `L239-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L239-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L239-L304) · [Before (L321-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L321-L336)

```diff
-   },
-   40221: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Zs,
-       e: () => Us
-     });
-     var us = Gs(22),
-       ns = Gs(40179),
-       cs = Gs(1223),
-       Es = Gs(40228),
-       Ks = Gs(7143),
-       bs = Gs(868),
-       os = Gs(40213);
-     const Zs = {
-         afterJoin: ss => {
-           (0, cs.c)(us.e.get("gameState"), ss)
+ 
+     function pr(rr, Wr) {
+       var or;
+       const mr = null !== (or = rr.applyTo) && void 0 !== or ? or : "both";
+       return "both" === mr || mr === Wr
+     }
+ 
+     function Kr(rr) {
+       const Wr = Dr(rr);
+       return "glow" === rr.style ? Wr * nr : Math.ceil(Wr / 2) + 1
+     }
+ 
+     function Lr(rr, Wr, or) {
+       var mr, Xr;
+       const Lr = null !== (mr = Nr(rr.info)) && void 0 !== mr ? mr : {},
+         lr = "string" === typeof rr.name ? rr.name : "",
+ ... (50 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L338-L364` → after: `L306-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L306-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L306-L390) · [Before (L338-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L338-L364)

```diff
-         joining: () => (0, cs.f)(us.e.get("gameState")),
-         idle: bs.e
-       },
-       Us = function(ss) {
-         const ws = new Set,
-           Gs = new Set,
-           us = ws => ws.flatMap((ws => {
-             const Gs = (us = (0, ns.r)(ws).src, cs = ss.canPlay, us.find((ss => {
-               var ws;
-               const Gs = null === (ws = /\.([^.]+)$/.exec(ss.split("?", 1)[0])) || void 0 === ws ? void 0 : ws[1];
-               return void 0 !== Gs && cs(Gs.toLowerCase())
-             })));
-             var us, cs;
-             return void 0 === Gs ? [] : [Gs]
-           }));
-         return cs => {
- ... (11 more removed lines; see GitHub link above)
+         Hr = er && pr(er, "nametag") ? Kr(er) : 0,
+         ur = zr(null === tr || void 0 === tr ? void 0 : tr.height, gr),
+         Tr = er && pr(er, "healthbar") ? Kr(er) : 0,
+         Yr = "never" === (null !== (Xr = null === tr || void 0 === tr ? void 0 : tr.display) && void 0 !== Xr ? Xr : "onDamage") ? 0 : ur + Tr,
+         sr = Math.max(qr.height, Hr),
+         yr = Math.max(Rr.b.VERTICAL_PADDING, Yr, Hr);
+       let ir = Math.max(Mr.width, Jr.width, qr.width);
+       if (er) {
+         const rr = Kr(er) + Rr.b.HORIZONTAL_PADDING / 2;
+         ir = Math.max(ir, Math.max(Mr.width, Jr.width) + Rr.b.HORIZONTAL_PADDING + 2 * rr)
+       }
+       const Pr = Mr.height + Jr.height + sr + yr,
+         jr = Mr.width + Rr.b.HORIZONTAL_PADDING,
+         rW = Jr.width + Rr.b.HORIZONTAL_PADDING,
+         WW = Math.max(jr, rW),
+         oW = (ir - WW) / 2,
+ ... (69 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L368-L372` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L393-L394) · [Before (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L368-L372)

```diff
-       }({
-         ...Zs,
-         fetchFile: Es.e,
-         canPlay: ss => !!Ks.Howler.codecs(ss)
-       })
+       }
+     }
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L374` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L396) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L374)

```diff
-   40242: (ss, ws, Gs) => {
+   39612: (rr, Wr, or) => {
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L377` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L399-L405) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L377)

```diff
-       d: () => Zs
+       d: () => Kr,
+       e: () => Nr,
+       h: () => Qr,
+       i: () => lr,
+       m: () => Lr,
+       o: () => nr,
+       r: () => Er
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L379-L380` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L407-L410) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L379-L380)

```diff
-     var us = Gs(7143),
-       ns = Gs(868);
+     var mr = or(682),
+       xr = or(412),
+       Vr = or(2466),
+       Zr = or(39614);
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L382-L391` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L412-L418) · [Before (L382-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L382-L391)

```diff
-         underground: {
-           hz: 450,
-           dry: .45,
-           wet: .7
-         },
-         cabin: {
-           hz: 900,
-           dry: .7,
-           wet: 0
-         }
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L393-L395` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L420) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L393-L395)

```diff
-       Es = 2.2,
-       Ks = new Map,
-       bs = new WeakMap;
+       Rr = 41;
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L397-L422` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L422-L423) · [Before (L397-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L397-L422)

```diff
-     function os(ss, ws, Gs) {
-       var ns;
-       const cs = ss,
-         Es = cs._webAudio ? null === (ns = cs._soundById(ws)) || void 0 === ns ? void 0 : ns._node : void 0,
-         {
-           ctx: Ks,
-           masterGain: os
-         } = us.howlerOutput;
-       if (!Es || !Ks || !os) return;
-       const Zs = bs.get(Es);
-       if ((null === Zs || void 0 === Zs ? void 0 : Zs.id) === ws && Zs.muffle === Gs) return;
-       if (Zs && Us(Es, Zs), null === Gs) return;
-       const xs = Ps(Ks, os, Gs);
-       Es.disconnect(os), Es.connect(xs);
-       const qs = () => {
-         const ss = bs.get(Es);
- ... (10 more removed lines; see GitHub link above)
+     function gr(rr) {
+       return `bolder ${rr}px 'Jetbrains Mono'`
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L426-L434` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L427) · [Before (L426-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L426-L434)

```diff
-       (0, us.whenAudioOutput)((() => {
-         (0, ns.e)((() => {
-           const {
-             ctx: ws,
-             masterGain: Gs
-           } = us.howlerOutput;
-           ws && Gs && Ps(ws, Gs, ss)
-         }))
-       }))
+       return "object" === typeof rr && null !== rr
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L438-L445` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L431-L432) · [Before (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L438-L445)

```diff
-       let {
-         howl: Gs,
-         id: us,
-         restore: ns,
-         input: cs,
-         masterGain: Es
-       } = ws;
-       Gs.off("stop", ns, us), Gs.off("end", ns, us), bs.delete(ss), ss.disconnect(cs), ss.connect(Es)
+       const or = "number" === typeof rr ? rr : "string" === typeof rr ? Number(rr.replace("px", "")) : NaN;
+       return Number.isFinite(or) && or > 0 ? or : Wr
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L448-L465` → after: `L435-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L435-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L435-L496) · [Before (L448-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L448-L465)

```diff
-     function Ps(ss, ws, Gs) {
-       const us = Ks.get(Gs);
-       if ((null === us || void 0 === us ? void 0 : us.context) === ss) return us;
-       const {
-         hz: ns,
-         dry: bs,
-         wet: os
-       } = cs[Gs], Zs = ss.createBiquadFilter();
-       Zs.type = "lowpass", Zs.frequency.value = ns;
-       const Us = ss.createGain();
-       if (Us.gain.value = bs, Zs.connect(Us).connect(ws), os > 0) {
-         const Gs = ss.createConvolver();
-         Gs.buffer = function(ss) {
-           const ws = Math.round(Es * ss.sampleRate),
-             Gs = ss.createBuffer(2, ws, ss.sampleRate);
-           for (let us = 0; us < 2; us++) {
- ... (2 more removed lines; see GitHub link above)
+     function Sr(rr) {
+       return Xr(rr) ? rr : void 0
+     }
+ 
+     function Er(rr) {
+       const Wr = "number" === typeof rr ? mr.z[rr] : rr;
+       return "string" === typeof Wr && Object.hasOwn(mr.k, Wr) ? mr.k[Wr] : void 0
+     }
+ 
+     function Br(rr, Wr) {
+       return "string" === typeof rr ? rr : Xr(rr) ? "string" === typeof rr.translationKey ? Wr.translate(rr.translationKey, rr.params).map((rr => "string" === typeof rr ? rr : rr.icon)).join("") : "string" === typeof rr.entityName ? Wr.shownPlayerName(rr.entityName) : "" : void 0 … [truncated]
+     }
+ 
+     function Nr(rr, Wr, or, mr) {
+       if (!Array.isArray(rr)) return [];
+       const Vr = [];
+ ... (46 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L467-L470` → after: `L498-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L498-L504) · [Before (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L467-L470)

```diff
-           return Gs
-         }(ss);
-         const us = ss.createGain();
-         us.gain.value = os, Zs.connect(Gs).connect(us).connect(ws)
+         }
+         Vr.push({
+           kind: "text",
+           text: Br(rr, or),
+           size: Nr,
+           colour: Ur
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L472` → after: `L506-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L506-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L506-L516) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L472)

```diff
-       return Ks.set(Gs, Zs), Zs
+       return Vr
+     }
+ 
+     function Ur(rr) {
+       return void 0 !== rr && "rank" !== rr.kind
+     }
+ 
+     function zr(rr, Wr) {
+       const or = Ur(rr),
+         mr = Ur(Wr);
+       return void 0 === rr && !mr || !or && void 0 === Wr ? 0 : or !== mr ? .5 * dr.HORIZONTAL_PADDING : 0
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L483` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L520) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L483)

```diff
-       return ss.replace(/[_\-\s]*\d+$/, "") || ss
+       return "rank" === rr.kind ? dr.DEFAULT_FONT_SIZE : rr.size
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L487` → after: `L524-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L524-L527) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L487)

```diff
-       return Gs <= 0 ? 0 : ss * Gs / Math.max(ws, Gs)
+       return "icon" === rr.kind ? rr.size : "rank" === rr.kind ? rr.rank.icon === mr.o ? Vr.e + dr.HORIZONTAL_PADDING : function(rr, Wr) {
+         const or = Wr.rankIcon(rr.rank.icon);
+         return or ? Rr * (or.width / or.height) : Rr
+       }(rr, or) + dr.HORIZONTAL_PADDING : (or.glyphsShown(rr.text), Wr.font = gr(rr.size), Wr.measureText(rr.text).width)
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L490-L498` → after: `L530-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L530-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L530-L545) · [Before (L490-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L490-L498)

```diff
-     function cs(ss, ws) {
-       const Gs = ss.getDurationMs();
-       return Gs > 0 ? ss.loudness * Math.max(0, 1 - (ws - ss.startMs) / Gs) : 0
-     }
-     class Es {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
-           ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
-         this.maxVoices = ss, this.maxPerGroup = ws, this.voices = []
+     function Kr(rr, Wr, or) {
+       if (0 === rr.length) return {
+         width: 0,
+         height: 0,
+         sizes: []
+       };
+       let mr = 0;
+       for (const Zr of rr) mr = Math.max(mr, Dr(Zr));
+       const xr = [];
+       let Vr = zr(void 0, rr[0]);
+       for (let Zr = 0; Zr < rr.length; Zr++) {
+         const mr = Vr;
+         Vr += pr(rr[Zr], Wr, or), Vr += zr(rr[Zr], rr[Zr + 1]), xr.push({
+           x: mr,
+           width: Vr - mr
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L500-L505` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L547-L550) · [Before (L500-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L500-L505)

```diff
-       admit(ss) {
-         if (this.voices = this.voices.filter((ss => ss.isAlive())), null !== ss.group) {
-           const ws = this.voices.filter((ws => ws.group === ss.group));
-           if (ws.length >= this.maxPerGroup && !this.dropLeastWorth(ws, ss)) return !1
-         }
-         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ss)) && (this.voices.push(ss), !0)
+       return {
+         width: Vr,
+         height: mr + dr.VERTICAL_PADDING,
+         sizes: xr
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L507-L515` → after: `L552-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L552-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L552-L596) · [Before (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L507-L515)

```diff
-       dropLeastWorth(ss, ws) {
-         let Gs = null,
-           us = 1 / 0;
-         for (const ns of ss) {
-           if (!ns.canStop()) continue;
-           const ss = cs(ns, ws.startMs);
-           ss < us && (Gs = ns, us = ss)
-         }
-         return !(!Gs || ws.loudness < us) && (this.voices.splice(this.voices.indexOf(Gs), 1), Gs.stop(), !0)
+     }
+ 
+     function Lr(rr, Wr, or, mr, xr, Vr, Zr) {
+       Wr += zr(void 0, rr[0]);
+       for (let dr = 0; dr < rr.length; dr++) {
+         const Rr = lr(rr[dr], Wr, or, mr, xr, Vr, Zr);
+         Wr += 0 === Rr ? 0 : Rr + zr(rr[dr], rr[dr + 1])
+       }
+     }
+ 
+     function lr(rr, Wr, or, xr, Xr, nr, Sr, Er) {
+       var Br;
+       if ("icon" === rr.kind) {
+         const mr = (0, Zr.i)(rr.icon);
+         var Nr;
+         if (mr) return function(rr, Wr, or, mr, xr, Vr) {
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L519` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L632) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L519)

```diff
-   40235: (ss, ws, Gs) => {
+   39682: (rr, Wr, or) => {
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L521-L522` → after: `L634-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L634-L642) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L521-L522)

```diff
-       e: () => Ms,
-       g: () => Qs
+       d: () => WW,
+       f: () => dW,
+       j: () => yr,
+       m: () => Pr,
+       o: () => jr,
+       r: () => rW,
+       v: () => XW,
+       w: () => ir,
+       x: () => Yr
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L524-L535` → after: `L644-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L644-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L644-L659) · [Before (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L524-L535)

```diff
-     var us = Gs(2745),
-       ns = Gs(7143);
-     const cs = 1600,
-       Es = 1,
-       Ks = .08,
-       bs = .1,
-       os = 30;
-     let Zs = null,
-       Us = !1,
-       Ps = !1,
-       xs = null,
-       qs = !1;
+     var mr = or(7047),
+       xr = or(39720),
+       Vr = or(37416),
+       Zr = or(5636),
+       dr = or(5628),
+       Rr = or(1659),
+       gr = or(39610),
+       Xr = or(103),
+       nr = or(1392),
+       Sr = or(39624),
+       Er = or(39686),
+       Br = or(423),
+       Nr = or(39689);
+     const Ur = "Jetbrains Mono",
+       zr = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
+       Dr = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L538` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L662-L665) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L538)

```diff
-       return Math.min(2e4, ss.sampleRate / 2)
+       return rr.split(",").map((rr => {
+         const [Wr, or = Wr] = rr.slice(2).split("-");
+         return [parseInt(Wr, 16), parseInt(or, 16)]
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L542-L552` → after: `L674-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L674-L676) · [Before (L542-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L542-L552)

```diff
-       if (qs = ss, ss === Ps) return;
-       const {
-         ctx: ws,
-         masterGain: Gs
-       } = ns.howlerOutput;
-       if (!ws || !Gs) return Ps = !1, void((0, us.p)("audio") && (0, us.l)("audio", `water: no audio output yet, not muffled (${ss?"under":"out"})`));
-       Ps = ss, null !== xs && (clearTimeout(xs), xs = null), Zs && Zs.context === ws && Us || (Zs = ws.createBiquadFilter(), Zs.type = "lowpass", Zs.Q.value = Es, Us = !1);
-       const Qs = Zs.frequency,
-         Ms = ws.currentTime;
-       if (Qs.cancelScheduledValues(Ms), ss) return Us ? Qs.setValueAtTime(Qs.value, Ms) : (Qs.setValueAtTime(ks(ws), Ms), Zs.connect(ws.destination), Gs.connect(Zs), Cs(Gs, ws.destination), Us = !0, (0, us.p)("audio") && (0, us.l)("audio", `water: low-pass in the graph (context $ … [truncated]
-       Qs.setValueAtTime(Qs.value, Ms), Qs.exponentialRampToValueAtTime(ks(ws), Ms + bs), xs = setTimeout(ls, 1e3 * bs + os)
+       return Wr => {
+         console.warn(`[bloxd-wasm-client] the text font's ${rr} file did not load`, Wr)
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L556` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L721) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L556)

```diff
-       qs = !1, Ps = !1, null !== xs && (clearTimeout(xs), xs = null), ls()
+       return ur
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L559-L565` → after: `L725-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L725-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L725-L728) · [Before (L559-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L559-L565)

```diff
-     function ls() {
-       if (xs = null, !Us || !Zs) return;
-       Us = !1;
-       const {
-         masterGain: ss
-       } = ns.howlerOutput, ws = Zs.context;
-       ss && ss.context === ws && (ss.connect(ws.destination), Cs(ss, Zs)), Zs.disconnect(), (0, us.p)("audio") && (0, us.l)("audio", "water: low-pass out of the graph")
+     function yr(rr) {
+       return sr.add(rr), () => {
+         sr.delete(rr)
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L568-L582` → after: `L731-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L731-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L731-L742) · [Before (L568-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L568-L582)

```diff
-     function Cs(ss, ws) {
-       try {
-         ss.disconnect(ws)
-       } catch {}
-     }(0, ns.whenAudioOutput)((function() {
-       qs && Qs(!0)
-     }))
-   },
-   40251: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs,
-       f: () => Es,
-       i: () => us
-     });
-     class us {
+     function ir() {
+       ur++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Fr.clear(), ar.clear(), Cr = !1, Tr = "all") : "none" === Tr && (Tr = "notBoards");
+       for (const rr of sr) rr()
+     }(0, Sr.k)((() => {
+       ir(!1)
+     })), (0, Rr.s)((() => {
+       (function() {
+         const rr = Ir;
+         return Ir = !1, rr
+       })() && ir(!1)
+     }));
+     const Pr = new class {
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L584-L592` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L744) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L584-L592)

```diff
-         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ss
-       }
-       setMultiplierType(ss, ws) {
-         var Gs;
-         this.multipliers[ss] = ws, null === (Gs = this._onUpdate) || void 0 === Gs || Gs.call(this)
-       }
-       removeMultiplier(ss) {
-         var ws;
-         delete this.multipliers[ss], null === (ws = this._onUpdate) || void 0 === ws || ws.call(this)
+         this.loaded = rr, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L594-L600` → after: `L746-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L746-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L746-L761) · [Before (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L594-L600)

```diff
-       getMultiplierType(ss) {
-         return this.multipliers[ss]
-       }
-       getTotalMultipliedVal() {
-         let ss = 1;
-         for (const ws in this.multipliers) ss *= this.multipliers[ws];
-         return ss
+       load() {
+         if (null === this.latin) {
+           this.latin = new FontFace(Ur, `url(${(0,Nr.d)()}) format("woff2")`, {
+             unicodeRange: zr
+           }).load().then((rr => {
+             document.fonts.add(rr), this.land("latin")
+           }), lr("Latin"));
+           const rr = new FontFace(Ur, `url(${(0,Nr.g)()}) format("woff2")`, {
+             unicodeRange: Dr,
+             display: "swap"
+           });
+           document.fonts.add(rr), rr.loaded.then((() => {
+             this.land("rest")
+           }), lr("rest")), this.rest = rr, this.restWanted && rr.load()
+         }
+         return this.latin
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L602-L606` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L763-L764) · [Before (L602-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L602-L606)

```diff
-     }
-     class ns {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ss
+       land(rr) {
+         this.landed.add(rr), this.loaded(rr)
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L608-L614` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L766-L767) · [Before (L608-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L608-L614)

```diff
-       setBooleanType(ss, ws) {
-         const Gs = this._getTotalBooleanVal();
-         this.booleans[ss] = !!ws;
-         const us = this.getTotalBooleanVal();
-         var ns;
-         us !== Gs && (null === (ns = this._onUpdate) || void 0 === ns || ns.call(this, us, this.booleans));
-         return us
+       drawsWithout(rr, Wr) {
+         return !this.landed.has(rr) && ("latin" === rr || Lr.test(Wr) || Wr.includes("\\u"))
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L616-L619` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L769) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L616-L619)

```diff
-       removeBoolean(ss) {
-         const ws = this._getTotalBooleanVal();
-         delete this.booleans[ss];
-         const Gs = this._getTotalBooleanVal();
+       loadRest() {
```

#### 59. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L621-L625` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L771) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L621-L625)

```diff
-         null !== Gs && Gs !== ws && (null === (us = this._onUpdate) || void 0 === us || us.call(this, Gs, this.booleans));
-         return null !== Gs && void 0 !== Gs && Gs
-       }
-       getBooleanType(ss) {
-         return this.booleans[ss]
+         this.restWanted || (this.restWanted = !0, null === (rr = this.rest) || void 0 === rr || rr.load())
```

#### 60. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L627-L632` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L773-L776) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L627-L632)

```diff
-       getTotalBooleanVal() {
-         throw new Error("This is an abstract class, use BooleanAndCombinator")
-       }
-       forceUpdate() {
-         var ss;
-         null === (ss = this._onUpdate) || void 0 === ss || ss.call(this, this.getTotalBooleanVal(), this.booleans)
+       async untilLoadedFor(rr) {
+         await this.load(), this.loadFor(rr), await document.fonts.load(`16px '${Ur}'`, rr).catch((Wr => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", rr, Wr)
+         }))
```

#### 61. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L634-L635` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L778-L779) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L634-L635)

```diff
-       _getTotalBooleanVal() {
-         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       loadFor(rr) {
+         !this.restWanted && Lr.test(rr) && this.loadRest()
```

#### 62. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L638-L649` → after: `L790-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L790-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L790-L802) · [Before (L638-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L638-L649)

```diff
-     class cs extends ns {
-       getTotalBooleanVal() {
-         const ss = this._getTotalBooleanVal();
-         if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
-         return ss
-       }
-       _getTotalBooleanVal() {
-         let ss = !1,
-           ws = !0;
-         for (const Gs in this.booleans) ss = !0, ws &&= this.booleans[Gs];
-         return ss ? ws : null
-       }
+ 
+     function rW(rr) {
+       if (rr === Hr) return;
+       const Wr = Hr;
+       Hr = rr,
+         function(rr) {
+           if (Cr) return !0;
+           const Wr = rr.flatMap((rr => null === rr ? [] : [(0, Br.wc)(rr)]));
+           for (const or of ar)
+             for (const rr of Wr)
+               if (or.includes(rr)) return !0;
+           return !1
+         }([Wr, rr]) && ir()
```

#### 63. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L651-L654` → after: `L804-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L804-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L804-L871) · [Before (L651-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L651-L654)

```diff
-     class Es extends ns {
-       getTotalBooleanVal() {
-         const ss = this._getTotalBooleanVal();
-         if (null === ss) throw new Error("Should not be gotten before at least 1 type has been initialised");
+ 
+     function WW(rr) {
+       if ("none" === Tr || null === rr) return;
+       rr(Mr, "all" === Tr ? 0 : Jr, new Uint8Array(0)) && (Tr = "none")
+     }
+     const oW = new Map,
+       mW = new Map;
+ 
+     function xW(rr, Wr, or) {
+       var mr;
+       const xr = or ? `${rr}#${or.join(",")}` : rr,
+         Vr = oW.get(xr);
+       if (Vr) return Vr.image;
+       const Zr = {
+         image: null !== (mr = mW.get(xr)) && void 0 !== mr ? mr : null
+       };
+ ... (52 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L657-L661` → after: `L921-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L921-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L921-L930) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L657-L661)

```diff
-       _getTotalBooleanVal() {
-         let ss = !1,
-           ws = !1;
-         for (const Gs in this.booleans) ss = !0, ws ||= this.booleans[Gs];
-         return ss ? ws : null
+     }
+   },
+   39720: (rr, Wr, or) => {
+     function mr(rr) {
+       let Wr = Vr[rr];
+       const or = rr.split(" ");
+       if (or.splice(or.length - 2, 2), or.length > 0) {
+         const rr = or.join(" "),
+           mr = xr[rr];
+         mr && (Wr = mr)
```

#### 65. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L665` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L964) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L665)

```diff
-   40245: (ss, ws, Gs) => {
+   7047: (rr, Wr, or) => {
```

#### 66. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L667-L669` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L966) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L667-L669)

```diff
-       e: () => cs,
-       f: () => us,
-       j: () => ns
+       e: () => mr
```

#### 67. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L671-L673` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/125.js#L968) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/125.js#L671-L673)

```diff
-     const us = 15,
-       ns = 3,
-       cs = 30
+     const mr = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L2)

```diff
- export const ids = [123, 126];
+ export const ids = [126];
```
