# Changed — Bundle Modifications Report (Part 040 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `40 / 88` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1203 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 354. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6265` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6265) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6265)

```diff
-       for (const [XE, uE] of Object.entries(null !== EE && void 0 !== EE ? EE : {})) mE[XE] = uE < 0 ? Dp(uE) : uE.toLocaleString("en-US");
+       for (const [Gk, Qk] of Object.entries(null !== kk && void 0 !== kk ? kk : {})) mk[Gk] = Qk < 0 ? Jc(Qk) : Qk.toLocaleString("en-US");
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6272-L6273` → after: `L6272-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6272-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6272-L6273) · [Before (L6272-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6272-L6273)

```diff
-         use: EE(`${xq}lookUse_${XE}`),
-         Use: EE(`${xq}lookUseStart_${XE}`)
+         use: kk(`${bd}lookUse_${Gk}`),
+         Use: kk(`${bd}lookUseStart_${Gk}`)
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6283` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6283) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6283)

```diff
-         children: (0, Ip.jsx)(AO.e, {
+         children: (0, jc.jsx)(gh.b, {
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6301` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6301) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6301)

```diff
-           "aria-label": `${mE}: ${uE}`,
+           "aria-label": `${mk}: ${Qk}`,
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6308)

```diff
-               width: `${XE}%`
+               width: `${Gk}%`
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6335` → after: `L6335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6335) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6335)

```diff
-               children: OE ? `\u2713${uE}` : `${XE}/${uE}`
+               children: hk ? `\u2713${Qk}` : `${Gk}/${Qk}`
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6351` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6351) · [Before (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6351)

```diff
-       return EE(`${xq}${XE}`, {
+       return kk(`${bd}${Gk}`, {
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6353` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6353) · [Before (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6353)

```diff
-         name: EE(`${xq}${PE(mE).nameKey}`)
+         name: kk(`${bd}${gk(mk).nameKey}`)
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6366)

```diff
-         "aria-label": XE(`${xq}questCoreLabel`, {
+         "aria-label": Gk(`${bd}questCoreLabel`, {
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6375` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6375) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6375)

```diff
-           children: XE(`${xq}questCore`, {
+           children: Gk(`${bd}questCore`, {
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6383` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6383) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6383)

```diff
-               width: `${pE}%`
+               width: `${ck}%`
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6399` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6399) · [Before (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6399)

```diff
-         "aria-label": XE(`${xq}questStepsProgress`, {
+         "aria-label": Gk(`${bd}questStepsProgress`, {
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6430` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6430) · [Before (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6430)

```diff
-       } = (0, pO.m)(["isTouchScreen"]), lE = mE.item ? function(EE, mE, XE) {
+       } = (0, xh.o)(["isTouchScreen"]), xk = mk.item ? function(kk, mk, Gk) {
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6434-L6435` → after: `L6434-L6435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6434-L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6434-L6435) · [Before (L6434-L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6434-L6435)

```diff
-         return mE.length < 2 ? null !== (XE = mE[0]) && void 0 !== XE ? XE : "" : EE(`${xq}listAnd`, {
-           rest: mE.slice(0, -1).join(EE(`${xq}listComma`)),
+         return mk.length < 2 ? null !== (Gk = mk[0]) && void 0 !== Gk ? Gk : "" : kk(`${bd}listAnd`, {
+           rest: mk.slice(0, -1).join(kk(`${bd}listComma`)),
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6438` → after: `L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6438) · [Before (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6438)

```diff
-       }(uE, [UE, ...DE]), IE = uE(`${xq}${mE.key}`, {
+       }(Qk, [Hk, ...Jk]), jk = Qk(`${bd}${mk.key}`, {
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6474` → after: `L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6474) · [Before (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6474)

```diff
-             progress: `${mE.amount.toLocaleString("en-US")}/${mE.total.toLocaleString("en-US")}`
+             progress: `${mk.amount.toLocaleString("en-US")}/${mk.total.toLocaleString("en-US")}`
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6488-L6490` → after: `L6488-L6490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6488-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6488-L6490) · [Before (L6488-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6488-L6490)

```diff
-         on: `${tq}tutorialButtonOn`,
-         hud: `${tq}tutorialButtonHud`,
-         off: `${tq}tutorialButtonOff`
+         on: `${mZ}tutorialButtonOn`,
+         hud: `${mZ}tutorialButtonHud`,
+         off: `${mZ}tutorialButtonOff`
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6493-L6495` → after: `L6493-L6495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6493-L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6493-L6495) · [Before (L6493-L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6493-L6495)

```diff
-         on: `${tq}tutorialPickedOn`,
-         hud: `${tq}tutorialPickedHud`,
-         off: `${tq}tutorialPickedOff`
+         on: `${mZ}tutorialPickedOn`,
+         hud: `${mZ}tutorialPickedHud`,
+         off: `${mZ}tutorialPickedOff`
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6510` → after: `L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6510) · [Before (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6510)

```diff
-           baf2ToastText: [(0, GE._c)({
+           baf2ToastText: [(0, Nk.Vc)({
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6512) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6512)

```diff
-           }, GE.r.whiteUiText)],
+           }, Nk.t.whiteUiText)],
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6521` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6521) · [Before (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6521)

```diff
-       return EE(`${xq}${XE}`, wq(uE))
+       return kk(`${bd}${Gk}`, Nd(Qk))
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6536` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6536) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6536)

```diff
-         children: XE(`${xq}${mE}`)
+         children: Gk(`${bd}${mk}`)
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6551` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6551) · [Before (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6551)

```diff
-           children: XE(`${xq}currentQuest`)
+           children: Gk(`${bd}currentQuest`)
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6570` → after: `L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6570) · [Before (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6570)

```diff
-           children: [XE(`${xq}questReward`), (0, Ip.jsx)(vq, {
+           children: [Gk(`${bd}questReward`), (0, jc.jsx)(Vd, {
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6612` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6612) · [Before (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6612)

```diff
-         pE = uE(`${xq}questBookChapterProgress`, {
+         ck = Qk(`${bd}questBookChapterProgress`, {
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6628` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6628) · [Before (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6628)

```diff
-               width: `${OE}%`
+               width: `${hk}%`
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6646-L6647` → after: `L6646-L6647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6646-L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6646-L6647) · [Before (L6646-L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6646-L6647)

```diff
-         lE = (null !== uE && void 0 !== uE ? uE : []).filter((EE => !EE[4])),
-         UE = (null !== uE && void 0 !== uE ? uE : []).filter((EE => EE[4])),
+         xk = (null !== Qk && void 0 !== Qk ? Qk : []).filter((kk => !kk[4])),
+         Hk = (null !== Qk && void 0 !== Qk ? Qk : []).filter((kk => kk[4])),
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6682` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6682) · [Before (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6682)

```diff
-             children: OE(`${xq}questSide`)
+             children: hk(`${bd}questSide`)
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6700` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6700) · [Before (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6700)

```diff
-             children: OE(`${xq}questBookSidesDone`)
+             children: hk(`${bd}questBookSidesDone`)
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6722) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6722)

