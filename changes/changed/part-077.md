# Changed — Bundle Modifications Report (Part 077 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `77 / 231` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (721 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 196. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2425` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2425) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2425)

```diff
-         if (void 0 !== ss.decoderConfig.description && !(0, as.Eb)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
+         if (void 0 !== ss.decoderConfig.description && !(0, os.zb)(ss.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 197. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2431-L2436` → after: `L2431-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2431-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2431-L2436) · [Before (L2431-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2431-L2436)

```diff
-           const qs = Object.keys(as.d);
-           if (null != Ms.primaries && !qs.includes(Ms.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${qs.join(", ")}.`);
-           const Ps = Object.keys(as.t);
-           if (null != Ms.transfer && !Ps.includes(Ms.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Ps.join(", ")}.`);
-           const Ys = Object.keys(as.m);
-           if (null != Ms.matrix && !Ys.includes(Ms.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Ys.join(", ")}.`);
+           const ts = Object.keys(os.f);
+           if (null != Cs.primaries && !ts.includes(Cs.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${ts.join(", ")}.`);
+           const ks = Object.keys(os.u);
+           if (null != Cs.transfer && !ks.includes(Cs.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${ks.join(", ")}.`);
+           const Es = Object.keys(os.l);
+           if (null != Cs.matrix && !Es.includes(Cs.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Es.join(", ")}.`);
```

#### 198. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2449-L2450` → after: `L2449-L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2449-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2449-L2450) · [Before (L2449-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2449-L2450)

```diff
-         } else if (is.some((Ms => ss.decoderConfig.codec.startsWith(Ms))) && !is.some((Ms => ss.decoderConfig.codec === Ms))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${is.join(", … [truncated]
-         if (null !== Ms && ps(ss.decoderConfig.codec) !== Ms) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Ms}'.`)
+         } else if (Ts.some((Cs => ss.decoderConfig.codec.startsWith(Cs))) && !Ts.some((Cs => ss.decoderConfig.codec === Cs))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ts.join(", … [truncated]
+         if (null !== Cs && Gs(ss.decoderConfig.codec) !== Cs) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Cs}'.`)
```

#### 199. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2462` → after: `L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2462) · [Before (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2462)

```diff
-         if (void 0 !== ss.decoderConfig.description && !(0, as.Eb)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
+         if (void 0 !== ss.decoderConfig.description && !(0, os.zb)(ss.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 200. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2482-L2484` → after: `L2482-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2482-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2482-L2484) · [Before (L2482-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2482-L2484)

```diff
-           if (!Ds.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ds.join(", ")}.`)
-         } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !bs.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM mu … [truncated]
-         if (null !== Ms && ps(ss.decoderConfig.codec) !== Ms) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Ms}'.`)
+           if (!Ms.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ms.join(", ")}.`)
+         } else if ((ss.decoderConfig.codec.startsWith("pcm") || ss.decoderConfig.codec.startsWith("ulaw") || ss.decoderConfig.codec.startsWith("alaw")) && !Ps.includes(ss.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM mu … [truncated]
+         if (null !== Cs && Gs(ss.decoderConfig.codec) !== Cs) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ss.decoderConfig.codec}' does not fit to the track codec '${Cs}'.`)
```

#### 201. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2494` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2494) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2494)

```diff
-   43152: (ss, Ms, qs) => {
+   43229: (ss, Cs, ts) => {
```

#### 202. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2497)

```diff
-       f: () => Xs,
+       g: () => xs,
```

#### 203. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2499` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2499) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2499)

```diff
-       m: () => vs,
+       l: () => zs,
```

#### 204. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2501-L2502` → after: `L2501-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2501-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2501-L2502) · [Before (L2501-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2501-L2502)

```diff
-       r: () => Fs,
-       t: () => bs
+       o: () => hs,
+       q: () => Ps
```

#### 205. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2504-L2506` → after: `L2504-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2504-L2506) · [Before (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2504-L2506)

```diff
-     var Ps = qs(43094),
-       as = qs(43075),
-       Ys = qs(43161);
+     var ks = ts(43189),
+       os = ts(43168),
+       Es = ts(43233);
```

#### 206. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2510` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2510) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2510)

```diff
-         if (!Ps.s.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${Ps.s.join(", ")}.`);
+         if (!ks.m.includes(ss.codec)) throw new TypeError(`Invalid video codec '${ss.codec}'. Must be one of: ${ks.m.join(", ")}.`);
```

#### 207. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2527` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2527) · [Before (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2527)

```diff
-           if (void 0 !== ss.transform.crop && (0, Ys.o)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
+           if (void 0 !== ss.transform.crop && (0, Es.m)(ss.transform.crop, "config.transform."), void 0 !== ss.transform.process && "function" !== typeof ss.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
```

#### 208. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2543` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2543) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2543)

```diff
-         if (void 0 !== Ms.fullCodecString && (0, Ps.P)(Ms.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
+         if (void 0 !== Cs.fullCodecString && (0, ks.M)(Cs.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`);
```

#### 209. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2551-L2552` → after: `L2551-L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2551-L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2551-L2552) · [Before (L2551-L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2551-L2552)

```diff
-           Ys = (Ms, qs, as) => ({
-             codec: ss.fullCodecString ?? (0, Ps.C)(ss.codec, ss.width, ss.height, as, "keep" === ss.alpha),
+           Es = (Cs, ts, os) => ({
+             codec: ss.fullCodecString ?? (0, ks.t)(ss.codec, ss.width, ss.height, os, "keep" === ss.alpha),
```

#### 210. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2565` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2565) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2565)

```diff
-             ...(0, Ps.M)(ss.codec)
+             ...(0, ks.I)(ss.codec)
```

#### 211. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2574) · [Before (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2574)

```diff
-         }), (0, as.J)(bs.length > 0), bs
+         }), (0, os.I)(Ps.length > 0), Ps
```

#### 212. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2578) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2578)

```diff
-         if (!Ps.e.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${Ps.e.join(", ")}.`);
+         if (!ks.b.includes(ss.codec)) throw new TypeError(`Invalid audio codec '${ss.codec}'. Must be one of: ${ks.b.join(", ")}.`);
```

#### 213. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2580` → after: `L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2580) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2580)

```diff
-         if (void 0 === ss.quality && void 0 === Ms && !Ps.m.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
+         if (void 0 === ss.quality && void 0 === Cs && !ks.i.includes(ss.codec) && "flac" !== ss.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
```

#### 214. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2601` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2601) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2601)

```diff
-         if (void 0 !== Ms.fullCodecString && (0, Ps.P)(Ms.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
+         if (void 0 !== Cs.fullCodecString && (0, ks.M)(Cs.fullCodecString) !== ss) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ss}).`)
```

#### 215. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2606` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2606) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2606)

```diff
-           codec: ss.fullCodecString ?? (0, Ps.y)(ss.codec, ss.numberOfChannels, ss.sampleRate),
+           codec: ss.fullCodecString ?? (0, ks.q)(ss.codec, ss.numberOfChannels, ss.sampleRate),
```

#### 216. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2611` → after: `L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2611) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2611)

```diff
-           ...(0, Ps.L)(ss.codec)
+           ...(0, ks.H)(ss.codec)
```

#### 217. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2641) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2641)

```diff
-               if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${Ys.min} and ${Ys.max}.`)
+               if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ss}'; must be between ${Es.min} and ${Es.max}.`)
```

#### 218. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2644) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2644)

```diff
-         } else void 0 === this._bitrate && Ys && !this._preferBitrate && ((0, as.J)(void 0 !== this._quality), gs = (0, as.Z)(Math.round((0, as.kc)(Ys.worst, Ys.best, this._quality)), Ys.min, Ys.max));
+         } else void 0 === this._bitrate && Es && !this._preferBitrate && ((0, os.I)(void 0 !== this._quality), Os = (0, os.W)(Math.round((0, os.oc)(Es.worst, Es.best, this._quality)), Es.min, Es.max));
```

#### 219. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2648` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2648) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2648)

```diff
-           void 0 === Ps && ((0, as.J)(null !== gs && Ys), Ps = (0, as.Z)((gs - Ys.worst) / (Ys.best - Ys.worst), 0, 1)), bs = is(ss, Ms, qs, Os(Ps))
+           void 0 === ks && ((0, os.I)(null !== Os && Es), ks = (0, os.W)((Os - Es.worst) / (Es.best - Es.worst), 0, 1)), Ps = Ts(ss, Cs, ts, Hs(ks))
```

#### 220. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2657` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2657) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2657)

```diff
-         return void 0 !== this._bitrate ? this._bitrate : ((0, as.J)(void 0 !== this._quality), is(ss, Ms, qs, Os(this._quality)))
+         return void 0 !== this._bitrate ? this._bitrate : ((0, os.I)(void 0 !== this._quality), Ts(ss, Cs, ts, Hs(this._quality)))
```

#### 221. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2660)

```diff
-         if (Ps.m.includes(ss) || "flac" === ss) return;
+         if (ks.i.includes(ss) || "flac" === ss) return;
```

#### 222. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2674` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2674) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2674)

```diff
-         let as = qs * Ms;
+         let os = ts * Cs;
```

#### 223. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2676-L2677` → after: `L2676-L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2676-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2676-L2677) · [Before (L2676-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2676-L2677)

```diff
-           as = [96e3, 128e3, 16e4, 192e3].reduce(((ss, Ms) => Math.abs(Ms - as) < Math.abs(ss - as) ? Ms : ss))
-         } else if ("opus" === ss || "vorbis" === ss) as = Math.max(6e3, as);
+           os = [96e3, 128e3, 16e4, 192e3].reduce(((ss, Cs) => Math.abs(Cs - os) < Math.abs(ss - os) ? Cs : ss))
+         } else if ("opus" === ss || "vorbis" === ss) os = Math.max(6e3, os);
```

#### 224. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2679)

```diff
-           as = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, Ms) => Math.abs(Ms - as) < Math.abs(ss - as) ? Ms : ss))
+           os = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ss, Cs) => Math.abs(Cs - os) < Math.abs(ss - os) ? Cs : ss))
```

#### 225. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2681` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2681) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2681)

```diff
-         return 1e3 * Math.round(as / 1e3)
+         return 1e3 * Math.round(os / 1e3)
```

#### 226. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2719` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2719) · [Before (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2719)

```diff
-         const as = Ms * qs,
+         const os = Cs * ts,
```

#### 227. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2721` → after: `L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2721) · [Before (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2721)

```diff
-           bs = Ys * Math.pow(as / 2073600, .95) * {
+           Ps = Es * Math.pow(os / 2073600, .95) * {
```

#### 228. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2747-L2748` → after: `L2747-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2747-L2748) · [Before (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2747-L2748)

```diff
-       } : void(0, as.J)(!1),
-       ts = (ss, Ms) => void 0 !== ss ? ss : void 0 !== Ms ? Ms instanceof ds ? Ms : new ds({
+       } : void(0, os.I)(!1),
+       ws = (ss, Cs) => void 0 !== ss ? ss : void 0 !== Cs ? Cs instanceof Ds ? Cs : new Ds({
```

#### 229. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2752` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2752) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2752)

```diff
-   43110: (ss, Ms, qs) => {
+   43199: (ss, Cs, ts) => {
```

#### 230. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2756` → after: `L2756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2756) · [Before (L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2756)

```diff
-     var Ps, as = qs(43075);
+     var ks, os = ts(43168);
```

#### 231. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2770` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2770) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2770)

```diff
-         return Ys._emitterInstance ??= new as.h
+         return Es._emitterInstance ??= new os.i
```

#### 232. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2790` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2790) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2790)

```diff
-   43170: (ss, Ms, qs) => {
+   43240: (ss, Cs, ts) => {
```

#### 233. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2795-L2796` → after: `L2794-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2794-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2794-L2796) · [Before (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2795-L2796)

```diff
-       m: () => Xs,
-       o: () => bs
+       l: () => zs,
+       o: () => xs,
+       s: () => Ps
```

#### 234. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2798-L2803` → after: `L2798-L2803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2798-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2798-L2803) · [Before (L2798-L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2798-L2803)

```diff
-     qs(43085);
-     var Ps = qs(43094);
-     qs(43075), qs(43123);
-     var as = qs(43146);
-     qs(43161), qs(43152);
-     qs(43101), qs(43110), "function" === typeof SuppressedError && SuppressedError;
+     ts(43182);
+     var ks = ts(43189);
+     ts(43168), ts(43204);
+     var os = ts(43227);
+     ts(43233), ts(43229);
+     ts(43192), ts(43199), "function" === typeof SuppressedError && SuppressedError;
```

#### 235. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2834` → after: `L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2834) · [Before (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2834)

```diff
-         if (super(), !Ps.s.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${Ps.s.join(", ")}.`);
+         if (super(), !ks.m.includes(ss)) throw new TypeError(`Invalid video codec '${ss}'. Must be one of: ${ks.m.join(", ")}.`);
```

#### 236. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2846` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2846) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2846)

```diff
-         if (!(ss instanceof as.d)) throw new TypeError("packet must be an EncodedPacket.");
+         if (!(ss instanceof os.b)) throw new TypeError("packet must be an EncodedPacket.");
```

#### 237. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2854` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2854) · [Before (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2854)

```diff
-         if (super(), !Ps.e.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${Ps.e.join(", ")}.`);
+         if (super(), !ks.b.includes(ss)) throw new TypeError(`Invalid audio codec '${ss}'. Must be one of: ${ks.b.join(", ")}.`);
```

#### 238. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2863` → after: `L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2863) · [Before (L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2863)

```diff
-         if (!(ss instanceof as.d)) throw new TypeError("packet must be an EncodedPacket.");
+         if (!(ss instanceof os.b)) throw new TypeError("packet must be an EncodedPacket.");
```

#### 239. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2871) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2871)

```diff
-         if (super(), !Ps.q.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${Ps.q.join(", ")}.`);
+         if (super(), !ks.j.includes(ss)) throw new TypeError(`Invalid subtitle codec '${ss}'. Must be one of: ${ks.j.join(", ")}.`);
```

#### 240. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2876` → after: `L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2876) · [Before (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2876)

```diff
-   43081: (ss, Ms, qs) => {
+   43173: (ss, Cs, ts) => {
```

#### 241. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2880-L2883` → after: `L2881-L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2881-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2881-L2883) · [Before (L2880-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2880-L2883)

```diff
-       g: () => as,
-       h: () => gs,
-       i: () => bs,
-       m: () => Fs
+       j: () => Os,
+       l: () => Ps,
+       n: () => hs
```

#### 242. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2885-L2886` → after: `L2885-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2885-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2885-L2886) · [Before (L2885-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2885-L2886)

```diff
-     var Ps = qs(43075);
-     class as {
+     var ks = ts(43168);
+     class os {
```

#### 243. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2928` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2928) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2928)

```diff
-             if (null !== Ms && "string" !== typeof Ms && (!Array.isArray(Ms) || !Ms.every((ss => "string" === typeof ss))) && !(Ms instanceof Uint8Array) && !(Ms instanceof as) && !(Ms instanceof Ys) && !(0, Ps.Tb)(Ms)) throw new TypeError("Each value in tags.raw must be a string … [truncated]
+             if (null !== Cs && "string" !== typeof Cs && (!Array.isArray(Cs) || !Cs.every((ss => "string" === typeof ss))) && !(Cs instanceof Uint8Array) && !(Cs instanceof os) && !(Cs instanceof Es) && !(0, ks.Zb)(Cs)) throw new TypeError("Each value in tags.raw must be a string … [truncated]
```

#### 244. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2952) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2952)

```diff
-   43075: (ss, Ms, qs) => {
+   43168: (ss, Cs, ts) => {
```

#### 245. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2962-L2963` → after: `L2965-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2965-L2967) · [Before (L2962-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2962-L2963)

```diff
-       Eb: () => xs,
-       Fb: () => BM,
+       Dd: () => Ss,
+       Ec: () => kC,
+       F: () => is,
```

#### 246. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2967-L2968` → after: `L2970-L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2970-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2970-L2972) · [Before (L2967-L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2967-L2968)

```diff
-       Ib: () => JM,
-       Ic: () => Zs,
+       Hb: () => DC,
+       Hc: () => As,
+       I: () => ks,
```

#### 247. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2970-L2977` → after: `L2974-L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2974-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2974-L2979) · [Before (L2970-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2970-L2977)

```diff
-       Jc: () => ls,
-       Kb: () => dM,
-       L: () => As,
-       Lc: () => Xs,
-       Nb: () => YM,
-       P: () => UM,
-       Pc: () => sM,
-       Qb: () => Hs,
+       Jb: () => EC,
+       K: () => uC,
+       Kc: () => gs,
+       Nb: () => as,
+       Nc: () => xs,
+       O: () => Ls,
```

#### 248. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2980-L2982` → after: `L2982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2982) · [Before (L2980-L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2980-L2982)

```diff
-       Sb: () => EM,
-       T: () => Ts,
-       Tb: () => eM,
+       S: () => zs,
```

#### 249. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2984` → after: `L2984-L2985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2984-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2984-L2985) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2984)

```diff
-       Wb: () => DM,
+       Vb: () => lC,
+       W: () => Ys,
```

#### 250. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2990-L2992` → after: `L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2990) · [Before (L2990-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2990-L2992)

```diff
-       Zc: () => Ns,
-       ab: () => fM,
-       ac: () => zM,
+       _b: () => wC,
```

#### 251. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2994-L2998` → after: `L2992-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2992-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L2992-L2997) · [Before (L2994-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L2994-L2998)

```diff
-       b: () => Ls,
-       d: () => Ks,
-       db: () => tM,
-       e: () => vM,
-       ec: () => cM,
+       bb: () => cs,
+       bc: () => pC,
+       c: () => Rs,
+       dc: () => VC,
+       dd: () => Is,
+       eb: () => Hs,
```

#### 252. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3001-L3005` → after: `L3003-L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3003-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3003-L3007) · [Before (L3001-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3001-L3005)

```diff
-       h: () => CM,
-       hb: () => ks,
-       id: () => Ss,
-       j: () => gs,
-       jc: () => is,
+       gd: () => Vs,
+       i: () => ZC,
+       ib: () => OC,
+       k: () => Os,
+       kb: () => hs,
```

#### 253. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3008-L3011` → after: `L3010-L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3010-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3010-L3012) · [Before (L3008-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3008-L3011)

```diff
-       lb: () => Os,
-       m: () => Is,
-       md: () => yM,
-       nd: () => Ws,
+       l: () => bs,
+       nb: () => Ws,
+       ob: () => CC,
```

#### 254. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3013` → after: `L3014-L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3014-L3015) · [Before (L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3013)

```diff
-       pb: () => gM,
+       od: () => rC,
+       p: () => Es,
```

#### 255. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3015-L3016` → after: `L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3017) · [Before (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3015-L3016)

```diff
-       q: () => Ys,
-       rb: () => Fs,
+       qc: () => HC,
```

#### 256. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3019-L3024` → after: `L3020-L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3020-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3020-L3025) · [Before (L3019-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3019-L3024)

```diff
-       t: () => ns,
-       tb: () => Rs,
-       tc: () => Bs,
-       td: () => QM,
-       v: () => cs,
-       vd: () => KM,
+       sb: () => rs,
+       sd: () => us,
+       u: () => Bs,
+       uc: () => fs,
+       ud: () => nC,
+       vb: () => tC,
```

#### 257. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3026-L3031` → after: `L3027-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3027-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3027-L3031) · [Before (L3026-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3026-L3031)

```diff
-       wb: () => MM,
-       wd: () => RM,
-       xc: () => bs,
-       xd: () => Us,
-       yb: () => Cs,
-       yc: () => WM
+       x: () => Ns,
+       xb: () => SC,
+       yc: () => Ps,
+       yd: () => BC,
+       zb: () => Ks
```

#### 258. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3033` → after: `L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3033) · [Before (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3033)

```diff
-     const as = Math.PI / 180,
+     const os = Math.PI / 180,
```

#### 259. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3042` → after: `L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3042) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3042)

```diff
-         const [Ps, as, , Ys, bs] = ss, gs = Math.abs(Ps) * Ms + Math.abs(Ys) * qs, vs = Math.abs(as) * Ms + Math.abs(bs) * qs;
+         const [ks, os, , Es, Ps] = ss, Os = Math.abs(ks) * Cs + Math.abs(Es) * ts, zs = Math.abs(os) * Cs + Math.abs(Ps) * ts;
```

#### 260. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3046) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3046)

```diff
-         const [Ms, qs] = ss, Ps = Math.atan2(qs, zs(ss) ? -Ms : Ms);
+         const [Cs, ts] = ss, ks = Math.atan2(ts, ps(ss) ? -Cs : Cs);
```

#### 261. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3050-L3051` → after: `L3050-L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3050-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3050-L3051) · [Before (L3050-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3050-L3051)

```diff
-         const [Ms, qs, , Ps, as] = ss;
-         return Ms * as - qs * Ps < 0
+         const [Cs, ts, , ks, os] = ss;
+         return Cs * os - ts * ks < 0
```

#### 262. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3054` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3054) · [Before (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3054)

```diff
-         const Ms = ss * as,
+         const Cs = ss * os,
```

#### 263. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3064` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3064) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3064)

```diff
-           for (let as = 0; as < 3; as++) qs[3 * Ps + as] = ss[3 * Ps] * Ms[as] + ss[3 * Ps + 1] * Ms[3 + as] + ss[3 * Ps + 2] * Ms[6 + as];
+           for (let os = 0; os < 3; os++) ts[3 * ks + os] = ss[3 * ks] * Cs[os] + ss[3 * ks + 1] * Cs[3 + os] + ss[3 * ks + 2] * Cs[6 + os];
```

#### 264. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3068` → after: `L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3068) · [Before (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3068)

```diff
-         rotation: bs(ss + (Ms ? -qs : qs)),
+         rotation: Ps(ss + (Cs ? -ts : ts)),
```

#### 265. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3085-L3086` → after: `L3085-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3085-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3085-L3086) · [Before (L3085-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3085-L3086)

```diff
-         for (let as = Ms; as < qs; as++) {
-           const Ms = Math.floor(as / 8);
+         for (let os = Cs; os < ts; os++) {
+           const Cs = Math.floor(os / 8);
```

#### 266. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3088-L3089` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3088-L3089) · [Before (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3088-L3089)

```diff
-           const bs = 7 - (7 & as);
-           Ys &= ~(1 << bs), Ys |= (Ps & 1 << qs - as - 1) >> qs - as - 1 << bs, ss[Ms] = Ys
+           const Ps = 7 - (7 & os);
+           Es &= ~(1 << Ps), Es |= (ks & 1 << ts - os - 1) >> ts - os - 1 << Ps, ss[Cs] = Es
```

#### 267. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3103-L3106` → after: `L3103-L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3103-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3103-L3106) · [Before (L3103-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3103-L3106)

```diff
-             let as = ss.charCodeAt(Ps);
-             if (as < 128) Ms[qs++] = as;
-             else if (as < 2048) Ms[qs++] = 192 | as >> 6, Ms[qs++] = 128 | 63 & as;
-             else if (as < 55296 || as > 57343) Ms[qs++] = 224 | as >> 12, Ms[qs++] = 128 | as >> 6 & 63, Ms[qs++] = 128 | 63 & as;
+             let os = ss.charCodeAt(ks);
+             if (os < 128) Cs[ts++] = os;
+             else if (os < 2048) Cs[ts++] = 192 | os >> 6, Cs[ts++] = 128 | 63 & os;
+             else if (os < 55296 || os > 57343) Cs[ts++] = 224 | os >> 12, Cs[ts++] = 128 | os >> 6 & 63, Cs[ts++] = 128 | 63 & os;
```

#### 268. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3109` → after: `L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3109) · [Before (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3109)

```diff
-               as < 56320 && Ys >= 56320 && Ys <= 57343 ? (as = 65536 + (as - 55296 << 10) + (Ys - 56320), Ps++, Ms[qs++] = 240 | as >> 18, Ms[qs++] = 128 | as >> 12 & 63, Ms[qs++] = 128 | as >> 6 & 63, Ms[qs++] = 128 | 63 & as) : (Ms[qs++] = 239, Ms[qs++] = 191, Ms[qs++] = 189)
+               os < 56320 && Es >= 56320 && Es <= 57343 ? (os = 65536 + (os - 55296 << 10) + (Es - 56320), ks++, Cs[ts++] = 240 | os >> 18, Cs[ts++] = 128 | os >> 12 & 63, Cs[ts++] = 128 | os >> 6 & 63, Cs[ts++] = 128 | 63 & os) : (Cs[ts++] = 239, Cs[ts++] = 191, Cs[ts++] = 189)
```

#### 269. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3137-L3139` → after: `L3137-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3137-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3137-L3139) · [Before (L3137-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3137-L3139)

```diff
-               let as, Ys;
-               if (Ps >= 194 && Ps < 224) as = 1, Ys = 31 & Ps;
-               else if (Ps >= 224 && Ps < 240) as = 2, Ys = 15 & Ps;
+               let os, Es;
+               if (ks >= 194 && ks < 224) os = 1, Es = 31 & ks;
+               else if (ks >= 224 && ks < 240) os = 2, Es = 15 & ks;
```

#### 270. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3145` → after: `L3145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3145) · [Before (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3145)

```diff
-                 as = 3, Ys = 7 & Ps
+                 os = 3, Es = 7 & ks
```

#### 271. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3150` → after: `L3150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3150) · [Before (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3150)

```diff
-               for (; vs <= as; vs++) {
+               for (; zs <= os; zs++) {
```

#### 272. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3155` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3155) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3155)

```diff
-               ss += vs, vs <= as ? qs.push(65533) : Ys >= 65536 ? (Ys -= 65536, qs.push(55296 | Ys >> 10, 56320 | 1023 & Ys)) : qs.push(Ys)
+               ss += zs, zs <= os ? ts.push(65533) : Es >= 65536 ? (Es -= 65536, ts.push(55296 | Es >> 10, 56320 | 1023 & Es)) : ts.push(Es)
```

#### 273. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3160-L3161` → after: `L3160-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3160-L3161) · [Before (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3160-L3161)

```diff
-               as = ss ? 254 : 255;
-             let Ys = Ms.length >= 2 && Ms[0] === Ps && Ms[1] === as ? 2 : 0;
+               os = ss ? 254 : 255;
+             let Es = Cs.length >= 2 && Cs[0] === ks && Cs[1] === os ? 2 : 0;
```

#### 274. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3165-L3166` → after: `L3165-L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3165-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3165-L3166) · [Before (L3165-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3165-L3166)

```diff
-                 const as = Ys + 1 < Ms.length ? ss ? Ms[Ys] | Ms[Ys + 1] << 8 : Ms[Ys] << 8 | Ms[Ys + 1] : -1;
-                 as >= 56320 && as <= 57343 ? (qs.push(Ps, as), Ys += 2) : qs.push(65533)
+                 const os = Es + 1 < Cs.length ? ss ? Cs[Es] | Cs[Es + 1] << 8 : Cs[Es] << 8 | Cs[Es + 1] : -1;
+                 os >= 56320 && os <= 57343 ? (ts.push(ks, os), Es += 2) : ts.push(65533)
```

#### 275. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3172` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3172) · [Before (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3172)

```diff
-           for (let as = 0; as < qs.length; as += 8192) Ps += String.fromCharCode(...qs.slice(as, as + 8192));
+           for (let os = 0; os < ts.length; os += 8192) ks += String.fromCharCode(...ts.slice(os, os + 8192));
```

#### 276. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3178` → after: `L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3178) · [Before (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3178)

```diff
-       Hs = ss => {
+       as = ss => {
```

#### 277. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3228` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3228) · [Before (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3228)

```diff
-           as = ss.length - 1,
+           os = ss.length - 1,
```

#### 278. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3230-L3232` → after: `L3230-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3230-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3230-L3232) · [Before (L3230-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3230-L3232)

```diff
-         for (; Ps <= as;) {
-           const bs = Ps + (as - Ps + 1) / 2 | 0;
-           qs(ss[bs]) <= Ms ? (Ys = bs, Ps = bs + 1) : as = bs - 1
+         for (; ks <= os;) {
+           const Ps = ks + (os - ks + 1) / 2 | 0;
+           ts(ss[Ps]) <= Cs ? (Es = Ps, ks = Ps + 1) : os = Ps - 1
```

#### 279. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3256` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3256) · [Before (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3256)

```diff
-           as = ss.getUint8(Ms + 1),
+           os = ss.getUint8(Cs + 1),
```

#### 280. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3258` → after: `L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3258) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3258)

```diff
-         return qs ? Ps | as << 8 | Ys << 16 : Ps << 16 | as << 8 | Ys
+         return ts ? ks | os << 8 | Es << 16 : ks << 16 | os << 8 | Es
```

#### 281. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3292` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3292) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3292)

```diff
-           as = 1,
+           os = 1,
```

#### 282. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3299` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3299) · [Before (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3299)

```diff
-             Fs = ss * bs + as;
+             hs = ss * Ps + os;
```

#### 283. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3304` → after: `L3304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3304) · [Before (L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3304)

```diff
-           if (Ps = Ys, as = bs, Ys = vs, bs = Fs, gs = 1 / (gs - ss), !isFinite(gs)) break
+           if (ks = Es, os = Ps, Es = zs, Ps = hs, Os = 1 / (Os - ss), !isFinite(Os)) break
```

#### 284. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3320` → after: `L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3320) · [Before (L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3320)

```diff
-     const zM = () => null !== FM ? FM : FM = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
+     const pC = () => null !== hC ? hC : hC = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
```

#### 285. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3322` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3322) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3322)

```diff
-     const dM = () => null !== XM ? XM : XM = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
+     const DC = () => null !== xC ? xC : xC = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
```

#### 286. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3324` → after: `L3324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3324) · [Before (L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3324)

```diff
-     const BM = () => null !== oM ? oM : oM = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
+     const fC = () => null !== qC ? qC : qC = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
```

#### 287. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3390-L3391` → after: `L3390-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3390-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3390-L3391) · [Before (L3390-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3390-L3391)

```diff
-             const as = ss.indexOf("/", Ps + 3);
-             qs = -1 === as ? ss + Ms : ss.slice(0, as) + Ms
+             const os = ss.indexOf("/", ks + 3);
+             ts = -1 === os ? ss + Cs : ss.slice(0, os) + Cs
```

#### 288. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3395) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3395)

```diff
-           qs = -1 === Ps ? Ms : ss.slice(0, Ps + 1) + Ms
+           ts = -1 === ks ? Cs : ss.slice(0, ks + 1) + Cs
```

#### 289. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3398-L3400` → after: `L3398-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3398-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3398-L3400) · [Before (L3398-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3398-L3400)

```diff
-         const as = qs.indexOf("://");
-         if (-1 !== as) {
-           const ss = qs.indexOf("/", as + 3); - 1 !== ss && (Ps = qs.slice(0, ss), qs = qs.slice(ss))
+         const os = ts.indexOf("://");
+         if (-1 !== os) {
+           const ss = ts.indexOf("/", os + 3); - 1 !== ss && (ks = ts.slice(0, ss), ts = ts.slice(ss))
```

#### 290. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3410-L3412` → after: `L3410-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3410-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3410-L3412) · [Before (L3410-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3410-L3412)

```diff
-         for (let as = 0; as < ss.length; as++) {
-           const Ys = Ms(ss[as]);
-           Ys < Ps && (Ps = Ys, qs = as)
+         for (let os = 0; os < ss.length; os++) {
+           const Es = Cs(ss[os]);
+           Es < ks && (ks = Es, ts = os)
```

#### 291. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3419-L3421` → after: `L3419-L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3419-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3419-L3421) · [Before (L3419-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3419-L3421)

```diff
-         for (let as = 0; as < ss.length; as++) {
-           const Ys = Ms(ss[as]);
-           Ys > Ps && (Ps = Ys, qs = as)
+         for (let os = 0; os < ss.length; os++) {
+           const Es = Cs(ss[os]);
+           Es > ks && (ks = Es, ts = os)
```

#### 292. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3433` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3433) · [Before (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3433)

```diff
-         const as = Ms || 1;
+         const os = Cs || 1;
```

#### 293. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3435-L3436` → after: `L3435-L3436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3435-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3435-L3436) · [Before (L3435-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3435-L3436)

```diff
-           num: ss.num / as,
-           den: ss.den / as
+           num: ss.num / os,
+           den: ss.den / os
```

#### 294. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3440-L3444` → after: `L3440-L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3440-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3440-L3444) · [Before (L3440-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3440-L3444)

```diff
-         if ("object" !== typeof ss || !ss) throw new TypeError(`${Ms} must be an object.`);
-         if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${Ms}.left must be a non-negative integer.`);
-         if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${Ms}.top must be a non-negative integer.`);
-         if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${Ms}.width must be a non-negative integer.`);
-         if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${Ms}.height must be a non-negative integer.`)
+         if ("object" !== typeof ss || !ss) throw new TypeError(`${Cs} must be an object.`);
+         if (!Number.isInteger(ss.left) || ss.left < 0) throw new TypeError(`${Cs}.left must be a non-negative integer.`);
+         if (!Number.isInteger(ss.top) || ss.top < 0) throw new TypeError(`${Cs}.top must be a non-negative integer.`);
+         if (!Number.isInteger(ss.width) || ss.width < 0) throw new TypeError(`${Cs}.width must be a non-negative integer.`);
+         if (!Number.isInteger(ss.height) || ss.height < 0) throw new TypeError(`${Cs}.height must be a non-negative integer.`)
```