```diff
-       } = (0, MO.F)(), IE = (0, fq.f)(HO, lE.get()), cE = null !== (mE = IE.tier) && void 0 !== mE ? mE : 1, [LE, ME] = (0, uE.useState)(null), PE = (null === LE || void 0 === LE ? void 0 : LE.at) === cE ? LE.tier : cE, oE = (0, uE.useRef)(null), JE = null !== IE.chapters;
+       } = (0, Xh.F)(), jk = (0, Ed.k)(Ph, xk.get()), Mk = null !== (mk = jk.tier) && void 0 !== mk ? mk : 1, [nk, ek] = (0, Qk.useState)(null), gk = (null === nk || void 0 === nk ? void 0 : nk.at) === Mk ? nk.tier : Mk, lk = (0, Qk.useRef)(null), pk = null !== jk.chapters;
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6750-L6751` → after: `L6750-L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6750-L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6750-L6751) · [Before (L6750-L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6750-L6751)

```diff
-               children: qE(`${xq}questBookTitle`)
-             }), (0, Ip.jsx)(Dl.o, {
+               children: dk(`${bd}questBookTitle`)
+             }), (0, jc.jsx)(Jx.k, {
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6759` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6759) · [Before (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6759)

```diff
-               children: (0, Ip.jsx)(eO.d, {
+               children: (0, jc.jsx)(Uh.c, {
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6762` → after: `L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6762) · [Before (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6762)

```diff
-             }), (0, Ip.jsx)(Dl.l, {
+             }), (0, jc.jsx)(Jx.g, {
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6767) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6767)

```diff
-             "aria-label": qE(`${xq}questBookChapters`),
+             "aria-label": dk(`${bd}questBookChapters`),
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6776` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6776) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6776)

```diff
-                 lE = pE ? qE(`${xq}coreAtomicHidden`) : Yq(qE, XE);
+                 xk = ck ? dk(`${bd}coreAtomicHidden`) : yd(dk, Gk);
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6805` → after: `L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6805) · [Before (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6805)

```diff
-               children: qE(`${xq}questBookAllDone`)
+               children: dk(`${bd}questBookAllDone`)
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6809` → after: `L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6809) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6809)

```diff
-               quests: null !== (pE = null === TE || void 0 === TE ? void 0 : TE[1]) && void 0 !== pE ? pE : null,
+               quests: null !== (ck = null === qk || void 0 === qk ? void 0 : qk[1]) && void 0 !== ck ? ck : null,
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6824` → after: `L6824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6824) · [Before (L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6824)

```diff
-         gL: pE
+         Ue: ck
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6848-L6849` → after: `L6848-L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6848-L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6848-L6849) · [Before (L6848-L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6848-L6849)

```diff
-             "aria-label": CE ? lE(`${cC}coreAtomicHidden`) : void 0,
-             title: CE ? void 0 : lE(`${cC}${EE.nameKey}`),
+             "aria-label": Zk ? xk(`${eZ}coreAtomicHidden`) : void 0,
+             title: Zk ? void 0 : xk(`${eZ}${kk.nameKey}`),
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6890` → after: `L6890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6890) · [Before (L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6890)

```diff
-       } = (0, MO.F)(), XE = OE.findIndex((EE => void 0 !== EE.stage)), uE = OE.findIndex((EE => void 0 !== EE.reactorTier)), pE = XE < 0 ? OE : OE.slice(0, XE), lE = XE < 0 ? [] : OE.slice(XE, uE < 0 ? void 0 : uE), DE = uE < 0 || !UE() ? [] : OE.slice(uE);
+       } = (0, Xh.F)(), Gk = hk.findIndex((kk => void 0 !== kk.stage)), Qk = hk.findIndex((kk => void 0 !== kk.reactorTier)), ck = Gk < 0 ? hk : hk.slice(0, Gk), xk = Gk < 0 ? [] : hk.slice(Gk, Qk < 0 ? void 0 : Qk), Jk = Qk < 0 || !Hk() ? [] : hk.slice(Qk);
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6896` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6896) · [Before (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6896)

```diff
-           label: mE(`${cC}coreTiersLabel`),
+           label: mk(`${eZ}coreTiersLabel`),
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6902` → after: `L6902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6902) · [Before (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6902)

```diff
-           label: mE(`${cC}coreStagesLabel`),
+           label: mk(`${eZ}coreStagesLabel`),
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6908` → after: `L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6908) · [Before (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6908)

```diff
-           label: mE(`${cC}coreAtomicLabel`),
+           label: mk(`${eZ}coreAtomicLabel`),
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6926` → after: `L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6926) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6926)

```diff
-           children: (0, Ip.jsx)(AO.e, {
+           children: (0, jc.jsx)(gh.b, {
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6930)

```diff
-         }), (0, Ip.jsx)(PO.c, {
+         }), (0, jc.jsx)(lh.d, {
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6943) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6943)

```diff
-         mE.set(uE, (null !== (XE = mE.get(uE)) && void 0 !== XE ? XE : 0) + 1)
+         mk.set(Qk, (null !== (Gk = mk.get(Qk)) && void 0 !== Gk ? Gk : 0) + 1)
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6972)

```diff
-       } = (0, MO.F)(), [pE, lE] = (0, uE.useState)(null), UE = null !== pE && mE.includes(pE) ? pE : null;
+       } = (0, Xh.F)(), [ck, xk] = (0, Qk.useState)(null), Hk = null !== ck && mk.includes(ck) ? ck : null;
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6977) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6977)

```diff
-           children: OE(`${AC}coreRewardUnlocks`)
+           children: hk(`${lZ}coreRewardUnlocks`)
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6991) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6991)

```diff
-               children: (0, Ip.jsx)(AO.e, {
+               children: (0, jc.jsx)(gh.b, {
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7000` → after: `L7000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7000) · [Before (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7000)

```diff
-             children: [(0, Ip.jsx)(PO.c, {
+             children: [(0, jc.jsx)(lh.d, {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7002` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7002) · [Before (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7002)

```diff
-             }), " \xb7 ", (0, Ip.jsx)(PO.c, {
+             }), " \xb7 ", (0, jc.jsx)(lh.d, {
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7005)

```diff
-           }), null === UE && OE(`${AC}coreRecipeTap`)]
+           }), null === Hk && hk(`${lZ}coreRecipeTap`)]
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7027-L7028` → after: `L7027-L7028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7027-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7027-L7028) · [Before (L7027-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7027-L7028)

```diff
-             value: `${DE}\xd7${DE}`,
-             label: lE(`${AC}coreStatIsland`),
+             value: `${Jk}\xd7${Jk}`,
+             label: xk(`${lZ}coreStatIsland`),
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7032-L7033` → after: `L7032-L7033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7032-L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7032-L7033) · [Before (L7032-L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7032-L7033)

```diff
-             label: lE(`${AC}coreStatMachines`),
-             more: uE.machineAllowance - (null !== (mE = null === UE || void 0 === UE ? void 0 : UE.machineAllowance) && void 0 !== mE ? mE : uE.machineAllowance)
+             label: xk(`${lZ}coreStatMachines`),
+             more: Qk.machineAllowance - (null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.machineAllowance) && void 0 !== mk ? mk : Qk.machineAllowance)
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7036-L7037` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7036-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7036-L7037) · [Before (L7036-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7036-L7037)

```diff
-             label: lE(`${AC}coreStatBelts`),
-             more: uE.beltAllowance - (null !== (XE = null === UE || void 0 === UE ? void 0 : UE.beltAllowance) && void 0 !== XE ? XE : uE.beltAllowance)
+             label: xk(`${lZ}coreStatBelts`),
+             more: Qk.beltAllowance - (null !== (Gk = null === Hk || void 0 === Hk ? void 0 : Hk.beltAllowance) && void 0 !== Gk ? Gk : Qk.beltAllowance)
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7040` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7040) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7040)

```diff
-             label: lE(`${AC}coreStatStorage`),
+             label: xk(`${lZ}coreStatStorage`),
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7047` → after: `L7047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7047) · [Before (L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7047)

```diff
-             children: lE(`${AC}coreRewardItem`)
+             children: xk(`${lZ}coreRewardItem`)
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7056` → after: `L7056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7056) · [Before (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7056)

```diff
-             children: lE(uE.newDeposits.length > 1 ? `${AC}coreRewardDeposits` : `${AC}coreRewardDeposit`)
+             children: xk(Qk.newDeposits.length > 1 ? `${lZ}coreRewardDeposits` : `${lZ}coreRewardDeposit`)
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7062` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7062) · [Before (L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7062)

```diff
-               children: XE > 1 && ` \xd7${XE}`
+               children: Gk > 1 && ` \xd7${Gk}`
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7087` → after: `L7087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7087) · [Before (L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7087)

```diff
-           children: (0, Ip.jsx)(AO.e, {
+           children: (0, jc.jsx)(gh.b, {
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7091-L7092` → after: `L7091-L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7091-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7091-L7092) · [Before (L7091-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7091-L7092)

```diff
-         }), XE(`${AC}gearPerkLine`, {
-           perk: XE(`${AC}${uE}`)
+         }), Gk(`${lZ}gearPerkLine`, {
+           perk: Gk(`${lZ}${Qk}`)
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7098` → after: `L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7098) · [Before (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7098)

```diff
-       return null === EE ? mE : EE.value
+       return null === kk ? mk : kk.value
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7102` → after: `L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7102) · [Before (L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7102)

```diff
-       return null === EE || XE - EE.atMs >= uE ? null : Object.is(EE.value, mE) ? EE.armed ? null : EE : EE.armed ? EE : {
+       return null === kk || Gk - kk.atMs >= Qk ? null : Object.is(kk.value, mk) ? kk.armed ? null : kk : kk.armed ? kk : {
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7126-L7127` → after: `L7126-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7126-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7126-L7127) · [Before (L7126-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7126-L7127)

```diff
-           return null !== (OE = pE) && void 0 !== OE ? OE : EE
-         }(mE, EE, Date.now(), bO.d)))
+           return null !== (hk = ck) && void 0 !== hk ? hk : kk
+         }(mk, kk, Date.now(), Rh.c)))
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7134` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7134) · [Before (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7134)

```diff
-           mE = setTimeout(pE, Math.max(0, EE + bO.d - Date.now()) + 1);
+           mk = setTimeout(ck, Math.max(0, kk + Rh.c - Date.now()) + 1);
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7185` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7185) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7185)

```diff
-             children: pE(`${QC}coreBankedLater`)
+             children: ck(`${vZ}coreBankedLater`)
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7195` → after: `L7195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7195) · [Before (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7195)

```diff
-                 title: uE ? pE(`${QC}coreBankPausedTag`) : void 0,
+                 title: Qk ? ck(`${vZ}coreBankPausedTag`) : void 0,
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7198` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7198) · [Before (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7198)

```diff
-                   children: (0, Ip.jsx)(AO.e, {
+                   children: (0, jc.jsx)(gh.b, {
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7202` → after: `L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7202) · [Before (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7202)

```diff
-                 }), XE, uE && (0, Ip.jsx)(eO.d, {
+                 }), Gk, Qk && (0, jc.jsx)(Uh.c, {
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7207` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7207) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7207)

```diff
-           }), (0, Ip.jsx)(eO.d, {
+           }), (0, jc.jsx)(Uh.c, {
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7224` → after: `L7224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7224) · [Before (L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7224)

```diff
-                     children: pE(`${QC}coreBankPausedTag`)
+                     children: ck(`${vZ}coreBankPausedTag`)
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7239) · [Before (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7239)

```diff
-                     children: pE(`${QC}coreTake`)
+                     children: ck(`${vZ}coreTake`)
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7249` → after: `L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7249) · [Before (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7249)

```diff
-                     children: pE(lE ? `${QC}coreBankResume` : `${QC}coreBankStop`)
+                     children: ck(xk ? `${vZ}coreBankResume` : `${vZ}coreBankStop`)
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7256` → after: `L7256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7256) · [Before (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7256)

```diff
-             children: pE(`${QC}coreBankNote`)
+             children: ck(`${vZ}coreBankNote`)
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7265` → after: `L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7265) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7265)

```diff
-       return `${Math.floor(mE/60)}:${String(mE%60).padStart(2,"0")}`
+       return `${Math.floor(mk/60)}:${String(mk%60).padStart(2,"0")}`
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7274` → after: `L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7274) · [Before (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7274)

```diff
-         children: (0, Ip.jsx)(AO.e, {
+         children: (0, jc.jsx)(gh.b, {
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7284` → after: `L7284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7284) · [Before (L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7284)

```diff
-         children: (0, Ip.jsx)(eO.d, {
+         children: (0, jc.jsx)(Uh.c, {
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7304` → after: `L7304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7304) · [Before (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7304)

```diff
-           return [HC(null !== (mE = XE.get("")) && void 0 !== mE ? mE : null, EE), EE => {
+           return [LZ(null !== (mk = Gk.get("")) && void 0 !== mk ? mk : null, kk), kk => {
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7308` → after: `L7308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7308) · [Before (L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7308)

```diff
-         eE = LE === cE ? IE : !LE,
+         Xk = nk === Mk ? jk : !nk,
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7314` → after: `L7314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7314) · [Before (L7314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7314)

```diff
-       let oE = `${iC}coreChargeWaiting`,
+       let lk = `${uZ}coreChargeWaiting`,
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7316` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7316) · [Before (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7316)

```diff
-       return AE ? oE = `${iC}coreChargeDone` : LE ? oE = `${iC}coreChargeStopped` : eE && XE ? (oE = `${iC}${XE[0]}`, TE = {
+       return Uk ? lk = `${uZ}coreChargeDone` : nk ? lk = `${uZ}coreChargeStopped` : Xk && Gk ? (lk = `${uZ}${Gk[0]}`, qk = {
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7318)

```diff
-       }) : eE && PE ? (oE = `${iC}coreChargeShort`, TE = {
+       }) : Xk && gk ? (lk = `${uZ}coreChargeShort`, qk = {
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7320` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7320) · [Before (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7320)

```diff
-       }) : eE && UE > 0 && !DE ? oE = `${iC}coreChargePower` : eE && (oE = `${iC}coreChargeRunning`), (0, Ip.jsxs)("div", {
+       }) : Xk && Hk > 0 && !Jk ? lk = `${uZ}coreChargePower` : Xk && (lk = `${uZ}coreChargeRunning`), (0, jc.jsxs)("div", {
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7326-L7327` → after: `L7326-L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7326-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7326-L7327) · [Before (L7326-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7326-L7327)

```diff
-           children: [pE(`${iC}coreChargeTitle`), (0, Ip.jsx)("span", {
-             children: pE(`${iC}coreChargeProgress`, {
+           children: [ck(`${uZ}coreChargeTitle`), (0, jc.jsx)("span", {
+             children: ck(`${uZ}coreChargeProgress`, {
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7356-L7357` → after: `L7356-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7356-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7356-L7357) · [Before (L7356-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7356-L7357)

```diff
-                   children: [(0, Ip.jsx)(PO.c, {
-                     text: null !== (mE = uE[XE]) && void 0 !== mE ? mE : XE
+                   children: [(0, jc.jsx)(lh.d, {
+                     text: null !== (mk = Qk[Gk]) && void 0 !== mk ? mk : Gk
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7359` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7359) · [Before (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7359)

```diff
-                     children: pE(`${iC}coreChargeItem`, {
+                     children: ck(`${uZ}coreChargeItem`, {
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7368` → after: `L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7368) · [Before (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7368)

```diff
-                       width: `${Math.min(100,100*lE/OE)}%`
+                       width: `${Math.min(100,100*xk/hk)}%`
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7383` → after: `L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7383) · [Before (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7383)

```diff
-                   children: pE(`${iC}coreChargePowerRow`, {
+                   children: ck(`${uZ}coreChargePowerRow`, {
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7403` → after: `L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7403) · [Before (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7403)

```diff
-           children: pE(LE ? `${iC}coreChargeRestart` : `${iC}coreChargeStop`)
+           children: ck(nk ? `${uZ}coreChargeRestart` : `${uZ}coreChargeStop`)
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7422-L7423` → after: `L7422-L7423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7422-L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7422-L7423) · [Before (L7422-L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7422-L7423)

```diff
-           children: [OE(`${iC}coreChargeTitle`), (0, Ip.jsx)("span", {
-             children: OE(`${iC}coreChargeSpecTime`, {
+           children: [hk(`${uZ}coreChargeTitle`), (0, jc.jsx)("span", {
+             children: hk(`${uZ}coreChargeSpecTime`, {
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7445-L7446` → after: `L7445-L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7445-L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7445-L7446) · [Before (L7445-L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7445-L7446)

```diff
-                   children: [(0, Ip.jsx)(PO.c, {
-                     text: null !== (mE = uE[pE]) && void 0 !== mE ? mE : pE
+                   children: [(0, jc.jsx)(lh.d, {
+                     text: null !== (mk = Qk[ck]) && void 0 !== mk ? mk : ck
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7448` → after: `L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7448) · [Before (L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7448)

```diff
-                     children: OE(`${iC}coreChargeSpecItem`, {
+                     children: hk(`${uZ}coreChargeSpecItem`, {
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7462` → after: `L7462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7462) · [Before (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7462)

```diff
-                   children: OE(`${iC}coreChargePowerRow`, {
+                   children: hk(`${uZ}coreChargePowerRow`, {
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7498` → after: `L7498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7498) · [Before (L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7498)

```diff
-                 children: UE > 0 ? pE(`${gC}coreBankedFor`, {
+                 children: Hk > 0 ? ck(`${OZ}coreBankedFor`, {
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7501` → after: `L7501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7501) · [Before (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7501)

```diff
-                 }) : `\xd7${lE}`
+                 }) : `\xd7${xk}`
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7510` → after: `L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7510) · [Before (L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7510)

```diff
-       if (mE >= CE()) return EE(`${gC}coreMaxTier`);
+       if (mk >= Zk()) return kk(`${OZ}coreMaxTier`);
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7512-L7514` → after: `L7512-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7512-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7512-L7514) · [Before (L7512-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7512-L7514)

```diff
-       return XE && !XE.startsWith("upgradeCore") ? EE(`${gC}coreGateQuest`, {
-         quest: EE(`${gC}quest_${XE}`)
-       }) : EE(`${gC}coreGateClosed`)
+       return Gk && !Gk.startsWith("upgradeCore") ? kk(`${OZ}coreGateQuest`, {
+         quest: kk(`${OZ}quest_${Gk}`)
+       }) : kk(`${OZ}coreGateClosed`)
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7524` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7524) · [Before (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7524)

```diff
-         children: (0, Ip.jsx)(Dl.o, {
+         children: (0, jc.jsx)(Jx.k, {
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7531` → after: `L7531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7531) · [Before (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7531)

```diff
-           children: EE(`${gC}coreGrow`)
+           children: kk(`${OZ}coreGrow`)
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7562` → after: `L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7562) · [Before (L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7562)

```diff
-             children: pE(`${gC}coreBring`)
+             children: ck(`${OZ}coreBring`)
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7573` → after: `L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7573) · [Before (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7573)

```diff
-                   children: (0, Ip.jsx)(AO.e, {
+                   children: (0, jc.jsx)(gh.b, {
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7581` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7581) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7581)

```diff
-                     children: [(0, Ip.jsx)(PO.c, {
+                     children: [(0, jc.jsx)(lh.d, {
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7608` → after: `L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7608) · [Before (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7608)

```diff
-                   children: pE(`${gC}coreDeposit`, {
+                   children: ck(`${OZ}coreDeposit`, {
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7618` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7618) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7618)

```diff
-           }), !UE && DE.length > 1 && (0, Ip.jsx)(Dl.o, {
+           }), !Hk && Jk.length > 1 && (0, jc.jsx)(Jx.k, {
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7625` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7625) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7625)

```diff
-             children: pE(`${gC}coreHandOver`)
+             children: ck(`${OZ}coreHandOver`)
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7628` → after: `L7628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7628) · [Before (L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7628)

```diff
-             children: pE(`${gC}coreKeepRest`, {
+             children: ck(`${OZ}coreKeepRest`, {
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7633` → after: `L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7633) · [Before (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7633)

```diff
-             children: pE(`${gC}coreNothingHeld`)
+             children: ck(`${OZ}coreNothingHeld`)
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7641` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7641) · [Before (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7641)

```diff
-             children: pE(`${gC}coreRewards`)
+             children: ck(`${OZ}coreRewards`)
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7667)

```diff
-             children: OE(UE ? `${gC}coreItTook` : `${gC}coreItNeeds`)
+             children: hk(Hk ? `${OZ}coreItTook` : `${OZ}coreItNeeds`)
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7670` → after: `L7670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7670) · [Before (L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7670)

```diff
-             children: OE(`${gC}coreTierStart`)
+             children: hk(`${OZ}coreTierStart`)
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7681` → after: `L7681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7681) · [Before (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7681)

```diff
-                     mE = Math.min(OE, null !== (pE = null === EE || void 0 === EE ? void 0 : EE.amount) && void 0 !== pE ? pE : 0);
+                     mk = Math.min(hk, null !== (ck = null === kk || void 0 === kk ? void 0 : kk.amount) && void 0 !== ck ? ck : 0);
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7686` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7686) · [Before (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7686)

```diff
-               }(null !== (mE = DE.get(EE)) && void 0 !== mE ? mE : 0, pE, uE, EE)
+               }(null !== (mk = Jk.get(kk)) && void 0 !== mk ? mk : 0, ck, Qk, kk)
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7705` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7705) · [Before (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7705)

```diff
-             children: OE(UE ? `${gC}coreGave` : `${gC}coreLockedRewards`)
+             children: hk(Hk ? `${OZ}coreGave` : `${OZ}coreLockedRewards`)
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7724` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7724) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7724)

```diff
-       return EE(`${gC}${XE}`, uE)
+       return kk(`${OZ}${Gk}`, Qk)
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7751` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7751) · [Before (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7751)

```diff
-         }), bO.d);
+         }), Rh.c);
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7762-L7763` → after: `L7762-L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7762-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7762-L7763) · [Before (L7762-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7762-L7763)

```diff
-       const SE = pE(`${vC}${PE(zE).nameKey}`),
-         iE = zE === CE + 1 ? cE : null,
+       const vk = ck(`${VZ}${gk(Ik).nameKey}`),
+         Sk = Ik === Zk + 1 ? Mk : null,
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7769` → after: `L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7769) · [Before (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7769)

```diff
-         RE = pE(`${vC}${sE.key}`, {
+         Dk = ck(`${VZ}${uk.key}`, {
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7774` → after: `L7774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7774) · [Before (L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7774)

```diff
-         fE = pE(`${vC}${BE.key}`, {
+         wk = ck(`${VZ}${ak.key}`, {
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7776` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7776) · [Before (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7776)

```diff
-           name: pE(`${vC}${IE.nameKey}`)
+           name: ck(`${VZ}${jk.nameKey}`)
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7792` → after: `L7792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7792) · [Before (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7792)

```diff
-                 children: pE(`${vC}coreTitle`)
+                 children: ck(`${VZ}coreTitle`)
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7804` → after: `L7804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7804) · [Before (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7804)

```diff
-                   children: pE(`${vC}coreMachineCount`, {
+                   children: ck(`${VZ}coreMachineCount`, {
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7812` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7812) · [Before (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7812)

```diff
-                   children: pE(`${vC}coreBeltCount`, {
+                   children: ck(`${VZ}coreBeltCount`, {
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7820` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7820) · [Before (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7820)

```diff
-                   children: pE(`${vC}coreStorageCount`, {
+                   children: ck(`${VZ}coreStorageCount`, {
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7828` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7828) · [Before (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7828)

```diff
-               children: [DE.baf2CoreIslands && (0, Ip.jsx)(Dl.f, {
+               children: [Jk.baf2CoreIslands && (0, jc.jsx)(Jx.d, {
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7834-L7835` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7834-L7835) · [Before (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7834-L7835)

```diff
-                 children: pE(`${vC}islandsOpenButton`)
-               }), (0, Ip.jsx)(Dl.l, {
+                 children: ck(`${VZ}islandsOpenButton`)
+               }), (0, jc.jsx)(Jx.g, {
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7842` → after: `L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7842) · [Before (L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7842)

```diff
-             gL: EE => {
+             Ue: kk => {
```

#### 480. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7857` → after: `L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7857) · [Before (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7857)

```diff
-             children: pE(`${vC}coreStagesNote`)
+             children: ck(`${VZ}coreStagesNote`)
```

#### 481. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7860` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7860) · [Before (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7860)

```diff
-             children: pE(`${vC}coreAtomicNote`)
+             children: ck(`${VZ}coreAtomicNote`)
```

#### 482. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7917` → after: `L7917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7917) · [Before (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7917)

```diff
-         DE = (0, fq.f)(HO, XE.get()),
+         Jk = (0, Ed.k)(Ph, Gk.get()),
```

#### 483. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7923` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7923) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7923)

```diff
-           return null !== (mE = null !== uE && void 0 !== uE ? uE : EE.side ? kC[EE.side.row.key] : void 0) && void 0 !== mE ? mE : null
+           return null !== (mk = null !== Qk && void 0 !== Qk ? Qk : kk.side ? FZ[kk.side.row.key] : void 0) && void 0 !== mk ? mk : null
```

#### 484. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7926` → after: `L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7926) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7926)

```diff
-         IE = CE ? rC : rC.filter((EE => {
+         jk = Zk ? fZ : fZ.filter((kk => {
```

#### 485. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7933` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7933) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7933)

```diff
-         ME = null !== cE && void 0 !== cE ? cE : !mE.baf2DropFoundSalvage && CE,
+         ek = null !== Mk && void 0 !== Mk ? Mk : !mk.baf2DropFoundSalvage && Zk,
```

#### 486. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7953` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7953) · [Before (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7953)

```diff
-         yE = `${UE(`buildAFactory2Game:${EE}`,{distance:String(eE)})} ${XE}`
+         Ck = `${Hk(`buildAFactory2Game:${kk}`,{distance:String(Xk)})} ${Gk}`
```

#### 487. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8003` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8003) · [Before (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8003)

```diff
-             }), (0, Ip.jsx)(Dl.l, {
+             }), (0, jc.jsx)(Jx.g, {
```

#### 488. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8008` → after: `L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8008) · [Before (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8008)

```diff
-             children: [void 0 !== AE && (0, Ip.jsxs)(Dl.E, {
+             children: [void 0 !== Uk && (0, jc.jsxs)(Jx.B, {
```

#### 489. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8016` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8016) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8016)

```diff
-                 children: UE(`buildAFactory2Game:${ZC(mE)}`, {
+                 children: Hk(`buildAFactory2Game:${rZ(mk)}`, {
```

#### 490. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8020` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8020) · [Before (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8020)

```diff
-             }), mE.baf2DropOwedComet && (0, Ip.jsxs)(Dl.E, {
+             }), mk.baf2DropOwedComet && (0, jc.jsxs)(Jx.B, {
```

#### 491. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8030` → after: `L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8030) · [Before (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8030)

```diff
-             }), void 0 !== mE.baf2DropOwedWaitMinutes && (0, Ip.jsxs)(Dl.E, {
+             }), void 0 !== mk.baf2DropOwedWaitMinutes && (0, jc.jsxs)(Jx.B, {
```

#### 492. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8041` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8041) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8041)

```diff
-             }), (0, Ip.jsxs)(Dl.f, {
+             }), (0, jc.jsxs)(Jx.d, {
```

#### 493. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8051` → after: `L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8051) · [Before (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8051)

```diff
-             }), void 0 !== mE.baf2DropDigDistance && (0, Ip.jsxs)(Dl.r, {
+             }), void 0 !== mk.baf2DropDigDistance && (0, jc.jsxs)(Jx.p, {
```

#### 494. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8064)

```diff
-             }), void 0 !== oE && (0, Ip.jsxs)(Dl.r, {
+             }), void 0 !== lk && (0, jc.jsxs)(Jx.p, {
```

#### 495. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8072` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8072) · [Before (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8072)

```diff
-                 children: UE(`buildAFactory2Game:${HE}`, {
+                 children: Hk(`buildAFactory2Game:${Pk}`, {
```

#### 496. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8076` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8076) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8076)

```diff
-             }), (0, Ip.jsxs)(Dl.o, {
+             }), (0, jc.jsxs)(Jx.k, {
```

#### 497. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8087` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8087) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8087)

```diff
-             }), void 0 !== PE && (0, Ip.jsxs)(Dl.P, {
+             }), void 0 !== gk && (0, jc.jsxs)(Jx.S, {
```

#### 498. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8126` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8126) · [Before (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8126)

```diff
-                     children: (0, Ip.jsx)(AO.e, {
+                     children: (0, jc.jsx)(gh.b, {
```

#### 499. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8177` → after: `L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8177) · [Before (L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8177)

```diff
-           children: [pE(`${aC}islandsRenameLabel`), (0, Ip.jsx)("input", {
+           children: [ck(`${kj}islandsRenameLabel`), (0, jc.jsx)("input", {
```

#### 500. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8194` → after: `L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8194) · [Before (L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8194)

```diff
-           children: pE(`${aC}islandsRenameEmpty`)
+           children: ck(`${kj}islandsRenameEmpty`)
```

#### 501. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8197` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8197) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8197)

```diff
-           children: pE(`${aC}islandsNameReserved`)
+           children: ck(`${kj}islandsNameReserved`)
```

#### 502. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8200` → after: `L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8200) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8200)

```diff
-           children: [(0, Ip.jsx)(Dl.r, {
+           children: [(0, jc.jsx)(Jx.p, {
```

#### 503. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8203-L8204` → after: `L8203-L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8203-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8203-L8204) · [Before (L8203-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8203-L8204)

```diff
-             children: pE(`${aC}islandsRenameSave`)
-           }), (0, Ip.jsx)(Dl.f, {
+             children: ck(`${kj}islandsRenameSave`)
+           }), (0, jc.jsx)(Jx.d, {
```

#### 504. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8206` → after: `L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8206) · [Before (L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8206)

```diff
-             children: pE(`${aC}islandsCancel`)
+             children: ck(`${kj}islandsCancel`)
```

#### 505. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8234` → after: `L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8234) · [Before (L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8234)

```diff
-         [LE, ME = ""] = pE(`${aC}islandsDeleteConfirm`, {
+         [nk, ek = ""] = ck(`${kj}islandsDeleteConfirm`, {
```

#### 506. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8263` → after: `L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8263) · [Before (L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8263)

```diff
-           children: pE(`${aC}islandsDeleteLeftBack`)
+           children: ck(`${kj}islandsDeleteLeftBack`)
```

#### 507. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8266` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8266) · [Before (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8266)

```diff
-           children: [(0, Ip.jsx)(Dl.P, {
+           children: [(0, jc.jsx)(Jx.S, {
```

#### 508. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8269-L8270` → after: `L8269-L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8269-L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8269-L8270) · [Before (L8269-L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8269-L8270)

```diff
-             children: pE(`${aC}islandsDeleteForGood`)
-           }), (0, Ip.jsx)(Dl.f, {
+             children: ck(`${kj}islandsDeleteForGood`)
+           }), (0, jc.jsx)(Jx.d, {
```

#### 509. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8272` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8272) · [Before (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8272)

```diff
-             children: pE(`${aC}islandsCancel`)
+             children: ck(`${kj}islandsCancel`)
```

#### 510. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8287` → after: `L8287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8287) · [Before (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8287)

```diff
-           children: [1 === uE ? XE(`${aC}islandsPlayersOne`) : XE(`${aC}islandsPlayers`, {
+           children: [1 === Qk ? Gk(`${kj}islandsPlayersOne`) : Gk(`${kj}islandsPlayers`, {
```

#### 511. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8294` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8294) · [Before (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8294)

```diff
-           title: EE.baf2MemberHere ? XE(`${aC}islandsPlayerHere`) : void 0,
+           title: kk.baf2MemberHere ? Gk(`${kj}islandsPlayerHere`) : void 0,
```

#### 512. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8315` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8315) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8315)

```diff
-           children: pE(`${aC}islandsLeftTitle`)
+           children: ck(`${kj}islandsLeftTitle`)
```

#### 513. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8322` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8322) · [Before (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8322)

```diff
-                 return 1 === EE ? [`${ZD}islandsLeftItemsOne`] : [`${ZD}islandsLeftItems`, {
+                 return 1 === kk ? [`${FJ}islandsLeftItemsOne`] : [`${FJ}islandsLeftItems`, {
```

#### 514. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8338` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8338) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8338)

```diff
-                 }), qE.claim && (0, Ip.jsx)(Dl.r, {
+                 }), dk.claim && (0, jc.jsx)(Jx.p, {
```

#### 515. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8354` → after: `L8354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8354) · [Before (L8354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8354)

```diff
-                   children: pE(`${aC}islandsClaim`)
+                   children: ck(`${kj}islandsClaim`)
```

#### 516. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8361` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8361) · [Before (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8361)

```diff
-           children: pE(`${aC}islandsClaimGoThere`)
+           children: ck(`${kj}islandsClaimGoThere`)
```

#### 517. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8386` → after: `L8386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8386) · [Before (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8386)

```diff
-         yE = null !== TE && void 0 !== TE && TE.baf2CoopMembers.some((EE => EE.baf2MemberKey === AE)) ? AE : null,
+         Ck = null !== qk && void 0 !== qk && qk.baf2CoopMembers.some((kk => kk.baf2MemberKey === Uk)) ? Uk : null,
```

#### 518. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8394` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8394) · [Before (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8394)

```diff
-             key: `${ZD}islandsCoopFull`,
+             key: `${FJ}islandsCoopFull`,
```

#### 519. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8399` → after: `L8399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8399) · [Before (L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8399)

```diff
-             key: `${ZD}islandsInviteNotLoaded`
+             key: `${FJ}islandsInviteNotLoaded`
```

#### 520. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8403` → after: `L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8403) · [Before (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8403)

```diff
-             key: `${ZD}islandsInviteGoThere`
+             key: `${FJ}islandsInviteGoThere`
```

#### 521. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8405` → after: `L8405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8405) · [Before (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8405)

```diff
-             key: `${ZD}islandsInviteBusy`
+             key: `${FJ}islandsInviteBusy`
```

#### 522. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8416` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8416) · [Before (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8416)

```diff
-         ...bq(null === yE ? DE : hE),
+         ...od(null === Ck ? Jk : Lk),
```

#### 523. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8420` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8420) · [Before (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8420)

```diff
-             children: CE(`${aC}islandsPlayersTitle`, {
+             children: Zk(`${kj}islandsPlayersTitle`, {
```

#### 524. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8442` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8442) · [Before (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8442)

```diff
-                     children: CE(`${aC}islandsPlayerHere`)
+                     children: Zk(`${kj}islandsPlayerHere`)
```

#### 525. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8445-L8446` → after: `L8445-L8446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8445-L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8445-L8446) · [Before (L8445-L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8445-L8446)

```diff
-                     children: CE(`${aC}islandsPlayerOwner`)
-                   }), XE.remove && mE > 0 && !OE && yE !== uE && (0, Ip.jsx)(Dl.Q, {
+                     children: Zk(`${kj}islandsPlayerOwner`)
+                   }), Gk.remove && mk > 0 && !hk && Ck !== Qk && (0, jc.jsx)(Jx.V, {
```

#### 526. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8452` → after: `L8452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8452) · [Before (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8452)

```diff
-                     children: CE(`${aC}islandsRemove`)
+                     children: Zk(`${kj}islandsRemove`)
```

#### 527. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8457` → after: `L8457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8457) · [Before (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8457)

```diff
-                     children: cq(CE, `${aC}islandsRemoveConfirm`, {
+                     children: Md(Zk, `${kj}islandsRemoveConfirm`, {
```

#### 528. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8462` → after: `L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8462) · [Before (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8462)

```diff
-                     children: [(0, Ip.jsx)(Dl.P, {
+                     children: [(0, jc.jsx)(Jx.S, {
```

#### 529. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8476-L8477` → after: `L8476-L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8476-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8476-L8477) · [Before (L8476-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8476-L8477)

```diff
-                       children: CE(`${aC}islandsRemoveYes`)
-                     }), (0, Ip.jsx)(Dl.f, {
+                       children: Zk(`${kj}islandsRemoveYes`)
+                     }), (0, jc.jsx)(Jx.d, {
```

#### 530. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8479` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8479) · [Before (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8479)

```diff
-                       children: CE(`${aC}islandsCancel`)
+                       children: Zk(`${kj}islandsCancel`)
```

#### 531. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8488` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8488) · [Before (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8488)

```diff
-           children: CE(`${aC}islandsInviteTitle`)
+           children: Zk(`${kj}islandsInviteTitle`)
```

#### 532. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8491` → after: `L8491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8491) · [Before (L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8491)

```diff
-           children: CE(`${aC}islandsInviteShareNote`)
+           children: Zk(`${kj}islandsInviteShareNote`)
```

#### 533. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8508` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8508) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8508)

```diff
-                   children: CE(`${aC}islandsInviteTheirFull`, {
+                   children: Zk(`${kj}islandsInviteTheirFull`, {
```

#### 534. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8511` → after: `L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8511) · [Before (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8511)

```diff
-                 }), (mE || !EE.baf2InvitableFull) && (0, Ip.jsx)(Dl.r, {
+                 }), (mk || !kk.baf2InvitableFull) && (0, jc.jsx)(Jx.p, {
```

#### 535. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8527` → after: `L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8527) · [Before (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8527)

```diff
-                   children: CE(mE ? `${aC}islandsInvited` : `${aC}islandsInvite`)
+                   children: Zk(mk ? `${kj}islandsInvited` : `${kj}islandsInvite`)
```

#### 536. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8537` → after: `L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8537) · [Before (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8537)

```diff
-           children: (0, Ip.jsx)(Dl.f, {
+           children: (0, jc.jsx)(Jx.d, {
```

#### 537. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8539` → after: `L8539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8539) · [Before (L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8539)

```diff
-             children: CE(`${aC}islandsDone`)
+             children: Zk(`${kj}islandsDone`)
```

#### 538. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8553` → after: `L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8553) · [Before (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8553)

```diff
-           children: XE(mE ? `${aC}islandsInviteNobody` : `${aC}islandsInviteNobodyGuest`)
+           children: Gk(mk ? `${kj}islandsInviteNobody` : `${kj}islandsInviteNobodyGuest`)
```

#### 539. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8556` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8556) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8556)

```diff
-           children: (0, Ip.jsx)(Dl.f, {
+           children: (0, jc.jsx)(Jx.d, {
```

#### 540. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8596` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8596) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8596)

```diff
-           }), (0, Ip.jsx)(Dl.f, {
+           }), (0, jc.jsx)(Jx.d, {
```

#### 541. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8598` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8598) · [Before (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8598)

```diff
-             children: qE(`${aC}islandsCancel`)
+             children: dk(`${kj}islandsCancel`)
```

#### 542. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8636-L8637` → after: `L8636-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8636-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8636-L8637) · [Before (L8636-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8636-L8637)

```diff
-           if (XE < Op) return [`${ZD}islandsPlayedJustNow`];
-           if (XE < dD) return [`${ZD}islandsPlayedMinutes`, {
+           if (Gk < hc) return [`${FJ}islandsPlayedJustNow`];
+           if (Gk < fJ) return [`${FJ}islandsPlayedMinutes`, {
```

#### 543. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8640` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8640) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8640)

```diff
-           if (XE < aD) return [`${ZD}islandsPlayedHours`, {
+           if (Gk < rJ) return [`${FJ}islandsPlayedHours`, {
```

#### 544. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8644` → after: `L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8644) · [Before (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8644)

```diff
-           return 1 === uE ? [`${ZD}islandsPlayedDay`] : [`${ZD}islandsPlayedDays`, {
+           return 1 === Qk ? [`${FJ}islandsPlayedDay`] : [`${FJ}islandsPlayedDays`, {
```

#### 545. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8648` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8648) · [Before (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8648)

```diff
-         zE = void 0 === (QE = OE.baf2IslandItems) ? null : 0 === QE ? [`${ZD}islandsItemsNone`] : 1 === QE ? [`${ZD}islandsItemsOne`] : [`${ZD}islandsItems`, {
+         Ik = void 0 === (Tk = hk.baf2IslandItems) ? null : 0 === Tk ? [`${FJ}islandsItemsNone`] : 1 === Tk ? [`${FJ}islandsItemsOne`] : [`${FJ}islandsItems`, {
```

#### 546. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8653` → after: `L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8653) · [Before (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8653)

```diff
-           return EE ? 1 === EE ? [`${ZD}islandsWaitingOne`] : [`${ZD}islandsWaiting`, {
+           return kk ? 1 === kk ? [`${FJ}islandsWaitingOne`] : [`${FJ}islandsWaiting`, {
```

#### 547. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8669` → after: `L8669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8669) · [Before (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8669)

```diff
-         gE = (EE, mE) => bE(`${aC}${EE}`, {
+         Yk = (kk, mk) => Rk(`${kj}${kk}`, {
```

#### 548. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8687` → after: `L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8687) · [Before (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8687)

```diff
-             children: bE(`${aC}islandsOnThis`)
+             children: Rk(`${kj}islandsOnThis`)
```

#### 549. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8690` → after: `L8690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8690) · [Before (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8690)

```diff
-             children: bE(`${aC}islandsShared`)
+             children: Rk(`${kj}islandsShared`)
```

#### 550. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8694` → after: `L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8694) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8694)

```diff
-           children: cq(bE, `${aC}islandsSharedBy`, {
+           children: Md(Rk, `${kj}islandsSharedBy`, {
```

#### 551. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8699` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8699) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8699)

```diff
-           children: bE("newer" === iE ? `${aC}islandsUnreadable` : `${aC}islandsDamaged`)
+           children: Rk("newer" === Sk ? `${kj}islandsUnreadable` : `${kj}islandsDamaged`)
```

#### 552. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8702` → after: `L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8702) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8702)

```diff
-           children: bE(`${aC}islandsDamagedFull`)
+           children: Rk(`${kj}islandsDamagedFull`)
```

#### 553. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8710` → after: `L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8710) · [Before (L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8710)

```diff
-               children: 1 === OE.baf2IslandQuestsDone ? bE(`${aC}islandsQuestsDoneOne`) : bE(`${aC}islandsQuestsDone`, {
+               children: 1 === hk.baf2IslandQuestsDone ? Rk(`${kj}islandsQuestsDoneOne`) : Rk(`${kj}islandsQuestsDone`, {
```

#### 554. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8714` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8714) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8714)

```diff
-               children: 1 === OE.baf2IslandMachines ? bE(`${aC}islandsMachinesOne`) : bE(`${aC}islandsMachines`, {
+               children: 1 === hk.baf2IslandMachines ? Rk(`${kj}islandsMachinesOne`) : Rk(`${kj}islandsMachines`, {
```

#### 555. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8764` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8764) · [Before (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8764)

```diff
-           text: cq(bE, `${aC}islandsLeaveConfirm`, {
+           text: Md(Rk, `${kj}islandsLeaveConfirm`, {
```

#### 556. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8766` → after: `L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8766) · [Before (L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8766)

```diff
-             owner: null !== (mE = null === (XE = OE.baf2IslandCoop) || void 0 === XE ? void 0 : XE.baf2CoopOwner) && void 0 !== mE ? mE : ""
+             owner: null !== (mk = null === (Gk = hk.baf2IslandCoop) || void 0 === Gk ? void 0 : Gk.baf2CoopOwner) && void 0 !== mk ? mk : ""
```

#### 557. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8768-L8769` → after: `L8768-L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8768-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8768-L8769) · [Before (L8768-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8768-L8769)

```diff
-           ConfirmButton: Dl.P,
-           confirmLabel: bE(`${aC}islandsLeaveYes`),
+           ConfirmButton: Jx.S,
+           confirmLabel: Rk(`${kj}islandsLeaveYes`),
```

#### 558. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8778` → after: `L8778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8778) · [Before (L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8778)

```diff
-           text: cq(bE, `${aC}islandsStopSharingConfirm`, {
+           text: Md(Rk, `${kj}islandsStopSharingConfirm`, {
```

#### 559. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8781-L8782` → after: `L8781-L8782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8781-L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8781-L8782) · [Before (L8781-L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8781-L8782)

```diff
-           ConfirmButton: Dl.r,
-           confirmLabel: bE(`${aC}islandsStopSharing`),
+           ConfirmButton: Jx.p,
+           confirmLabel: Rk(`${kj}islandsStopSharing`),
```

#### 560. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8796` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8796) · [Before (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8796)

```diff
-           children: [UI(RE.switch) && (0, Ip.jsx)(Dl.r, {
+           children: [dj(Dk.switch) && (0, jc.jsx)(Jx.p, {
```

#### 561. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8799-L8800` → after: `L8799-L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8799-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8799-L8800) · [Before (L8799-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8799-L8800)

```diff
-             children: "tryAgain" === RE.switchLabel ? bE(`${aC}islandsTryAgain`) : cE.switch > 0 ? gE("islandsSwitchIn", cE.switch) : bE(`${aC}islandsSwitch`)
-           }), UI(RE.rename) && (0, Ip.jsx)(Dl.f, {
+             children: "tryAgain" === Dk.switchLabel ? Rk(`${kj}islandsTryAgain`) : Mk.switch > 0 ? Yk("islandsSwitchIn", Mk.switch) : Rk(`${kj}islandsSwitch`)
+           }), dj(Dk.rename) && (0, jc.jsx)(Jx.d, {
```

#### 562. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8805-L8806` → after: `L8805-L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8805-L8806) · [Before (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8805-L8806)

```diff
-             children: bE(`${aC}islandsRename`)
-           }), UI(RE.people) && (0, Ip.jsx)(Dl.f, {
+             children: Rk(`${kj}islandsRename`)
+           }), dj(Dk.people) && (0, jc.jsx)(Jx.d, {
```

#### 563. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8811-L8812` → after: `L8811-L8812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8811-L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8811-L8812) · [Before (L8811-L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8811-L8812)

```diff
-             children: bE("players" === RE.peopleLabel ? `${aC}islandsPlayersButton` : `${aC}islandsInviteButton`)
-           }), UI(RE.unshare) && (0, Ip.jsx)(Dl.f, {
+             children: Rk("players" === Dk.peopleLabel ? `${kj}islandsPlayersButton` : `${kj}islandsInviteButton`)
+           }), dj(Dk.unshare) && (0, jc.jsx)(Jx.d, {
```

#### 564. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8817-L8818` → after: `L8817-L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8817-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8817-L8818) · [Before (L8817-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8817-L8818)

```diff
-             children: bE(`${aC}islandsStopSharing`)
-           }), UI(RE.dismiss) && (0, Ip.jsx)(Dl.f, {
+             children: Rk(`${kj}islandsStopSharing`)
+           }), dj(Dk.dismiss) && (0, jc.jsx)(Jx.d, {
```

#### 565. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8823-L8824` → after: `L8823-L8824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8823-L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8823-L8824) · [Before (L8823-L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8823-L8824)

```diff
-             children: bE(`${aC}islandsDismiss`)
-           }), UI(RE.leave) && (0, Ip.jsx)(Dl.Q, {
+             children: Rk(`${kj}islandsDismiss`)
+           }), dj(Dk.leave) && (0, jc.jsx)(Jx.V, {
```

#### 566. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8830-L8831` → after: `L8830-L8831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8830-L8831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8830-L8831) · [Before (L8830-L8831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8830-L8831)

```diff
-             children: hE && cE.switch > 0 ? gE("islandsLeaveIn", cE.switch) : bE(`${aC}islandsLeave`)
-           }), UI(RE.delete) && (0, Ip.jsx)(Dl.Q, {
+             children: Lk && Mk.switch > 0 ? Yk("islandsLeaveIn", Mk.switch) : Rk(`${kj}islandsLeave`)
+           }), dj(Dk.delete) && (0, jc.jsx)(Jx.V, {
```

#### 567. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8837` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8837) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8837)

```diff
-             children: cE.change > 0 && RE.deleteWaits ? gE("islandsDeleteIn", cE.change) : bE(`${aC}islandsDelete`)
+             children: Mk.change > 0 && Dk.deleteWaits ? Yk("islandsDeleteIn", Mk.change) : Rk(`${kj}islandsDelete`)
```

#### 568. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8866` → after: `L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8866) · [Before (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8866)

```diff
-               key: `${ZD}islandsJoinTooMany`,
+               key: `${FJ}islandsJoinTooMany`,
```

#### 569. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8874` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8874) · [Before (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8874)

```diff
-               key: `${ZD}islandsJoinFull`
+               key: `${FJ}islandsJoinFull`
```

#### 570. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8887` → after: `L8887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8887) · [Before (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8887)

```diff
-         JE = lE > 0 && null === eE.note ? IE(`${qI}islandsJoinIn`, {
+         pk = xk > 0 && null === Xk.note ? jk(`${jj}islandsJoinIn`, {
```

#### 571. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8889` → after: `L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8889) · [Before (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8889)

```diff
-         }) : IE(`${qI}islandsJoin`);
+         }) : jk(`${jj}islandsJoin`);
```

#### 572. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8903` → after: `L8903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8903) · [Before (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8903)

```diff
-           children: cq(IE, `${qI}islandsInvitedBy`, {
+           children: Md(jk, `${jj}islandsInvitedBy`, {
```

#### 573. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8912` → after: `L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8912) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8912)

```diff
-             children: 1 === PE ? IE(`${qI}islandsPlayersCountOne`) : IE(`${qI}islandsPlayersCount`, {
+             children: 1 === gk ? jk(`${jj}islandsPlayersCountOne`) : jk(`${jj}islandsPlayersCount`, {
```

#### 574. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8921` → after: `L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8921) · [Before (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8921)

```diff
-           children: cq(IE, `${qI}islandsJoinConfirm`, {
+           children: Md(jk, `${jj}islandsJoinConfirm`, {
```

#### 575. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8928` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8928) · [Before (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8928)

```diff
-           children: [(0, Ip.jsx)(Dl.r, {
+           children: [(0, jc.jsx)(Jx.p, {
```

#### 576. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8935` → after: `L8935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8935) · [Before (L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8935)

```diff
-           }), (0, Ip.jsx)(Dl.f, {
+           }), (0, jc.jsx)(Jx.d, {
```

#### 577. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8937` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8937) · [Before (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8937)

```diff
-             children: IE(`${qI}islandsDecline`)
+             children: jk(`${jj}islandsDecline`)
```

#### 578. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8941` → after: `L8941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8941) · [Before (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8941)

```diff
-           children: [(0, Ip.jsx)(Dl.r, {
+           children: [(0, jc.jsx)(Jx.p, {
```

#### 579. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8944-L8945` → after: `L8944-L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8944-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8944-L8945) · [Before (L8944-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8944-L8945)

```diff
-             children: IE(`${qI}islandsJoinYes`)
-           }), (0, Ip.jsx)(Dl.f, {
+             children: jk(`${jj}islandsJoinYes`)
+           }), (0, jc.jsx)(Jx.d, {
```

#### 580. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8947` → after: `L8947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8947) · [Before (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8947)

```diff
-             children: IE(`${qI}islandsCancel`)
+             children: jk(`${jj}islandsCancel`)
```

#### 581. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8972` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8972) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8972)

```diff
-           children: CE(`${qI}islandsInvitesTitle`)
+           children: Zk(`${jj}islandsInvitesTitle`)
```

#### 582. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9042` → after: `L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9042) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9042)

```diff
-           children: UE(`${cI}islandsNewTitle`)
+           children: Hk(`${ej}islandsNewTitle`)
```

#### 583. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9045` → after: `L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9045) · [Before (L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9045)

```diff
-           children: UE(`${cI}islandsNewNote`)
+           children: Hk(`${ej}islandsNewNote`)
```

#### 584. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9049` → after: `L9049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9049) · [Before (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9049)

```diff
-             children: cq(UE, `${cI}islandsNewConfirm`, {
+             children: Md(Hk, `${ej}islandsNewConfirm`, {
```

#### 585. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9054` → after: `L9054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9054) · [Before (L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9054)

```diff
-             children: [UE(`${cI}islandsNewNameLabel`), (0, Ip.jsx)("input", {
+             children: [Hk(`${ej}islandsNewNameLabel`), (0, jc.jsx)("input", {
```

#### 586. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9071` → after: `L9071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9071) · [Before (L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9071)

```diff
-             children: UE(`${cI}islandsNameReserved`)
+             children: Hk(`${ej}islandsNameReserved`)
```

#### 587. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9077` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9077) · [Before (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9077)

```diff
-           children: [(0, Ip.jsx)(Dl.r, {
+           children: [(0, jc.jsx)(Jx.p, {
```

#### 588. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9083` → after: `L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9083) · [Before (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9083)

```diff
-             children: pE > 0 ? UE(`${cI}islandsNewIn`, {
+             children: ck > 0 ? Hk(`${ej}islandsNewIn`, {
```

#### 589. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9085-L9086` → after: `L9085-L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9085-L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9085-L9086) · [Before (L9085-L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9085-L9086)

```diff
-             }) : UE(qE ? `${cI}islandsNewConfirmButton` : `${cI}islandsNew`)
-           }), qE && (0, Ip.jsx)(Dl.f, {
+             }) : Hk(dk ? `${ej}islandsNewConfirmButton` : `${ej}islandsNew`)
+           }), dk && (0, jc.jsx)(Jx.d, {
```

#### 590. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9088` → after: `L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9088) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9088)

```diff
-             children: UE(`${cI}islandsCancel`)
+             children: Hk(`${ej}islandsCancel`)
```

#### 591. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9113` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9113) · [Before (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9113)

```diff
-           return (null !== EE && void 0 !== EE ? EE : []).filter((EE => mE + EE.baf2InviteLeftMs > XE && !uE.has(EE.baf2InviteId)))
+           return (null !== kk && void 0 !== kk ? kk : []).filter((kk => mk + kk.baf2InviteLeftMs > Gk && !Qk.has(kk.baf2InviteId)))
```

#### 592. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9128` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9128) · [Before (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9128)

```diff
-           return OE.size === EE.size ? EE : OE
+           return hk.size === kk.size ? kk : hk
```

#### 593. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9137-L9138` → after: `L9137-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9137-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9137-L9138) · [Before (L9137-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9137-L9138)

```diff
-             switch: XE.switch ? mE : 0,
-             change: XE.change ? mE : 0
+             switch: Gk.switch ? mk : 0,
+             change: Gk.change ? mk : 0
```

#### 594. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9146` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9146) · [Before (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9146)

```diff
-         sE = null !== (mE = null === (XE = oE.find((EE => EE.baf2IslandActive))) || void 0 === XE ? void 0 : XE.baf2IslandName) && void 0 !== mE ? mE : "",
+         uk = null !== (mk = null === (Gk = lk.find((kk => kk.baf2IslandActive))) || void 0 === Gk ? void 0 : Gk.baf2IslandName) && void 0 !== mk ? mk : "",
```

#### 595. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9156` → after: `L9156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9156) · [Before (L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9156)

```diff
-             key: `${ZD}islandsKeepOwnMember`,
+             key: `${FJ}islandsKeepOwnMember`,
```

#### 596. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9162` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9162) · [Before (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9162)

```diff
-             key: mE ? `${ZD}islandsKeepOwn` : `${ZD}islandsKeepOwnSolo`
+             key: mk ? `${FJ}islandsKeepOwn` : `${FJ}islandsKeepOwnSolo`
```

#### 597. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9173` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9173) · [Before (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9173)

```diff
-         NE = cE && xE && "hidden" !== Aq(xE, jE, RE, QE, BE, hE)[cE.mode] ? cE : null;
+         bk = Mk && Kk && "hidden" !== Ud(Kk, ik, Dk, Tk, ak, Lk)[Mk.mode] ? Mk : null;
```

#### 598. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9183-L9184` → after: `L9183-L9184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9183-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9183-L9184) · [Before (L9183-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9183-L9184)

```diff
-             marginTop: `${bE.marginTop}px`,
-             maxHeight: `${bE.maxHeight}px`
+             marginTop: `${Rk.marginTop}px`,
+             maxHeight: `${Rk.maxHeight}px`
```

#### 599. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9194` → after: `L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9194) · [Before (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9194)

```diff
-                 children: CE(`${cI}islandsTitle`)
+                 children: Zk(`${ej}islandsTitle`)
```

#### 600. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9196` → after: `L9196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9196) · [Before (L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9196)

```diff
-                 children: CE(`${cI}islandsSubtitle`, {
+                 children: Zk(`${ej}islandsSubtitle`, {
```

#### 601. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9201-L9202` → after: `L9201-L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9201-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9201-L9202) · [Before (L9201-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9201-L9202)

```diff
-             }), (0, Ip.jsx)(Dl.l, {
-               ariaLabel: CE(`${cI}islandsClose`),
+             }), (0, jc.jsx)(Jx.g, {
+               ariaLabel: Zk(`${ej}islandsClose`),
```

#### 602. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9228` → after: `L9228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9228) · [Before (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9228)

```diff
-                 children: CE(`${cI}islandsFull`, {
+                 children: Zk(`${ej}islandsFull`, {
```

#### 603. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9295` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9295) · [Before (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9295)

```diff
-     var eI = XE(5044);
+     var gj = Gk(5066);
```

#### 604. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9299` → after: `L9299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9299) · [Before (L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9299)

```diff
-         QX: "buildAFactory2Game:terminalChip_ores",
+         kQ: "buildAFactory2Game:terminalChip_ores",
```

#### 605. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9328` → after: `L9328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9328) · [Before (L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9328)

```diff
-         "aria-label": `${XE}: ${uE}`,
+         "aria-label": `${Gk}: ${Qk}`,
```

#### 606. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9335` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9335) · [Before (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9335)

```diff
-           children: (0, Ip.jsx)(AO.e, {
+           children: (0, jc.jsx)(gh.b, {
```

#### 607. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9359` → after: `L9359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9359) · [Before (L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9359)

```diff
-       } = (0, pO.m)(["isTouchScreen"]);
+       } = (0, xh.o)(["isTouchScreen"]);
```

#### 608. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9390` → after: `L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9390) · [Before (L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9390)

```diff
-       }, hE = mE.isReadOnly(), jE = PE && !hE, zE = mE.recent(), QE = mE.items(), SE = LE.trim().toLowerCase(), iE = jE ? mE.heldItems(eE) : ("recent" === UE ? zE : QE).filter((EE => {
+       }, Lk = mk.isReadOnly(), ik = gk && !Lk, Ik = mk.recent(), Tk = mk.items(), vk = nk.trim().toLowerCase(), Sk = ik ? mk.heldItems(Xk) : ("recent" === Hk ? Ik : Tk).filter((kk => {
```

#### 609. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9393` → after: `L9393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9393) · [Before (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9393)

```diff
-           return tO(EE) ? "farm" : JI.test(EE) ? "nuclear" : yI.test(EE) ? "bars" : bI.test(EE) ? "farm" : TI.test(EE) ? "QX" : oI.has(EE) ? "parts" : HI.test(EE) ? "farm" : "other"
+           return kc(kk) ? "farm" : Cj.test(kk) ? "nuclear" : Rj.test(kk) ? "bars" : Pj.test(kk) ? "farm" : oj.test(kk) ? "kQ" : qj.has(kk) ? "parts" : Lj.test(kk) ? "farm" : "other"
```

#### 610. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9396` → after: `L9396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9396) · [Before (L9396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9396)

```diff
-         return null !== EE && mE.includes(EE) ? EE : null
+         return null !== kk && mk.includes(kk) ? kk : null
```

#### 611. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9447` → after: `L9447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9447) · [Before (L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9447)

```diff
-             }), !hE && (0, Ip.jsx)(eI.c, {
+             }), !Lk && (0, jc.jsx)(gj.d, {
```

#### 612. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9461` → after: `L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9461) · [Before (L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9461)

```diff
-             }), (0, Ip.jsx)(Dl.l, {
+             }), (0, jc.jsx)(Jx.g, {
```

#### 613. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9577` → after: `L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9577) · [Before (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9577)

```diff
-                 const pE = "fill" === XE ? Dl.o : Dl.f;
+                 const ck = "fill" === Gk ? Jx.k : Jx.d;
```

#### 614. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9646` → after: `L9646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9646) · [Before (L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9646)

```diff
-         className: CO()("NxPipe", mE, `Step${XE}`, {
+         className: jh()("NxPipe", mk, `Step${Gk}`, {
```

#### 615. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9675` → after: `L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9675) · [Before (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9675)

```diff
-               height: `calc(${DE(EE.upTo)} - ${DE(qE)})`
+               height: `calc(${Jk(kk.upTo)} - ${Jk(dk)})`
```

#### 616. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9727` → after: `L9727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9727) · [Before (L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9727)

```diff
-           const uE = `${EE}:${mE}`;
+           const Qk = `${kk}:${mk}`;
```

#### 617. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9751` → after: `L9751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9751) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9751)

```diff
-         className: CO()("NxStatus", null === uE ? XE : "Explain"),
+         className: jh()("NxStatus", null === Qk ? Gk : "Explain"),
```

#### 618. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9756` → after: `L9756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9756) · [Before (L9756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9756)

```diff
-         }), null !== uE && void 0 !== uE ? uE : mE]
+         }), null !== Qk && void 0 !== Qk ? Qk : mk]
```

#### 619. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9763` → after: `L9763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9763) · [Before (L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9763)

```diff
-       return 1 === XE || 2 === XE || 3 === XE ? XE : 0
+       return 1 === Gk || 2 === Gk || 3 === Gk ? Gk : 0
```

#### 620. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9785` → after: `L9785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9785) · [Before (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9785)

```diff
-       }(mE) ? (0, Ip.jsx)(Dl.o, {
+       }(mk) ? (0, jc.jsx)(Jx.k, {
```

#### 621. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9792` → after: `L9792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9792) · [Before (L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9792)

```diff
-         children: OE(void 0 !== mE.baf2RxLayout ? `${KI}rxFillLayout` : `${KI}rxFill`)
+         children: hk(void 0 !== mk.baf2RxLayout ? `${Yj}rxFillLayout` : `${Yj}rxFill`)
```

#### 622. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9814` → after: `L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9814) · [Before (L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9814)

```diff
-           children: lE(`${KI}rxLayoutLine`, {
+           children: xk(`${Yj}rxLayoutLine`, {
```

#### 623. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9817` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9817) · [Before (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9817)

```diff
-         }), !OE && (0, Ip.jsx)(Dl.f, {
+         }), !hk && (0, jc.jsx)(Jx.d, {
```

#### 624. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9821` → after: `L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9821) · [Before (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9821)

```diff
-           children: lE(`${KI}rxLayoutHide`)
+           children: xk(`${Yj}rxLayoutHide`)
```

#### 625. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9873` → after: `L9873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9873) · [Before (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9873)

```diff
-           children: [(0, Ip.jsx)(Dl.j, {
+           children: [(0, jc.jsx)(Jx.f, {
```

#### 626. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9875-L9876` → after: `L9875-L9876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9875-L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9875-L9876) · [Before (L9875-L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9875-L9876)

```diff
-             children: DE(`${xI}rxCancel`)
-           }), (0, Ip.jsx)(Dl.P, {
+             children: Jk(`${bj}rxCancel`)
+           }), (0, jc.jsx)(Jx.S, {
```

#### 627. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9911` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9911) · [Before (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9911)

```diff
-         children: (0, Ip.jsx)(Dl.j, {
+         children: (0, jc.jsx)(Jx.f, {
```

#### 628. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9919` → after: `L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9919) · [Before (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9919)

```diff
-           children: UE(`${xI}rxApart`)
+           children: Hk(`${bj}rxApart`)
```

#### 629. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9923` → after: `L9923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9923) · [Before (L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9923)

```diff
-         LE = void 0 === XE ? `${xI}batApartConfirmBodyPlan` : `${xI}batApartConfirmBody`;
+         nk = void 0 === Gk ? `${bj}batApartConfirmBodyPlan` : `${bj}batApartConfirmBody`;
```

#### 630. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9925-L9927` → after: `L9925-L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9925-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9925-L9927) · [Before (L9925-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9925-L9927)

```diff
-         id: `baf2ApartTitle_${mE}`,
-         title: cE ? `${xI}batApartConfirmTitle` : `${xI}rxApartConfirmTitle`,
-         body: cE ? LE : `${xI}rxApartConfirmBody`,
+         id: `baf2ApartTitle_${mk}`,
+         title: Mk ? `${bj}batApartConfirmTitle` : `${bj}rxApartConfirmTitle`,
+         body: Mk ? nk : `${bj}rxApartConfirmBody`,
```

#### 631. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9931` → after: `L9931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9931) · [Before (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9931)

```diff
-         yes: `${xI}rxApart`,
+         yes: `${bj}rxApart`,
```

#### 632. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9955` → after: `L9955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9955) · [Before (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9955)

```diff
-         }, `${XE},${mE}`))
+         }, `${Gk},${mk}`))
```

#### 633. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L9996` → after: `L9996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R9996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9996) · [Before (L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L9996)

```diff
-       } = iX(mE), CE = Math.min(uE, qE), IE = [`${xI}rxWide`, `${xI}rxTall`, `${xI}rxDeep`], cE = {
+       } = SG(mk), Zk = Math.min(Qk, dk), jk = [`${bj}rxWide`, `${bj}rxTall`, `${bj}rxDeep`], Mk = {
```

#### 634. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10016` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10016) · [Before (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10016)

```diff
-                 "aria-label": UE(`${xI}rxSmaller`),
+                 "aria-label": Hk(`${bj}rxSmaller`),
```

#### 635. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10029` → after: `L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10029) · [Before (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10029)

```diff
-                 "aria-label": UE(`${xI}rxBigger`),
+                 "aria-label": Hk(`${bj}rxBigger`),
```

#### 636. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10040` → after: `L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10040) · [Before (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10040)

```diff
-           children: "reactor" === mE ? UE(`${xI}rxSizeLine`, {
+           children: "reactor" === mk ? Hk(`${bj}rxSizeLine`, {
```

#### 637. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10043` → after: `L10043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10043) · [Before (L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10043)

```diff
-           }) : UE(`${xI}batSizeLine`, cE)
+           }) : Hk(`${bj}batSizeLine`, Mk)
```

#### 638. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10082` → after: `L10082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10082) · [Before (L10082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10082)

```diff
-       return "cryo" === EE ? pm.k : pm.m
+       return "cryo" === kk ? xm.n : xm.o
```

#### 639. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10088-L10094` → after: `L10088-L10094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10088-L10094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10088-L10094) · [Before (L10088-L10094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10088-L10094)

```diff
-         Oc: "cryo",
-         usePerS: null !== (OE = EE.baf2RxCryoUse) && void 0 !== OE ? OE : 0,
-         needPerS: null !== (pE = EE.baf2RxCryoNeed) && void 0 !== pE ? pE : 0,
-         inPerS: null !== (lE = EE.baf2RxCryoIn) && void 0 !== lE ? lE : 0,
-         stored: null !== (UE = EE.baf2RxCryoStored) && void 0 !== UE ? UE : 0,
-         makersShort: null !== (DE = EE.baf2RxMixersShort) && void 0 !== DE ? DE : 0,
-         waterBeside: null !== (qE = EE.baf2RxWaterUse) && void 0 !== qE ? qE : 0,
+         CM: "cryo",
+         usePerS: null !== (hk = kk.baf2RxCryoUse) && void 0 !== hk ? hk : 0,
+         needPerS: null !== (ck = kk.baf2RxCryoNeed) && void 0 !== ck ? ck : 0,
+         inPerS: null !== (xk = kk.baf2RxCryoIn) && void 0 !== xk ? xk : 0,
+         stored: null !== (Hk = kk.baf2RxCryoStored) && void 0 !== Hk ? Hk : 0,
+         makersShort: null !== (Jk = kk.baf2RxMixersShort) && void 0 !== Jk ? Jk : 0,
+         waterBeside: null !== (dk = kk.baf2RxWaterUse) && void 0 !== dk ? dk : 0,
```

#### 640. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10097-L10099` → after: `L10097-L10099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10097-L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10097-L10099) · [Before (L10097-L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10097-L10099)

```diff
-         Oc: "water",
-         usePerS: null !== (mE = EE.baf2RxWaterUse) && void 0 !== mE ? mE : 0,
-         needPerS: null !== (XE = EE.baf2RxWaterNeed) && void 0 !== XE ? XE : 0,
+         CM: "water",
+         usePerS: null !== (mk = kk.baf2RxWaterUse) && void 0 !== mk ? mk : 0,
+         needPerS: null !== (Gk = kk.baf2RxWaterNeed) && void 0 !== Gk ? Gk : 0,
```

#### 641. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10102` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10102) · [Before (L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10102)

```diff
-         makersShort: null !== (uE = EE.baf2RxCondensersShort) && void 0 !== uE ? uE : 0,
+         makersShort: null !== (Qk = kk.baf2RxCondensersShort) && void 0 !== Qk ? Qk : 0,
```

#### 642. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10119` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10119) · [Before (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10119)

```diff
-         const OE = XE ? zU : 1,
+         const hk = Gk ? iH : 1,
```

#### 643. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10131-L10132` → after: `L10131-L10132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10131-L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10131-L10132) · [Before (L10131-L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10131-L10132)

```diff
-         let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pm.m;
-         const pE = XE ? zU : 1,
+         let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xm.o;
+         const ck = Gk ? iH : 1,
```

#### 644. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10142` → after: `L10142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10142) · [Before (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10142)

```diff
-           waterSecs: uE.pct >= 100 && IE > 1e-6 ? Math.max(0, uE.stored) / IE : null
+           waterSecs: Qk.pct >= 100 && jk > 1e-6 ? Math.max(0, Qk.stored) / jk : null
```

#### 645. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10152` → after: `L10152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10152) · [Before (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10152)

```diff
-       }, dI(DE.Oc));
+       }, sj(Jk.CM));
```

#### 646. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10156` → after: `L10156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10156) · [Before (L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10156)

```diff
-         coolPerS: CE * dI(DE.Oc),
+         coolPerS: Zk * sj(Jk.CM),
```

#### 647. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10184` → after: `L10184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10184) · [Before (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10184)

```diff
-         key: `${kI}${EE}`,
+         key: `${Fj}${kk}`,
```

#### 648. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10198` → after: `L10198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10198) · [Before (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10198)

```diff
-         key: null !== (lE = OE.fix) && void 0 !== lE ? lE : `${kI}rxFix_tooHot`,
+         key: null !== (xk = hk.fix) && void 0 !== xk ? xk : `${Fj}rxFix_tooHot`,
```

#### 649. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10203` → after: `L10203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10203) · [Before (L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10203)

```diff
-         DE = "cryo" === aI(EE).Oc;
+         Jk = "cryo" === kM(kk).CM;
```

#### 650. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10217-L10218` → after: `L10217-L10218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10217-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10217-L10218) · [Before (L10217-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10217-L10218)

```diff
-       if ("noWater" === EE.baf2RxState && "cryo" === cE.Oc) return Oc("noWater" === EE.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
-       const LE = OE.fix === `${kI}rxFix_scramCool` || "idle" === EE.baf2RxState && EE.baf2RxTarget <= 0;
+       if ("noWater" === kk.baf2RxState && "cryo" === Mk.CM) return xM("noWater" === kk.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
+       const nk = hk.fix === `${Fj}rxFix_scramCool` || "idle" === kk.baf2RxState && kk.baf2RxTarget <= 0;
```

#### 651. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10220-L10221` → after: `L10220-L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10220-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10220-L10221) · [Before (L10220-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10220-L10221)

```diff
-       if (LE && EE.baf2RxWaterIn <= 0 && (null !== (mE = EE.baf2RxCryoIn) && void 0 !== mE ? mE : 0) <= 0) return Oc("rxFix_noWater", "warn");
-       const ME = OE.fix === `${kI}rxFix_scramCool` ? ED(EE) : null;
+       if (nk && kk.baf2RxWaterIn <= 0 && (null !== (mk = kk.baf2RxCryoIn) && void 0 !== mk ? mk : 0) <= 0) return xM("rxFix_noWater", "warn");
+       const ek = hk.fix === `${Fj}rxFix_scramCool` ? kJ(kk) : null;
```

#### 652. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10236` → after: `L10236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10236) · [Before (L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10236)

```diff
-         key: null !== (eE = OE.fix) && void 0 !== eE ? eE : `${kI}rxFix_idle`,
+         key: null !== (Xk = hk.fix) && void 0 !== Xk ? Xk : `${Fj}rxFix_idle`,
```

#### 653. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10241-L10242` → after: `L10241-L10242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10241-L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10241-L10242) · [Before (L10241-L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10241-L10242)

```diff
-       if ("cryo" === cE.Oc && AE && cE.needPerS > 0 && cE.usePerS < rI * cE.needPerS) return Oc("noWater" === AE ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
-       const PE = "cryo" === cE.Oc,
+       if ("cryo" === Mk.CM && Uk && Mk.needPerS > 0 && Mk.usePerS < fj * Mk.needPerS) return xM("noWater" === Uk ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
+       const gk = "cryo" === Mk.CM,
```

#### 654. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10247` → after: `L10247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10247) · [Before (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10247)

```diff
-           return Oc(`${PE?"rxCryoShortLine":"rxWaterShortLine"}${1===cE.makersShort?"One":""}${!PE&&EE.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
+           return xM(`${gk?"rxCryoShortLine":"rxWaterShortLine"}${1===Mk.makersShort?"One":""}${!gk&&kk.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
```

#### 655. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10261-L10262` → after: `L10261-L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10261-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10261-L10262) · [Before (L10261-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10261-L10262)

```diff
-         }, "cryo" === OE.Oc ? pm.g : 1, !0);
-         return Math.max(0, pE * dI(OE.Oc) - OE.inPerS)
+         }, "cryo" === hk.CM ? xm.f : 1, !0);
+         return Math.max(0, ck * sj(hk.CM) - hk.inPerS)
```

#### 656. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10264` → after: `L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10264) · [Before (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10264)

```diff
-       if (XE && JE > 0) return Oc("cryo" === cE.Oc ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
+       if (Gk && pk > 0) return xM("cryo" === Mk.CM ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
```

#### 657. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10273` → after: `L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10273) · [Before (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10273)

```diff
-         safe: null !== (yE = TE.hotAbove) && void 0 !== yE ? yE : 100
+         safe: null !== (Ck = qk.hotAbove) && void 0 !== Ck ? Ck : 100
```

#### 658. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10290` → after: `L10290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10290) · [Before (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10290)

```diff
-         return null !== mE && ("running" !== mE || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === EE.rods ? `${rU}rxLimitNoRods` : `${rU}rxLimit_${wU(EE)}`
+         return null !== mk && ("running" !== mk || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === kk.rods ? `${yH}rxLimitNoRods` : `${yH}rxLimit_${tH(kk)}`
```

#### 659. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10295` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10295) · [Before (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10295)

```diff
-       if (HE === `${kI}rxLimit_size`) {
+       if (Pk === `${Fj}rxLimit_size`) {
```

#### 660. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10321` → after: `L10321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10321) · [Before (L10321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10321)

```diff
-         return Oc(EE.canFill ? `rxPlanLeft${mE}` : `rxPlanLeftNoFill${mE}`, "info", {
+         return xM(kk.canFill ? `rxPlanLeft${mk}` : `rxPlanLeftNoFill${mk}`, "info", {
```

#### 661. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10326` → after: `L10326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10326) · [Before (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10326)

```diff
-       const XE = null !== (mE = EE.idle) && void 0 !== mE ? mE : 0;
+       const Gk = null !== (mk = kk.idle) && void 0 !== mk ? mk : 0;
```

#### 662. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10340` → after: `L10340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10340) · [Before (L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10340)

```diff
-           key: 0 === mE ? `${kI}rxWhy_rodAlone` : 1 === mE ? `${kI}rxWhy_rodOne` : `${kI}rxWhy_rod`,
+           key: 0 === mk ? `${Fj}rxWhy_rodAlone` : 1 === mk ? `${Fj}rxWhy_rodOne` : `${Fj}rxWhy_rod`,
```

#### 663. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10348` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10348) · [Before (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10348)

```diff
-         key: `${kI}rxWhy_channel`,
+         key: `${Fj}rxWhy_channel`,
```

#### 664. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10353` → after: `L10353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10353) · [Before (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10353)

```diff
-         key: `${kI}rxWhy_deadChannel`,
+         key: `${Fj}rxWhy_deadChannel`,
```

#### 665. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10356` → after: `L10356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10356) · [Before (L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10356)

```diff
-         key: `${kI}rxWhy_graphite`,
+         key: `${Fj}rxWhy_graphite`,
```

#### 666. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10359` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10359) · [Before (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10359)

```diff
-         key: `${kI}rxWhy_core`,
+         key: `${Fj}rxWhy_core`,
```

#### 667. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10403` → after: `L10403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10403) · [Before (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10403)

```diff
-           lE && OE(`${qc}rxWhy_startFirst`)
+           xk && hk(`${jM}rxWhy_startFirst`)
```

#### 668. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10407` → after: `L10407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10407) · [Before (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10407)

```diff
-           children: pE(`${qc}rxThrottle`)
+           children: ck(`${jM}rxThrottle`)
```

#### 669. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10420` → after: `L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10420) · [Before (L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10420)

```diff
-             "aria-label": pE(`${qc}rxThrottle`),
+             "aria-label": ck(`${jM}rxThrottle`),
```

#### 670. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10435` → after: `L10435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10435) · [Before (L10435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10435)

```diff
-               background: `linear-gradient(90deg, #4cc46a 0 ${CE.amber}%, #ffb020 ${CE.amber}% ${CE.red}%, #ff3b30 ${CE.red}%)`
+               background: `linear-gradient(90deg, #4cc46a 0 ${Zk.amber}%, #ffb020 ${Zk.amber}% ${Zk.red}%, #ff3b30 ${Zk.red}%)`
```

#### 671. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10441` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10441) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10441)

```diff
-               left: `calc(${DE}% + ${8*(1-DE/50)}px)`
+               left: `calc(${Jk}% + ${8*(1-Jk/50)}px)`
```

#### 672. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10446` → after: `L10446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10446) · [Before (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10446)

```diff
-           children: [`${UE}%`, (0, Ip.jsx)("i", {
+           children: [`${Hk}%`, (0, jc.jsx)("i", {
```

#### 673. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10462` → after: `L10462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10462) · [Before (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10462)

```diff
-       } = (0, MO.F)(), uE = Ec(mE, mE.baf2RxTarget), OE = aI(mE).Oc, pE = XE("cryo" === OE ? `${qc}rxRateCryo` : `${qc}rxRateWater`, {
+       } = (0, Xh.F)(), Qk = GM(mk, mk.baf2RxTarget), hk = kM(mk).CM, ck = Gk("cryo" === hk ? `${jM}rxRateCryo` : `${jM}rxRateWater`, {
```

#### 674. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10464` → after: `L10464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10464) · [Before (L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10464)

```diff
-       }), lE = XE(`${qc}rxChain`, {
+       }), xk = Gk(`${jM}rxChain`, {
```

#### 675. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10469` → after: `L10469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10469) · [Before (L10469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10469)

```diff
-       }), UE = null !== uE.coolantSecs ? uE.coolantSecs >= 1 ? XE("cryo" === OE ? `${qc}rxThrottleCryoOut` : `${qc}rxThrottleWaterOut`, {
+       }), Hk = null !== Qk.coolantSecs ? Qk.coolantSecs >= 1 ? Gk("cryo" === hk ? `${jM}rxThrottleCryoOut` : `${jM}rxThrottleWaterOut`, {
```

#### 676. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10471` → after: `L10471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10471) · [Before (L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10471)

```diff
-       }) : XE("cryo" === OE ? `${qc}rxThrottleCryoDry` : `${qc}rxThrottleWaterDry`) : null;
+       }) : Gk("cryo" === hk ? `${jM}rxThrottleCryoDry` : `${jM}rxThrottleWaterDry`) : null;
```

#### 677. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10478` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10478) · [Before (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10478)

```diff
-           children: [" \xb7 ", XE(`${qc}rxChainPellets`, {
+           children: [" \xb7 ", Gk(`${jM}rxChainPellets`, {
```

#### 678. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10507` → after: `L10507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10507) · [Before (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10507)

```diff
-             label: cE ? lE(`${qc}rxOdLeft`, {
+             label: Mk ? xk(`${jM}rxOdLeft`, {
```

#### 679. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10509` → after: `L10509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10509) · [Before (L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10509)

```diff
-             }) : lE(`${qc}rxOverdrive`),
+             }) : xk(`${jM}rxOverdrive`),
```

#### 680. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10513` → after: `L10513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10513) · [Before (L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10513)

```diff
-               LE ? OE(`${qc}rxOverdriveTier`, {
+               nk ? hk(`${jM}rxOverdriveTier`, {
```

#### 681. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10517` → after: `L10517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10517) · [Before (L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10517)

```diff
-           }), CE || mE.startGuard ? (0, Ip.jsx)(Dl.r, {
+           }), Zk || mk.startGuard ? (0, jc.jsx)(Jx.p, {
```

#### 682. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10524` → after: `L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10524) · [Before (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10524)

```diff
-             children: lE(mE.startGuard ? `${qc}rxStarting` : `${qc}rxStart`)
+             children: xk(mk.startGuard ? `${jM}rxStarting` : `${jM}rxStart`)
```

#### 683. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10529` → after: `L10529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10529) · [Before (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10529)

```diff
-             children: (0, Ip.jsx)(Dl.P, {
+             children: (0, jc.jsx)(Jx.S, {
```

#### 684. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10533` → after: `L10533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10533) · [Before (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10533)

```diff
-               children: lE(`${qc}rxScram`)
+               children: xk(`${jM}rxScram`)
```

#### 685. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10540-L10542` → after: `L10540-L10542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10540-L10542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10540-L10542) · [Before (L10540-L10542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10540-L10542)

```diff
-           title: `${qc}rxOdConfirmTitle`,
-           body: `${qc}rxOdConfirmBody`,
-           yes: `${qc}rxOdConfirm`,
+           title: `${jM}rxOdConfirmTitle`,
+           body: `${jM}rxOdConfirmBody`,
+           yes: `${jM}rxOdConfirm`,
```

#### 686. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10549` → after: `L10549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10549) · [Before (L10549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10549)

```diff
-             })), pE(`${qc}rxWhy_overdrive`)
+             })), ck(`${jM}rxWhy_overdrive`)
```

#### 687. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10577` → after: `L10577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10577) · [Before (L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10577)

```diff
-         }), uE ? (0, Ip.jsx)(Dl.j, {
+         }), Qk ? (0, jc.jsx)(Jx.f, {
```

#### 688. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10579` → after: `L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10579) · [Before (L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10579)

```diff
-           children: OE(`${qc}rxKeepSize`)
+           children: hk(`${jM}rxKeepSize`)
```

#### 689. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10583` → after: `L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10583) · [Before (L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10583)

```diff
-             label: OE(`${qc}rxGuide`),
+             label: hk(`${jM}rxGuide`),
```

#### 690. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10589` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10589) · [Before (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10589)

```diff
-             label: OE(`${qc}rxStarter`),
+             label: hk(`${jM}rxStarter`),
```

#### 691. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10619` → after: `L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10619) · [Before (L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10619)

```diff
-           uE("battery" === XE ? `${qc}batWhy_store` : `${qc}rxShellHint`)
+           Qk("battery" === Gk ? `${jM}batWhy_store` : `${jM}rxShellHint`)
```

#### 692. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10623` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10623) · [Before (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10623)

```diff
-           children: 1 === lE ? OE(`${qc}rxBlocksOne`) : OE(`${qc}rxBlocks`, {
+           children: 1 === xk ? hk(`${jM}rxBlocksOne`) : hk(`${jM}rxBlocks`, {
```

#### 693. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10628` → after: `L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10628) · [Before (L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10628)

```diff
-           children: OE("battery" === XE ? `${qc}batPartsDone` : `${qc}rxShellDone`)
+           children: hk("battery" === Gk ? `${jM}batPartsDone` : `${jM}rxShellDone`)
```

#### 694. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10635` → after: `L10635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10635) · [Before (L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10635)

```diff
-             return `rgb(${XE}, ${uE}, ${OE})`
+             return `rgb(${Gk}, ${Qk}, ${hk})`
```

#### 695. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10647` → after: `L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10647) · [Before (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10647)

```diff
-               title: OE(`${qc}rxShopGhost`)
+               title: hk(`${jM}rxShopGhost`)
```

#### 696. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10650` → after: `L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10650) · [Before (L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10650)

```diff
-               children: (0, Ip.jsx)(AO.e, {
+               children: (0, jc.jsx)(gh.b, {
```

#### 697. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10656` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10656) · [Before (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10656)

```diff
-               children: pE ? `${XE} ${UE=(0,vO.h)(OE,mE),UE.replace(/^(Reactor|Battery) (?=\S)/,"")}` : XE
+               children: ck ? `${Gk} ${Hk=(0,Wh.h)(hk,mk),Hk.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Gk
```

#### 698. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10662` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10662) · [Before (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10662)

```diff
-               children: pE ? OE(`${qc}rxShopShort`, {
+               children: ck ? hk(`${jM}rxShopShort`, {
```

#### 699. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10688` → after: `L10688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10688) · [Before (L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10688)

```diff
-       }, [TE, yE, bE] = null !== (mE = null === LE || void 0 === LE ? void 0 : LE.dims) && void 0 !== mE ? mE : [0, 0, 0], HE = CD(null !== (XE = null === LE || void 0 === LE ? void 0 : LE.capacity) && void 0 !== XE ? XE : 0), hE = !0 === (null === PE || void 0 === PE ? void 0 :  … [truncated]
+       }, [qk, Ck, Rk] = null !== (mk = null === nk || void 0 === nk ? void 0 : nk.dims) && void 0 !== mk ? mk : [0, 0, 0], Pk = ZJ(null !== (Gk = null === nk || void 0 === nk ? void 0 : nk.capacity) && void 0 !== Gk ? Gk : 0), Lk = !0 === (null === gk || void 0 === gk ? void 0 :  … [truncated]
```

#### 700. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10690` → after: `L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10690) · [Before (L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10690)

```diff
-       }(SE, jE, null !== (lE = null === PE || void 0 === PE ? void 0 : PE.baf2BatIslandCap) && void 0 !== lE ? lE : 0), BE = null !== (UE = null === PE || void 0 === PE ? void 0 : PE.baf2BatMadePerS) && void 0 !== UE ? UE : 0, fE = null !== (DE = null === PE || void 0 === PE ? vo … [truncated]
+       }(vk, ik, null !== (xk = null === gk || void 0 === gk ? void 0 : gk.baf2BatIslandCap) && void 0 !== xk ? xk : 0), ak = null !== (Hk = null === gk || void 0 === gk ? void 0 : gk.baf2BatMadePerS) && void 0 !== Hk ? Hk : 0, wk = null !== (Jk = null === gk || void 0 === gk ? vo … [truncated]
```

#### 701. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10694-L10698` → after: `L10694-L10698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10694-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10694-L10698) · [Before (L10694-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10694-L10698)

```diff
-         if (hE) "charging" === iE ? (KE = `${Ac}batLine_charging`, gE = {
-           time: qp(IE, (zE - jE) / Math.max(.05, null !== SE && void 0 !== SE ? SE : 0))
-         }, WE = "ok") : "draining" === iE ? (KE = `${Ac}batLine_draining`, gE = {
-           time: qp(IE, jE / Math.max(.05, -(null !== SE && void 0 !== SE ? SE : 0)))
-         }, WE = "warn") : KE = "full" === iE ? `${Ac}batLine_full` : jE <= 0 && fE > 0 ? `${Ac}batLine_empty` : `${Ac}batLine_steady`;
+         if (Lk) "charging" === Sk ? (Ek = `${lM}batLine_charging`, Yk = {
+           time: dc(jk, (Ik - ik) / Math.max(.05, null !== vk && void 0 !== vk ? vk : 0))
+         }, Ok = "ok") : "draining" === Sk ? (Ek = `${lM}batLine_draining`, Yk = {
+           time: dc(jk, ik / Math.max(.05, -(null !== vk && void 0 !== vk ? vk : 0)))
+         }, Ok = "warn") : Ek = "full" === Sk ? `${lM}batLine_full` : ik <= 0 && wk > 0 ? `${lM}batLine_empty` : `${lM}batLine_steady`;
```

#### 702. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10712` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10712) · [Before (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10712)

```diff
-             count: String(null !== (xE = EE.params.count) && void 0 !== xE ? xE : 0)
+             count: String(null !== (Kk = kk.params.count) && void 0 !== Kk ? Kk : 0)
```

#### 703. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10715` → after: `L10715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10715) · [Before (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10715)

```diff
-       else KE = `${Ac}batLine_steady`;
+       else Ek = `${lM}batLine_steady`;
```

#### 704. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10732` → after: `L10732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10732) · [Before (L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10732)

```diff
-                 children: (0, Ip.jsx)(AO.e, {
+                 children: (0, jc.jsx)(gh.b, {
```

#### 705. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10739` → after: `L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10739) · [Before (L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10739)

```diff
-                   children: IE(`${Ac}batTitle`)
+                   children: jk(`${lM}batTitle`)
```

#### 706. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10745` → after: `L10745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10745) · [Before (L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10745)

```diff
-                   children: [TE, "\xd7", yE, "\xd7", bE, " \xb7 ", IE(hE ? `${Ac}batState_${iE}` : `${Ac}rxSubPlanShort`)]
+                   children: [qk, "\xd7", Ck, "\xd7", Rk, " \xb7 ", jk(Lk ? `${lM}batState_${Sk}` : `${lM}rxSubPlanShort`)]
```

#### 707. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10752` → after: `L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10752) · [Before (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10752)

```diff
-                 cap: hE ? HE : void 0,
+                 cap: Lk ? Pk : void 0,
```

#### 708. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10759` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10759) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10759)

```diff
-               }), (0, Ip.jsx)(Dl.l, {
+               }), (0, jc.jsx)(Jx.g, {
```

#### 709. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10771-L10774` → after: `L10771-L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10771-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10771-L10774) · [Before (L10771-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10771-L10774)

```diff
-                 label: IE(`${Ac}batMade`),
-                 number: hE ? `\u26a1 ${CD(BE)}/s` : "\u2014",
-                 note: IE(`${Ac}batMadeNote`),
-                 share: hE ? BE / NE : void 0,
+                 label: jk(`${lM}batMade`),
+                 number: Lk ? `\u26a1 ${ZJ(ak)}/s` : "\u2014",
+                 note: jk(`${lM}batMadeNote`),
+                 share: Lk ? ak / bk : void 0,
```

#### 710. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10776` → after: `L10776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10776) · [Before (L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10776)

```diff
-                   AE(`${Ac}batWhy_made`)
+                   Uk(`${lM}batWhy_made`)
```

#### 711. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10785` → after: `L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10785) · [Before (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10785)

```diff
-                   AE(`${Ac}batWhy_store`)
+                   Uk(`${lM}batWhy_store`)
```

#### 712. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10790` → after: `L10790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10790) · [Before (L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10790)

```diff
-                     upTo: hE ? QE : 0,
+                     upTo: Lk ? Tk : 0,
```

#### 713. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10802` → after: `L10802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10802) · [Before (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10802)

```diff
-                     children: hE ? IE(`${Ac}batStoredOf`, {
+                     children: Lk ? jk(`${lM}batStoredOf`, {
```

#### 714. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10805` → after: `L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10805) · [Before (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10805)

```diff
-                     }) : IE(`${Ac}batWillHold`, {
+                     }) : jk(`${lM}batWillHold`, {
```

#### 715. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10809` → after: `L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10809) · [Before (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10809)

```diff
-                     children: IE(`${Ac}batAdds`, {
+                     children: jk(`${lM}batAdds`, {
```

#### 716. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10813` → after: `L10813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10813) · [Before (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10813)

```diff
-                     children: IE(`${Ac}batBreakNote`, {
+                     children: jk(`${lM}batBreakNote`, {
```

#### 717. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10824-L10827` → after: `L10824-L10827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10824-L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10824-L10827) · [Before (L10824-L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10824-L10827)

```diff
-                 label: IE(`${Ac}batUsed`),
-                 number: hE ? `\u26a1 ${CD(fE)}/s` : "\u2014",
-                 note: IE(`${Ac}batUsedNote`),
-                 share: hE ? fE / NE : void 0,
+                 label: jk(`${lM}batUsed`),
+                 number: Lk ? `\u26a1 ${ZJ(wk)}/s` : "\u2014",
+                 note: jk(`${lM}batUsedNote`),
+                 share: Lk ? wk / bk : void 0,
```

#### 718. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10829` → after: `L10829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10829) · [Before (L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10829)

```diff
-                   AE(`${Ac}batWhy_used`)
+                   Uk(`${lM}batWhy_used`)
```

#### 719. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10838` → after: `L10838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10838) · [Before (L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10838)

```diff
-               children: IE(`${Ac}rxNotYours`)
+               children: jk(`${lM}rxNotYours`)
```

#### 720. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10853` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10853) · [Before (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10853)

```diff
-                   label: IE(`${Ac}rxGuide`),
+                   label: jk(`${lM}rxGuide`),
```

#### 721. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10857` → after: `L10857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10857) · [Before (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10857)

```diff
-                 }), PE.baf2BatCanFill && (0, Ip.jsx)(Dl.o, {
+                 }), gk.baf2BatCanFill && (0, jc.jsx)(Jx.k, {
```

#### 722. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10864` → after: `L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10864) · [Before (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10864)

```diff
-                   children: IE(`${Ac}rxFill`)
+                   children: jk(`${lM}rxFill`)
```

#### 723. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10899` → after: `L10899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10899) · [Before (L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10899)

```diff
-           const mE = null !== (ME = XE[(cE * IE + eE) * qE + EE]) && void 0 !== ME ? ME : KU,
+           const mk = null !== (ek = Gk[(Mk * jk + Xk) * dk + kk]) && void 0 !== ek ? ek : wH,
```

#### 724. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10907` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10907) · [Before (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10907)

```diff
-           }, `${EE},${eE}`) : (0, Ip.jsx)("rect", {
+           }, `${kk},${Xk}`) : (0, jc.jsx)("rect", {
```

#### 725. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10913` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10913) · [Before (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10913)

```diff
-             opacity: OE && !lE ? .5 + .5 * pE : 1,
+             opacity: hk && !xk ? .5 + .5 * ck : 1,
```

#### 726. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10919` → after: `L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10919) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10919)

```diff
-           }, `${EE},${eE}`))
+           }, `${kk},${Xk}`))
```

#### 727. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10927` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10927) · [Before (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10927)

```diff
-           viewBox: `0 0 ${Math.max(1,qE)} ${Math.max(1,IE)}`,
+           viewBox: `0 0 ${Math.max(1,dk)} ${Math.max(1,jk)}`,
```

#### 728. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10930` → after: `L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10930) · [Before (L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10930)

```diff
-           "aria-label": DE(`${oc}rxWhy_core`),
+           "aria-label": Jk(`${qM}rxWhy_core`),
```

#### 729. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10932` → after: `L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10932) · [Before (L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10932)

```diff
-             UE(`${oc}rxWhy_core`, {})
+             Hk(`${qM}rxWhy_core`, {})
```

#### 730. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10939` → after: `L10939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10939) · [Before (L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10939)

```diff
-             "aria-label": DE(`${oc}rxLayerDown`),
+             "aria-label": Jk(`${qM}rxLayerDown`),
```

#### 731. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10948` → after: `L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10948) · [Before (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10948)

```diff
-               children: DE(`${oc}rxLayer`, {
+               children: Jk(`${qM}rxLayer`, {
```

#### 732. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10954` → after: `L10954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10954) · [Before (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10954)

```diff
-               children: DE(`${oc}rxLayerShort`, {
+               children: Jk(`${qM}rxLayerShort`, {
```

#### 733. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10961` → after: `L10961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10961) · [Before (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10961)

```diff
-             "aria-label": DE(`${oc}rxLayerUp`),
+             "aria-label": Jk(`${qM}rxLayerUp`),
```

#### 734. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10996-L10998` → after: `L10996-L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L10996-L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10996-L10998) · [Before (L10996-L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10996-L10998)

```diff
-           ["fuel", `${bc}rxBarRods`, mE.fuelHeat],
-           ["cooling", `${bc}rxBarCooling`, mE.cooling],
-           ["size", `${bc}rxBarSize`, mE.size]
+           ["fuel", `${PM}rxBarRods`, mk.fuelHeat],
+           ["cooling", `${PM}rxBarCooling`, mk.cooling],
+           ["size", `${PM}rxBarSize`, mk.size]
```

#### 735. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11004` → after: `L11004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11004) · [Before (L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11004)

```diff
-           uE(`${bc}rxWhy_bars`)
+           Qk(`${PM}rxWhy_bars`)
```

#### 736. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11008` → after: `L11008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11008) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11008)

```diff
-           children: XE(`${bc}rxMost`, {
+           children: Gk(`${PM}rxMost`, {
```

#### 737. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11052` → after: `L11052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11052) · [Before (L11052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11052)

```diff
-       const ME = null !== (mE = XE.plan) && void 0 !== mE ? mE : tU(CE),
+       const ek = null !== (mk = Gk.plan) && void 0 !== mk ? mk : sH(Zk),
```

#### 738. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11062` → after: `L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11062) · [Before (L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11062)

```diff
-         className: CO()("Baf2RxCore", null !== AE && void 0 !== AE ? AE : "plan"),
+         className: jh()("Baf2RxCore", null !== Uk && void 0 !== Uk ? Uk : "plan"),
```

#### 739. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11077` → after: `L11077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11077) · [Before (L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11077)

```diff
-               DE(`${bc}rxWhy_heat`)
+               Jk(`${PM}rxWhy_heat`)
```

#### 740. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11081` → after: `L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11081) · [Before (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11081)

```diff
-                 children: qE(`${bc}rxHeatPct`, {
+                 children: dk(`${PM}rxHeatPct`, {
```

#### 741. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11086` → after: `L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11086) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11086)

```diff
-                 children: qE(`${bc}rxBand_${AE}`)
+                 children: dk(`${PM}rxBand_${Uk}`)
```

#### 742. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11089` → after: `L11089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11089) · [Before (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11089)

```diff
-               children: qE(`${bc}rxHeat`)
+               children: dk(`${PM}rxHeat`)
```

#### 743. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11097` → after: `L11097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11097) · [Before (L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11097)

```diff
-               children: [qE(`${bc}rxDamageLine`, {
+               children: [dk(`${PM}rxDamageLine`, {
```

#### 744. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11099` → after: `L11099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11099) · [Before (L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11099)

```diff
-               }), " \xb7 ", qE(`${bc}rxDamage_${TE}`), (0, Ip.jsx)("i", {
+               }), " \xb7 ", dk(`${PM}rxDamage_${qk}`), (0, jc.jsx)("i", {
```

#### 745. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11102` → after: `L11102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11102) · [Before (L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11102)

```diff
-                     width: `${Math.min(100,JE)}%`
+                     width: `${Math.min(100,pk)}%`
```

#### 746. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11115` → after: `L11115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11115) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11115)

```diff
-               DE(`${bc}rxWhy_heat`)
+               Jk(`${PM}rxWhy_heat`)
```

#### 747. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11126` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11126) · [Before (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11126)

```diff
-             DE(`${bc}rxWhy_perPellet`)
+             Jk(`${PM}rxWhy_perPellet`)
```

#### 748. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11128` → after: `L11128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11128) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11128)

```diff
-           children: qE(`${bc}rxPerPellet`, {
+           children: dk(`${PM}rxPerPellet`, {
```

#### 749. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11138` → after: `L11138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11138) · [Before (L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11138)

```diff
-         note: mE(`${bc}rxUpTo`, {
+         note: mk(`${PM}rxUpTo`, {
```

#### 750. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11143` → after: `L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11143) · [Before (L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11143)

```diff
-       const [uE, OE] = EE.baf2RxStore, pE = OE > 0 ? uE / OE : 0, lE = String(Math.floor(100 * pE)), UE = null !== (XE = EE.baf2RxStoreNetPerS) && void 0 !== XE ? XE : 0, DE = function(EE) {
+       const [Qk, hk] = kk.baf2RxStore, ck = hk > 0 ? Qk / hk : 0, xk = String(Math.floor(100 * ck)), Hk = null !== (Gk = kk.baf2RxStoreNetPerS) && void 0 !== Gk ? Gk : 0, Jk = function(kk) {
```

#### 751. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11145-L11146` → after: `L11145-L11146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11145-L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11145-L11146) · [Before (L11145-L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11145-L11146)

```diff
-         const [uE, OE] = null !== (mE = EE.baf2RxStore) && void 0 !== mE ? mE : [0, 0], pE = null !== (XE = EE.baf2RxStoreNetPerS) && void 0 !== XE ? XE : 0;
-         return OE > 0 && uE >= OE - 1 ? "running" === EE.baf2RxState ? `${kI}rxStoreFull` : `${kI}rxStoreFullOnly` : pE > .05 ? `${kI}rxStoreLine` : pE < -.05 ? "running" === EE.baf2RxState ? `${kI}rxStoreUsesMore` : `${kI}rxStoreDraining` : `${kI}rxStorePct`
+         const [Qk, hk] = null !== (mk = kk.baf2RxStore) && void 0 !== mk ? mk : [0, 0], ck = null !== (Gk = kk.baf2RxStoreNetPerS) && void 0 !== Gk ? Gk : 0;
+         return hk > 0 && Qk >= hk - 1 ? "running" === kk.baf2RxState ? `${Fj}rxStoreFull` : `${Fj}rxStoreFullOnly` : ck > .05 ? `${Fj}rxStoreLine` : ck < -.05 ? "running" === kk.baf2RxState ? `${Fj}rxStoreUsesMore` : `${Fj}rxStoreDraining` : `${Fj}rxStorePct`
```

#### 752. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11149` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11149) · [Before (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11149)

```diff
-         note: mE(DE, DE === `${bc}rxStoreLine` ? {
+         note: mk(Jk, Jk === `${PM}rxStoreLine` ? {
```

#### 753. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11171` → after: `L11171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11171) · [Before (L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11171)

```diff
-           OE = "cryo" === uE.Oc,
+           hk = "cryo" === Qk.CM,
```

#### 754. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11177` → after: `L11177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R11177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11177) · [Before (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11177)

```diff
-           lE = uE.makersShort > 0 ? mE(OE ? `${bc}rxCryoAddMixer${XE?"":"s"}` : `${bc}rxWaterAddCondenser${XE?"":"s"}${pE}`, {
+           xk = Qk.makersShort > 0 ? mk(hk ? `${PM}rxCryoAddMixer${Gk?"":"s"}` : `${PM}rxWaterAddCondenser${Gk?"":"s"}${ck}`, {
```