#### 295. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3490)

```diff
-         const ss = `(${TM.toString()})();`,
+         const ss = `(${gC.toString()})();`,
```

#### 296. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3532` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3532) · [Before (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3532)

```diff
-           jz: Ms,
+           Kx: Cs,
```

#### 297. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3541` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3541) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3541)

```diff
-         const [Ps, as] = Ms, Ys = this._listeners.get(Ps);
+         const [ks, os] = Cs, Es = this._listeners.get(ks);
```

#### 298. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3545` → after: `L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3545) · [Before (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3545)

```diff
-               gs.jz(as)
+               Os.Kx(os)
```

#### 299. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3555) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3555)

```diff
-   43083: (ss, Ms, qs) => {
+   43178: (ss, Cs, ts) => {
```

#### 300. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3557-L3559` → after: `L3557-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3557-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3557-L3559) · [Before (L3557-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3557-L3559)

```diff
-       e: () => lq,
-       f: () => Aq,
-       h: () => Tq,
+       c: () => yt,
+       g: () => Wt,
+       j: () => Ut,
```

#### 301. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3561` → after: `L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3561) · [Before (L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3561)

```diff
-       o: () => Rq
+       p: () => rt
```

#### 302. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3563-L3564` → after: `L3563-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3563-L3564) · [Before (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3563-L3564)

```diff
-     var Ps = qs(43085),
-       as = qs(43094);
+     var ks = ts(43182),
+       os = ts(43189);
```

#### 303. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3569-L3570` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3569-L3570) · [Before (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3569-L3570)

```diff
-     var bs = qs(43110),
-       gs = qs(43075);
+     var Ps = ts(43199),
+       Os = ts(43168);
```

#### 304. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3572-L3573` → after: `L3572-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3572-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3572-L3573) · [Before (L3572-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3572-L3573)

```diff
-       constructor(ss, Ms, qs, Ps, as) {
-         this.bytes = ss, this.view = Ms, this.offset = qs, this.start = Ps, this.end = as, this.bufferPos = Ps - qs
+       constructor(ss, Cs, ts, ks, os) {
+         this.bytes = ss, this.view = Cs, this.offset = ts, this.start = ks, this.end = os, this.bufferPos = ks - ts
```

#### 305. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3576` → after: `L3576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3576) · [Before (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3576)

```diff
-         return new vs(ss, (0, gs.nd)(ss), 0, 0, ss.length)
+         return new zs(ss, (0, Os.pd)(ss), 0, 0, ss.length)
```

#### 306. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3600` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3600) · [Before (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3600)

```diff
-         if (ss.filePos < ss.start || ss.filePos + Ms > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Ms}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
+         if (ss.filePos < ss.start || ss.filePos + Cs > ss.end) throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Cs}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)
```

#### 307. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3614)

```diff
-     var os = qs(43081);
+     var qs = ts(43173);
```

#### 308. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3617)

```diff
-         this.mutex = new gs.b, this.trackTimestampInfo = new WeakMap, this.output = ss
+         this.mutex = new Os.c, this.trackTimestampInfo = new WeakMap, this.output = ss
```

#### 309. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3623) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3623)

```diff
-           if (qs && (Ps.maxTimestampBeforeLastKeyPacket = Ps.maxTimestamp), null !== Ps.maxTimestampBeforeLastKeyPacket && Ms < Ps.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a ke … [truncated]
+           if (ts && (ks.maxTimestampBeforeLastKeyPacket = ks.maxTimestamp), null !== ks.maxTimestampBeforeLastKeyPacket && Cs < ks.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a ke … [truncated]
```

#### 310. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3634-L3637` → after: `L3634-L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3634-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3634-L3637) · [Before (L3634-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3634-L3637)

```diff
-     var Os = qs(43101),
-       is = qs(43090);
-     var Ds = qs(43123),
-       ts = qs(43116);
+     var Hs = ts(43192),
+       Ts = ts(43186);
+     var Ms = ts(43204),
+       ws = ts(43201);
```

#### 311. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3657` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3657) · [Before (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3657)

```diff
-             for (const as of ss.children) as && this.writeBox(as);
+             for (const os of ss.children) os && this.writeBox(os);
```

#### 312. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3671` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3671) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3671)

```diff
-         (0, gs.J)(void 0 !== Ms);
+         (0, Os.I)(void 0 !== Cs);
```

#### 313. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3694` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3694) · [Before (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3694)

```diff
-       Hs = ss => (Us.setUint32(0, Math.floor(ss / 2 ** 32), !1), Us.setUint32(4, ss, !1), [Zs[0], Zs[1], Zs[2], Zs[3], Zs[4], Zs[5], Zs[6], Zs[7]]),
+       as = ss => (Ss.setUint32(0, Math.floor(ss / 2 ** 32), !1), Ss.setUint32(4, ss, !1), [As[0], As[1], As[2], As[3], As[4], As[5], As[6], As[7]]),
```

#### 314. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3719` → after: `L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3719) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3719)

```diff
-       As = (ss, Ms, qs, Ps, as) => ls(ss, [Qs(Ms), cs(qs), Ps ?? []], as),
+       Us = (ss, Cs, ts, ks, os) => gs(ss, [us(Cs), ls(ts), ks ?? []], os),
```

#### 315. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3724` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3724) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3724)

```diff
-         return Number.isFinite(Ps) || (Ps = 0), As("sidx", 1, 0, [Ss(1), Ss(dq), Hs(Bq(qs, dq)), Hs(0), Ws(0), Ws(1), Ss(2147483647 & Ms), Ss(Bq(Ps, dq)), Ss(0)])
+         return Number.isFinite(ks) || (ks = 0), Us("sidx", 1, 0, [Vs(1), Vs(Dt), as(ft(ts, Dt)), as(0), ns(0), ns(1), Vs(2147483647 & Cs), Vs(ft(ks, Dt)), Vs(0)])
```

#### 316. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3734-L3736` → after: `L3734-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3734-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3734-L3736) · [Before (L3734-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3734-L3736)

```diff
-           as = !(0, gs.Zb)(ss) || !(0, gs.Zb)(qs),
-           Ys = as ? Hs : Ss;
-         return As("mvhd", +as, 0, [Ys(ss), Ys(ss), Ss(dq), Ys(qs), Is(1), ns(1), Array(10).fill(0), Ts(gs.j), Array(24).fill(0), Ss(Ps)])
+           os = !(0, Os.$b)(ss) || !(0, Os.$b)(ts),
+           Es = os ? as : Vs;
+         return Us("mvhd", +os, 0, [Es(ss), Es(ss), Vs(Dt), Es(ts), bs(1), Bs(1), Array(10).fill(0), Ls(Os.k), Array(24).fill(0), Vs(ks)])
```

#### 317. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3745-L3746` → after: `L3745-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3745-L3746) · [Before (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3745-L3746)

```diff
-           Ps = !(0, gs.Zb)(Ms) || !(0, gs.Zb)(qs),
-           as = Ps ? Hs : Ss;
+           ks = !(0, Os.$b)(Cs) || !(0, Os.$b)(ts),
+           os = ks ? as : Vs;
```

#### 318. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3753-L3755` → after: `L3753-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3753-L3755) · [Before (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3753-L3755)

```diff
-           } = ss.track.metadata, Ps = (0, gs.tc)((0, gs.Lc)(Ms ?? 0), (0, gs.Tc)(qs ? -1 : 1, 1));
-           Ys = (0, gs.X)(Ps, ss.info.width, ss.info.height)
-         } else Ys = gs.j;
+           } = ss.track.metadata, ks = (0, Os.uc)((0, Os.Nc)(Cs ?? 0), (0, Os.Xc)(ts ? -1 : 1, 1));
+           Es = (0, Os.S)(ks, ss.info.width, ss.info.height)
+         } else Es = Os.k;
```

#### 319. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3758-L3759` → after: `L3758-L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3758-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3758-L3759) · [Before (L3758-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3758-L3759)

```diff
-         const vs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, gs.G)(ss);
-         return As("tkhd", +Ps, bs, [as(Ms), as(Ms), Ss(ss.track.id), Ss(0), as(qs), Array(8).fill(0), Ws(0), Ws(vs), ns("audio" === ss.type ? 1 : 0), Ws(0), Ts(Ys), Is("video" === ss.type ? ss.info.width : 0), Is("video" === ss.type ? ss.info.height : 0)])
+         const zs = "video" === ss.type ? 0 : "audio" === ss.type ? 1 : "subtitle" === ss.type ? 2 : (0, Os.F)(ss);
+         return Us("tkhd", +ks, Ps, [os(Cs), os(Cs), Vs(ss.track.id), Vs(0), os(ts), Array(8).fill(0), ns(0), ns(zs), Bs("audio" === ss.type ? 1 : 0), ns(0), Ls(Es), bs("video" === ss.type ? ss.info.width : 0), bs("video" === ss.type ? ss.info.height : 0)])
```

#### 320. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3763` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3763) · [Before (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3763)

```diff
-         if ((0, gs.J)(null !== Ms), Ms > 0) {
+         if ((0, Os.I)(null !== Cs), Cs > 0) {
```

#### 321. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3766-L3769` → after: `L3766-L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3766-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3766-L3769) · [Before (L3766-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3766-L3769)

```diff
-             as = !(0, gs.Zb)(qs) || !(0, gs.Zb)(Ps),
-             Ys = as ? Hs : Ss,
-             bs = as ? Ks : ps;
-           return ls("edts", void 0, [As("elst", as ? 1 : 0, 0, [Ss(2), Ys(qs), bs(-1), Is(1), Ys(Ps), bs(0), Is(1)])])
+             os = !(0, Os.$b)(ts) || !(0, Os.$b)(ks),
+             Es = os ? as : Vs,
+             Ps = os ? Fs : Gs;
+           return gs("edts", void 0, [Us("elst", os ? 1 : 0, 0, [Vs(2), Es(ts), Ps(-1), bs(1), Es(ks), Ps(0), bs(1)])])
```

#### 322. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3773-L3776` → after: `L3773-L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3773-L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3773-L3776) · [Before (L3773-L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3773-L3776)

```diff
-             as = !(0, gs.Rb)(qs) || !(0, gs.Zb)(Ps),
-             Ys = as ? Hs : Ss,
-             bs = as ? Ks : ps;
-           return ls("edts", void 0, [As("elst", as ? 1 : 0, 0, [Ss(1), Ys(Ps), bs(qs), Is(1)])])
+             os = !(0, Os.Rb)(ts) || !(0, Os.$b)(ks),
+             Es = os ? as : Vs,
+             Ps = os ? Fs : Gs;
+           return gs("edts", void 0, [Us("elst", os ? 1 : 0, 0, [Vs(1), Es(ks), Ps(ts), bs(1)])])
```

#### 323. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3782-L3784` → after: `L3782-L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3782-L3784) · [Before (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3782-L3784)

```diff
-           Ps = !(0, gs.Zb)(Ms) || !(0, gs.Zb)(qs),
-           as = Ps ? Hs : Ss;
-         return As("mdhd", +Ps, 0, [as(Ms), as(Ms), Ss(ss.timescale), as(qs), Ws(vq(ss.track.metadata.languageCode ?? gs.w)), Ws(0)])
+           ks = !(0, Os.$b)(Cs) || !(0, Os.$b)(ts),
+           os = ks ? as : Vs;
+         return Us("mdhd", +ks, 0, [os(Cs), os(Cs), Vs(ss.timescale), os(ts), ns(zt(ss.track.metadata.languageCode ?? Os.x)), ns(0)])
```

#### 324. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3818)

```diff
-           (0, gs.J)(qs), Ms = oM(qs, ss)
+           (0, Os.I)(ts), Cs = qC(ts, ss)
```

#### 325. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3820` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3820) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3820)

```diff
-         return (0, gs.J)(Ms), As("stsd", 0, 0, [Ss(1)], [Ms])
+         return (0, Os.I)(Cs), Us("stsd", 0, 0, [Vs(1)], [Cs])
```

#### 326. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3822` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3822) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3822)

```diff
-       vM = (ss, Ms) => ls(ss, [Array(6).fill(0), Ws(1), Ws(0), Ws(0), Array(12).fill(0), Ws(Ms.info.width), Ws(Ms.info.height), Ss(4718592), Ss(4718592), Ss(0), Ws(1), Qs(ts.d.length), Ls(ts.d), Array(31 - ts.d.length).fill(0), Ws(Ms.info.hasAlphaChannel ? 32 : 24), Es(65535)], [ … [truncated]
+       zC = (ss, Cs) => gs(ss, [Array(6).fill(0), ns(1), ns(0), ns(0), Array(12).fill(0), ns(Cs.info.width), ns(Cs.info.height), Vs(4718592), Vs(4718592), Vs(0), ns(1), us(ws.c.length), Rs(ws.c), Array(31 - ws.c.length).fill(0), ns(Cs.info.hasAlphaChannel ? 32 : 24), vs(65535)], [ … [truncated]
```

#### 327. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3827)

```diff
-         return ls("colr", [Ls(ss.muxer.isQuickTime ? "nclc" : "nclx"), Ws(null != Ms?.primaries ? gs.d[Ms.primaries] : 2), Ws(null != Ms?.transfer ? gs.t[Ms.transfer] : 2), Ws(null != Ms?.matrix ? gs.m[Ms.matrix] : 2), ss.muxer.isQuickTime ? [] : Qs((Ms?.fullRange ? 1 : 0) << 7)] … [truncated]
+         return gs("colr", [Rs(ss.muxer.isQuickTime ? "nclc" : "nclx"), ns(null != Cs?.primaries ? Os.f[Cs.primaries] : 2), ns(null != Cs?.transfer ? Os.u[Cs.transfer] : 2), ns(null != Cs?.matrix ? Os.l[Cs.matrix] : 2), ss.muxer.isQuickTime ? [] : us((Cs?.fullRange ? 1 : 0) << 7)] … [truncated]
```

#### 328. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3834` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3834) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3834)

```diff
-           as = Number(qs[2]),
+           os = Number(ts[2]),
```

#### 329. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3836-L3839` → after: `L3836-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3836-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3836-L3839) · [Before (L3836-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3836-L3839)

```diff
-           bs = qs[5] ? Number(qs[5]) : Ms.colorSpace?.primaries ? gs.d[Ms.colorSpace.primaries] : 1,
-           vs = qs[6] ? Number(qs[6]) : Ms.colorSpace?.transfer ? gs.t[Ms.colorSpace.transfer] : 1,
-           Fs = qs[7] ? Number(qs[7]) : Ms.colorSpace?.matrix ? gs.m[Ms.colorSpace.matrix] : 1;
-         return As("vpcC", 1, 0, [Qs(Ps), Qs(as), Qs(Ys), Qs(bs), Qs(vs), Qs(Fs), Ws(0)])
+           Ps = ts[5] ? Number(ts[5]) : Cs.colorSpace?.primaries ? Os.f[Cs.colorSpace.primaries] : 1,
+           zs = ts[6] ? Number(ts[6]) : Cs.colorSpace?.transfer ? Os.u[Cs.colorSpace.transfer] : 1,
+           hs = ts[7] ? Number(ts[7]) : Cs.colorSpace?.matrix ? Os.l[Cs.colorSpace.matrix] : 1;
+         return Us("vpcC", 1, 0, [us(ks), us(os), us(Es), us(Ps), us(zs), us(hs), ns(0)])
```

#### 330. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3844` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3844) · [Before (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3844)

```diff
-         const bs = as.m.includes(Ms.track.source._codec);
+         const Ps = os.i.includes(Cs.track.source._codec);
```

#### 331. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3849` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3849) · [Before (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3849)

```diff
-             } = (0, as.T)(ss);
+             } = (0, os.O)(ss);
```

#### 332. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3876` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3876) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3876)

```diff
-           const Ms = (0, gs.pd)(ss.info.decoderConfig.description);
+           const Cs = (0, Os.sd)(ss.info.decoderConfig.description);
```

#### 333. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3886` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3886) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3886)

```diff
-         } = (0, as.T)(ss.track.source._codec);
+         } = (0, os.O)(ss.track.source._codec);
```

#### 334. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3893` → after: `L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3893) · [Before (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3893)

```diff
-           as = 0,
+           os = 0,
```

#### 335. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3898-L3901` → after: `L3898-L3901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3898-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3898-L3901) · [Before (L3898-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3898-L3901)

```diff
-           (0, gs.J)(vs.byteLength >= 18);
-           const ss = (0, gs.pd)(vs),
-             Fs = (0, Os.pb)(ss);
-           Ms = Fs.outputChannelCount, qs = Fs.preSkip, Ps = Fs.inputSampleRate, as = Fs.outputGain, Ys = Fs.channelMappingFamily, Fs.channelMappingTable && (bs = Fs.channelMappingTable)
+           (0, Os.I)(zs.byteLength >= 18);
+           const ss = (0, Os.sd)(zs),
+             hs = (0, Hs.jb)(ss);
+           Cs = hs.outputChannelCount, ts = hs.preSkip, ks = hs.inputSampleRate, os = hs.outputGain, Es = hs.channelMappingFamily, hs.channelMappingTable && (Ps = hs.channelMappingTable)
```

#### 336. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3903` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3903) · [Before (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3903)

```diff
-         return ls("dOps", [Qs(0), Qs(Ms), Ws(qs), Ss(Ps), Es(as), Qs(Ys), ...bs])
+         return gs("dOps", [us(0), us(Cs), ns(ts), Vs(ks), vs(os), us(Es), ...Ps])
```

#### 337. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3907-L3908` → after: `L3907-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3907-L3908) · [Before (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3907-L3908)

```diff
-         (0, gs.J)(Ms);
-         const qs = (0, gs.pd)(Ms);
+         (0, Os.I)(Cs);
+         const ts = (0, Os.sd)(Cs);
```

#### 338. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3915` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3915) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3915)

```diff
-         } = (0, as.T)(ss.track.source._codec);
+         } = (0, os.O)(ss.track.source._codec);
```

#### 339. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3919-L3920` → after: `L3919-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3919-L3920) · [Before (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3919-L3920)

```diff
-         (0, gs.J)(ss.info.primingPacket);
-         const Ms = (0, Os.gb)(ss.info.primingPacket.data);
+         (0, Os.I)(ss.info.primingPacket);
+         const Cs = (0, Hs.X)(ss.info.primingPacket.data);
```

#### 340. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3927-L3928` → after: `L3927-L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3927-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3927-L3928) · [Before (L3927-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3927-L3928)

```diff
-         (0, gs.J)(ss.info.primingPacket);
-         const Ms = (0, Os.kb)(ss.info.primingPacket.data);
+         (0, Os.I)(ss.info.primingPacket);
+         const Cs = (0, Hs.bb)(ss.info.primingPacket.data);
```

#### 341. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3933-L3934` → after: `L3933-L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3933-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3933-L3934) · [Before (L3933-L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3933-L3934)

```diff
-           as = new Uint8Array(Ps),
-           Ys = new is.d(as);
+           os = new Uint8Array(ks),
+           Es = new Ts.d(os);
```

#### 342. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3937` → after: `L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3937) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3937)

```diff
-         return ls("dec3", [...as])
+         return gs("dec3", [...os])
```

#### 343. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3940-L3941)

```diff
-         (0, gs.J)(ss.info.primingPacket);
-         const Ms = (0, Os.hb)(ss.info.primingPacket.data);
+         (0, Os.I)(ss.info.primingPacket);
+         const Cs = (0, Hs.Z)(ss.info.primingPacket.data);
```

#### 344. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3963` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3963) · [Before (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3963)

```diff
-           } = (0, as.T)(ss.track.source._codec);
+           } = (0, os.O)(ss.track.source._codec);
```

#### 345. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3968` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3968) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3968)

```diff
-       HM = ss => ss.finalizedChunks.length > 0 && (0, gs.jc)(ss.finalizedChunks).offset >= 2 ** 32 ? As("co64", 0, 0, [Ss(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => Hs(ss.offset)))]) : As("stco", 0, 0, [Ss(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => S … [truncated]
+       FC = ss => ss.finalizedChunks.length > 0 && (0, Os.kc)(ss.finalizedChunks).offset >= 2 ** 32 ? Us("co64", 0, 0, [Vs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => as(ss.offset)))]) : Us("stco", 0, 0, [Vs(ss.finalizedChunks.length), ss.finalizedChunks.map((ss => V … [truncated]
```

#### 346. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3974-L3975` → after: `L3974-L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3974-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3974-L3975) · [Before (L3974-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3974-L3975)

```diff
-           as = -1 / 0;
-         (0, gs.J)(ss.compositionTimeOffsetTable.length > 0), (0, gs.J)(ss.samples.length > 0);
+           os = -1 / 0;
+         (0, Os.I)(ss.compositionTimeOffsetTable.length > 0), (0, Os.I)(ss.samples.length > 0);
```

#### 347. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3982` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3982) · [Before (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3982)

```diff
-           Ps = Math.min(Ps, Bq(Ms.timestamp, ss.timescale)), as = Math.max(as, Bq(Ms.timestamp + Ms.duration, ss.timescale))
+           ks = Math.min(ks, ft(Cs.timestamp, ss.timescale)), os = Math.max(os, ft(Cs.timestamp + Cs.duration, ss.timescale))
```

#### 348. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3985` → after: `L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3985) · [Before (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3985)

```diff
-         return as >= 2 ** 31 ? null : As("cslg", 0, 0, [ps(Ys), ps(Ms), ps(qs), ps(Ps), ps(as)])
+         return os >= 2 ** 31 ? null : Us("cslg", 0, 0, [Gs(Es), Gs(Cs), Gs(ts), Gs(ks), Gs(os)])
```

#### 349. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3999` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L3999) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L3999)

```diff
-         (0, gs.J)(ss.currentChunk);
+         (0, Os.I)(ss.currentChunk);
```

#### 350. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4010) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4010)

```diff
-       fM = ss => ((0, gs.J)(ss.currentChunk), As("tfdt", 1, 0, [Hs(Bq(ss.currentChunk.startTimestamp, ss.timescale))])),
+       WC = ss => ((0, Os.I)(ss.currentChunk), Us("tfdt", 1, 0, [as(ft(ss.currentChunk.startTimestamp, ss.timescale))])),
```

#### 351. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4012` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4012) · [Before (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4012)

```diff
-         (0, gs.J)(ss.currentChunk);
+         (0, Os.I)(ss.currentChunk);
```

#### 352. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4016` → after: `L4016-L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4016-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4016-L4017) · [Before (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4016)

```diff
-           as = ss.currentChunk.samples.map((Ms => Bq(Ms.timestamp - Ms.decodeTimestamp, ss.timescale))),
+           os = ss.currentChunk.samples.map((Cs => ft(Cs.timestamp - Cs.decodeTimestamp, ss.timescale))),
+           Es = new Set(Cs),
```

#### 353. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4027` → after: `L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4027) · [Before (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4027)

```diff
-         return Os |= 1, Os |= 4 * +zs, Os |= 256 * +Xs, Os |= 512 * +ds, Os |= 1024 * +os, Os |= 2048 * +Bs, As("trun", 1, Os, [Ss(ss.currentChunk.samples.length), Ss(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), zs ? Ss(Ps[0]) : [], ss.currentChunk.samples.map(((ss, … [truncated]
+         return Hs |= 1, Hs |= 4 * +ps, Hs |= 256 * +xs, Hs |= 512 * +Ds, Hs |= 1024 * +qs, Hs |= 2048 * +fs, Us("trun", 1, Hs, [Vs(ss.currentChunk.samples.length), Vs(ss.currentChunk.offset - ss.currentChunk.moofOffset || 0), ps ? Vs(ks[0]) : [], ss.currentChunk.samples.map(((ss, … [truncated]
```

#### 354. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4029` → after: `L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4029) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4029)

```diff
-       yM = ss => As("tfra", 1, 0, [Ss(ss.track.id), Ss(63), Ss(ss.finalizedChunks.length), ss.finalizedChunks.map((Ms => [Hs(Bq(Ms.samples[0].timestamp, ss.timescale)), Hs(Ms.moofOffset), Ss(Ms.trafIndex + 1), Ss(1), Ss(1)]))]),
+       rC = ss => Us("tfra", 1, 0, [Vs(ss.track.id), Vs(63), Vs(ss.finalizedChunks.length), ss.finalizedChunks.map((Cs => [as(ft(Cs.samples[0].timestamp, ss.timescale)), as(Cs.moofOffset), Vs(Cs.trafIndex + 1), Vs(1), Vs(1)]))]),
```

#### 355. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4032) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4032)

```diff
-       hM = (ss, Ms, qs, Ps, as) => ls("vttc", void 0, [null !== as ? ls("vsid", [ps(as)]) : null, null !== qs ? ls("iden", [...gs.kd.encode(qs)]) : null, null !== Ms ? ls("ctim", [...gs.kd.encode((0, Ds.d)(Ms))]) : null, null !== Ps ? ls("sttg", [...gs.kd.encode(Ps)]) : null, ls( … [truncated]
+       JC = (ss, Cs, ts, ks, os) => gs("vttc", void 0, [null !== os ? gs("vsid", [Gs(os)]) : null, null !== ts ? gs("iden", [...Os.kd.encode(ts)]) : null, null !== Cs ? gs("ctim", [...Os.kd.encode((0, Ms.e)(Cs))]) : null, null !== ks ? gs("sttg", [...Os.kd.encode(ks)]) : null, gs( … [truncated]
```

#### 356. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4089` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4089) · [Before (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4089)

```diff
-             (0, gs.G)(qs)
+             (0, Os.F)(ts)
```

#### 357. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4110` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4110) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4110)

```diff
-             value: as
+             value: os
```

#### 358. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4116` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4116) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4116)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 359. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4122` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4122) · [Before (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4122)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 360. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4128` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4128) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4128)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 361. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4134` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4134) · [Before (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4134)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 362. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4140` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4140) · [Before (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4140)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 363. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4146` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4146) · [Before (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4146)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 364. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4152` → after: `L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4152) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4152)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 365. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4158` → after: `L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4158) · [Before (L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4158)

```diff
-               value: ls("data", [Ss(21), Ss(0), Ws(as)])
+               value: gs("data", [Vs(21), Vs(0), ns(os)])
```

#### 366. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4164` → after: `L4164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4164) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4164)

```diff
-               value: Mq(as)
+               value: Ct(os)
```

#### 367. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4170` → after: `L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4170) · [Before (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4170)

```diff
-               value: Mq(as.toISOString().slice(0, 10))
+               value: Ct(os.toISOString().slice(0, 10))
```

#### 368. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4174` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4174) · [Before (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4174)

```diff
-             for (const ss of as) "coverFront" === ss.kind && qs.push({
+             for (const ss of os) "coverFront" === ss.kind && ts.push({
```

#### 369. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4181` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4181) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4181)

```diff
-               const Ms = void 0 !== ss.tracksTotal ? `${as}/${ss.tracksTotal}` : as.toString();
+               const Cs = void 0 !== ss.tracksTotal ? `${os}/${ss.tracksTotal}` : os.toString();
```

#### 370. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4188) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4188)

```diff
-               value: ls("data", [Ss(0), Ss(0), Ws(0), Ws(as), Ws(ss.tracksTotal ?? 0), Ws(0)])
+               value: gs("data", [Vs(0), Vs(0), ns(0), ns(os), ns(ss.tracksTotal ?? 0), ns(0)])
```

#### 371. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4194` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4194) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4194)

```diff
-               value: ls("data", [Ss(0), Ss(0), Ws(0), Ws(as), Ws(ss.discsTotal ?? 0), Ws(0)])
+               value: gs("data", [Vs(0), Vs(0), ns(0), ns(os), ns(ss.discsTotal ?? 0), ns(0)])
```

#### 372. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4202` → after: `L4202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4202) · [Before (L4202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4202)

```diff
-             (0, gs.G)(Ps)
+             (0, Os.F)(ks)
```

#### 373. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4206-L4207` → after: `L4206-L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4206-L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4206-L4207) · [Before (L4206-L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4206-L4207)

```diff
-             const as = ss.raw[Ps];
-             null == as || !Ms && 4 !== Ps.length || qs.some((ss => ss.key === Ps)) || ("string" === typeof as ? qs.push({
+             const os = ss.raw[ks];
+             null == os || !Cs && 4 !== ks.length || ts.some((ss => ss.key === ks)) || ("string" === typeof os ? ts.push({
```

#### 374. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4209-L4210` → after: `L4209-L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4209-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4209-L4210) · [Before (L4209-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4209-L4210)

```diff
-               value: Mq(as)
-             }) : as instanceof Uint8Array ? qs.push({
+               value: Ct(os)
+             }) : os instanceof Uint8Array ? ts.push({
```

#### 375. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4212-L4213` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4212-L4213) · [Before (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4212-L4213)

```diff
-               value: ls("data", [Ss(0), Ss(0), Array.from(as)])
-             }) : as instanceof os.g && qs.push({
+               value: gs("data", [Vs(0), Vs(0), Array.from(os)])
+             }) : os instanceof qs.f && ts.push({
```

#### 376. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4215` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4215) · [Before (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4215)

```diff
-               value: ls("data", [Ss(rM[as.mimeType] ?? 0), Ss(0), Array.from(as.data)])
+               value: gs("data", [Vs(NC[os.mimeType] ?? 0), Vs(0), Array.from(os.data)])
```

#### 377. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4249-L4250` → after: `L4249-L4250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4249-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4249-L4250) · [Before (L4249-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4249-L4250)

```diff
-         avc: ss => ss.info.decoderConfig && ls("avcC", [...(0, gs.pd)(ss.info.decoderConfig.description)]),
-         hevc: ss => ss.info.decoderConfig && ls("hvcC", [...(0, gs.pd)(ss.info.decoderConfig.description)]),
+         avc: ss => ss.info.decoderConfig && gs("avcC", [...(0, Os.sd)(ss.info.decoderConfig.description)]),
+         hevc: ss => ss.info.decoderConfig && gs("hvcC", [...(0, Os.sd)(ss.info.decoderConfig.description)]),
```

#### 378. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4253` → after: `L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4253) · [Before (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4253)

```diff
-         av1: ss => ls("av1C", (0, as.I)(ss.info.decoderConfig.codec)),
+         av1: ss => gs("av1C", (0, os.B)(ss.info.decoderConfig.codec)),
```

#### 379. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4362` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4362) · [Before (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4362)

```diff
-         (0, gs.J)(3 === ss.length);
+         (0, Os.I)(3 === ss.length);
```

#### 380. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4367-L4368` → after: `L4367-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4367-L4368) · [Before (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4367-L4368)

```diff
-     var Fq = qs(43125),
-       zq = qs(43134);
+     var ht = ts(43210),
+       pt = ts(43213);
```

#### 381. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4376` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4376) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4376)

```diff
-         const as = Ps.readBits(1),
+         const os = ks.readBits(1),
```

#### 382. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4389` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4389) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4389)

```diff
-         return 1 === as ? ss.filePos -= 2 : Xs = Ps.readBits(16), {
+         return 1 === os ? ss.filePos -= 2 : xs = ks.readBits(16), {
```

#### 383. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4414-L4415` → after: `L4414-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4414-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4414-L4415) · [Before (L4414-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4414-L4415)

```diff
-           const as = ss.samples[Ps];
-           as.timestamp < Ms && (Ms = as.timestamp), as.timestamp + as.duration > qs && (qs = as.timestamp + as.duration)
+           const os = ss.samples[ks];
+           os.timestamp < Cs && (Cs = os.timestamp), os.timestamp + os.duration > ts && (ts = os.timestamp + os.duration)
```

#### 384. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4421` → after: `L4421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4421) · [Before (L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4421)

```diff
-         super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new zq.c, this.auxWriter = new Fq.b(this.auxTarget, !1), this.auxBoxWriter = new Gs(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
+         super(ss), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new pt.e, this.auxWriter = new ht.d(this.auxTarget, !1), this.auxBoxWriter = new Xs(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trac … [truncated]
```

#### 385. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4427` → after: `L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4427) · [Before (L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4427)

```diff
-         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof zq.c)), this.boxWriter = new Gs(this. … [truncated]
+         if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ss => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ss instanceof pt.e)), this.boxWriter = new Xs(this. … [truncated]
```

#### 386. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4430)

```diff
-             Ms = new Fq.b(ss, !0);
+             Cs = new ht.d(ss, !0);
```

#### 387. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4436` → after: `L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4436) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4436)

```diff
-           if ((0, gs.J)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
+           if ((0, Os.I)(ss), this.formatOptions.onFtyp && ss.writer.startTrackingWrites(), ss.writeBox((ss => {
```

#### 388. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4457) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4457)

```diff
-         } else this.isFragmented || ((0, gs.J)(this.writer), (0, gs.J)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ys(!0), this.boxWriter.writeBox(this.mdat));
+         } else this.isFragmented || ((0, Os.I)(this.writer), (0, Os.I)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = is(!0), this.boxWriter.writeBox(this.mdat));
```

#### 389. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4494` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4494) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4494)

```diff
-         (0, as._)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig);
+         (0, os.Z)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig);
```

#### 390. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4498` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4498) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4498)

```diff
-         (0, gs.J)(void 0 !== Ys.codedWidth), (0, gs.J)(void 0 !== Ys.codedHeight);
+         (0, Os.I)(void 0 !== Es.codedWidth), (0, Os.I)(void 0 !== Es.codedHeight);
```

#### 391. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4503) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4503)

```diff
-             const ss = (0, Os.Q)(Ms.data);
+             const ss = (0, Hs.J)(Cs.data);
```

#### 392. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4505) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4505)

```diff
-             Ys.description = (0, Os.yb)(ss), bs = !0
+             Es.description = (0, Hs.qb)(ss), Ps = !0
```

#### 393. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4509) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4509)

```diff
-           const ss = (0, Os.L)(Ms.data);
+           const ss = (0, Hs.F)(Cs.data);
```

#### 394. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4511` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4511) · [Before (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4511)

```diff
-           Ys.description = (0, Os.ub)(ss), bs = !0
+           Es.description = (0, Hs.pb)(ss), Ps = !0
```

#### 395. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4513` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4513) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4513)

```diff
-         const vs = (0, gs.pb)(1 / (ss.metadata.frameRate ?? dq), 1e6).den,
+         const zs = (0, Os.ib)(1 / (ss.metadata.frameRate ?? Dt), 1e6).den,
```

#### 396. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4519` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4519) · [Before (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4519)

```diff
-           } : (0, gs.ed)({
+           } : (0, Os.fd)({
```

#### 397. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4557` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4557) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4557)

```diff
-         (0, as.U)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig);
+         (0, os.R)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig);
```

#### 398. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4566-L4569` → after: `L4566-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4566-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4566-L4569) · [Before (L4566-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4566-L4569)

```diff
-           const qs = Ps.g[ss.samplingFrequencyIndex],
-             as = Ps.d[ss.channelConfiguration];
-           if (void 0 === qs || void 0 === as) throw new Error("Invalid ADTS frame header.");
-           bs.description = (0, Ps.h)({
+           const ts = ks.h[ss.samplingFrequencyIndex],
+             os = ks.d[ss.channelConfiguration];
+           if (void 0 === ts || void 0 === os) throw new Error("Invalid ADTS frame header.");
+           Ps.description = (0, ks.l)({
```

#### 399. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4572` → after: `L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4572) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4572)

```diff
-             outputNumberOfChannels: as
+             outputNumberOfChannels: os
```

#### 400. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4587` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4587) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4587)

```diff
-             requiresPcmTransformation: !this.isFragmented && as.m.includes(ss.source._codec),
+             requiresPcmTransformation: !this.isFragmented && os.i.includes(ss.source._codec),
```

#### 401. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4613` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4613) · [Before (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4613)

```diff
-         (0, as.W)(Ms), (0, gs.J)(Ms), (0, gs.J)(Ms.config);
+         (0, os.V)(Cs), (0, Os.I)(Cs), (0, Os.I)(Cs.config);
```

#### 402. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4647` → after: `L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4647) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4647)

```diff
-           let as = Ms.data;
+           let os = Cs.data;
```

#### 403. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4649` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4649) · [Before (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4649)

```diff
-             const ss = [...(0, Os.bb)(as)].map((ss => as.subarray(ss.offset, ss.offset + ss.length)));
+             const ss = [...(0, Hs.S)(os)].map((ss => os.subarray(ss.offset, ss.offset + ss.length)));
```

#### 404. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4651` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4651) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4651)

```diff
-             as = (0, Os.y)(ss, 4)
+             os = (0, Hs.y)(ss, 4)
```

#### 405. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4654` → after: `L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4654) · [Before (L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4654)

```diff
-           const Ys = this.createSampleForTrack(Ps, as, Ms.timestamp, Ms.duration, Ms.type);
+           const Es = this.createSampleForTrack(ks, os, Cs.timestamp, Cs.duration, Cs.type);
```

#### 406. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4675` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4675) · [Before (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4675)

```diff
-             const ss = (0, as.T)(Ps.info.decoderConfig.codec).sampleSize * Ps.info.numberOfChannels;
+             const ss = (0, os.O)(ks.info.decoderConfig.codec).sampleSize * ks.info.numberOfChannels;
```

#### 407. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4698` → after: `L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4698) · [Before (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4698)

```diff
-           } = (0, as.T)(ss.info.decoderConfig.codec), gs = Ps * ss.info.numberOfChannels, vs = new Uint8Array(Ys * gs).fill(bs), Fs = this.createSampleForTrack(ss, new Uint8Array(vs.buffer), Ms, qs, "key");
+           } = (0, os.O)(ss.info.decoderConfig.codec), Os = ks * ss.info.numberOfChannels, zs = new Uint8Array(Es * Os).fill(Ps), hs = this.createSampleForTrack(ss, new Uint8Array(zs.buffer), Cs, ts, "key");
```

#### 408. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4716` → after: `L4716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4716) · [Before (L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4716)

```diff
-           for (const Fs of ss.cueQueue)(0, gs.J)(Fs.timestamp <= Ms), (0, gs.J)(ss.lastCueEndTimestamp <= Fs.timestamp + Fs.duration), qs.add(Math.max(Fs.timestamp, ss.lastCueEndTimestamp)), qs.add(Fs.timestamp + Fs.duration);
+           for (const hs of ss.cueQueue)(0, Os.I)(hs.timestamp <= Cs), (0, Os.I)(ss.lastCueEndTimestamp <= hs.timestamp + hs.duration), ts.add(Math.max(hs.timestamp, ss.lastCueEndTimestamp)), ts.add(hs.timestamp + hs.duration);
```

#### 409. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4718-L4719` → after: `L4718-L4719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4718-L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4718-L4719) · [Before (L4718-L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4718-L4719)

```diff
-             as = Ps[0],
-             Ys = Ps[1] ?? as;
+             os = ks[0],
+             Es = ks[1] ?? os;
```

#### 410. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4721` → after: `L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4721) · [Before (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4721)

```diff
-           if (ss.lastCueEndTimestamp < as) {
+           if (ss.lastCueEndTimestamp < os) {
```

#### 411. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4726-L4727` → after: `L4726-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4726-L4727) · [Before (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4726-L4727)

```diff
-               Ps = this.createSampleForTrack(ss, qs, ss.lastCueEndTimestamp, as - ss.lastCueEndTimestamp, "key");
-             await this.registerSample(ss, Ps), ss.lastCueEndTimestamp = as
+               ks = this.createSampleForTrack(ss, ts, ss.lastCueEndTimestamp, os - ss.lastCueEndTimestamp, "key");
+             await this.registerSample(ss, ks), ss.lastCueEndTimestamp = os
```

#### 412. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4733-L4734` → after: `L4733-L4734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4733-L4734) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4733-L4734)

```diff
-             Ds.h.lastIndex = 0;
-             const Ps = Ds.h.test(qs.text),
+             Ms.f.lastIndex = 0;
+             const ks = Ms.f.test(ts.text),
```

#### 413. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4741` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4741) · [Before (L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4741)

```diff
-             const vs = hM(qs.text, Ps ? as : null, qs.identifier ?? null, qs.settings ?? null, gs ?? null);
+             const zs = JC(ts.text, ks ? os : null, ts.identifier ?? null, ts.settings ?? null, Os ?? null);
```

#### 414. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4745` → after: `L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4745) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4745)

```diff
-             vs = this.createSampleForTrack(ss, bs, as, Ys - as, "key");
+             zs = this.createSampleForTrack(ss, Ps, os, Es - os, "key");
```

#### 415. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4749) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4749)

```diff
-       createSampleForTrack(ss, Ms, qs, Ps, as) {
+       createSampleForTrack(ss, Cs, ts, ks, os) {
```

#### 416. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4756` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4756) · [Before (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4756)

```diff
-           type: as,
+           type: os,
```

#### 417. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4763` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4763) · [Before (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4763)

```diff
-           (0, gs.J)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
+           (0, Os.I)(!this.isFragmented), ss.startTimestampOffset ??= ss.timestampProcessingQueue[0].timestamp;
```

#### 418. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4774` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4774) · [Before (L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4774)

```diff
-             (0, gs.jc)(ss.timeToSampleTable).sampleCount += Ms
+             (0, Os.kc)(ss.timeToSampleTable).sampleCount += Cs
```

#### 419. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4783` → after: `L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4783) · [Before (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4783)

```diff
-           const as = Bq(Ms.timestamp - Ms.decodeTimestamp, ss.timescale),
+           const os = ft(Cs.timestamp - Cs.decodeTimestamp, ss.timescale),
```

#### 420. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4786` → after: `L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4786) · [Before (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4786)

```diff
-             (0, gs.J)(ss.lastSample);
+             (0, Os.I)(ss.lastSample);
```

#### 421. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4789-L4791` → after: `L4789-L4791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4789-L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4789-L4791) · [Before (L4789-L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4789-L4791)

```diff
-             if ((0, gs.J)(Ps >= 0), ss.lastTimescaleUnits += Ps, ss.lastSample.timescaleUnitsToNextSample = Ps, !this.isFragmented) {
-               let Ms = (0, gs.jc)(ss.timeToSampleTable);
-               if ((0, gs.J)(Ms), 1 === Ms.sampleCount) {
+             if ((0, Os.I)(ks >= 0), ss.lastTimescaleUnits += ks, ss.lastSample.timescaleUnitsToNextSample = ks, !this.isFragmented) {
+               let Cs = (0, Os.kc)(ss.timeToSampleTable);
+               if ((0, Os.I)(Cs), 1 === Cs.sampleCount) {
```

#### 422. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4803-L4804` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4803-L4804) · [Before (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4803-L4804)

```diff
-               const qs = (0, gs.jc)(ss.compositionTimeOffsetTable);
-               (0, gs.J)(qs), qs.sampleCompositionTimeOffset === as ? qs.sampleCount++ : ss.compositionTimeOffsetTable.push({
+               const ts = (0, Os.kc)(ss.compositionTimeOffsetTable);
+               (0, Os.I)(ts), ts.sampleCompositionTimeOffset === os ? ts.sampleCount++ : ss.compositionTimeOffsetTable.push({
```

#### 423. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4806` → after: `L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4806) · [Before (L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4806)

```diff
-                 sampleCompositionTimeOffset: as
+                 sampleCompositionTimeOffset: os
```

#### 424. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4814` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4814) · [Before (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4814)

```diff
-             sampleCompositionTimeOffset: as
+             sampleCompositionTimeOffset: os
```

#### 425. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4818-L4819)

```diff
-         if (ss.timestampProcessingQueue.length = 0, (0, gs.J)(ss.lastSample), (0, gs.J)(null !== ss.lastTimescaleUnits), void 0 !== Ms && 0 === ss.lastSample.timescaleUnitsToNextSample) {
-           (0, gs.J)("key" === Ms.type);
+         if (ss.timestampProcessingQueue.length = 0, (0, Os.I)(ss.lastSample), (0, Os.I)(null !== ss.lastTimescaleUnits), void 0 !== Cs && 0 === ss.lastSample.timescaleUnitsToNextSample) {
+           (0, Os.I)("key" === Cs.type);
```

#### 426. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4831` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4831) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4831)

```diff
-           if ((0, gs.J)(void 0 !== Ms), ss.samples.length > Ms) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Ms}). Either add less packets or increase the maximum packet count.`)
+           if ((0, Os.I)(void 0 !== Cs), ss.samples.length > Cs) throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Cs}). Either add less packets or increase the maximum packet count.`)
```

#### 427. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4838)

```diff
-             const as = this.trackDatas.every((qs => {
+             const os = this.trackDatas.every((ts => {
```

#### 428. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4843` → after: `L4843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4843) · [Before (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4843)

```diff
-             Ps >= this.minimumFragmentDuration && as && Ms.timestamp > this.maxWrittenTimestamp && (qs = !0, await this.finalizeFragment())
+             ks >= this.minimumFragmentDuration && os && Cs.timestamp > this.maxWrittenTimestamp && (ts = !0, await this.finalizeFragment())
```

#### 429. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4852` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4852) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4852)

```diff
-         }), (0, gs.J)(ss.currentChunk), ss.currentChunk.samples.push(Ms), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Ms.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Ms.timestamp + Ms.duration), this.minWr … [truncated]
+         }), (0, Os.I)(ss.currentChunk), ss.currentChunk.samples.push(Cs), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Cs.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Cs.timestamp + Cs.duration), this.minWr … [truncated]
```

#### 430. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4855) · [Before (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4855)

```diff
-         if ((0, gs.J)(!this.isFragmented), (0, gs.J)(this.writer), !ss.currentChunk) return;
+         if ((0, Os.I)(!this.isFragmented), (0, Os.I)(this.writer), !ss.currentChunk) return;
```

#### 431. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4858) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4858)

```diff
-         if ("audio" === ss.type && ss.info.requiresPcmTransformation && (Ms = ss.currentChunk.samples.reduce(((Ms, qs) => Ms + Bq(qs.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, gs.jc)(ss.compactlyCodedChunkTable).samplesPerChunk === Ms || ss.com … [truncated]
+         if ("audio" === ss.type && ss.info.requiresPcmTransformation && (Cs = ss.currentChunk.samples.reduce(((Cs, ts) => Cs + ft(ts.duration, ss.timescale)), 0)), 0 !== ss.compactlyCodedChunkTable.length && (0, Os.kc)(ss.compactlyCodedChunkTable).samplesPerChunk === Cs || ss.com … [truncated]
```

#### 432. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4863` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4863) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4863)

```diff
-           for (const Ms of ss.currentChunk.samples)(0, gs.J)(Ms.data), this.writer.write(Ms.data), Ms.data = null;
+           for (const Cs of ss.currentChunk.samples)(0, Os.I)(Cs.data), this.writer.write(Cs.data), Cs.data = null;
```

#### 433. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4869` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4869) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4869)

```diff
-         if ((0, gs.J)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
+         if ((0, Os.I)(this.isFragmented), ss || this.allTracksAreKnown()) ss: for (;;) {
```

#### 434. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4872-L4874` → after: `L4872-L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4872-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4872-L4874) · [Before (L4872-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4872-L4874)

```diff
-           for (const as of this.trackDatas) {
-             if (!ss && 0 === as.sampleQueue.length && !as.closed) break ss;
-             as.sampleQueue.length > 0 && as.sampleQueue[0].timestamp < qs && (Ms = as, qs = as.sampleQueue[0].timestamp)
+           for (const os of this.trackDatas) {
+             if (!ss && 0 === os.sampleQueue.length && !os.closed) break ss;
+             os.sampleQueue.length > 0 && os.sampleQueue[0].timestamp < ts && (Cs = os, ts = os.sampleQueue[0].timestamp)
```

#### 435. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4883` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4883) · [Before (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4883)

```diff
-         if ((0, gs.J)(this.isFragmented), !this.wroteFragmentedHeader) {
+         if ((0, Os.I)(this.isFragmented), !this.wroteFragmentedHeader) {
```

#### 436. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4886` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4886) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4886)

```diff
-           (0, gs.J)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
+           (0, Os.I)(ss), this.formatOptions.onMoov && ss.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
```

#### 437. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4896` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4896) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4896)

```diff
-             (0, gs.J)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Gs(this.writer);
+             (0, Os.I)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Xs(this.writer);
```

#### 438. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4901` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4901) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4901)

```diff
-         }(0, gs.J)(this.writer), (0, gs.J)(this.boxWriter);
+         }(0, Os.I)(this.writer), (0, Os.I)(this.boxWriter);
```

#### 439. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4906-L4907` → after: `L4906-L4907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4906-L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4906-L4907) · [Before (L4906-L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4906-L4907)

```diff
-           as = this.writer.getPos(),
-           Ys = as + this.boxWriter.measureBox(Ps);
+           os = this.writer.getPos(),
+           Es = os + this.boxWriter.measureBox(ks);
```

#### 440. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4912` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4912) · [Before (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4912)

```diff
-           (0, gs.J)(ss.currentChunk), (0, gs.J)(null !== ss.startTimestampOffset), ss.currentChunk.offset = bs, ss.currentChunk.moofOffset = as, ss.currentChunk.trafIndex = os, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
+           (0, Os.I)(ss.currentChunk), (0, Os.I)(null !== ss.startTimestampOffset), ss.currentChunk.offset = Ps, ss.currentChunk.moofOffset = os, ss.currentChunk.trafIndex = qs, ss.currentChunk.startTimestamp -= ss.startTimestampOffset;
```

#### 441. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4928)

```diff
-         }(0, gs.J)(this.writer.getPos() === Ys), this.formatOptions.onMdat && this.writer.startTrackingWrites();
+         }(0, Os.I)(this.writer.getPos() === Es), this.formatOptions.onMdat && this.writer.startTrackingWrites();
```

#### 442. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4947` → after: `L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4947) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4947)

```diff
-         (0, gs.J)(this.writer), (0, gs.J)(this.boxWriter), this.ensureOneEnabledTrack();
+         (0, Os.I)(this.writer), (0, Os.I)(this.boxWriter), this.ensureOneEnabledTrack();
```

#### 443. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4950)

```diff
-         (0, gs.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Ms), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ys(!0), this.boxWriter.writeBox(this.mdat);
+         (0, Os.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Cs), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = is(!0), this.boxWriter.writeBox(this.mdat);
```

#### 444. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4957)

```diff
-         (0, gs.J)("reserve" === this.fastStart);
+         (0, Os.I)("reserve" === this.fastStart);
```

#### 445. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4961` → after: `L4961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4961) · [Before (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4961)

```diff
-           (0, gs.J)(void 0 !== qs), ss += 8 * Math.ceil(2 / 3 * qs), ss += 4 * qs, ss += 8 * Math.ceil(2 / 3 * qs), ss += 12 * Math.ceil(2 / 3 * qs), ss += 4 * qs, ss += 8 * qs
+           (0, Os.I)(void 0 !== ts), ss += 8 * Math.ceil(2 / 3 * ts), ss += 4 * ts, ss += 8 * Math.ceil(2 / 3 * ts), ss += 12 * Math.ceil(2 / 3 * ts), ss += 4 * ts, ss += 8 * ts
```

#### 446. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4984` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L4984) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L4984)

```diff
-         (0, gs.J)(this.isFragmented);
+         (0, Os.I)(this.isFragmented);
```

#### 447. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5009) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5009)

```diff
-               as = 0;
+               os = 0;
```

#### 448. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5013` → after: `L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5013) · [Before (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5013)

```diff
-               as = Math.max(as, Ps)
+               os = Math.max(os, ks)
```

#### 449. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5015` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5015) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5015)

```diff
-             if (qs.maxBitrate = 8 * as, null !== qs.startTimestampOffset)
+             if (ts.maxBitrate = 8 * os, null !== ts.startTimestampOffset)
```

#### 450. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5021` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5021) · [Before (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5021)

```diff
-         if ((0, gs.J)(this.writer), (0, gs.J)(this.boxWriter), "in-memory" === this.fastStart) {
+         if ((0, Os.I)(this.writer), (0, Os.I)(this.boxWriter), "in-memory" === this.fastStart) {
```

#### 451. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5029-L5030` → after: `L5029-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5029-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5029-L5030) · [Before (L5029-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5029-L5030)

```diff
-             for (const as of this.finalizedChunks) {
-               as.offset = Ps;
+             for (const os of this.finalizedChunks) {
+               os.offset = ks;
```

#### 452. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5034) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5034)

```diff
-                 of as.samples)(0, gs.J)(Ms), Ps += Ms.byteLength, ss += Ms.byteLength
+                 of os.samples)(0, Os.I)(Cs), ks += Cs.byteLength, ss += Cs.byteLength
```

#### 453. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5050` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5050) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5050)

```diff
-             for (const ss of qs.samples)(0, gs.J)(ss.data), this.writer.write(ss.data), ss.data = null;
+             for (const ss of ts.samples)(0, Os.I)(ss.data), this.writer.write(ss.data), ss.data = null;
```

#### 454. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5070` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5070) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5070)

```diff
-           (0, gs.J)(this.mdat);
+           (0, Os.I)(this.mdat);
```

#### 455. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5072)

```diff
-           (0, gs.J)(void 0 !== ss);
+           (0, Os.I)(void 0 !== ss);
```

#### 456. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5083)

```diff
-             (0, gs.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(qs);
+             (0, Os.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(ts);
```

#### 457. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5223-L5224` → after: `L5223-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5223-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5223-L5224) · [Before (L5223-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5223-L5224)

```diff
-               as = this.writer.getPos();
-             this.writer.seek(Ms), this.writeVarInt(ss, qs), this.writer.seek(as)
+               os = this.writer.getPos();
+             this.writer.seek(Cs), this.writeVarInt(ss, ts), this.writer.seek(os)
```

#### 458. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5242` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5242) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5242)

```diff
-         } else(0, gs.G)(ss.data)
+         } else(0, Os.F)(ss.data)
```

#### 459. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5330` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5330) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5330)

```diff
-           as = new Uint8Array([25, 65, 164, 105]),
+           os = new Uint8Array([25, 65, 164, 105]),
```

#### 460. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5358) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5358)

```diff
-                 data: as
+                 data: os
```

#### 461. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5401` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5401) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5401)

```diff
-             data: ts.d
+             data: ws.c
```

#### 462. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5404` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5404) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5404)

```diff
-             data: ts.d
+             data: ws.c
```

#### 463. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5417)

```diff
-           (0, gs.J)(qs), "audio" === Ms.type && "dts" === Ms.track.source._codec && ("dtse" === Ms.info.decoderConfig.codec ? qs = "A_DTS/EXPRESS" : "dtsl" === Ms.info.decoderConfig.codec && (qs = "A_DTS/LOSSLESS"));
+           (0, Os.I)(ts), "audio" === Cs.type && "dts" === Cs.track.source._codec && ("dtse" === Cs.info.decoderConfig.codec ? ts = "A_DTS/EXPRESS" : "dtsl" === Cs.info.decoderConfig.codec && (ts = "A_DTS/LOSSLESS"));
```

#### 464. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5423-L5425` → after: `L5423-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5423-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5423-L5425) · [Before (L5423-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5423-L5425)

```diff
-               const Ms = (0, gs.pd)(ss),
-                 qs = (0, Os.pb)(Ms);
-               Ps = Math.round(qs.preSkip / as.i * 1e9)
+               const Cs = (0, Os.sd)(ss),
+                 ts = (0, Hs.jb)(Cs);
+               ks = Math.round(ts.preSkip / os.f * 1e9)
```

#### 465. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5462)

```diff
-               data: Ms.track.metadata.languageCode ?? gs.w
+               data: Cs.track.metadata.languageCode ?? Os.x
```

#### 466. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5468)

```diff
-               data: (0, gs.pd)(Ms.codecPrivate)
+               data: (0, Os.sd)(Cs.codecPrivate)
```

#### 467. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5487)

```diff
-         let as, Ys, bs;
+         let os, Es, Ps;
```

#### 468. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5489-L5495` → after: `L5489-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5489-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5489-L5495) · [Before (L5489-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5489-L5495)

```diff
-           as = (0, gs.rb)(qs);
-           const ss = (0, gs.tc)((0, gs.Lc)(-as), qs);
-           Ys = Math.sign(ss[0]), bs = Math.sign(ss[4]), -1 === bs && (bs = 1, Ys = -Ys, as = (0, gs.xc)(as + 180))
-         } else as = ss.track.metadata.rotation ?? 0, Ys = ss.track.metadata.flip ? -1 : 1, bs = 1;
-         const vs = as ? (0, gs.xc)(-1 === Ys ? as : -as) : 0,
-           Fs = Math.round(Math.acos(Ys) * gs.q),
-           zs = Math.round(Math.acos(bs) * gs.q),
+           os = (0, Os.kb)(ts);
+           const ss = (0, Os.uc)((0, Os.Nc)(-os), ts);
+           Es = Math.sign(ss[0]), Ps = Math.sign(ss[4]), -1 === Ps && (Ps = 1, Es = -Es, os = (0, Os.yc)(os + 180))
+         } else os = ss.track.metadata.rotation ?? 0, Es = ss.track.metadata.flip ? -1 : 1, Ps = 1;
+         const zs = os ? (0, Os.yc)(-1 === Es ? os : -os) : 0,
+           hs = Math.round(Math.acos(Es) * Os.p),
+           ps = Math.round(Math.acos(Ps) * Os.p),
```

#### 469. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5518) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5518)

```diff
-             } : null, (0, gs.hb)(ds) ? null : {
+             } : null, (0, Os.bb)(Ds) ? null : {
```

#### 470. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5522)

```diff
-                 data: null != ds?.matrix ? gs.m[ds.matrix] : 2
+                 data: null != Ds?.matrix ? Os.l[Ds.matrix] : 2
```

#### 471. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5525) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5525)

```diff
-                 data: null != ds?.transfer ? gs.t[ds.transfer] : 2
+                 data: null != Ds?.transfer ? Os.u[Ds.transfer] : 2
```

#### 472. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5528) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5528)

```diff
-                 data: null != ds?.primaries ? gs.d[ds.primaries] : 2
+                 data: null != Ds?.primaries ? Os.f[Ds.primaries] : 2
```

#### 473. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5553)

```diff
-         const Ms = as.m.includes(ss.track.source._codec) ? (0, as.T)(ss.track.source._codec) : null;
+         const Cs = os.i.includes(ss.track.source._codec) ? (0, os.O)(ss.track.source._codec) : null;
```

#### 474. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5591)

```diff
-             key: as,
+             key: os,
```

#### 475. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5594` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5594) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5594)

```diff
-           of(0, gs.gc)(qs)) switch (as) {
+           of(0, Os.gc)(ts)) switch (os) {
```

#### 476. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5626) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5626)

```diff
-             Ms("PART_NUMBER", void 0 !== qs.tracksTotal ? `${Ys}/${qs.tracksTotal}` : Ys.toString()), Ps.add("PART_NUMBER");
+             Cs("PART_NUMBER", void 0 !== ts.tracksTotal ? `${Es}/${ts.tracksTotal}` : Es.toString()), ks.add("PART_NUMBER");
```

#### 477. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5629` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5629) · [Before (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5629)

```diff
-             Ms("DISC", void 0 !== qs.discsTotal ? `${Ys}/${qs.discsTotal}` : Ys.toString()), Ps.add("DISC");
+             Cs("DISC", void 0 !== ts.discsTotal ? `${Es}/${ts.discsTotal}` : Es.toString()), ks.add("DISC");
```

#### 478. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5637) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5637)

```diff
-             (0, gs.G)(as)
+             (0, Os.F)(os)
```

#### 479. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5640-L5642` → after: `L5640-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5640-L5642) · [Before (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5640-L5642)

```diff
-           for (const as in qs.raw) {
-             const ss = qs.raw[as];
-             null == ss || Ps.has(as) || ("string" === typeof ss || ss instanceof Uint8Array) && Ms(as, ss)
+           for (const os in ts.raw) {
+             const ss = ts.raw[os];
+             null == ss || ks.has(os) || ("string" === typeof ss || ss instanceof Uint8Array) && Cs(os, ss)
```

#### 480. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5666-L5667` → after: `L5666-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5666-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5666-L5667) · [Before (L5666-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5666-L5667)

```diff
-         for (const as of Ps) {
-           let ss, Ps = as.name;
+         for (const os of ks) {
+           let ss, ks = os.name;
```

#### 481. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5669` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5669) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5669)

```diff
-             Ps = ("coverFront" === as.kind ? "cover" : "coverBack" === as.kind ? "back" : "image") + ((0, gs.Db)(as.mimeType) ?? "")
+             ks = ("coverFront" === os.kind ? "cover" : "coverBack" === os.kind ? "back" : "image") + ((0, Os.xb)(os.mimeType) ?? "")
```

#### 482. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5678` → after: `L5678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5678) · [Before (L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5678)

```diff
-             data: [void 0 !== as.description ? {
+             data: [void 0 !== os.description ? {
```

#### 483. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5680` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5680) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5680)

```diff
-               data: new Gq(as.description)
+               data: new At(os.description)
```

#### 484. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5686` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5686) · [Before (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5686)

```diff
-               data: as.mimeType
+               data: os.mimeType
```

#### 485. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5689` → after: `L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5689) · [Before (L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5689)

```diff
-               data: as.data
+               data: os.data
```

#### 486. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5696` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5696) · [Before (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5696)

```diff
-         for (const [as, Ys] of Object.entries(ss.raw ?? {})) {
+         for (const [os, Es] of Object.entries(ss.raw ?? {})) {
```

#### 487. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5698` → after: `L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5698) · [Before (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5698)

```diff
-           /^\d+$/.test(as) && (Ps.find((ss => ss.mimeType === Ys.mimeType && (0, gs.td)(ss.data, Ys.data))) || Ms.push({
+           /^\d+$/.test(os) && (ks.find((ss => ss.mimeType === Es.mimeType && (0, Os.ud)(ss.data, Es.data))) || Cs.push({
```

#### 488. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5714` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5714) · [Before (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5714)

```diff
-               data: BigInt(as)
+               data: BigInt(os)
```

#### 489. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5745)

```diff
-         return (0, gs.J)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
+         return (0, Os.I)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
```

#### 490. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5775) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5775)

```diff
-         (0, as._)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig), (0, gs.J)(void 0 !== qs.decoderConfig.codedWidth), (0, gs.J)(void 0 !== qs.decoderConfig.codedHeight);
+         (0, os.Z)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig), (0, Os.I)(void 0 !== ts.decoderConfig.codedWidth), (0, Os.I)(void 0 !== ts.decoderConfig.codedHeight);
```

#### 491. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5778) · [Before (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5778)

```diff
-           vs = void 0 === Ys || void 0 === bs ? null : (0, gs.ed)({
+           zs = void 0 === Es || void 0 === Ps ? null : (0, Os.fd)({
```

#### 492. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5797` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5797) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5797)

```diff
-         return "vp9" === ss.source._codec ? Fs.codecPrivate = new Uint8Array((0, as.J)(Fs.info.decoderConfig.codec)) : "av1" === ss.source._codec ? Fs.codecPrivate = new Uint8Array((0, as.I)(Fs.info.decoderConfig.codec)) : "prores" === ss.source._codec && (Fs.codecPrivate = gs.kd … [truncated]
+         return "vp9" === ss.source._codec ? hs.codecPrivate = new Uint8Array((0, os.F)(hs.info.decoderConfig.codec)) : "av1" === ss.source._codec ? hs.codecPrivate = new Uint8Array((0, os.B)(hs.info.decoderConfig.codec)) : "prores" === ss.source._codec && (hs.codecPrivate = Os.kd … [truncated]
```

#### 493. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5802)

```diff
-         (0, as.U)(qs, ss.source._codec), (0, gs.J)(qs), (0, gs.J)(qs.decoderConfig);
+         (0, os.R)(ts, ss.source._codec), (0, Os.I)(ts), (0, Os.I)(ts.decoderConfig);
```

#### 494. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5811-L5814` → after: `L5811-L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5811-L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5811-L5814) · [Before (L5811-L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5811-L5814)

```diff
-           const qs = Ps.g[ss.samplingFrequencyIndex],
-             as = Ps.d[ss.channelConfiguration];
-           if (void 0 === qs || void 0 === as) throw new Error("Invalid ADTS frame header.");
-           bs.description = (0, Ps.h)({
+           const ts = ks.h[ss.samplingFrequencyIndex],
+             os = ks.d[ss.channelConfiguration];
+           if (void 0 === ts || void 0 === os) throw new Error("Invalid ADTS frame header.");
+           Ps.description = (0, ks.l)({
```

#### 495. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5817` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5817) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5817)

```diff
-             outputNumberOfChannels: as
+             outputNumberOfChannels: os
```

#### 496. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5839)

```diff
-         (0, as.W)(Ms), (0, gs.J)(Ms), (0, gs.J)(Ms.config);
+         (0, os.V)(Cs), (0, Os.I)(Cs), (0, Os.I)(Cs.config);
```

#### 497. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5858) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5858)

```diff
-           let as = Ms.data;
+           let os = Cs.data;
```

#### 498. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5860-L5861` → after: `L5860-L5861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5860-L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5860-L5861) · [Before (L5860-L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5860-L5861)

```diff
-             if (as.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
-             as = as.subarray(8)
+             if (os.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
+             os = os.subarray(8)
```

#### 499. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5867` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5867) · [Before (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5867)

```diff
-           void 0 !== ss.metadata.frameRate && (bs = (0, gs.Pc)(bs, ss.metadata.frameRate), vs = (0, gs.Pc)(vs, ss.metadata.frameRate));
+           void 0 !== ss.metadata.frameRate && (Ps = (0, Os.Rc)(Ps, ss.metadata.frameRate), zs = (0, Os.Rc)(zs, ss.metadata.frameRate));
```

#### 500. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5869` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5869) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5869)

```diff
-             zs = this.createInternalChunk(as, bs, vs, Ms.type, Fs);
+             ps = this.createInternalChunk(os, Ps, zs, Cs.type, hs);
```

#### 501. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5879` → after: `L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5879) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5879)

```diff
-           let as = Ms.data;
+           let os = Cs.data;
```

#### 502. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5881` → after: `L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5881) · [Before (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5881)

```diff
-             const ss = Xq(vs.tempFromBytes(as));
+             const ss = xt(zs.tempFromBytes(os));
```

#### 503. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5884` → after: `L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5884) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5884)

```diff
-             as = as.subarray(Ms)
+             os = os.subarray(Cs)
```

#### 504. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5888` → after: `L5888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5888) · [Before (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5888)

```diff
-           const bs = this.createInternalChunk(as, Ms.timestamp, Ms.duration, Ms.type);
+           const Ps = this.createInternalChunk(os, Cs.timestamp, Cs.duration, Cs.type);
```

#### 505. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5899` → after: `L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5899) · [Before (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5899)

```diff
-           let as = Ms.text;
+           let os = Cs.text;
```

#### 506. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5901-L5903` → after: `L5901-L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5901-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5901-L5903) · [Before (L5901-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5901-L5903)

```diff
-           Ds.h.lastIndex = 0, as = as.replace(Ds.h, (ss => {
-             const Ms = (0, Ds.l)(ss.slice(1, -1)) - Ys;
-             return `<${(0,Ds.d)(Ms)}>`
+           Ms.f.lastIndex = 0, os = os.replace(Ms.f, (ss => {
+             const Cs = (0, Ms.g)(ss.slice(1, -1)) - Es;
+             return `<${(0,Ms.e)(Cs)}>`
```

#### 507. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5905-L5906` → after: `L5905-L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5905-L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5905-L5906) · [Before (L5905-L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5905-L5906)

```diff
-           const bs = gs.kd.encode(as),
-             vs = `${Ms.settings??""}\n${Ms.identifier??""}\n${Ms.notes??""}`,
+           const Ps = Os.kd.encode(os),
+             zs = `${Cs.settings??""}\n${Cs.identifier??""}\n${Cs.notes??""}`,
```

#### 508. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5919-L5921` → after: `L5919-L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5919-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5919-L5921) · [Before (L5919-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5919-L5921)

```diff
-             for (const as of this.trackDatas) {
-               if (!ss && 0 === as.chunkQueue.length && !as.closed) break ss;
-               as.chunkQueue.length > 0 && as.chunkQueue[0].timestamp < qs && (Ms = as, qs = as.chunkQueue[0].timestamp)
+             for (const os of this.trackDatas) {
+               if (!ss && 0 === os.chunkQueue.length && !os.closed) break ss;
+               os.chunkQueue.length > 0 && os.chunkQueue[0].timestamp < ts && (Cs = os, ts = os.chunkQueue[0].timestamp)
```

#### 509. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5936-L5937` → after: `L5936-L5937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5936-L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5936-L5937) · [Before (L5936-L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5936-L5937)

```diff
-           as = (qs.readBits(1) << 1) + Ps;
-         3 === as && qs.skipBits(1);
+           os = (ts.readBits(1) << 1) + ks;
+         3 === os && ts.skipBits(1);
```

#### 510. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5942` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5942) · [Before (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5942)

```diff
-         as >= 2 && qs.skipBits(1);
+         os >= 2 && ts.skipBits(1);
```

#### 511. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5949` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5949) · [Before (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5949)

```diff
-         (0, gs.xd)(Ms.data, qs.pos, qs.pos + 3, Ys)
+         (0, Os.Dd)(Cs.data, ts.pos, ts.pos + 3, Es)
```

#### 512. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5968` → after: `L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5968) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5968)

```diff
-         let as = !1;
+         let os = !1;
```

#### 513. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5970) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5970)

```diff
-           (0, gs.J)(null !== this.currentClusterStartMsTimestamp), (0, gs.J)(null !== this.currentClusterMaxMsTimestamp);
+           (0, Os.I)(null !== this.currentClusterStartMsTimestamp), (0, Os.I)(null !== this.currentClusterMaxMsTimestamp);
```

#### 514. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5972-L5974` → after: `L5972-L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5972-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L5972-L5974) · [Before (L5972-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L5972-L5974)

```diff
-           as = Ps && qs > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
-         } else as = !0;
-         as && this.createNewCluster(qs);
+           os = ks && ts > this.currentClusterMaxMsTimestamp && ss >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ss > 32767
+         } else os = !0;
+         os && this.createNewCluster(ts);
```

#### 515. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6037) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6037)

```diff
-         if ((0, gs.J)(this.currentCluster), !this.format._options.appendOnly) {
+         if ((0, Os.I)(this.currentCluster), !this.format._options.appendOnly) {
```

#### 516. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6043` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6043) · [Before (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6043)

```diff
-           (0, gs.J)(null !== this.currentClusterStartMsTimestamp);
+           (0, Os.I)(null !== this.currentClusterStartMsTimestamp);
```

#### 517. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6053-L6054` → after: `L6053-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6053-L6054) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6053-L6054)

```diff
-             firstMsTimestamp: as
-           }] of this.trackDatasInCurrentCluster) Ms.has(as) || Ms.set(as, []), Ms.get(as).push(Ps);
+             firstMsTimestamp: os
+           }] of this.trackDatasInCurrentCluster) Cs.has(os) || Cs.set(os, []), Cs.get(os).push(ks);
```

#### 518. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6056` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6056) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6056)

```diff
-         for (const [Ps, as] of qs)(0, gs.J)(this.cues), this.cues.data.push({
+         for (const [ks, os] of ts)(0, Os.I)(this.cues), this.cues.data.push({
```

#### 519. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6061` → after: `L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6061) · [Before (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6061)

```diff
-           }, ...as.map((Ms => ({
+           }, ...os.map((Cs => ({
```

#### 520. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6082) · [Before (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6082)

```diff
-         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, gs.J)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
+         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Os.I)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
```

#### 521. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6086` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6086) · [Before (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6086)

```diff
-           this.segmentDuration.data = new Dq(Ms), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, gs.J)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
+           this.segmentDuration.data = new wt(Cs), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Os.I)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
```

#### 522. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6114` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6114) · [Before (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6114)

```diff
-       const ss = (0, gs.nd)(Iq);
+       const ss = (0, Os.pd)(Kt);
```

#### 523. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6118` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6118) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6118)

```diff
-     qs(43146);
+     ts(43227);
```

#### 524. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6122` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6122) · [Before (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6122)

```diff
-     qs(43152), qs(43170), qs(43068);
+     ts(43229), ts(43240), ts(43162);
```

#### 525. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6128` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6128) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6128)

```diff
-         return this.getSupportedCodecs().filter((ss => as.s.includes(ss)))
+         return this.getSupportedCodecs().filter((ss => os.m.includes(ss)))
```

#### 526. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6131` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6131) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6131)

```diff
-         return this.getSupportedCodecs().filter((ss => as.e.includes(ss)))
+         return this.getSupportedCodecs().filter((ss => os.b.includes(ss)))
```

#### 527. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6134)

```diff
-         return this.getSupportedCodecs().filter((ss => as.q.includes(ss)))
+         return this.getSupportedCodecs().filter((ss => os.j.includes(ss)))
```

#### 528. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6148` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6148) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6148)

```diff
-         if (void 0 !== ss.minimumFragmentDuration && (!(0, gs.Sb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
+         if (void 0 !== ss.minimumFragmentDuration && (!(0, Os.Vb)(ss.minimumFragmentDuration) || ss.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
```

#### 529. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6207` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6207) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6207)

```diff
-         return [...as.s, ...as.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...as.q]
+         return [...os.m, ...os.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...os.j]
```

#### 530. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6227) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6227)

```diff
-         return [...as.s, ...as.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...as.q]
+         return [...os.m, ...os.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...os.j]
```

#### 531. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6244)

```diff
-         return [...as.s, ...as.e]
+         return [...os.m, ...os.b]
```

#### 532. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6255) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6255)

```diff
-         if (void 0 !== ss.minimumClusterDuration && (!(0, gs.Sb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
+         if (void 0 !== ss.minimumClusterDuration && (!(0, Os.Vb)(ss.minimumClusterDuration) || ss.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
```

#### 533. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6295) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6295)

```diff
-         return [...as.s, ...as.h, ...as.m.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...as.q]
+         return [...os.m, ...os.e, ...os.i.filter((ss => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ss))), ...os.j]
```

#### 534. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6312)

```diff
-         return [...as.s.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...as.e.filter((ss => ["opus", "vorbis"].includes(ss))), ...as.q]
+         return [...os.m.filter((ss => ["vp8", "vp9", "av1"].includes(ss))), ...os.b.filter((ss => ["opus", "vorbis"].includes(ss))), ...os.j]
```

#### 535. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6328` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6328) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6328)

```diff
-   43068: (ss, Ms, qs) => {
+   43162: (ss, Cs, ts) => {
```

#### 536. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6330)

```diff
-       d: () => Gs
+       b: () => Xs
```

#### 537. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6332-L6340` → after: `L6332-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6332-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6332-L6340) · [Before (L6332-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6332-L6340)

```diff
-     var Ps = qs(43075),
-       as = qs(43081),
-       Ys = qs(43083),
-       bs = qs(43170),
-       gs = qs(43134),
-       vs = qs(43125),
-       Fs = qs(43110),
-       zs = qs(43146),
-       Xs = qs(43094);
+     var ks = ts(43168),
+       os = ts(43173),
+       Es = ts(43178),
+       Ps = ts(43240),
+       Os = ts(43213),
+       zs = ts(43210),
+       hs = ts(43199),
+       ps = ts(43227),
+       xs = ts(43189);
```

#### 538. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6343-L6344` → after: `L6343-L6344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6343-L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6343-L6344) · [Before (L6343-L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6343-L6344)

```diff
-       constructor(ss, Ms, qs, Ps, as) {
-         this.id = ss, this.output = Ms, this.type = qs, this.source = Ps, this.metadata = as
+       constructor(ss, Cs, ts, ks, os) {
+         this.id = ss, this.output = Cs, this.type = ts, this.source = ks, this.metadata = os
```

#### 539. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6358-L6359` → after: `L6358-L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6358-L6359) · [Before (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6358-L6359)

```diff
-         const Ms = (0, Ps.md)(this.metadata.group),
-           qs = (0, Ps.md)(ss.metadata.group);
+         const Cs = (0, ks.od)(this.metadata.group),
+           ts = (0, ks.od)(ss.metadata.group);
```

#### 540. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6394` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6394) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6394)

```diff
-       if (void 0 !== ss.languageCode && !(0, Ps.Nb)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
+       if (void 0 !== ss.languageCode && !(0, ks.Jb)(ss.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
```

#### 541. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6396) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6396)

```diff
-       if (void 0 !== ss.disposition && (0, as.m)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
+       if (void 0 !== ss.disposition && (0, os.n)(ss.disposition), void 0 !== ss.maximumPacketCount && (!Number.isInteger(ss.maximumPacketCount) || ss.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
```

#### 542. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6401` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6401) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6401)

```diff
-     class Gs extends Ps.h {
+     class Xs extends ks.i {
```

#### 543. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6406) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6406)

```diff
-         if ((0, Ps.Wb)(Ms)) throw new TypeError(ss);
+         if ((0, ks._b)(Cs)) throw new TypeError(ss);
```

#### 544. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6410)

```diff
-         if (super(), this.state = "pending", this.defaultTrackGroup = new Ds, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
+         if (super(), this.state = "pending", this.defaultTrackGroup = new Ms, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
```

#### 545. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6412-L6413` → after: `L6412-L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6412-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6412-L6413) · [Before (L6412-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6412-L6413)

```diff
-         if (!(ss.target instanceof gs.h || ss.target instanceof gs.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
-         if (ss.target instanceof gs.h && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof gs.h) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
+         if (!(ss.target instanceof Os.m || ss.target instanceof Os.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
+         if (ss.target instanceof Os.m && this._rememberTarget(ss.target), void 0 !== ss.initTarget && !(ss.initTarget instanceof Os.m) && "function" !== typeof ss.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
```

#### 546. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6415)

```diff
-         this.format = ss.format, this.DX = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof gs.h && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
+         this.format = ss.format, this.oD = ss.target, this._onFinalize = ss.onFinalize ?? null, this._initTarget = ss.initTarget ?? null, this._initTarget instanceof Os.m && this._rememberTarget(this._initTarget), this._muxer = ss.format._createMuxer(this)
```

#### 547. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6418-L6419` → after: `L6418-L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6418-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6418-L6419) · [Before (L6418-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6418-L6419)

```diff
-         (0, Ps.J)(this.DX instanceof gs.f);
-         const Ms = this.DX.getTarget(ss),
+         (0, ks.I)(this.oD instanceof Os.j);
+         const Cs = this.oD.getTarget(ss),
```

#### 548. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6421` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6421) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6421)

```diff
-             if (!(ss instanceof gs.h)) throw new TypeError("getTarget must return a Target.");
+             if (!(ss instanceof Os.m)) throw new TypeError("getTarget must return a Target.");
```

#### 549. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6424` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6424) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6424)

```diff
-         return (0, Ps.Wb)(Ms) ? Ms.then(qs) : qs(Ms)
+         return (0, ks._b)(Cs) ? Cs.then(ts) : ts(Cs)
```

#### 550. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6427)

```diff
-         (0, Ps.J)(this.DX instanceof gs.f);
+         (0, ks.I)(this.oD instanceof Os.j);
```

#### 551. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6441` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6441) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6441)

```diff
-         if ((0, Ps.J)(null !== this._initTarget), this._initTarget instanceof gs.h) return this._initTarget;
+         if ((0, ks.I)(null !== this._initTarget), this._initTarget instanceof Os.m) return this._initTarget;
```

#### 552. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6451-L6452` → after: `L6451-L6452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6451-L6452) · [Before (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6451-L6452)

```diff
-         if (this.DX instanceof gs.h) return this._emit("target", {
-           target: this.DX,
+         if (this.oD instanceof Os.m) return this._emit("target", {
+           target: this.oD,
```

#### 553. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6455` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6455) · [Before (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6455)

```diff
-         }), this._rootTarget = this.DX, this.DX;
+         }), this._rootTarget = this.oD, this.oD;
```

#### 554. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6457` → after: `L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6457) · [Before (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6457)

```diff
-             path: this.DX.rootPath,
+             path: this.oD.rootPath,
```

#### 555. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6467` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6467) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6467)

```diff
-         return (0, Ps.Wb)(Ms) ? this._rootTargetPromise = Ms.then(qs) : qs(Ms)
+         return (0, ks._b)(Cs) ? this._rootTargetPromise = Cs.then(ts) : ts(Cs)
```

#### 556. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6472` → after: `L6472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6472) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6472)

```diff
-             qs = new vs.b(Ms, "boolean" === typeof ss ? ss : ss(Ms));
+             ts = new zs.d(Cs, "boolean" === typeof ss ? ss : ss(Cs));
```

#### 557. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6478-L6479` → after: `L6478-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6478-L6479) · [Before (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6478-L6479)

```diff
-         if (!(ss instanceof bs.o)) throw new TypeError("source must be a VideoSource.");
-         if (ts(Ms), void 0 !== Ms.rotation && ![0, 90, 180, 270].includes(Ms.rotation)) throw new TypeError(`Invalid video rotation: ${Ms.rotation}. Has to be 0, 90, 180 or 270.`);
+         if (!(ss instanceof Ps.s)) throw new TypeError("source must be a VideoSource.");
+         if (ws(Cs), void 0 !== Cs.rotation && ![0, 90, 180, 270].includes(Cs.rotation)) throw new TypeError(`Invalid video rotation: ${Cs.rotation}. Has to be 0, 90, 180 or 270.`);
```

#### 558. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6482) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6482)

```diff
-         if (void 0 !== Ms.frameRate && (!Number.isFinite(Ms.frameRate) || Ms.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Ms.frameRate}. Must be a positive number.`);
+         if (void 0 !== Cs.frameRate && (!Number.isFinite(Cs.frameRate) || Cs.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Cs.frameRate}. Must be a positive number.`);
```

#### 559. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6485` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6485) · [Before (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6485)

```diff
-         if (void 0 !== Ms.decoderConfig && (0, Xs._)({
+         if (void 0 !== Cs.decoderConfig && (0, xs.Z)({
```

#### 560. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6488` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6488) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6488)

```diff
-           if (!(Ms.primingPacket instanceof zs.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(Cs.primingPacket instanceof ps.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 561. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6498-L6499` → after: `L6498-L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6498-L6499) · [Before (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6498-L6499)

```diff
-         if (!(ss instanceof bs.b)) throw new TypeError("source must be an AudioSource.");
-         if (ts(Ms), void 0 !== Ms.decoderConfig && (0, Xs.U)({
+         if (!(ss instanceof Ps.e)) throw new TypeError("source must be an AudioSource.");
+         if (ws(Cs), void 0 !== Cs.decoderConfig && (0, xs.R)({
```

#### 562. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6502` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6502) · [Before (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6502)

```diff
-           if (!(Ms.primingPacket instanceof zs.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(Cs.primingPacket instanceof ps.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 563. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6512) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6512)

```diff
-         if (!(ss instanceof bs.m)) throw new TypeError("source must be a SubtitleSource.");
+         if (!(ss instanceof Ps.o)) throw new TypeError("source must be a SubtitleSource.");
```

#### 564. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6520)

```diff
-         if ((0, as.i)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
+         if ((0, os.l)(ss), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
```

#### 565. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6529-L6531` → after: `L6529-L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6529-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6529-L6531) · [Before (L6529-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6529-L6531)

```diff
-         if (qs === Ps) throw new Error(0 === Ps ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${Ps} ${ss.type} track` + (1 === Ps ? "" : "s") + ".");
-         const as = Ms.total.max;
-         if (this.tracks.length === as) throw new Error(`${this.format._name} does not support more than ${as} tracks` + (1 === as ? "" : "s") + " in total.");
+         if (ts === ks) throw new Error(0 === ks ? `${this.format._name} does not support ${ss.type} tracks.` : `${this.format._name} does not support more than ${ks} ${ss.type} track` + (1 === ks ? "" : "s") + ".");
+         const os = Cs.total.max;
+         if (this.tracks.length === os) throw new Error(`${this.format._name} does not support more than ${os} tracks` + (1 === os ? "" : "s") + " in total.");
```

#### 566. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6535` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6535) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6535)

```diff
-           if (!Ms.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Ms.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
+           if (!Cs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Cs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
```

#### 567. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6539) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6539)

```diff
-           if (!Ms.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Ms.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
+           if (!Cs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Cs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
```

#### 568. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6543` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6543) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6543)

```diff
-           if (!Ms.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Ms.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
+           if (!Cs.includes(ss.source._codec)) throw new Error(`Codec '${ss.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Cs.map((ss=>`'${ss}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ss.source._codec))
```

#### 569. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6560)

```diff
-           if (Ms < Ps) throw new Error(Ps === ss[qs].max ? `${this.format._name} requires exactly ${Ps} ${qs} track${1===Ps?"":"s"}.` : `${this.format._name} requires at least ${Ps} ${qs} track${1===Ps?"":"s"}.`)
+           if (Cs < ks) throw new Error(ks === ss[ts].max ? `${this.format._name} requires exactly ${ks} ${ts} track${1===ks?"":"s"}.` : `${this.format._name} requires at least ${ks} ${ts} track${1===ks?"":"s"}.`)
```

#### 570. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6563` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6563) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6563)

```diff
-         if (this.tracks.length < Ms) throw new Error(Ms === ss.total.max ? `${this.format._name} requires exactly ${Ms} track` + (1 === Ms ? "" : "s") + "." : `${this.format._name} requires at least ${Ms} track` + (1 === Ms ? "" : "s") + ".");
+         if (this.tracks.length < Cs) throw new Error(Cs === ss.total.max ? `${this.format._name} requires exactly ${Cs} track` + (1 === Cs ? "" : "s") + "." : `${this.format._name} requires at least ${Cs} track` + (1 === Cs ? "" : "s") + ".");
```

#### 571. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6614` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6614) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6614)

```diff
-   43146: (ss, Ms, qs) => {
+   43227: (ss, Cs, ts) => {
```

#### 572. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6616-L6617` → after: `L6616-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6616-L6617) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6616-L6617)

```diff
-       d: () => Ys,
-       e: () => as
+       b: () => Es,
+       d: () => os
```

#### 573. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6619-L6620` → after: `L6619-L6620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6619-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6619-L6620) · [Before (L6619-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6619-L6620)

```diff
-     var Ps = qs(43075);
-     const as = new Uint8Array(0);
+     var ks = ts(43168);
+     const os = new Uint8Array(0);
```

#### 574. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6626` → after: `L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6626) · [Before (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6626)

```diff
-         if (this.data = ss, this.type = Ms, this.timestamp = qs, this.duration = Ps, this.sequenceNumber = Ys, ss === as && void 0 === bs) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
+         if (this.data = ss, this.type = Cs, this.timestamp = ts, this.duration = ks, this.sequenceNumber = Es, ss === os && void 0 === Ps) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
```

#### 575. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6639` → after: `L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6639) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6639)

```diff
-         return this.data === as
+         return this.data === os
```

#### 576. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6696)

```diff
-   43161: (ss, Ms, qs) => {
+   43233: (ss, Cs, ts) => {
```

#### 577. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6699-L6702` → after: `L6699-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6699-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6699-L6702) · [Before (L6699-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6699-L6702)

```diff
-       e: () => os,
-       i: () => Rs,
-       m: () => As,
-       o: () => Us
+       f: () => qs,
+       h: () => Ws,
+       j: () => Us,
+       m: () => Ss
```

#### 578. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6704-L6705` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6704-L6705) · [Before (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6704-L6705)

```diff
-     var Ps = qs(43075),
-       as = qs(43110),
+     var ks = ts(43168),
+       os = ts(43199),
```

#### 579. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6709` → after: `L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6709) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6709)

```diff
-           var Ps, as;
+           var ks, os;
```

#### 580. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6716` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6716) · [Before (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6716)

```diff
-             Ps = Ms[Symbol.dispose], qs && (as = Ps)
+             ks = Cs[Symbol.dispose], ts && (os = ks)
```

#### 581. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6719` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6719) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6719)

```diff
-           as && (Ps = function() {
+           os && (ks = function() {
```

#### 582. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6721` → after: `L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6721) · [Before (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6721)

```diff
-               as.call(this)
+               os.call(this)
```

#### 583. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6740` → after: `L6740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6740) · [Before (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6740)

```diff
-           var Ps, as = 0;
+           var ks, os = 0;
```

#### 584. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6743` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6743) · [Before (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6743)

```diff
-               if (!Ps.async && 1 === as) return as = 0, Ms.stack.push(Ps), Promise.resolve().then(ss);
+               if (!ks.async && 1 === os) return os = 0, Cs.stack.push(ks), Promise.resolve().then(ss);
```

#### 585. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6746` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6746) · [Before (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6746)

```diff
-                 if (Ps.async) return as |= 2, Promise.resolve(Ys).then(ss, (function(Ms) {
+                 if (ks.async) return os |= 2, Promise.resolve(Es).then(ss, (function(Cs) {
```

#### 586. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6749` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6749) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6749)

```diff
-               } else as |= 1
+               } else os |= 1
```

#### 587. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6753` → after: `L6753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6753) · [Before (L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6753)

```diff
-             if (1 === as) return Ms.hasError ? Promise.reject(Ms.error) : Promise.resolve();
+             if (1 === os) return Cs.hasError ? Promise.reject(Cs.error) : Promise.resolve();
```

#### 588. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6761` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6761) · [Before (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6761)

```diff
-     (0, Ps.yc)();
+     (0, ks.Ac)();
```

#### 589. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6767) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6767)

```diff
-       "video" === ss.type ? (Ms - gs >= 1e3 && (as.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), gs = Ms), "undefined" !== typeof V … [truncated]
+       "video" === ss.type ? (Cs - Os >= 1e3 && (os.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Os = Cs), "undefined" !== typeof V … [truncated]
```

#### 590. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6816` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6816) · [Before (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6816)

```diff
-           if (void 0 !== Ms.visibleRect && (0, Ps.vd)(Ms.visibleRect, "init.visibleRect"), void 0 !== Ms.displayWidth && (!Number.isInteger(Ms.displayWidth) || Ms.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
+           if (void 0 !== Cs.visibleRect && (0, ks.yd)(Cs.visibleRect, "init.visibleRect"), void 0 !== Cs.displayWidth && (!Number.isInteger(Cs.displayWidth) || Cs.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
```

#### 591. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6821-L6822` → after: `L6821-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6821-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6821-L6822) · [Before (L6821-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6821-L6822)

```diff
-           let as = Ms.colorSpace ?? null;
-           null === as && (as = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
+           let os = Cs.colorSpace ?? null;
+           null === os && (os = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
```

#### 592. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6837` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6837) · [Before (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6837)

```diff
-           }, void 0 !== Ms.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Ms.displayWidth : Ms.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Ms.displayHeight : Ms.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
+           }, void 0 !== Cs.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Cs.displayWidth : Cs.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Cs.displayHeight : Cs.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
```

#### 593. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6843` → after: `L6843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6843) · [Before (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6843)

```diff
-           void 0 !== Ms?.visibleRect && (0, Ps.vd)(Ms.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
+           void 0 !== Cs?.visibleRect && (0, ks.yd)(Cs.visibleRect, "init.visibleRect"), this._data = ss, this._layout = null, this.format = ss.format, this.visibleRect = {
```

#### 594. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6855` → after: `L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6855) · [Before (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6855)

```diff
-           if (void 0 !== Ms.visibleRect && (0, Ps.vd)(Ms.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new os(new VideoFrame(ss, {
+           if (void 0 !== Cs.visibleRect && (0, ks.yd)(Cs.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new qs(new VideoFrame(ss, {
```

#### 595. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6866-L6867` → after: `L6866-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6866-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6866-L6867) · [Before (L6866-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6866-L6867)

```diff
-             as = 0;
-           if ("naturalWidth" in ss ? (qs = ss.naturalWidth, as = ss.naturalHeight) : "videoWidth" in ss ? (qs = ss.videoWidth, as = ss.videoHeight) : "width" in ss && (qs = Number(ss.width), as = Number(ss.height)), !qs || !as) throw new TypeError("Could not determine dimensions. … [truncated]
+             os = 0;
+           if ("naturalWidth" in ss ? (ts = ss.naturalWidth, os = ss.naturalHeight) : "videoWidth" in ss ? (ts = ss.videoWidth, os = ss.videoHeight) : "width" in ss && (ts = Number(ss.width), os = Number(ss.height)), !ts || !os) throw new TypeError("Could not determine dimensions. … [truncated]
```

#### 596. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6872` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6872) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6872)

```diff
-               height: as
+               height: os
```

#### 597. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6876) · [Before (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6876)

```diff
-               alpha: (0, Ps.Kb)(),
+               alpha: (0, ks.Hb)(),
```

#### 598. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6910) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6910)

```diff
-         this.encodeOptions = Ms?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Ps.ed)({
+         this.encodeOptions = Cs?.encodeOptions ?? {}, this.pixelAspectRatio = (0, ks.fd)({
```

#### 599. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6920` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6920) · [Before (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6920)

```diff
-         return (0, Ps.J)(null !== this._data), this._data instanceof zs ? new os(this._data, {
+         return (0, ks.I)(null !== this._data), this._data instanceof ps ? new qs(this._data, {
```

#### 600. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6932) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6932)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, Ps.J)(this._layout), new os(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, ks.I)(this._layout), new qs(this._data, {
```

#### 601. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6974` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6974) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6974)

```diff
-         if (!(0, Ps.Eb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, ks.zb)(ss)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 602. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6977) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6977)

```diff
-         if ((0, Ps.J)(null !== this._data), Gs(this._data)) return this._data.copyTo(ss, Ms);
+         if ((0, ks.I)(null !== this._data), Xs(this._data)) return this._data.copyTo(ss, Cs);
```

#### 603. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6998` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L6998) · [Before (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L6998)

```diff
-               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ps.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Ps.format}' instead.`);
+               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ks.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${ks.format}' instead.`);
```

#### 604. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7008-L7010` → after: `L7008-L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7008-L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7008-L7010) · [Before (L7008-L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7008-L7010)

```diff
-         (0, Ps.J)(this.format);
-         const as = (0, Ps.pd)(ss);
-         if (as.byteLength < qs.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${qs.allocationSize}, Available: ${as.byteLength}`);
+         (0, ks.I)(this.format);
+         const os = (0, ks.sd)(ss);
+         if (os.byteLength < ts.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${ts.allocationSize}, Available: ${os.byteLength}`);
```

#### 605. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7015` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7015) · [Before (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7015)

```diff
-           if ((0, Ps.Wb)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           if ((0, ks._b)(ss) && (ss = await ss), !Array.isArray(ss) || ss.some((ss => !(ss.data instanceof Uint8Array) || !Number.isInteger(ss.stride) || ss.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
```

#### 606. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7017` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7017) · [Before (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7017)

```diff
-         } else if (this._data instanceof Uint8Array)(0, Ps.J)(this._layout), (0, Ps.J)(this._layout.length === gs.length), vs = this._layout.map(((ss, Ms) => {
+         } else if (this._data instanceof Uint8Array)(0, ks.I)(this._layout), (0, ks.I)(this._layout.length === Os.length), zs = this._layout.map(((ss, Cs) => {
```

#### 607. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7026)

```diff
-           (0, Ps.J)(ss);
+           (0, ks.I)(ss);
```

#### 608. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7029) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7029)

```diff
-             data: (0, Ps.pd)(Ms.data),
+             data: (0, ks.sd)(Cs.data),
```

#### 609. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7049` → after: `L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7049) · [Before (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7049)

```diff
-             if (gs + zs > as.byteLength) throw new Error("Destination buffer OOB write.");
+             if (Os + ps > os.byteLength) throw new Error("Destination buffer OOB write.");
```

#### 610. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7051` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7051) · [Before (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7051)

```diff
-             as.set(qs, gs), bs += Ms, gs += ss.destinationStride
+             os.set(ts, Os), Ps += Cs, Os += ss.destinationStride
```

#### 611. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7061-L7063` → after: `L7061-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7061-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7061-L7063) · [Before (L7061-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7061-L7063)

```diff
-                 const ss = as[Ms],
-                   qs = as[Ms + 2];
-                 as[Ms] = qs, as[Ms + 2] = ss
+                 const ss = os[Cs],
+                   ts = os[Cs + 2];
+                 os[Cs] = ts, os[Cs + 2] = ss
```

#### 612. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7065` → after: `L7065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/261.js#L7065) · [Before (L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/261.js#L7065)

```diff
-               Ps && (as[Ms + 3] = 255)
+               ks && (os[Cs + 3] = 255)
```
