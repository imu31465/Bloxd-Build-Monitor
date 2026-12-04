# Changed — Bundle Modifications Report (Part 015 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `15 / 175` (**374** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (2877 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 2156. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23258` → after: `L23258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23258) · [Before (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23258)

```diff
-                                   return "" === WI ? `${sI[1]} ${AB(RI)}` : `${sI[1]} ${AB(RI)} ${WI}`
+                                   return "" === fs ? `${xs[1]} ${Ya(ds)}` : `${xs[1]} ${Ya(ds)} ${fs}`
```

#### 2157. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23262-L23263` → after: `L23262-L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23262-L23263) · [Before (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23262-L23263)

```diff
-                                 pI = `${XI.line.slice(0,SI.start)}${yT(xI,SI.quote)}${XI.line.slice(SI.end)}`,
-                                 vI = `Change your ${/\bwelcome\b/i.test(XI.text)?`welcome message ("${lB(XI.text)}")`:`"${lB(XI.text)}" message in ${QO(XI.where)}`} so it also says "${bI}".`,
+                                 Ss = `${Fs.line.slice(0,es.start)}${dB(gs,es.quote)}${Fs.line.slice(es.end)}`,
+                                 bs = `Change your ${/\bwelcome\b/i.test(Fs.text)?`welcome message ("${Ga(Fs.text)}")`:`"${Ga(Fs.text)}" message in ${YX(Fs.where)}`} so it also says "${us}".`,
```

#### 2158. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23272` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23272) · [Before (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23272)

```diff
-                                 newCode: [`${HI}${pI}`],
+                                 newCode: [`${Rs}${Ss}`],
```

#### 2159. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23280` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23280) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23280)

```diff
-                                 null !== RI && null !== WI && (II[dI] = `${RI[0]}${WI[1]}${vI}`)
+                                 null !== ds && null !== fs && (ss[Hs] = `${ds[0]}${fs[1]}${bs}`)
```

#### 2160. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23298` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23298) · [Before (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23298)

```diff
-                               const [, QI, TI, eI, gI, MI] = WI, OI = (null !== (sI = RI.messages) && void 0 !== sI ? sI : []).find((II => eB(II.text) === eB(gI)));
+                               const [, Bs, Gs, Ys, Xs, rs] = fs, Es = (null !== (xs = ds.messages) && void 0 !== xs ? xs : []).find((ss => xa(ss.text) === xa(Xs)));
```

#### 2161. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23303` → after: `L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23303) · [Before (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23303)

```diff
-                                 to: `${QI}${TI}hange your "${gI}" message in ${QO(OI.where)} so it also says "${eI}"${MI}`,
+                                 to: `${Bs}${Gs}hange your "${Xs}" message in ${YX(Es.where)} so it also says "${Ys}"${rs}`,
```

#### 2162. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23309` → after: `L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23309) · [Before (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23309)

```diff
-                               EB = new RegExp(`\\b(?:the|your)\\s+(${[...XB,...wB].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                               wa = new RegExp(`\\b(?:the|your)\\s+(${[...Na,...Ka].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2163. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23338` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23338) · [Before (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23338)

```diff
-                               const WI = null !== (sI = null === RI || void 0 === RI ? void 0 : RI.messageOrders) && void 0 !== sI ? sI : [];
+                               const fs = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.messageOrders) && void 0 !== xs ? xs : [];
```

#### 2164. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23406` → after: `L23406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23406) · [Before (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23406)

```diff
-                               return `(?:\\b${II}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${II}s?\\b)`
+                               return `(?:\\b${ss}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ss}s?\\b)`
```

#### 2165. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23428` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23428) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23428)

```diff
-                                 for (const RI of (0, tT.e)(II[QI], sI, WI)) {
+                                 for (const ds of (0, QJ.g)(ss[Bs], xs, fs)) {
```

#### 2166. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23451-L23453` → after: `L23451-L23453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23451-L23453) · [Before (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23451-L23453)

```diff
-                                 eI = `[\\w'\u2019-]+${TI}`,
-                                 gI = `(?:['\u2019]s)?${TI}(?:${eI}){0,${jB}}?`,
-                                 MI = new RegExp(`(?:^|[^\\w-])${WI}(?![\\w-])${gI}${QI}|${QI}${gI}(?:${eI})?${WI}(?![\\w-])`, "i");
+                                 Ys = `[\\w'\u2019-]+${Gs}`,
+                                 Xs = `(?:['\u2019]s)?${Gs}(?:${Ys}){0,${Sa}}?`,
+                                 rs = new RegExp(`(?:^|[^\\w-])${fs}(?![\\w-])${Xs}${Bs}|${Bs}${Xs}(?:${Ys})?${fs}(?![\\w-])`, "i");
```

#### 2167. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23458-L23459` → after: `L23458-L23459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23458-L23459) · [Before (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23458-L23459)

```diff
-                               const sI = new RegExp(`\\b(${RI})\\s+\\d+`, "i").exec(II);
-                               return null === sI ? RI : sI[1]
+                               const xs = new RegExp(`\\b(${ds})\\s+\\d+`, "i").exec(ss);
+                               return null === xs ? ds : xs[1]
```

#### 2168. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23464` → after: `L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23464) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23464)

```diff
-                               return (null !== (RI = null === II || void 0 === II ? void 0 : II.ordinals) && void 0 !== RI ? RI : []).filter((II => /^[a-z]{3,20}$/.test(II.thing)))
+                               return (null !== (ds = null === ss || void 0 === ss ? void 0 : ss.ordinals) && void 0 !== ds ? ds : []).filter((ss => /^[a-z]{3,20}$/.test(ss.thing)))
```

#### 2169. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23482` → after: `L23482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23482) · [Before (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23482)

```diff
-                                 const RI = `${MI.unit}\n${MI.n}`;
+                                 const ds = `${rs.unit}\n${rs.n}`;
```

#### 2170. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23485-L23487` → after: `L23485-L23487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23485-L23487) · [Before (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23485-L23487)

```diff
-                                   OI = new RegExp(`(?:^|[^\\w-])${rB}\\s+(?:the|your)\\s+${KB}$`, "i"),
-                                   lI = new RegExp(`${WI}(?![\\w-])`, "gi"),
-                                   AI = "final" === MI.thing ? ` (${mB(II,MI.unit)} ${MI.n})` : ` ${"round"===MI.unit?"in":"on"} ${mB(II,MI.unit)} ${MI.n}`,
+                                   Es = new RegExp(`(?:^|[^\\w-])${ea}\\s+(?:the|your)\\s+${ga}$`, "i"),
+                                   qs = new RegExp(`${fs}(?![\\w-])`, "gi"),
+                                   Ns = "final" === rs.thing ? ` (${Ta(ss,rs.unit)} ${rs.n})` : ` ${"round"===rs.unit?"in":"on"} ${Ta(ss,rs.unit)} ${rs.n}`,
```

#### 2171. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23489-L23490` → after: `L23489-L23490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23489-L23490) · [Before (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23489-L23490)

```diff
-                                   zI = new RegExp(`(?:^|[^\\d.,])${MI.n}(?!\\d|[.,]\\d)`),
-                                   JI = CB(QI, TI, lI, (0, tT.k)("\\w-"));
+                                   ws = new RegExp(`(?:^|[^\\d.,])${rs.n}(?!\\d|[.,]\\d)`),
+                                   Ls = Ha(Bs, Gs, qs, (0, QJ.j)("\\w-"));
```

#### 2172. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23497` → after: `L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23497) · [Before (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23497)

```diff
-                                 sI.has(qI) || !OI.test(EI.slice(0, XI)) || /^(?:['\u2019]s\b|-)/.test(EI.slice(kI)) || zI.test(EI.slice(bI, xI)) || cI.test(EI.slice(kI, xI)) || !dB.test(EI.slice(kI)) || (QI[qI] = `${EI.slice(0,kI)}${AI}${EI.slice(kI)}`, eI.push({
+                                 xs.has(Vs) || !Es.test(Os.slice(0, Fs)) || /^(?:['\u2019]s\b|-)/.test(Os.slice(ps)) || ws.test(Os.slice(us, gs)) || Ks.test(Os.slice(ps, gs)) || !Ra.test(Os.slice(ps)) || (Bs[Vs] = `${Os.slice(0,ps)}${Ns}${Os.slice(ps)}`, Ys.push({
```

#### 2173. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23499` → after: `L23499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23499) · [Before (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23499)

```diff
-                                   text: `${EI.slice(XI,kI)}${AI}`
+                                   text: `${Os.slice(Fs,ps)}${Ns}`
```

#### 2174. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23503` → after: `L23503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23503) · [Before (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23503)

```diff
-                                 markdown: 0 === eI.length ? II : QI.join("\n"),
+                                 markdown: 0 === Ys.length ? ss : Bs.join("\n"),
```

#### 2175. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23542` → after: `L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23542) · [Before (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23542)

```diff
-                                 sections: II.sections.map(((II, RI) => lI[RI + 1] === II.markdown ? II : {
+                                 sections: ss.sections.map(((ss, ds) => qs[ds + 1] === ss.markdown ? ss : {
```

#### 2176. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23552` → after: `L23552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23552) · [Before (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23552)

```diff
-                                 QI = null !== (sI = null === II || void 0 === II ? void 0 : II.ordinals) && void 0 !== sI ? sI : [],
+                                 Bs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.ordinals) && void 0 !== xs ? xs : [],
```

#### 2177. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23558` → after: `L23558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23558) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23558)

```diff
-                                   return `${RI}\n${sI}`
+                                   return `${ds}\n${xs}`
```

#### 2178. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23572` → after: `L23572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23572) · [Before (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23572)

```diff
-                                 })).filter((II => "final" !== II)), lI = OI.includes("boss") ? "boss" : null !== (eI = OI[0]) && void 0 !== eI ? eI : null;
+                                 })).filter((ss => "final" !== ss)), qs = Es.includes("boss") ? "boss" : null !== (Ys = Es[0]) && void 0 !== Ys ? Ys : null;
```

#### 2179. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23581` → after: `L23581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23581) · [Before (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23581)

```diff
-                                   const sI = MI ? `${RI("your last")} ${II}, ${RI("with the")} ${lI}` : `${RI("your")} ${lI} ${II}`;
+                                   const xs = rs ? `${ds("your last")} ${ss}, ${ds("with the")} ${qs}` : `${ds("your")} ${qs} ${ss}`;
```

#### 2180. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23587-L23588` → after: `L23587-L23588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23587-L23588) · [Before (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23587-L23588)

```diff
-                                   paren: `${RI("your last")} ${II}`,
-                                   inline: `${RI("your last")} ${II}`
+                                   paren: `${ds("your last")} ${ss}`,
+                                   inline: `${ds("your last")} ${ss}`
```

#### 2181. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23596-L23597` → after: `L23596-L23597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23596-L23597) · [Before (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23596-L23597)

```diff
-                               return 0 === RI.size ? [...II] : II.map((II => "string" !== typeof II ? II : II.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((II, WI, QI, TI) => {
-                                 const eI = `${WI.toLowerCase()}\n${QI}`,
+                               return 0 === ds.size ? [...ss] : ss.map((ss => "string" !== typeof ss ? ss : ss.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ss, fs, Bs, Gs) => {
+                                 const Ys = `${fs.toLowerCase()}\n${Bs}`,
```

#### 2182. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23599` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23599) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23599)

```diff
-                                 return void 0 === gI || sI.has(eI) || null !== TI && void 0 !== TI && TI.includes("\u2192") ? II : (sI.add(eI), void 0 === TI ? `${WI} ${QI} (${gI.paren})` : `${WI} ${QI}, ${gI.inline}${TI}`)
+                                 return void 0 === Xs || xs.has(Ys) || null !== Gs && void 0 !== Gs && Gs.includes("\u2192") ? ss : (xs.add(Ys), void 0 === Gs ? `${fs} ${Bs} (${Xs.paren})` : `${fs} ${Bs}, ${Xs.inline}${Gs}`)
```

#### 2183. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23634` → after: `L23634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23634) · [Before (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23634)

```diff
-                                 keep: (0, tT.g)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                                 keep: (0, QJ.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2184. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23695` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23695) · [Before (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23695)

```diff
-                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${sI}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${sI}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(II.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${xs}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${xs}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ss.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2185. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23700` → after: `L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23700) · [Before (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23700)

```diff
-                               return new RegExp(`(?:^|\\W)${UT(RI)}(?![\\w])`).test(II)
+                               return new RegExp(`(?:^|\\W)${nJ(ds)}(?![\\w])`).test(ss)
```

#### 2186. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23736` → after: `L23736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23736) · [Before (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23736)

```diff
-                                 } = OI[0], cI = lI.split(".").pop(), zI = /(?:ms|millis?)$/i.test(cI) || /\*\s*1000$/.test(AI) ? ID(/ms$/i.test(cI) ? cI : `${cI}_MS`, AI.trim()) : null, JI = null === zI ? null : /^[\d.]+/.exec(zI)[0];
+                                 } = Es[0], Ks = qs.split(".").pop(), ws = /(?:ms|millis?)$/i.test(Ks) || /\*\s*1000$/.test(Ns) ? tA(/ms$/i.test(Ks) ? Ks : `${Ks}_MS`, Ns.trim()) : null, Ls = null === ws ? null : /^[\d.]+/.exec(ws)[0];
```

#### 2187. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23747` → after: `L23747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23747) · [Before (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23747)

```diff
-                                     return `${II} (\`${lI}${TI?"":` = ${AI.trim()}${null===zI?"":` // ${zI}`}`}\`)`
+                                     return `${ss} (\`${qs}${Gs?"":` = ${Ns.trim()}${null===ws?"":` // ${ws}`}`}\`)`
```

#### 2188. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23758` → after: `L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23758) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23758)

```diff
-                                 const WI = null !== (sI = II.calls) && void 0 !== sI ? sI : null;
+                                 const fs = null !== (xs = ss.calls) && void 0 !== xs ? xs : null;
```

#### 2189. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23830` → after: `L23830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23830) · [Before (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23830)

```diff
-                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${II}\\b(?!\\s*-)`, "i"),
+                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ss}\\b(?!\\s*-)`, "i"),
```

#### 2190. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23840` → after: `L23840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23840) · [Before (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23840)

```diff
-                                     return [/^[A-Z]/.test(WI) ? `${OI[0].toUpperCase()}${OI.slice(1)}` : OI, ...QI, TI].join(" ")
+                                     return [/^[A-Z]/.test(fs) ? `${Es[0].toUpperCase()}${Es.slice(1)}` : Es, ...Bs, Gs].join(" ")
```

#### 2191. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23862` → after: `L23862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23862) · [Before (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23862)

```diff
-                                   return [`\`${RI}\``, `${RI}:`, `"${RI}"`, `${RI} event`]
+                                   return [`\`${ds}\``, `${ds}:`, `"${ds}"`, `${ds} event`]
```

#### 2192. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23870` → after: `L23870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23870) · [Before (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23870)

```diff
-                                 rewrite: II => `${II} (logged as \`${eI}\`)`
+                                 rewrite: ss => `${ss} (logged as \`${Ys}\`)`
```

#### 2193. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23878` → after: `L23878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23878) · [Before (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23878)

```diff
-                                 rewrite: II => `${II} (logged as \`${gI}\`)`
+                                 rewrite: ss => `${ss} (logged as \`${Xs}\`)`
```

#### 2194. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23898` → after: `L23898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23898) · [Before (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23898)

```diff
-                                     return RI.includes(WI) ? `${sI} (logged as \`${II}: ${WI}\`)` : null
+                                     return ds.includes(fs) ? `${xs} (logged as \`${ss}: ${fs}\`)` : null
```

#### 2195. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23907` → after: `L23907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23907) · [Before (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23907)

```diff
-                               for (const WI of (0, tT.e)(II, new RegExp(RI.phrase.source, "gi"), RI.keep)) {
+                               for (const fs of (0, QJ.g)(ss, new RegExp(ds.phrase.source, "gi"), ds.keep)) {
```

#### 2196. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23916` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23916) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23916)

```diff
-                                 if (null !== gI && gI !== WI[0]) return `${II.slice(0,QI)}${gI}${II.slice(TI)}`
+                                 if (null !== Xs && Xs !== fs[0]) return `${ss.slice(0,Bs)}${Xs}${ss.slice(Gs)}`
```

#### 2197. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23967-L23971` → after: `L23967-L23971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L23967-L23971) · [Before (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L23967-L23971)

```diff
-                               Mt = new RegExp(String.raw`(${gt})\s*,\s*(${gt})\s*,\s*(${gt})(?![\w.])`, "g"),
-                               Ot = (0, tT.k)("\\w."),
-                               lt = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${gt}|x)(\s*,\s*)(${gt}|y)(\s*,\s*)(${gt}|z)(\s*\]?\s*\))`, "g"),
-                               At = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${gt}|x)(\s*,\s*)(${gt}|y)(\s*,\s*)(${gt}|z)(\s*\]?\s*,)`, "g"),
-                               ct = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${gt})\s*,\s*(${gt})\s*,\s*(${gt})\s*\]`),
+                               Jl = new RegExp(String.raw`(${fl})\s*,\s*(${fl})\s*,\s*(${fl})(?![\w.])`, "g"),
+                               Bl = (0, QJ.j)("\\w."),
+                               Gl = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${fl}|x)(\s*,\s*)(${fl}|y)(\s*,\s*)(${fl}|z)(\s*\]?\s*\))`, "g"),
+                               Yl = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${fl}|x)(\s*,\s*)(${fl}|y)(\s*,\s*)(${fl}|z)(\s*\]?\s*,)`, "g"),
+                               Xl = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${fl})\s*,\s*(${fl})\s*,\s*(${fl})\s*\]`),
```

#### 2198. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24003` → after: `L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24003) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24003)

```diff
-                                     const TI = null !== (QI = sI.get(II)) && void 0 !== QI ? QI : new Map;
+                                     const Gs = null !== (Bs = xs.get(ss)) && void 0 !== Bs ? Bs : new Map;
```

#### 2199. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24018` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24018) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24018)

```diff
-                                   for (const TI of [...II.callbacks, ...null !== (sI = II.functions) && void 0 !== sI ? sI : []]) {
+                                   for (const Gs of [...ss.callbacks, ...null !== (xs = ss.functions) && void 0 !== xs ? xs : []]) {
```

#### 2200. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24041` → after: `L24041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24041) · [Before (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24041)

```diff
-                                     of [...null !== (WI = II.messages) && void 0 !== WI ? WI : [], ...null !== (QI = II.calls) && void 0 !== QI ? QI : []]) {
+                                     of [...null !== (fs = ss.messages) && void 0 !== fs ? fs : [], ...null !== (Bs = ss.calls) && void 0 !== Bs ? Bs : []]) {
```

#### 2201. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24050` → after: `L24050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24050) · [Before (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24050)

```diff
-                                     text: `${TI.name} = ${TI.value}`,
+                                     text: `${Gs.name} = ${Gs.value}`,
```

#### 2202. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24060` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24060) · [Before (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24060)

```diff
-                                 for (const WI of (0, tT.e)(QI, Mt, Ot)) RI.add(Ht([WI[1], WI[2], WI[3]]));
+                                 for (const fs of (0, QJ.g)(Bs, Jl, Bl)) ds.add(Ol([fs[1], fs[2], fs[3]]));
```

#### 2203. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24066` → after: `L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24066) · [Before (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24066)

```diff
-                                     test: `${null!==eI&&void 0!==eI?eI:""} ${QI.slice(0,II.index)}`,
+                                     test: `${null!==Ys&&void 0!==Ys?Ys:""} ${Bs.slice(0,ss.index)}`,
```

#### 2204. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24070` → after: `L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24070) · [Before (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24070)

```diff
-                                     test: `${null!==eI&&void 0!==eI?eI:""} ${sI[1]}`,
+                                     test: `${null!==Ys&&void 0!==Ys?Ys:""} ${xs[1]}`,
```

#### 2205. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24076` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24076) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24076)

```diff
-                                 WI(OI ? St(MI.test, !1) : null !== lI && void 0 !== lI ? lI : St(TI, !1), MI.position, TI)
+                                 fs(Es ? il(rs.test, !1) : null !== qs && void 0 !== qs ? qs : il(Gs, !1), rs.position, Gs)
```

#### 2206. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24094-L24096` → after: `L24094-L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24094-L24096) · [Before (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24094-L24096)

```diff
-                                     if (null === II || "" === II[1] || !new RegExp(`^${gt}$`).test(eI)) continue;
-                                     const gI = null !== (WI = RI.get(II[1])) && void 0 !== WI ? WI : {};
-                                     gI[II[2].toLowerCase()] = eI, RI.set(II[1], gI), sI.set(II[1], [...null !== (QI = sI.get(II[1])) && void 0 !== QI ? QI : [], TI])
+                                     if (null === ss || "" === ss[1] || !new RegExp(`^${fl}$`).test(Ys)) continue;
+                                     const Xs = null !== (fs = ds.get(ss[1])) && void 0 !== fs ? fs : {};
+                                     Xs[ss[2].toLowerCase()] = Ys, ds.set(ss[1], Xs), xs.set(ss[1], [...null !== (Bs = xs.get(ss[1])) && void 0 !== Bs ? Bs : [], Gs])
```

#### 2207. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24129-L24131` → after: `L24129-L24131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24129-L24131) · [Before (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24129-L24131)

```diff
-                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${II}\b|\{[^}]*\b${II}\b|${II}\b)|\(([^()]*\b)?${II}\b[^()]*\)\s*=>`).test(RI)) return !0;
-                               const MI = new Set(null !== (QI = sI.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== QI ? QI : []),
-                                 OI = [...null !== (TI = WI.messages) && void 0 !== TI ? TI : [], ...null !== (eI = WI.calls) && void 0 !== eI ? eI : []].flatMap((II => {
+                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ss}\b|\{[^}]*\b${ss}\b|${ss}\b)|\(([^()]*\b)?${ss}\b[^()]*\)\s*=>`).test(ds)) return !0;
+                               const rs = new Set(null !== (Bs = xs.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Bs ? Bs : []),
+                                 Es = [...null !== (Gs = fs.messages) && void 0 !== Gs ? Gs : [], ...null !== (Ys = fs.calls) && void 0 !== Ys ? Ys : []].flatMap((ss => {
```

#### 2208. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24138` → after: `L24138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24138) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24138)

```diff
-                               return [...WI.callbacks, ...null !== (gI = WI.functions) && void 0 !== gI ? gI : []].some((RI => {
+                               return [...fs.callbacks, ...null !== (Xs = fs.functions) && void 0 !== Xs ? Xs : []].some((ds => {
```

#### 2209. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24140` → after: `L24140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24140) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24140)

```diff
-                                 return (MI.has(RI.name) || OI.includes(RI.name)) && ((null !== (sI = RI.params) && void 0 !== sI ? sI : []).includes(II) || (null !== (WI = null === (QI = RI.body) || void 0 === QI ? void 0 : QI.locals) && void 0 !== WI ? WI : []).includes(II))
+                                 return (rs.has(ds.name) || Es.includes(ds.name)) && ((null !== (xs = ds.params) && void 0 !== xs ? xs : []).includes(ss) || (null !== (fs = null === (Bs = ds.body) || void 0 === Bs ? void 0 : Bs.locals) && void 0 !== fs ? fs : []).includes(ss))
```

#### 2210. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24168` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24168) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24168)

```diff
-                                 const sI = [...II.matchAll(new RegExp(String.raw`\b${ym}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((II => {
+                                 const xs = [...ss.matchAll(new RegExp(String.raw`\b${nC}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ss => {
```

#### 2211. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24196` → after: `L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24196) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24196)

```diff
-                               for (const wI of null !== (JI = null === QI || void 0 === QI ? void 0 : QI.codeLines) && void 0 !== JI ? JI : []) {
+                               for (const is of null !== (Ls = null === Bs || void 0 === Bs ? void 0 : Bs.codeLines) && void 0 !== Ls ? Ls : []) {
```

#### 2212. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24198` → after: `L24198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24198) · [Before (L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24198)

```diff
-                                 for (const II of (0, tT.e)(wI, Mt, Ot)) gI.add(Ht([II[1], II[2], II[3]]))
+                                 for (const ss of (0, QJ.g)(is, Jl, Bl)) Xs.add(Ol([ss[1], ss[2], ss[3]]))
```

#### 2213. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24217-L24220` → after: `L24217-L24220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24217-L24220) · [Before (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24217-L24220)

```diff
-                               const QI = new RegExp(String.raw`\bthe\s+(?:${WI.join("|")})\b`, "gi");
-                               return II.replace(RI ? xt : bt, (II => II.replace(QI, (II => {
-                                 const RI = `the ${sI}`;
-                                 return II === II.toUpperCase() ? RI.toUpperCase() : /^The/.test(II) ? `T${RI.slice(1)}` : RI
+                               const Bs = new RegExp(String.raw`\bthe\s+(?:${fs.join("|")})\b`, "gi");
+                               return ss.replace(ds ? Fl : Vl, (ss => ss.replace(Bs, (ss => {
+                                 const ds = `the ${xs}`;
+                                 return ss === ss.toUpperCase() ? ds.toUpperCase() : /^The/.test(ss) ? `T${ds.slice(1)}` : ds
```

#### 2214. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24254` → after: `L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24254) · [Before (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24254)

```diff
-                                 qI = dt(cI.code, null !== (QI = cI.where) && void 0 !== QI ? QI : "", zI, RI, sI, WI, TI);
+                                 Vs = Rl(Ks.code, null !== (Bs = Ks.where) && void 0 !== Bs ? Bs : "", ws, ds, xs, fs, Gs);
```

#### 2215. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24260` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24260) · [Before (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24260)

```diff
-                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(RI=arguments.length<=2?void 0:arguments[2])&&void 0!==RI?RI:""}${sI}${arguments.length<=4?void 0:arguments[4]}${WI}${arguments.length<=6?void 0:arguments[6]}${QI}${arguments.length<=8?vo … [truncated]
+                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(ds=arguments.length<=2?void 0:arguments[2])&&void 0!==ds?ds:""}${xs}${arguments.length<=4?void 0:arguments[4]}${fs}${arguments.length<=6?void 0:arguments[6]}${Bs}${arguments.length<=8?vo … [truncated]
```

#### 2216. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24281` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24281) · [Before (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24281)

```diff
-                                 const II = [...RI.playerText, ...(null !== (wI = RI.messages) && void 0 !== wI ? wI : []).map((II => {
+                                 const ss = [...ds.playerText, ...(null !== (is = ds.messages) && void 0 !== is ? is : []).map((ss => {
```

#### 2217. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24286-L24287` → after: `L24286-L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24286-L24287) · [Before (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24286-L24287)

```diff
-                                   })), null !== (EI = null === sI || void 0 === sI ? void 0 : sI.gameText) && void 0 !== EI ? EI : ""].join("\n"),
-                                   WI = ["exit", "finish line", "finish"].filter((RI => !new RegExp(`\\b${RI.split(" ")[0]}`, "i").test(II)));
+                                   })), null !== (Os = null === xs || void 0 === xs ? void 0 : xs.gameText) && void 0 !== Os ? Os : ""].join("\n"),
+                                   fs = ["exit", "finish line", "finish"].filter((ds => !new RegExp(`\\b${ds.split(" ")[0]}`, "i").test(ss)));
```

#### 2218. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24297` → after: `L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24297) · [Before (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24297)

```diff
-                               return 0 === JI.length ? eI : {
+                               return 0 === Ls.length ? Ys : {
```

#### 2219. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24302` → after: `L24302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24302) · [Before (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24302)

```diff
-                             const Zt = (0, tT.k)("\\w");
+                             const Wl = (0, QJ.j)("\\w");
```

#### 2220. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24318` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24318) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24318)

```diff
-                                 gI = null !== eI && eI.length >= 3 && !/^-?\d+$/.test(eI) ? eI : null,
+                                 Xs = null !== Ys && Ys.length >= 3 && !/^-?\d+$/.test(Ys) ? Ys : null,
```

#### 2221. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24320-L24322` → after: `L24320-L24322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24320-L24322) · [Before (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24320-L24322)

```diff
-                                 OI = null !== (RI = null === (sI = /(?:^|\s|:)(-?\d+)$/.exec(II)) || void 0 === sI ? void 0 : sI[1]) && void 0 !== RI ? RI : null,
-                                 lI = null === OI ? "" : `|([A-Za-z][\\w-]*)\\s+${UT(OI)}(?![\\w]|\\.\\d)`,
-                                 AI = `(${MI.join("|")})(?![\\w])${lI}`,
+                                 Es = null !== (ds = null === (xs = /(?:^|\s|:)(-?\d+)$/.exec(ss)) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : null,
+                                 qs = null === Es ? "" : `|([A-Za-z][\\w-]*)\\s+${nJ(Es)}(?![\\w]|\\.\\d)`,
+                                 Ns = `(${rs.join("|")})(?![\\w])${qs}`,
```

#### 2222. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24328-L24329` → after: `L24328-L24329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24328-L24329) · [Before (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24328-L24329)

```diff
-                                   atStart: new RegExp(`^(?:${AI})`, "i"),
-                                   anywhere: new RegExp(`(?:${AI})`, "gi")
+                                   atStart: new RegExp(`^(?:${Ns})`, "i"),
+                                   anywhere: new RegExp(`(?:${Ns})`, "gi")
```

#### 2223. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24362` → after: `L24362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24362) · [Before (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24362)

```diff
-                               for (const sI of (0, tT.e)(II, RI.anywhere, Zt)) {
+                               for (const xs of (0, QJ.g)(ss, ds.anywhere, Wl)) {
```

#### 2224. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24392` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24392) · [Before (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24392)

```diff
-                               for (const sI of (0, tT.e)(II, Ut, (0, tT.k)("\\w.,"))) {
+                               for (const xs of (0, QJ.g)(ss, ll, (0, QJ.j)("\\w.,"))) {
```

#### 2225. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24429` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24429) · [Before (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24429)

```diff
-                               }(RI, II)))))) && void 0 !== QI ? QI : null : 1 === sI.length && ht.test(RI) ? sI[0] : null
+                               }(ds, ss)))))) && void 0 !== Bs ? Bs : null : 1 === xs.length && nl.test(ds) ? xs[0] : null
```

#### 2226. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24462` → after: `L24462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24462) · [Before (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24462)

```diff
-                               return null !== RI.word && null !== II.number && Vt(RI.word, II) ? `${RI.word} ${II.number}` : RI.isValue && null !== II.value ? II.value : II.plain
+                               return null !== ds.word && null !== ss.number && yl(ds.word, ss) ? `${ds.word} ${ss.number}` : ds.isValue && null !== ss.value ? ss.value : ss.plain
```

#### 2227. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24475` → after: `L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24475) · [Before (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24475)

```diff
-                               const eI = null === RI.to.number ? null : new RegExp(`^${UT(RI.to.number)}(?![\\w]|\\.\\d)`).exec(QI);
+                               const Ys = null === ds.to.number ? null : new RegExp(`^${nJ(ds.to.number)}(?![\\w]|\\.\\d)`).exec(Bs);
```

#### 2228. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24529` → after: `L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24529) · [Before (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24529)

```diff
-                                   ZI = null !== (MI = null !== (OI = If(nI, bI, jI)) && void 0 !== OI ? OI : If(nI, bI, qf(jI, KI))) && void 0 !== MI ? MI : rI && 1 === jI.length && 0 === ot(nI).length ? jI[0] : null;
+                                   Ts = null !== (rs = null !== (Es = Ml(Us, us, vs)) && void 0 !== Es ? Es : Ml(Us, us, Eo(vs, Ws))) && void 0 !== rs ? rs : cs && 1 === vs.length && 0 === Ql(Us).length ? vs[0] : null;
```

#### 2229. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24539-L24541` → after: `L24539-L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24539-L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24539-L24541) · [Before (L24539-L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24539-L24541)

```diff
-                                 })), FI = lf(Of(null === JI || void 0 === JI ? void 0 : JI.toLowerCase(), qI, XI), WI), iI = EI + zI.indexOf(XI) - (null !== (lI = null === SI || void 0 === SI || null === (AI = SI[1]) || void 0 === AI ? void 0 : AI.length) && void 0 !== lI ? lI :  … [truncated]
-                                 let mI = `${FI} `,
-                                   VI = kI + pI.length,
+                                 })), Cs = Go(Bo(null === Ls || void 0 === Ls ? void 0 : Ls.toLowerCase(), Vs, Fs), fs), As = Os + ws.indexOf(Fs) - (null !== (qs = null === es || void 0 === es || null === (Ns = es[1]) || void 0 === Ns ? void 0 : Ns.length) && void 0 !== qs ? qs :  … [truncated]
+                                 let zs = `${Cs} `,
+                                   as = ps + Ss.length,
```

#### 2230. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24543` → after: `L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24543) · [Before (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24543)

```diff
-                                 if (null !== CI) mI = `${FI} ${CI.text} after ${vI.slice(0,LI.length)}`, VI = kI + pI.length + LI.length + CI.length, DI = VI;
+                                 if (null !== Zs) zs = `${Cs} ${Zs.text} after ${bs.slice(0,ys.length)}`, as = ps + Ss.length + ys.length + Zs.length, ls = as;
```

#### 2231. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24550` → after: `L24550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24550) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24550)

```diff
-                                     mI = `${FI} ${RI.slice(sI[0].length,sI[0].length+WI.length)} after ${II}`, VI = kI + II.length + sI[0].length + WI.length, DI = VI
+                                     zs = `${Cs} ${ds.slice(xs[0].length,xs[0].length+fs.length)} after ${ss}`, as = ps + ss.length + xs[0].length + fs.length, ls = as
```

#### 2232. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24553` → after: `L24553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24553) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24553)

```diff
-                                     mI = `${FI} ${/^[a-z][a-z_]*$/.test(II)&&new RegExp(`\\bthe\\s+${UT(II)}\\b`,"i").test(nI)?"the ":""}${II} after `, VI = kI
+                                     zs = `${Cs} ${/^[a-z][a-z_]*$/.test(ss)&&new RegExp(`\\bthe\\s+${nJ(ss)}\\b`,"i").test(Us)?"the ":""}${ss} after `, as = ps
```

#### 2233. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24558` → after: `L24558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24558) · [Before (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24558)

```diff
-                                   from: II.slice(iI, VI),
+                                   from: ss.slice(As, as),
```

#### 2234. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24560` → after: `L24560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24560) · [Before (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24560)

```diff
-                                 }), eI += II.slice(gI, iI) + mI, gI = VI)
+                                 }), Ys += ss.slice(Xs, As) + zs, Xs = as)
```

#### 2235. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24579` → after: `L24579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24579) · [Before (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24579)

```diff
-                                     SI = null === kI ? If(XI, EI, bI) : null !== (MI = RI.find((II => xI.some((RI => yt(RI, II)))))) && void 0 !== MI ? MI : null;
+                                     es = null === ps ? Ml(Fs, Os, us) : null !== (rs = ds.find((ss => gs.some((ds => Pl(ds, ss)))))) && void 0 !== rs ? rs : null;
```

#### 2236. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24582-L24584` → after: `L24582-L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24582-L24584) · [Before (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24582-L24584)

```diff
-                                     pI = /[_:]/.test(SI.to.plain) ? `\`${SI.step.to}\`` : SI.to.plain,
-                                     vI = `${lf(Of(void 0,void 0,zI),WI)} ${null===HI?pI:Af(SI.to,HI)}`,
-                                     KI = JI - (null !== (OI = null === kI || void 0 === kI || null === (lI = kI[1]) || void 0 === lI ? void 0 : lI.length) && void 0 !== OI ? OI : 0);
+                                     Ss = /[_:]/.test(es.to.plain) ? `\`${es.step.to}\`` : es.to.plain,
+                                     bs = `${Go(Bo(void 0,void 0,ws),fs)} ${null===Rs?Ss:Yo(es.to,Rs)}`,
+                                     Ws = Ls - (null !== (Es = null === ps || void 0 === ps || null === (qs = ps[1]) || void 0 === qs ? void 0 : qs.length) && void 0 !== Es ? Es : 0);
```

#### 2237. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24596` → after: `L24596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24596) · [Before (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24596)

```diff
-                                 const sI = (0, tT.e)(II, RI.from.anywhere, Zt).at(-1);
+                                 const xs = (0, QJ.g)(ss, ds.from.anywhere, Wl).at(-1);
```

#### 2238. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24621` → after: `L24621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24621) · [Before (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24621)

```diff
-                                     AI = kf.test((0, tT.x)((0, tT.x)(MI, QI.to.anywhere, Zt, Lt), QI.from.anywhere, Zt, Lt));
+                                     Ns = wo.test((0, QJ.r)((0, QJ.r)(rs, Bs.to.anywhere, Wl, cl), Bs.from.anywhere, Wl, cl));
```

#### 2239. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24648)

```diff
-                               return `${(sI>Hf/2?RI.slice(0,sI):RI).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                               return `${(xs>io/2?ds.slice(0,xs):ds).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2240. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24672` → after: `L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24672) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24672)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Kf}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${uo}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
```

#### 2241. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24684` → after: `L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24684) · [Before (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24684)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${vf}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Kf}(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${po}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${uo}(?!\w)\s*`, "i"),
```

#### 2242. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24696` → after: `L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24696) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24696)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${vf}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${vf}dies?)(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${po}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${po}dies?)(?!\w)\s*`, "i"),
```

#### 2243. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24709` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24709) · [Before (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24709)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${vf}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${po}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2244. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24721` → after: `L24721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24721) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24721)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${vf}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${po}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2245. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24733` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24733) · [Before (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24733)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${vf}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${po}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2246. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24743` → after: `L24743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24743) · [Before (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24743)

```diff
-                               return /[|&?=<>!,]/.test(RI) ? `(${RI})` : RI
+                               return /[|&?=<>!,]/.test(ds) ? `(${ds})` : ds
```

#### 2247. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24749` → after: `L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24749) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24749)

```diff
-                               return null !== (RI = null !== (sI = null === (WI = /^(.+)\.toString\(\)$/.exec(TI)) || void 0 === WI ? void 0 : WI[1]) && void 0 !== sI ? sI : null === (QI = /^String\((.+)\)$/.exec(TI)) || void 0 === QI ? void 0 : QI[1]) && void 0 !== RI ? RI : II
+                               return null !== (ds = null !== (xs = null === (fs = /^(.+)\.toString\(\)$/.exec(Gs)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : null === (Bs = /^String\((.+)\)$/.exec(Gs)) || void 0 === Bs ? void 0 : Bs[1]) && void 0 !== ds ? ds : ss
```

#### 2248. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24759` → after: `L24759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24759) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24759)

```diff
-                                 return "literal" in sI && new RegExp(String.raw`\b${RI}\s*[:#]?\s*$`, "i").test(sI.literal) && void 0 !== QI && "code" in QI
+                                 return "literal" in xs && new RegExp(String.raw`\b${ds}\s*[:#]?\s*$`, "i").test(xs.literal) && void 0 !== Bs && "code" in Bs
```

#### 2249. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24784` → after: `L24784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24784) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24784)

```diff
-                               if (iV(QI) && /\p{L}{2}/u.test(QI)) return `"${rf(QI)}"`;
+                               if (UA(Bs) && /\p{L}{2}/u.test(Bs)) return `"${go(Bs)}"`;
```

#### 2250. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24788` → after: `L24788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24788) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24788)

```diff
-                               }(TI) ? `\`${TI}\`` : null
+                               }(Gs) ? `\`${Gs}\`` : null
```

#### 2251. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24793` → after: `L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24793) · [Before (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24793)

```diff
-                               const QI = (null !== (WI = II.messages) && void 0 !== WI ? WI : []).filter((II => RI.isMessage(II) && (null === sI || df(II.where).includes(sI)))),
+                               const Bs = (null !== (fs = ss.messages) && void 0 !== fs ? fs : []).filter((ss => ds.isMessage(ss) && (null === xs || eo(ss.where).includes(xs)))),
```

#### 2252. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24815` → after: `L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24815) · [Before (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24815)

```diff
-                                               '"' === eI || "'" === eI ? WI = eI : "([{".includes(eI) ? sI++ : ")]}".includes(eI) ? sI-- : "+" === eI && 0 === sI && (RI.push(II.slice(QI, TI).trim()), QI = TI + 1)
+                                               '"' === Ys || "'" === Ys ? fs = Ys : "([{".includes(Ys) ? xs++ : ")]}".includes(Ys) ? xs-- : "+" === Ys && 0 === xs && (ds.push(ss.slice(Bs, Gs).trim()), Bs = Gs + 1)
```

#### 2253. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24818)

```diff
-                                           return RI.push(II.slice(QI).trim()), RI.every((II => "" !== II)) ? RI : null
+                                           return ds.push(ss.slice(Bs).trim()), ds.every((ss => "" !== ss)) ? ds : null
```

#### 2254. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24826-L24827` → after: `L24826-L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24826-L24827) · [Before (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24826-L24827)

```diff
-                                         }))) && void 0 !== RI ? RI : null
-                                       }(null !== (sI = null === WI || void 0 === WI ? void 0 : WI[1]) && void 0 !== sI ? sI : RI);
+                                         }))) && void 0 !== ds ? ds : null
+                                       }(null !== (xs = null === fs || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : ds);
```

#### 2255. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24839` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24839) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24839)

```diff
-                                   } = eI[0], lI = WI.indexOf(gI, QI[0].length), AI = null !== (RI = null === (sI = /["']/.exec(gI)) || void 0 === sI ? void 0 : sI[0]) && void 0 !== RI ? RI : '"';
+                                   } = Ys[0], qs = fs.indexOf(Xs, Bs[0].length), Ns = null !== (ds = null === (xs = /["']/.exec(Xs)) || void 0 === xs ? void 0 : xs[0]) && void 0 !== ds ? ds : '"';
```

#### 2256. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24858` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24858) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24858)

```diff
-                               return new Set([...II.callbacks, ...null !== (RI = II.functions) && void 0 !== RI ? RI : []].map((II => {
+                               return new Set([...ss.callbacks, ...null !== (ds = ss.functions) && void 0 !== ds ? ds : []].map((ss => {
```

#### 2257. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24873` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24873) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24873)

```diff
-                               if (null === WI || null === QI || vD.test(null !== (sI = QI[1]) && void 0 !== sI ? sI : "") || Yf.test(WI.text)) return null;
+                               if (null === fs || null === Bs || uz.test(null !== (xs = Bs[1]) && void 0 !== xs ? xs : "") || Ao.test(fs.text)) return null;
```

#### 2258. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24888` → after: `L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24888) · [Before (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24888)

```diff
-                                   const QI = null !== (RI = null === (sI = II.ideaPlace) || void 0 === sI ? void 0 : sI.exec(eI)) && void 0 !== RI ? RI : null;
+                                   const Bs = null !== (ds = null === (xs = ss.ideaPlace) || void 0 === xs ? void 0 : xs.exec(Ys)) && void 0 !== ds ? ds : null;
```

#### 2259. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24891` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24891) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24891)

```diff
-                                     number: null !== (WI = QI[1]) && void 0 !== WI ? WI : null,
+                                     number: null !== (fs = Bs[1]) && void 0 !== fs ? fs : null,
```

#### 2260. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24909-L24911` → after: `L24909-L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24909-L24911) · [Before (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24909-L24911)

```diff
-                               const qI = null === cI ? "" : `at ${AI.numberWord} ${cI} `,
-                                 XI = `hange your ${AI.noun} message (${JI}) so ${qI}it also ${OI.verb} ${OI.after}`;
-                               return `${WI.head}${/^[A-Z]/.test(WI.text)?"C":"c"}${XI}`
+                               const Vs = null === Ks ? "" : `at ${Ns.numberWord} ${Ks} `,
+                                 Fs = `hange your ${Ns.noun} message (${Ls}) so ${Vs}it also ${Es.verb} ${Es.after}`;
+                               return `${fs.head}${/^[A-Z]/.test(fs.text)?"C":"c"}${Fs}`
```

#### 2261. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24921` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24921) · [Before (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24921)

```diff
-                               of = /\b(?:place|put|paste|add)\s+(?:this|the)\s+(?:code|line)\b|\bchange\s+the\s+(?:message\s+)?text\s+to\b/i,
+                               Qo = /\b(?:place|put|paste|add)\s+(?:this|the)\s+(?:code|line)\b|\bchange\s+the\s+(?:message\s+)?text\s+to\b/i,
```

#### 2262. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24971` → after: `L24971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24971) · [Before (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24971)

```diff
-                                     player: "broadcastMessage" === TI[3] ? null : null !== (RI = eI[0]) && void 0 !== RI ? RI : null,
+                                     player: "broadcastMessage" === Gs[3] ? null : null !== (ds = Ys[0]) && void 0 !== ds ? ds : null,
```

#### 2263. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24973` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24973) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24973)

```diff
-                                     condition: null !== (sI = TI[2]) && void 0 !== sI ? sI : null,
+                                     condition: null !== (xs = Gs[2]) && void 0 !== xs ? xs : null,
```

#### 2264. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24982-L24983` → after: `L24982-L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L24982-L24983) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L24982-L24983)

```diff
-                                   const WI = null === II.mention ? "join" === II.kind && "onPlayerJoin" === qI : II.mention.test(XI),
-                                     QI = (null !== (sI = RI.messages) && void 0 !== sI ? sI : []).filter((RI => II.isMessage(RI) && df(RI.where).includes(qI)));
+                                   const fs = null === ss.mention ? "join" === ss.kind && "onPlayerJoin" === Vs : ss.mention.test(Fs),
+                                     Bs = (null !== (xs = ds.messages) && void 0 !== xs ? xs : []).filter((ds => ss.isMessage(ds) && eo(ds.where).includes(Vs)));
```

#### 2265. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25007-L25008` → after: `L25007-L25008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25007-L25008) · [Before (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25007-L25008)

```diff
-                                 vI = null !== kI.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${kI.numberWord}s?\b`, "i").test(XI),
-                                 KI = null === kI.numberWord || vI ? new Set : new Set(aT(XI).filter((II => !/\d\s*%/.test(II))).flatMap((II => [...II.matchAll(new RegExp(String.raw`\b${kI.numberWord}\s*:?\s*(\d{1,3})\b${Kf}`, "gi"))].map((II => II[1])))));
+                                 bs = null !== ps.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${ps.numberWord}s?\b`, "i").test(Fs),
+                                 Ws = null === ps.numberWord || bs ? new Set : new Set(DJ(Fs).filter((ss => !/\d\s*%/.test(ss))).flatMap((ss => [...ss.matchAll(new RegExp(String.raw`\b${ps.numberWord}\s*:?\s*(\d{1,3})\b${uo}`, "gi"))].map((ss => ss[1])))));
```

#### 2266. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25010` → after: `L25010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25010) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25010)

```diff
-                               const rI = null !== (sI = null === pI || void 0 === pI ? void 0 : pI[2]) && void 0 !== sI ? sI : 1 === KI.size ? [...KI][0] : null;
+                               const cs = null !== (xs = null === Ss || void 0 === Ss ? void 0 : Ss[2]) && void 0 !== xs ? xs : 1 === Ws.size ? [...Ws][0] : null;
```

#### 2267. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25019` → after: `L25019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25019) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25019)

```diff
-                               })) && af.test(II), LI = null !== (WI = kI.mention) && void 0 !== WI ? WI : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                               })) && Io.test(ss), ys = null !== (fs = ps.mention) && void 0 !== fs ? fs : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2268. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25023-L25025` → after: `L25023-L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25023-L25025) · [Before (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25023-L25025)

```diff
-                                     sI = null === RI ? II : II.slice(RI[0].length),
-                                     WI = (null === RI ? (0, tT.B)(sI, /\s+(?=[A-Z`"])/g, (0, tT.t)(".!?")) : [sI]).some((II => {
-                                       const RI = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(II) ? `${CI} ${II}` : II;
+                                     xs = null === ds ? ss : ss.slice(ds[0].length),
+                                     fs = (null === ds ? (0, QJ.t)(xs, /\s+(?=[A-Z`"])/g, (0, QJ.p)(".!?")) : [xs]).some((ss => {
+                                       const ds = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ss) ? `${Zs} ${ss}` : ss;
```

#### 2269. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25039` → after: `L25039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25039) · [Before (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25039)

```diff
-                                       literal: `${WI}${/[.!?]$/.test(WI)||""===WI?" ":". "}${RI}`
+                                       literal: `${fs}${/[.!?]$/.test(fs)||""===fs?" ":". "}${ds}`
```

#### 2270. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25043` → after: `L25043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25043) · [Before (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25043)

```diff
-                                     literal: `. ${RI}`
+                                     literal: `. ${ds}`
```

#### 2271. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25046` → after: `L25046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25046) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25046)

```diff
-                                 VI = function(II, RI) {
+                                 as = function(ss, ds) {
```

#### 2272. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25056-L25057` → after: `L25056-L25057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25056-L25057) · [Before (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25056-L25057)

```diff
-                                 DI = `${jI.line.slice(0,jI.start)}${jI.isList?`[${VI}]`:VI}${jI.line.slice(jI.end)}`,
-                                 BI = null === rI ? zI.map((II => II === JI.line ? `${JI.indent}${DI}` : II)) : [`${JI.indent}if (${null!==(QI=null===(TI=JI.condition)||void 0===TI?void 0:TI.trim())&&void 0!==QI?QI:`${Zf(Lf(HI))} === ${rI}`}) ${DI}`, `${JI.indent}else ${jI.line}`] … [truncated]
+                                 ls = `${vs.line.slice(0,vs.start)}${vs.isList?`[${as}]`:as}${vs.line.slice(vs.end)}`,
+                                 os = null === cs ? ws.map((ss => ss === Ls.line ? `${Ls.indent}${ls}` : ss)) : [`${Ls.indent}if (${null!==(Bs=null===(Gs=Ls.condition)||void 0===Gs?void 0:Gs.trim())&&void 0!==Bs?Bs:`${bo(Wo(Rs))} === ${cs}`}) ${ls}`, `${Ls.indent}else ${vs.line}`] … [truncated]
```

#### 2273. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25059` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25059) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25059)

```diff
-                                 fI = FI ? `Change your ${kI.noun} message (${dI}) to "${JI.words}"${tI}` : `Change your ${kI.noun} message (${dI}) so ${null===rI?"":`at ${kI.numberWord} ${rI} `}it also says "${JI.words}"${tI}`,
+                                 Is = Cs ? `Change your ${ps.noun} message (${Hs}) to "${Ls.words}"${ms}` : `Change your ${ps.noun} message (${Hs}) so ${null===cs?"":`at ${ps.numberWord} ${cs} `}it also says "${Ls.words}"${ms}`,
```

#### 2274. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25063` → after: `L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25063) · [Before (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25063)

```diff
-                                 isAddStep: II => ZI(II) || of.test(II) || II.includes(JI.words),
+                                 isAddStep: ss => Ts(ss) || Qo.test(ss) || ss.includes(Ls.words),
```

#### 2275. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25078` → after: `L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25078) · [Before (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25078)

```diff
-                               const WI = null !== (sI = null === RI || void 0 === RI ? void 0 : RI.messages) && void 0 !== sI ? sI : [];
+                               const fs = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.messages) && void 0 !== xs ? xs : [];
```

#### 2276. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25103` → after: `L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25103) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25103)

```diff
-                                 return RY(null !== QI && void 0 !== QI ? QI : TI, void 0 === eI ? MI ? "players coming back" : "keeping players" : MI ? "how many players come back" : "how many players stay")
+                                 return to(null !== Bs && void 0 !== Bs ? Bs : Gs, void 0 === Ys ? rs ? "players coming back" : "keeping players" : rs ? "how many players come back" : "how many players stay")
```

#### 2277. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25117-L25118` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25117-L25118) · [Before (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25117-L25118)

```diff
-                                   const QI = null !== (sI = II.match(TY)) && void 0 !== sI ? sI : [],
-                                     TI = null !== (WI = RI.match(TY)) && void 0 !== WI ? WI : [],
+                                   const Bs = null !== (xs = ss.match(jm)) && void 0 !== xs ? xs : [],
+                                     Gs = null !== (fs = ds.match(jm)) && void 0 !== fs ? fs : [],
```

#### 2278. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25131` → after: `L25131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25131) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25131)

```diff
-                                   return "" === MI ? gI : [...gI, MI]
+                                   return "" === rs ? Xs : [...Xs, rs]
```

#### 2279. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25156` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25156) · [Before (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25156)

```diff
-                                   QI.set(lI.name, (null !== (TI = QI.get(lI.name)) && void 0 !== TI ? TI : 0) + 1)
+                                   Bs.set(qs.name, (null !== (Gs = Bs.get(qs.name)) && void 0 !== Gs ? Gs : 0) + 1)
```

#### 2280. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25164-L25165` → after: `L25164-L25165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25164-L25165) · [Before (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25164-L25165)

```diff
-                                     cI = null !== (eI = lI.usedIn) && void 0 !== eI ? eI : "",
-                                     zI = void 0 === TI ? null : null !== (gI = nc(TI)) && void 0 !== gI ? gI : null;
+                                     Ks = null !== (Ys = qs.usedIn) && void 0 !== Ys ? Ys : "",
+                                     ws = void 0 === Gs ? null : null !== (Xs = yq(Gs)) && void 0 !== Xs ? Xs : null;
```

#### 2281. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25172` → after: `L25172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25172) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25172)

```diff
-                                     value: null !== (MI = null === TI || void 0 === TI ? void 0 : TI.value) && void 0 !== MI ? MI : II,
+                                     value: null !== (rs = null === Gs || void 0 === Gs ? void 0 : Gs.value) && void 0 !== rs ? rs : ss,
```

#### 2282. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25174` → after: `L25174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25174) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25174)

```diff
-                                     codeKind: null === qI ? zI : null,
+                                     codeKind: null === Vs ? ws : null,
```

#### 2283. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25176` → after: `L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25176) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25176)

```diff
-                                     hazard: null !== (OI = null === qI || void 0 === qI ? void 0 : qI.hazard) && void 0 !== OI ? OI : null,
+                                     hazard: null !== (Es = null === Vs || void 0 === Vs ? void 0 : Vs.hazard) && void 0 !== Es ? Es : null,
```

#### 2284. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25184` → after: `L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25184) · [Before (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25184)

```diff
-                               }(TI), qI), EI = Mz(hr(TI), qI), kI = null !== (sI = null === eI || void 0 === eI ? void 0 : eI.places) && void 0 !== sI ? sI : QY, bI = null !== (WI = null === MI || void 0 === MI ? void 0 : MI.grounds) && void 0 !== WI ? WI : null, xI = (() => {
+                               }(Gs), Vs), Os = qN(fW(Gs), Vs), ps = null !== (xs = null === Ys || void 0 === Ys ? void 0 : Ys.places) && void 0 !== xs ? xs : sm, us = null !== (fs = null === rs || void 0 === rs ? void 0 : rs.grounds) && void 0 !== fs ? fs : null, gs = (() => {
```

#### 2285. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25205` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25205) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25205)

```diff
-                                         const RI = (null !== (QI = WI.get(II.name)) && void 0 !== QI ? QI : []).filter((II => JSON.stringify(II.selection) !== JSON.stringify(XI.selection)));
+                                         const ds = (null !== (Bs = fs.get(ss.name)) && void 0 !== Bs ? Bs : []).filter((ss => JSON.stringify(ss.selection) !== JSON.stringify(Fs.selection)));
```

#### 2286. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25217` → after: `L25217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25217) · [Before (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25217)

```diff
-                                     const [eI, [gI]] = TI[0], MI = new RegExp(`${UT(eI)}(?![\\w$])`);
+                                     const [Ys, [Xs]] = Gs[0], rs = new RegExp(`${nJ(Ys)}(?![\\w$])`);
```

#### 2287. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25231` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25231) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25231)

```diff
-                                       if (OI || !lI || /^\s*[#|]/.test(wI) || mE.test(wI) || 0 === (0, tT.e)(wI.replace(/\[\[[^\]\n]+\]\]/g, " "), MI, tT.m).length) continue;
+                                       if (Es || !qs || /^\s*[#|]/.test(is) || lF.test(is) || 0 === (0, QJ.g)(is.replace(/\[\[[^\]\n]+\]\]/g, " "), rs, QJ.k).length) continue;
```

#### 2288. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25236` → after: `L25236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25236) · [Before (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25236)

```diff
-                                       const RI = null !== (cI = null === (zI = iE.exec(wI)) || void 0 === zI ? void 0 : zI[0].length) && void 0 !== cI ? cI : 0,
+                                       const ds = null !== (Ks = null === (ws = aF.exec(is)) || void 0 === ws ? void 0 : ws[0].length) && void 0 !== Ks ? Ks : 0,
```

#### 2289. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25244` → after: `L25244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25244) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25244)

```diff
-                                         TI = QI + (null !== (JI = null === (qI = qr.exec(wI.slice(QI))) || void 0 === qI ? void 0 : qI[0].length) && void 0 !== JI ? JI : 0),
+                                         Gs = Bs + (null !== (Ls = null === (Vs = Ob.exec(is.slice(Bs))) || void 0 === Vs ? void 0 : Vs[0].length) && void 0 !== Ls ? Ls : 0),
```

#### 2290. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25246-L25247` → after: `L25246-L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25246-L25247) · [Before (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25246-L25247)

```diff
-                                         EI = `${Xr(gI)} [[Heatmap]].`;
-                                       return AI[XI] = `${wI.slice(0,TI)}${eI} ${EI}${wI.slice(TI)}`, {
+                                         Os = `${pb(Xs)} [[Heatmap]].`;
+                                       return Ns[Fs] = `${is.slice(0,Gs)}${Ys} ${Os}${is.slice(Gs)}`, {
```

#### 2291. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25263` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25263) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25263)

```diff
-                                   }(MI.markdown, [...null !== cI && void 0 !== cI ? cI : [], ...null !== zI && void 0 !== zI ? zI : []], TI);
+                                   }(rs.markdown, [...null !== Ks && void 0 !== Ks ? Ks : [], ...null !== ws && void 0 !== ws ? ws : []], Gs);
```

#### 2292. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25271-L25273` → after: `L25271-L25273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25271-L25273) · [Before (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25271-L25273)

```diff
-                                 const II = [...(null !== AI && void 0 !== AI ? AI : []).flatMap((II => [II.reason, II.typical])), ...xI.repairs.map((II => II.to))];
-                                 return sE(OI, null === lI ? II : [lI.change, ...II])
-                               })(), HI = new Set((null !== AI && void 0 !== AI ? AI : []).flatMap((II => "good" === II.verdict ? [II.key] : []))), pI = CX(gI), vI = function(II, RI) {
+                                 const ss = [...(null !== Ns && void 0 !== Ns ? Ns : []).flatMap((ss => [ss.reason, ss.typical])), ...gs.repairs.map((ss => ss.to))];
+                                 return BF(Es, null === qs ? ss : [qs.change, ...ss])
+                               })(), Rs = new Set((null !== Ns && void 0 !== Ns ? Ns : []).flatMap((ss => "good" === ss.verdict ? [ss.key] : []))), Ss = zL(Xs), bs = function(ss, ds) {
```

#### 2293. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25281-L25282` → after: `L25281-L25282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25281-L25282) · [Before (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25281-L25282)

```diff
-                                     return `${RI} ${sI}`
-                                   })), ...(null !== (sI = RI.calls) && void 0 !== sI ? sI : []).flatMap((II => {
+                                     return `${ds} ${xs}`
+                                   })), ...(null !== (xs = ds.calls) && void 0 !== xs ? xs : []).flatMap((ss => {
```

#### 2294. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25287` → after: `L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25287) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25287)

```diff
-                                   })), ...(null !== (WI = RI.messages) && void 0 !== WI ? WI : []).map((II => {
+                                   })), ...(null !== (fs = ds.messages) && void 0 !== fs ? fs : []).map((ss => {
```

#### 2295. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25298-L25299` → after: `L25298-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25298-L25299) · [Before (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25298-L25299)

```diff
-                                     return [RI, ...sI, null !== WI && void 0 !== WI ? WI : ""]
-                                   })), ...(null !== (QI = RI.functions) && void 0 !== QI ? QI : []).map((II => {
+                                     return [ds, ...xs, null !== fs && void 0 !== fs ? fs : ""]
+                                   })), ...(null !== (Bs = ds.functions) && void 0 !== Bs ? Bs : []).map((ss => {
```

#### 2296. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25307` → after: `L25307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25307) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25307)

```diff
-                                   text: `${II.gameText}\n${TI.toLowerCase()}${eI===TI?"":`\n${eI.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                                   text: `${ss.gameText}\n${Gs.toLowerCase()}${Ys===Gs?"":`\n${Ys.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2297. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25310` → after: `L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25310) · [Before (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25310)

```diff
-                               }(bI, TI), KI = xI.markdown, rI = null === MI ? KI : Ki(KI, MI, HI, "young" === gI, SI).markdown, dI = pI ? BK(rI, (jI = eI, null === jI ? [] : [...jI.flowSteps, ...jI.progressSteps].flatMap((II => {
+                               }(us, Gs), Ws = gs.markdown, cs = null === rs ? Ws : RZ(Ws, rs, Rs, "young" === Xs, es).markdown, Hs = Ss ? QS(cs, (vs = Ys, null === vs ? [] : [...vs.flowSteps, ...vs.progressSteps].flatMap((ss => {
```

#### 2298. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25329` → after: `L25329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25329) · [Before (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25329)

```diff
-                                     markdown: 0 === QI.length ? II : TI,
+                                     markdown: 0 === Bs.length ? ss : Gs,
```

#### 2299. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25358` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25358) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25358)

```diff
-                                     return `${II.slice(0,QI.end)}${eI}${II.slice(TI)}`
+                                     return `${ss.slice(0,Bs.end)}${Ys}${ss.slice(Gs)}`
```

#### 2300. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25396` → after: `L25396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25396) · [Before (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25396)

```diff
-                                     markdown: 0 === RI.length ? II : sI,
+                                     markdown: 0 === ds.length ? ss : xs,
```

#### 2301. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25413` → after: `L25413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25413) · [Before (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25413)

```diff
-                                       const RI = `the ${II}`;
+                                       const ds = `the ${ss}`;
```

#### 2302. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25424` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25424) · [Before (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25424)

```diff
-                                     of sI) QI = (0, tT.x)(QI, new RegExp(`(${UT(TI)})(?![\\w-])`, "gi"), (0, tT.k)("\\w-"), (II => {
+                                     of xs) Bs = (0, QJ.r)(Bs, new RegExp(`(${nJ(Gs)})(?![\\w-])`, "gi"), (0, QJ.j)("\\w-"), (ss => {
```

#### 2303. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25426` → after: `L25426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25426) · [Before (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25426)

```diff
-                                     return /^T/.test(RI) ? `T${eI.slice(1)}` : eI
+                                     return /^T/.test(ds) ? `T${Ys.slice(1)}` : Ys
```

#### 2304. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25433` → after: `L25433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25433) · [Before (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25433)

```diff
-                                 iI = [...null !== cI && void 0 !== cI ? cI : [], ...null !== zI && void 0 !== zI ? zI : []].flatMap((II => "deaths" === II.kind ? [II.square] : [])),
+                                 As = [...null !== Ks && void 0 !== Ks ? Ks : [], ...null !== ws && void 0 !== ws ? ws : []].flatMap((ss => "deaths" === ss.kind ? [ss.square] : [])),
```

#### 2305. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25435` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25435) · [Before (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25435)

```diff
-                                 VI = function(II, RI) {
+                                 as = function(ss, ds) {
```

#### 2306. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25438` → after: `L25438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25438) · [Before (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25438)

```diff
-                                     gA: []
+                                     KE: []
```

#### 2307. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25464` → after: `L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25464) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25464)

```diff
-                                     gA: []
+                                     KE: []
```

#### 2308. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25467` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25467) · [Before (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25467)

```diff
-                                     gA: WI
+                                     KE: fs
```

#### 2309. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25478` → after: `L25478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25478) · [Before (L25478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25478)

```diff
-                                 }(VI, eI, lI),
+                                 }(as, Ys, qs),
```

#### 2310. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25491` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25491) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25491)

```diff
-                                     gI = `${null!==sI&&void 0!==sI?sI:""}\n${eI}\n${eI.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                                     Xs = `${null!==xs&&void 0!==xs?xs:""}\n${Ys}\n${Ys.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2311. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25500` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25500) · [Before (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25500)

```diff
-                                 }(VI, TI, null !== (QI = null === vI || void 0 === vI ? void 0 : vI.text) && void 0 !== QI ? QI : null, DI).markdown,
+                                 }(as, Gs, null !== (Bs = null === bs || void 0 === bs ? void 0 : bs.text) && void 0 !== Bs ? Bs : null, ls).markdown,
```

#### 2312. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25504` → after: `L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25504) · [Before (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25504)

```diff
-                                       if (null === RI || void 0 === RI || II.length > YT || 0 === (null !== (sI = RI.messages) && void 0 !== sI ? sI : []).length) return {
+                                       if (null === ds || void 0 === ds || ss.length > PJ || 0 === (null !== (xs = ds.messages) && void 0 !== xs ? xs : []).length) return {
```

#### 2313. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25554` → after: `L25554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25554) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25554)

```diff
-                                         if (null !== II && EM(II.text)) QI = null !== (MI = sI.get("fixFirst")) && void 0 !== MI ? MI : [], sI.set("fixFirst", QI), QI.push(AI);
+                                         if (null !== ss && uY(ss.text)) Bs = null !== (rs = xs.get("fixFirst")) && void 0 !== rs ? rs : [], xs.set("fixFirst", Bs), Bs.push(Ns);
```

#### 2314. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25557` → after: `L25557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25557) · [Before (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25557)

```diff
-                                           TI ??= II.style, KM(II.text) === kM(zI, !0).toLowerCase() && WI.add(zI), QI = null !== (OI = sI.get(zI)) && void 0 !== OI ? OI : [], sI.set(zI, QI), QI.length > 0 && QI.push(jM)
+                                           Gs ??= ss.style, HY(ss.text) === gY(ws, !0).toLowerCase() && fs.add(ws), Bs = null !== (Es = xs.get(ws)) && void 0 !== Es ? Es : [], xs.set(ws, Bs), Bs.length > 0 && Bs.push(TY)
```

#### 2315. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25576` → after: `L25576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25576) · [Before (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25576)

```diff
-                                     QI = null === WI || null === TI ? WI : {
+                                     Bs = null === fs || null === Gs ? fs : {
```

#### 2316. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25639` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25639) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25639)

```diff
-                                       return null === II || 0 === sI.length ? II : {
+                                       return null === ss || 0 === xs.length ? ss : {
```

#### 2317. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25643` → after: `L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25643) · [Before (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25643)

```diff
-                                     }(null !== (II = null === MI || void 0 === MI ? void 0 : MI.grounds) && void 0 !== II ? II : null, xI.repairs),
+                                     }(null !== (ss = null === rs || void 0 === rs ? void 0 : rs.grounds) && void 0 !== ss ? ss : null, gs.repairs),
```

#### 2318. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25677` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25677) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25677)

```diff
-                                         sI = null === eI ? RI : bk(RI, eI, SI).markdown;
+                                         xs = null === Ys ? ds : Ri(ds, Ys, es).markdown;
```

#### 2319. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25734` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25734) · [Before (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25734)

```diff
-                                         markdown: 0 === WI.length ? II : QI.join("\n"),
+                                         markdown: 0 === fs.length ? ss : Bs.join("\n"),
```

#### 2320. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25744` → after: `L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25744) · [Before (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25744)

```diff
-                                     layout: 0 === RI ? tI : {
+                                     layout: 0 === ds ? ms : {
```

#### 2321. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25779` → after: `L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25779) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25779)

```diff
-                                 yI = null === SI || null === GI || null === oI || oI === GI ? SI : sE(SI, eY(GI, oI));
+                                 sj = null === es || null === Ps || null === hs || hs === Ps ? es : BF(es, dm(Ps, hs));
```

#### 2322. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25823` → after: `L25823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25823) · [Before (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25823)

```diff
-                               return new RegExp(`(?:^|[^\\w$])${UT(RI)}(?![\\w$])`, "i").test(II)
+                               return new RegExp(`(?:^|[^\\w$])${nJ(ds)}(?![\\w$])`, "i").test(ss)
```

#### 2323. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25831` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25831) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25831)

```diff
-                               return (0, tT.e)(II, /[A-Za-z_$][\w$]*(?![\w$])/g, tT.m).map((II => {
+                               return (0, QJ.g)(ss, /[A-Za-z_$][\w$]*(?![\w$])/g, QJ.k).map((ss => {
```

#### 2324. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25840` → after: `L25840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25840) · [Before (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25840)

```diff
-                                 WI = null !== (RI = new RegExp(String.raw`^\s*${sI}\s*===?\s*(-?\d+)\s*$`).exec(II)) && void 0 !== RI ? RI : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${sI}\s*$`).exec(II);
+                                 fs = null !== (ds = new RegExp(String.raw`^\s*${xs}\s*===?\s*(-?\d+)\s*$`).exec(ss)) && void 0 !== ds ? ds : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${xs}\s*$`).exec(ss);
```

#### 2325. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25851` → after: `L25851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25851) · [Before (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25851)

```diff
-                               const WI = new Set([...RI.callbacks, ...null !== (sI = RI.functions) && void 0 !== sI ? sI : []].map((II => {
+                               const fs = new Set([...ds.callbacks, ...null !== (xs = ds.functions) && void 0 !== xs ? xs : []].map((ss => {
```

#### 2326. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25869` → after: `L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25869) · [Before (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25869)

```diff
-                                     const TI = new RegExp(`^${UT(RI)} (\\d{1,4})$`).exec(II);
+                                     const Gs = new RegExp(`^${nJ(ds)} (\\d{1,4})$`).exec(ss);
```

#### 2327. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25876` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25876) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25876)

```diff
-                                     else if (II.startsWith(`${RI}: `) && II.length > RI.length + 2) {
+                                     else if (ss.startsWith(`${ds}: `) && ss.length > ds.length + 2) {
```

#### 2328. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25908` → after: `L25908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25908) · [Before (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25908)

```diff
-                               const eI = jY(QI, `${sI}\n${RI}`, WI)[0],
+                               const Ys = Rm(Bs, `${xs}\n${ds}`, fs)[0],
```

#### 2329. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25916` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25916) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25916)

```diff
-                                   const WI = [...RI.callbacks, ...null !== (sI = RI.functions) && void 0 !== sI ? sI : []].filter((RI => RI.name === II));
+                                   const fs = [...ds.callbacks, ...null !== (xs = ds.functions) && void 0 !== xs ? xs : []].filter((ds => ds.name === ss));
```

#### 2330. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25944` → after: `L25944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25944) · [Before (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25944)

```diff
-                                   const OI = null !== (WI = null === (QI = II.valueExpression) || void 0 === QI ? void 0 : QI.trim()) && void 0 !== WI ? WI : null;
+                                   const Es = null !== (fs = null === (Bs = ss.valueExpression) || void 0 === Bs ? void 0 : Bs.trim()) && void 0 !== fs ? fs : null;
```

#### 2331. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25950` → after: `L25950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25950) · [Before (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25950)

```diff
-                                         QI = XI === qY[0] || XI === qY[3] || WI !== sI || /^[A-Za-z_$][\w$.]*$/.test(null !== sI && void 0 !== sI ? sI : "");
+                                         Bs = Fs === Em[0] || Fs === Em[3] || fs !== xs || /^[A-Za-z_$][\w$.]*$/.test(null !== xs && void 0 !== xs ? xs : "");
```

#### 2332. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25952` → after: `L25952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25952) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25952)

```diff
-                                         MI = `${WI} === ${Number(RI)}`;
+                                         rs = `${fs} === ${Number(ds)}`;
```

#### 2333. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25957-L25958` → after: `L25957-L25958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25957-L25958) · [Before (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25957-L25958)

```diff
-                                     AI = null === lI ? null : null !== (TI = null !== (eI = null !== (gI = lI[1]) && void 0 !== gI ? gI : lI[2]) && void 0 !== eI ? eI : lI[3]) && void 0 !== TI ? TI : null,
-                                     cI = null !== AI && void 0 !== AI ? AI : II.numberExpression,
+                                     Ns = null === qs ? null : null !== (Gs = null !== (Ys = null !== (Xs = qs[1]) && void 0 !== Xs ? Xs : qs[2]) && void 0 !== Ys ? Ys : qs[3]) && void 0 !== Gs ? Gs : null,
+                                     Ks = null !== Ns && void 0 !== Ns ? Ns : ss.numberExpression,
```

#### 2334. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25965-L25966` → after: `L25965-L25966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25965-L25966) · [Before (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25965-L25966)

```diff
-                                       WI = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${UT(II)}(?![\\w$])`).test(OI);
-                                     KY(OI).includes(II) && sI >= 0 && (null !== AI || !WI) && (MI = `${II} === ${sI}`)
+                                       fs = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${nJ(ss)}(?![\\w$])`).test(Es);
+                                     um(Es).includes(ss) && xs >= 0 && (null !== Ns || !fs) && (rs = `${ss} === ${xs}`)
```

#### 2335. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25969` → after: `L25969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25969) · [Before (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25969)

```diff
-                                   return null !== MI && KY(MI).every((II => qI.has(II))) ? MI : null
+                                   return null !== rs && um(rs).every((ss => Vs.has(ss))) ? rs : null
```

#### 2336. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25984` → after: `L25984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25984) · [Before (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25984)

```diff
-                               const HI = (null !== (TI = WI.messages) && void 0 !== TI ? TI : []).filter((II => {
+                               const Rs = (null !== (Gs = fs.messages) && void 0 !== Gs ? Gs : []).filter((ss => {
```

#### 2337. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25988` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR25988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L25988) · [Before (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L25988)

```diff
-                                 pI = 1 !== HI.length || OY.test(`${sI}\n${RI}`) ? gI : HI[0].at;
+                                 Ss = 1 !== Rs.length || Jm.test(`${xs}\n${ds}`) ? Xs : Rs[0].at;
```

#### 2338. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26020` → after: `L26020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26020) · [Before (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26020)

```diff
-                                 for (const gI of (0, tT.e)(II, Lw, tT.m)) Dw(gI[0], RI, sI, WI) || (gI.index > eI && TI.push({
+                                 for (const Xs of (0, QJ.g)(ss, CV, QJ.k)) mV(Xs[0], ds, xs, fs) || (Xs.index > Ys && Gs.push({
```

#### 2339. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26030` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26030) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26030)

```diff
-                                 title: !0 === II.isApiCall ? gI : eI("Not found in your code"),
+                                 title: !0 === ss.isApiCall ? Xs : Ys("Not found in your code"),
```

#### 2340. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26032` → after: `L26032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26032) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26032)

```diff
-                               }, `${RI}-name-${sI}`) : II.text))
+                               }, `${ds}-name-${xs}`) : ss.text))
```

#### 2341. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26059` → after: `L26059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26059) · [Before (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26059)

```diff
-                               }, `${sI}-number-${RI}`)] : CY(II.text, `${sI}-${RI}`, WI)))
+                               }, `${xs}-number-${ds}`)] : cm(ss.text, `${xs}-${ds}`, fs)))
```

#### 2342. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26063` → after: `L26063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26063) · [Before (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26063)

```diff
-                               return null === II.suggestion ? RI("Not a Bloxd item") : `${RI("Not a Bloxd item")}: ${RI("Bloxd writes it")} "${II.suggestion}"`
+                               return null === ss.suggestion ? ds("Not a Bloxd item") : `${ds("Not a Bloxd item")}: ${ds("Bloxd writes it")} "${ss.suggestion}"`
```

#### 2343. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26074` → after: `L26074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26074) · [Before (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26074)

```diff
-                               for (const OI of eI) gI.push(...CY(II.slice(MI, OI.start), `${RI}-${MI}`, sI, WI)), gI.push((0, jI.jsx)("span", {
+                               for (const Es of Ys) Xs.push(...cm(ss.slice(rs, Es.start), `${ds}-${rs}`, xs, fs)), Xs.push((0, vs.jsx)("span", {
```

#### 2344. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26078-L26079` → after: `L26078-L26079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26078-L26079) · [Before (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26078-L26079)

```diff
-                               }, `${RI}-item-${OI.start}`)), MI = OI.end;
-                               return gI.push(...CY(II.slice(MI), `${RI}-${MI}`, sI, WI)), gI
+                               }, `${ds}-item-${Es.start}`)), rs = Es.end;
+                               return Xs.push(...cm(ss.slice(rs), `${ds}-${rs}`, xs, fs)), Xs
```

#### 2345. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26094` → after: `L26094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26094) · [Before (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26094)

```diff
-                                 cI <= TI || (TI > gI && eI.push(...FY(II.slice(gI, TI), RI + II.slice(0, gI), `${WI}-${gI}`, QI)), eI.push((0, jI.jsx)("span", {
+                                 Ks <= Gs || (Gs > Xs && Ys.push(...Hm(ss.slice(Xs, Gs), ds + ss.slice(0, Xs), `${fs}-${Xs}`, Bs)), Ys.push((0, vs.jsx)("span", {
```

#### 2346. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26098` → after: `L26098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26098) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26098)

```diff
-                                 }, `${WI}-marked-${TI}`)), gI = cI)
+                                 }, `${fs}-marked-${Gs}`)), Xs = Ks)
```

#### 2347. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26100` → after: `L26100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26100) · [Before (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26100)

```diff
-                               return 0 === gI ? FY(II, RI, WI, QI) : (gI < II.length && eI.push(...FY(II.slice(gI), RI + II.slice(0, gI), `${WI}-${gI}`, QI)), eI)
+                               return 0 === Xs ? Hm(ss, ds, fs, Bs) : (Xs < ss.length && Ys.push(...Hm(ss.slice(Xs), ds + ss.slice(0, Xs), `${fs}-${Xs}`, Bs)), Ys)
```

#### 2348. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26111` → after: `L26111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26111) · [Before (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26111)

```diff
-                                 title: `${sI("What your code says")}: ${RI.hint}`,
+                                 title: `${xs("What your code says")}: ${ds.hint}`,
```

#### 2349. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26125` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26125) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26125)

```diff
-                                 title: `${sI("Worked out by Studio from your code")}:\n${RI.hint}`,
+                                 title: `${xs("Worked out by Studio from your code")}:\n${ds.hint}`,
```

#### 2350. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26165` → after: `L26165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26165) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26165)

```diff
-                                   }, `${RI}-note-${eI}`))
+                                   }, `${ds}-note-${Ys}`))
```

#### 2351. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26171-L26172` → after: `L26171-L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26171-L26172) · [Before (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26171-L26172)

```diff
-                                     const MI = Math.min(OI, Math.max(lI, null !== (AI = null === (cI = TI[eI]) || void 0 === cI ? void 0 : cI.end) && void 0 !== AI ? AI : OI));
-                                     MI > lI && WI.push(...VY(II.slice(lI, MI), II.slice(0, lI), lI, `${RI}-${lI}`, sI, QI)), lI = MI, gI(lI)
+                                     const rs = Math.min(Es, Math.max(qs, null !== (Ns = null === (Ks = Gs[Ys]) || void 0 === Ks ? void 0 : Ks.end) && void 0 !== Ns ? Ns : Es));
+                                     rs > qs && fs.push(...ym(ss.slice(qs, rs), ss.slice(0, qs), qs, `${ds}-${qs}`, xs, Bs)), qs = rs, Xs(qs)
```

#### 2352. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26178-L26179` → after: `L26178-L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26178-L26179) · [Before (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26178-L26179)

```diff
-                                 const [, TI, eI, JI, qI, XI, wI] = zI, EI = `${RI}-${zI.index}`, kI = II.slice(0, zI.index);
-                                 if (void 0 !== TI) WI.push((0, lL.i)(TI, eI));
+                                 const [, Gs, Ys, Ls, Vs, Fs, is] = ws, Os = `${ds}-${ws.index}`, ps = ss.slice(0, ws.index);
+                                 if (void 0 !== Gs) fs.push((0, rU.j)(Gs, Ys));
```

#### 2353. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26183` → after: `L26183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26183) · [Before (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26183)

```diff
-                                     children: VY(null !== (lI = null !== JI && void 0 !== JI ? JI : qI) && void 0 !== lI ? lI : "", kI, zI.index + 2, EI, sI, QI)
+                                     children: ym(null !== (qs = null !== Ls && void 0 !== Ls ? Ls : Vs) && void 0 !== qs ? qs : "", ps, ws.index + 2, Os, xs, Bs)
```

#### 2354. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26197` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26197) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26197)

```diff
-                                       children: mY(null !== wI && void 0 !== wI ? wI : "", EI, sI, "code")
+                                       children: Tm(null !== is && void 0 !== is ? is : "", Os, xs, "code")
```

#### 2355. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26199` → after: `L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26199) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26199)

```diff
-                                     TI = void 0 === II ? az(null !== wI && void 0 !== wI ? wI : "") : null;
+                                     Gs = void 0 === ss ? DN(null !== is && void 0 !== is ? is : "") : null;
```

#### 2356. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26202` → after: `L26202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26202) · [Before (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26202)

```diff
-                                     title: (AI = TI, cI = sI.t, `${cI("World Code has no")} ${AI}, ${cI("so this code won't run")}`),
+                                     title: (Ns = Gs, Ks = xs.t, `${Ks("World Code has no")} ${Ns}, ${Ks("so this code won't run")}`),
```

#### 2357. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26204` → after: `L26204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26204) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26204)

```diff
-                                   }, EI) : void 0 === II ? RI : (0, jI.jsx)("span", {
+                                   }, Os) : void 0 === ss ? ds : (0, vs.jsx)("span", {
```

#### 2358. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26229` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26229) · [Before (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26229)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2359. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26232` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26232) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26232)

```diff
-                                 }), void 0 === MI ? gI : (0, jI.jsxs)(jI.Fragment, {
+                                 }), void 0 === rs ? Xs : (0, vs.jsxs)(vs.Fragment, {
```

#### 2360. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26255` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26255) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26255)

```diff
-                               NY = new RegExp(`${GY}([${String.fromCharCode(uY)}-${String.fromCharCode(63743)}])`, "g");
+                               Im = new RegExp(`${om}([${String.fromCharCode(mm)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2361. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26259` → after: `L26259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26259) · [Before (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26259)

```diff
-                                 WI = II.replace(YY, ((II, RI) => UY.test(RI) ? II : RI.startsWith("[[") && RI.endsWith("]]") && null !== rs(RI.slice(2, -2)) ? RI : (sI.push(II), GY + String.fromCharCode(uY + sI.length - 1)))),
+                                 fs = ss.replace(am, ((ss, ds) => lm.test(ds) ? ss : ds.startsWith("[[") && ds.endsWith("]]") && null !== cd(ds.slice(2, -2)) ? ds : (xs.push(ss), om + String.fromCharCode(mm + xs.length - 1)))),
```

#### 2362. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26266` → after: `L26266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26266) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26266)

```diff
-                                     "" !== II && ("text" === (null === sI || void 0 === sI ? void 0 : sI.kind) ? sI.text += II : RI.push({
+                                     "" !== ss && ("text" === (null === xs || void 0 === xs ? void 0 : xs.kind) ? xs.text += ss : ds.push({
```

#### 2363. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26284` → after: `L26284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26284) · [Before (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26284)

```diff
-                                     const cI = null !== (TI = null === (eI = ns.exec(II.slice(WI))) || void 0 === eI ? void 0 : eI[0]) && void 0 !== TI ? TI : "";
+                                     const Ks = null !== (Gs = null === (Ys = vd.exec(ss.slice(fs))) || void 0 === Ys ? void 0 : Ys[0]) && void 0 !== Gs ? Gs : "";
```

#### 2364. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26308` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26308) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26308)

```diff
-                                   const zI = yA(Number((null !== (cI = null !== QI && void 0 !== QI ? QI : eI) && void 0 !== cI ? cI : "").replace(/,/g, "")), null !== TI && void 0 !== TI ? TI : gI, Number(MI.replace(/,/g, "")), OI);
+                                   const ws = dq(Number((null !== (Ks = null !== Bs && void 0 !== Bs ? Bs : Ys) && void 0 !== Ks ? Ks : "").replace(/,/g, "")), null !== Gs && void 0 !== Gs ? Gs : Xs, Number(rs.replace(/,/g, "")), Es);
```

#### 2365. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26313` → after: `L26313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26313) · [Before (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26313)

```diff
-                                   return void 0 === wI ? II : `${Ic(wI,RI)}${II.slice(RI.length)}`
+                                   return void 0 === is ? ss : `${fq(is,ds)}${ss.slice(ds.length)}`
```

#### 2366. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26342` → after: `L26342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26342) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26342)

```diff
-                                 return (0, tT.x)(II, PY, yY, (II => {
+                                 return (0, QJ.r)(ss, Pm, nm, (ss => {
```

#### 2367. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26348-L26349` → after: `L26348-L26349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26348-L26349) · [Before (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26348-L26349)

```diff
-                                   const eI = null !== WI && void 0 !== WI ? WI : "*";
-                                   return (null !== QI && void 0 !== QI ? QI : TI).split(/(\[\[[^\]\n]+\]\])/).map(((II, RI) => {
+                                   const Ys = null !== fs && void 0 !== fs ? fs : "*";
+                                   return (null !== Bs && void 0 !== Bs ? Bs : Gs).split(/(\[\[[^\]\n]+\]\])/).map(((ss, ds) => {
```

#### 2368. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26353` → after: `L26353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26353) · [Before (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26353)

```diff
-                                     return `${sI}${eI}${II.trim()}${eI}${WI}`
+                                     return `${xs}${Ys}${ss.trim()}${Ys}${fs}`
```

#### 2369. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26366-L26367` → after: `L26366-L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26366-L26367) · [Before (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26366-L26367)

```diff
-                                     zI = null === cI || "heatmap" !== II.link.key ? cI : Xe(ke(cI, null === (OI = sI.checkData) || void 0 === OI ? void 0 : OI.heatmapEvents), AI),
-                                     JI = null !== zI || "heatmap" !== II.link.key ? zI : dZ(xe(gI(WI), eI(WI + 1, TI.length) + QI), {
+                                     ws = null === Ks || "heatmap" !== ss.link.key ? Ks : OB(gB(Ks, null === (Es = xs.checkData) || void 0 === Es ? void 0 : Es.heatmapEvents), Ns),
+                                     Ls = null !== ws || "heatmap" !== ss.link.key ? ws : Wv(RB(Xs(fs), Ys(fs + 1, Gs.length) + Bs), {
```

#### 2370. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26375` → after: `L26375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26375) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26375)

```diff
-                                   }, `${RI}stat-${WI}`)]
+                                   }, `${ds}stat-${fs}`)]
```

#### 2371. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26377` → after: `L26377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26377) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26377)

```diff
-                                 return tY(II.text, `${RI}${WI}`, sI)
+                                 return Am(ss.text, `${ds}${fs}`, xs)
```

#### 2372. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26389` → after: `L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26389) · [Before (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26389)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2373. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26392` → after: `L26392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26392) · [Before (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26392)

```diff
-                                 }), null === RI ? sI("Studio has no data on this: a guess") : `${sI("Only")} ${RI} ${sI("players so far: a guess")}`]
+                                 }), null === ds ? xs("Studio has no data on this: a guess") : `${xs("Only")} ${ds} ${xs("players so far: a guess")}`]
```

#### 2374. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26405-L26406` → after: `L26405-L26406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26405-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26405-L26406) · [Before (L26405-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26405-L26406)

```diff
-                                 title: `${sI("What your code says")}: ${RI.hint}`,
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 title: `${xs("What your code says")}: ${ds.hint}`,
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2375. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26434` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26434) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26434)

```diff
-                                     }), " ", sI("events"), "" === II.category ? "" : ` ${sI("in")} ${II.category}`, " ", sI("are at"), " ", II.text]
+                                     }), " ", xs("events"), "" === ss.category ? "" : ` ${xs("in")} ${ss.category}`, " ", xs("are at"), " ", ss.text]
```

#### 2376. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26441` → after: `L26441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26441) · [Before (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26441)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2377. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26463` → after: `L26463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26463) · [Before (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26463)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2378. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26466` → after: `L26466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26466) · [Before (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26466)

```diff
-                                 }), sI ? `${RI.from} ${WI("also leads to")} ${RI.other}, ${WI("so players who didn't get to")} ${RI.to} ${WI("may have gone there instead")}.` : `${RI.from} ${WI("also leads on to")} ${RI.other} (${RI.otherShare}% ${WI("of its players")}), ${WI("so … [truncated]
+                                 }), xs ? `${ds.from} ${fs("also leads to")} ${ds.other}, ${fs("so players who didn't get to")} ${ds.to} ${fs("may have gone there instead")}.` : `${ds.from} ${fs("also leads on to")} ${ds.other} (${ds.otherShare}% ${fs("of its players")}), ${fs("so … [truncated]
```

#### 2379. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26492-L26493` → after: `L26492-L26493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26492-L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26492-L26493) · [Before (L26492-L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26492-L26493)

```diff
-                                       text: "turned" === OI ? `Studio turned this round: in your code ${lI}.` : `${WI?"Careful":"Check the direction"}: in your code ${lI}.`,
-                                       hint: "" === RI.usedIn ? `its name, ${RI.name}` : RI.usedIn
+                                       text: "turned" === Es ? `Studio turned this round: in your code ${qs}.` : `${fs?"Careful":"Check the direction"}: in your code ${qs}.`,
+                                       hint: "" === ds.usedIn ? `its name, ${ds.name}` : ds.usedIn
```

#### 2380. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26512` → after: `L26512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26512) · [Before (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26512)

```diff
-                                     }, `bump-${QI}`)
+                                     }, `bump-${Bs}`)
```

#### 2381. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26519` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26519) · [Before (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26519)

```diff
-                                   }, `guess-${sI}`)
+                                   }, `guess-${xs}`)
```

#### 2382. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26525` → after: `L26525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26525) · [Before (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26525)

```diff
-                                   }, `place-${sI}`)
+                                   }, `place-${xs}`)
```

#### 2383. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26532` → after: `L26532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26532) · [Before (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26532)

```diff
-                                   }, `branch-${sI}`)
+                                   }, `branch-${xs}`)
```

#### 2384. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26538` → after: `L26538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26538) · [Before (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26538)

```diff
-                                   }, `constant-${sI}`)
+                                   }, `constant-${xs}`)
```

#### 2385. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26544` → after: `L26544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26544) · [Before (L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26544)

```diff
-                                   }, `goal-${sI}`)
+                                   }, `goal-${xs}`)
```

#### 2386. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26562` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26562) · [Before (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26562)

```diff
-                                 const TI = hY(MI(OI, WI), `g${sI}-`, RI, oY(MI(0, OI)), oY(MI(WI)));
+                                 const Gs = Mm(rs(Es, fs), `g${xs}-`, ds, km(rs(0, Es)), km(rs(fs)));
```

#### 2387. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26564` → after: `L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26564) · [Before (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26564)

```diff
-                               })), ...hY(MI(OI), `g${gI.length}-`, RI, oY(MI(0, OI)))]
+                               })), ...Mm(rs(Es), `g${Xs.length}-`, ds, km(rs(0, Es)))]
```

#### 2388. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26592` → after: `L26592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26592) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26592)

```diff
-                                     const AI = (null !== (TI = RI.calls) && void 0 !== TI ? TI : []).find((II => {
+                                     const Ns = (null !== (Gs = ds.calls) && void 0 !== Gs ? Gs : []).find((ss => {
```

#### 2389. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26599` → after: `L26599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26599) · [Before (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26599)

```diff
-                                       line: null !== (eI = AI.line) && void 0 !== eI ? eI : null,
+                                       line: null !== (Ys = Ns.line) && void 0 !== Ys ? Ys : null,
```

#### 2390. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26636` → after: `L26636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26636) · [Before (L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26636)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2391. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26669` → after: `L26669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26669) · [Before (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26669)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2392. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26687-L26688` → after: `L26687-L26688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26687-L26688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26687-L26688) · [Before (L26687-L26688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26687-L26688)

```diff
-                                 title: null !== (RI = sI.line) && void 0 !== RI ? RI : `"${sI.text}"`,
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 title: null !== (ds = xs.line) && void 0 !== ds ? ds : `"${xs.text}"`,
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2393. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26707` → after: `L26707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26707) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26707)

```diff
-                                   return `"${RI}"`
+                                   return `"${ds}"`
```

#### 2394. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26718` → after: `L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26718) · [Before (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26718)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2395. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26721` → after: `L26721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26721) · [Before (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26721)

```diff
-                                 }), " ", sI ? `${WI("Studio can't find")} ${QI} ${WI("in your game")}: ${WI(TI?"use your own place's name":"use one your game has")}.` : `${WI("Is")} ${QI} ${WI("in your game? If not, use one that is.")}`]
+                                 }), " ", xs ? `${fs("Studio can't find")} ${Bs} ${fs("in your game")}: ${fs(Gs?"use your own place's name":"use one your game has")}.` : `${fs("Is")} ${Bs} ${fs("in your game? If not, use one that is.")}`]
```

#### 2396. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26731` → after: `L26731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26731) · [Before (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26731)

```diff
-                               const QI = sI ? "badge" === RI.kind ? `${WI("Your game already has the")} "${RI.name}" ${WI("badge")}` : `${WI("Your game already sends")} "${RI.name}"` : "badge" === RI.kind ? WI("You already have this badge.") : WI("You already have this message.") … [truncated]
+                               const Bs = xs ? "badge" === ds.kind ? `${fs("Your game already has the")} "${ds.name}" ${fs("badge")}` : `${fs("Your game already sends")} "${ds.name}"` : "badge" === ds.kind ? fs("You already have this badge.") : fs("You already have this message.") … [truncated]
```

#### 2397. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26734` → after: `L26734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26734) · [Before (L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26734)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2398. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26831` → after: `L26831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26831) · [Before (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26831)

```diff
-                               return qU((0, OE.y)(II), RI)
+                               return qI((0, NF.E)(ss), ds)
```

#### 2399. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26842` → after: `L26842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26842) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26842)

```diff
-                                 children: [sI.includes(RI.counts) ? "" : `${RI.counts}. `, WI("Why this number"), ": ", RI.basis]
+                                 children: [xs.includes(ds.counts) ? "" : `${ds.counts}. `, fs("Why this number"), ": ", ds.basis]
```

#### 2400. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26847` → after: `L26847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26847) · [Before (L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26847)

```diff
-                               return `${RI("Target")}: ${II.change} ${II.counts}`
+                               return `${ds("Target")}: ${ss.change} ${ss.counts}`
```

#### 2401. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26879` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26879) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26879)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2402. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26910` → after: `L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26910) · [Before (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26910)

```diff
-                                   OI = II => `${II}%`,
+                                   Es = ss => `${ss}%`,
```

#### 2403. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26916` → after: `L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26916) · [Before (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26916)

```diff
-                                     cI = [`${OI(TI)} ${sI("of sessions")} ${ex(QI.minutes,sI)}`], zI = OI;
+                                     Ks = [`${Es(Gs)} ${xs("of sessions")} ${Ep(Bs.minutes,xs)}`], ws = Es;
```

#### 2404. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26919` → after: `L26919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26919) · [Before (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26919)

```diff
-                                     cI = [`${OI(TI)} ${sI("of players at")} `, {
+                                     Ks = [`${Es(Gs)} ${xs("of players at")} `, {
```

#### 2405. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26921` → after: `L26921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26921) · [Before (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26921)

```diff
-                                     }, ` ${sI("reach")} `, {
+                                     }, ` ${xs("reach")} `, {
```

#### 2406. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26923` → after: `L26923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26923) · [Before (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26923)

```diff
-                                     }, QI.isOrLater ? ` ${sI("or a later one")}` : ""], zI = OI;
+                                     }, Bs.isOrLater ? ` ${xs("or a later one")}` : ""], ws = Es;
```

#### 2407. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26926` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26926) · [Before (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26926)

```diff
-                                     cI = [`${Tx(QI.toPlayers)} ${sI("of the")} ${Tx(QI.fromPlayers)} ${sI("players who reached")} ${QI.from} ${sI("also reached")} ${QI.to} (${OI(TI)})`], zI = OI;
+                                     Ks = [`${rp(Bs.toPlayers)} ${xs("of the")} ${rp(Bs.fromPlayers)} ${xs("players who reached")} ${Bs.from} ${xs("also reached")} ${Bs.to} (${Es(Gs)})`], ws = Es;
```

#### 2408. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26929` → after: `L26929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26929) · [Before (L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26929)

```diff
-                                     cI = [`${Tx(TI)} ${sI("plays a day")}`], zI = II => `${Tx(II)} ${sI("plays a day")}`;
+                                     Ks = [`${rp(Gs)} ${xs("plays a day")}`], ws = ss => `${rp(ss)} ${xs("plays a day")}`;
```

#### 2409. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26932` → after: `L26932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26932) · [Before (L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26932)

```diff
-                                     cI = [`${sI("an average session lasts")} ${Tx(TI)} ${sI("minutes")}`], zI = II => `${Tx(II)} ${sI("minutes")}`;
+                                     Ks = [`${xs("an average session lasts")} ${rp(Gs)} ${xs("minutes")}`], ws = ss => `${rp(ss)} ${xs("minutes")}`;
```

#### 2410. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26935` → after: `L26935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26935) · [Before (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26935)

```diff
-                                     cI = [`${sI("each player plays")} ${Tx(TI)} ${sI("times in")} ${QI.days} ${sI("days")}`], zI = II => `${Tx(II)} ${sI("times")}`
+                                     Ks = [`${xs("each player plays")} ${rp(Gs)} ${xs("times in")} ${Bs.days} ${xs("days")}`], ws = ss => `${rp(ss)} ${xs("times")}`
```

#### 2411. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26938` → after: `L26938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26938) · [Before (L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26938)

```diff
-                                   qI = WI ? "" : `${sI("now")} ${zI(TI)}`;
+                                   Vs = fs ? "" : `${xs("now")} ${ws(Gs)}`;
```

#### 2412. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26941-L26943` → after: `L26941-L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26941-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26941-L26943) · [Before (L26941-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26941-L26943)

```diff
-                                   const II = WI ? "" : `, ${qI}`,
-                                     RI = lI ? `, ${sI("the goal")}` : null === gI ? "" : `; ${sI("the goal is")} ${OI(gI)}`;
-                                   XI = `${MI.helpedAt} ${sI("above")} ${Tx(MI.helpedPlayers)} (${OI(eI)} ${sI("of the new players")}${II}${RI}) ${AI}.`
+                                   const ss = fs ? "" : `, ${Vs}`,
+                                     ds = qs ? `, ${xs("the goal")}` : null === Xs ? "" : `; ${xs("the goal is")} ${Es(Xs)}`;
+                                   Fs = `${rs.helpedAt} ${xs("above")} ${rp(rs.helpedPlayers)} (${Es(Ys)} ${xs("of the new players")}${ss}${ds}) ${Ns}.`
```

#### 2413. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26945-L26946` → after: `L26945-L26946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26945-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26945-L26946) · [Before (L26945-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26945-L26946)

```diff
-                                   const II = JI ? ` ${sI("over those")} ${MI.days} ${sI("days")}` : "";
-                                   XI = `${lI?`${sI(JI?"an average of":"reaching")} ${zI(eI)}${II} (${sI("the goal")}${WI?"":`; ${qI}`})`:`${sI(JI?"an average above":"above")} ${zI(eI)}${II}${WI?"":` (${qI})`}`} ${AI}${lI||null===gI?"":` (${sI("the goal is")} ${zI(gI)})`}.`
+                                   const ss = Ls ? ` ${xs("over those")} ${rs.days} ${xs("days")}` : "";
+                                   Fs = `${qs?`${xs(Ls?"an average of":"reaching")} ${ws(Ys)}${ss} (${xs("the goal")}${fs?"":`; ${Vs}`})`:`${xs(Ls?"an average above":"above")} ${ws(Ys)}${ss}${fs?"":` (${Vs})`}`} ${Ns}${qs||null===Xs?"":` (${xs("the goal is")} ${ws(Xs)})`}.`
```

#### 2414. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26949` → after: `L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26949) · [Before (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26949)

```diff
-                                   EI = null !== wI && wI.high >= eI ? ` ${sI("In the last")} ${Kb} ${sI("days, single days went from")} ${Tx(wI.low)} ${sI("to")} ${zI(wI.high)}, ${sI("so go by the average")}.` : "";
+                                   Os = null !== is && is.high >= Ys ? ` ${xs("In the last")} ${vO} ${xs("days, single days went from")} ${rp(is.low)} ${xs("to")} ${ws(is.high)}, ${xs("so go by the average")}.` : "";
```

#### 2415. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26954` → after: `L26954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26954) · [Before (L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26954)

```diff
-                                     kI = [`${sI("In")} ${MI.days} ${sI("days")}, ${sI("check")} `, gx(II), "days" !== MI.kind || JI ? "" : ` ${sI("over those days")}`, `: ${sI("now")} `, ...cI, `, ${sI("and")} ${XI}`];
+                                     ps = [`${xs("In")} ${rs.days} ${xs("days")}, ${xs("check")} `, qp(ss), "days" !== rs.kind || Ls ? "" : ` ${xs("over those days")}`, `: ${xs("now")} `, ...Ks, `, ${xs("and")} ${Fs}`];
```

#### 2416. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26957` → after: `L26957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26957) · [Before (L26957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26957)

```diff
-                                     kI = [`${sI("When")} ${MI.at} ${sI("has about")} ${Tx(MI.players)} ${sI("players")}, ${sI("check")} `, gx(II), `: ${XI}`]
+                                     ps = [`${xs("When")} ${rs.at} ${xs("has about")} ${rp(rs.players)} ${xs("players")}, ${xs("check")} `, qp(ss), `: ${Fs}`]
```

#### 2417. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26962` → after: `L26962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26962) · [Before (L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26962)

```diff
-                                       RI = [`${sI("After your change, wait")} ${MI.days} ${sI("days")} (${sI("about")} ${Tx(MI.count)} `, "plays" === MI.counts ? sI("new plays") : sI("new players at that step"), `), ${sI("for the chart to count only those, then check")} `, gx(II) … [truncated]
+                                       ds = [`${xs("After your change, wait")} ${rs.days} ${xs("days")} (${xs("about")} ${rp(rs.count)} `, "plays" === rs.counts ? xs("new plays") : xs("new players at that step"), `), ${xs("for the chart to count only those, then check")} `, qp(ss) … [truncated]
```

#### 2418. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26965` → after: `L26965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26965) · [Before (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26965)

```diff
-                                       RI = [`${sI("After your change, wait")} ${MI.days} ${sI("days, then check")} `, gx(II), JI ? ": " : ` ${sI("over those days")}: `];
+                                       ds = [`${xs("After your change, wait")} ${rs.days} ${xs("days, then check")} `, qp(ss), Ls ? ": " : ` ${xs("over those days")}: `];
```

#### 2419. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26968` → after: `L26968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26968) · [Before (L26968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26968)

```diff
-                                       RI = [`${sI("After your change, wait until")} ${MI.at} ${sI("has about")} ${Tx(MI.players)} ${sI("players")} (${Tx(MI.more)} ${sI("more")}), ${sI("then check")} `, gx(II), ": "]
+                                       ds = [`${xs("After your change, wait until")} ${rs.at} ${xs("has about")} ${rp(rs.players)} ${xs("players")} (${rp(rs.more)} ${xs("more")}), ${xs("then check")} `, qp(ss), ": "]
```

#### 2420. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26970` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26970) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26970)

```diff
-                                   kI = [`${"sessionsLasting"===QI.kind&&void 0!==QI.after?`${sI("Your change starts at")} ${QI.after} ${sI("minutes, so this checks the")} ${QI.minutes}${sI("-minute mark")}. `:""}${sI("Now")}: `, ...cI, ". ", ...RI, XI, EI]
+                                   ps = [`${"sessionsLasting"===Bs.kind&&void 0!==Bs.after?`${xs("Your change starts at")} ${Bs.after} ${xs("minutes, so this checks the")} ${Bs.minutes}${xs("-minute mark")}. `:""}${xs("Now")}: `, ...Ks, ". ", ...ds, Fs, Os]
```

#### 2421. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26975` → after: `L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26975) · [Before (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26975)

```diff
-                                   undo: null === II.undo ? null : [`${sI("If it got worse, put back")} `, {
+                                   undo: null === ss.undo ? null : [`${xs("If it got worse, put back")} `, {
```

#### 2422. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26977` → after: `L26977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26977) · [Before (L26977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26977)

```diff
-                                   }, ...null === II.undo.inside ? [] : [` ${sI("inside")} `, {
+                                   }, ...null === ss.undo.inside ? [] : [` ${xs("inside")} `, {
```

#### 2423. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26991` → after: `L26991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L26991) · [Before (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L26991)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2424. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27026` → after: `L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27026) · [Before (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27026)

```diff
-                               } = (0, JI.H)(), zI = null === gI ? null : sx(sI, gI, TI, AI.constantLines), qI = function(II, RI) {
+                               } = (0, Ls.I)(), ws = null === Xs ? null : Gp(xs, Xs, Gs, Ns.constantLines), Vs = function(ss, ds) {
```

#### 2425. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27032` → after: `L27032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27032) · [Before (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27032)

```diff
-                               }(zI, gI).join("\n"), XI = (0, WI.useMemo)((() => "" === qI ? HU : qI.split("\n")), [qI]), wI = null !== zI && null !== gI && AI.isOlder ? In(zI, gI, MI) : null, {
+                               }(ws, Xs).join("\n"), Fs = (0, fs.useMemo)((() => "" === Vs ? OI : Vs.split("\n")), [Vs]), is = null !== ws && null !== Xs && Ns.isOlder ? xH(ws, Xs, rs) : null, {
```

#### 2426. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27097` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27097) · [Before (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27097)

```diff
-                               }(null !== (RI = null === SI || void 0 === SI ? void 0 : SI.nextChange) && void 0 !== RI ? RI : xI) : {
+                               }(null !== (ds = null === es || void 0 === es ? void 0 : es.nextChange) && void 0 !== ds ? ds : gs) : {
```

#### 2427. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27102-L27103` → after: `L27102-L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27102-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27102-L27103) · [Before (L27102-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27102-L27103)

```diff
-                                 return sI.steps.indexOf(null !== (RI = pI.get(II)) && void 0 !== RI ? RI : II)
-                               }, dI = HI.steps.length, nI = HI.steps.filter((II => vI.includes(rI(II)))).length, ZI = null !== TI && null !== HI.target && CE(HI.target, TI.change), LI = null !== TI && (null === zI ? xI : sI).blocks.some((II => "list" === II.kind ? II.items.some(( … [truncated]
+                                 return xs.steps.indexOf(null !== (ds = Ss.get(ss)) && void 0 !== ds ? ds : ss)
+                               }, Hs = Rs.steps.length, Us = Rs.steps.filter((ss => bs.includes(cs(ss)))).length, Ts = null !== Gs && null !== Rs.target && AF(Rs.target, Gs.change), ys = null !== Gs && (null === ws ? gs : xs).blocks.some((ss => "list" === ss.kind ? ss.items.some(( … [truncated]
```

#### 2428. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27147` → after: `L27147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27147) · [Before (L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27147)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2429. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27152` → after: `L27152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27152) · [Before (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27152)

```diff
-                                     children: [null === HI.title ? cI(wM) : `${cI(wM)}:`, null !== HI.title && (0, jI.jsxs)("span", {
+                                     children: [null === Rs.title ? Ks(pY) : `${Ks(pY)}:`, null !== Rs.title && (0, vs.jsxs)("span", {
```

#### 2430. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27160` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27160) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27160)

```diff
-                                     children: `${nI}/${dI}`
+                                     children: `${Us}/${Hs}`
```

#### 2431. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27175` → after: `L27175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27175) · [Before (L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27175)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2432. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27194` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27194) · [Before (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27194)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2433. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27210` → after: `L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27210) · [Before (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27210)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2434. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27229` → after: `L27229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27229) · [Before (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27229)

```diff
-                                 TI = 1 === QI ? WI("in the first minute") : QI < 1 ? WI("this early") : `${WI("in the first")} ${QI} ${WI("minutes")}`,
+                                 Gs = 1 === Bs ? fs("in the first minute") : Bs < 1 ? fs("this early") : `${fs("in the first")} ${Bs} ${fs("minutes")}`,
```

#### 2435. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27234` → after: `L27234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27234) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27234)

```diff
-                                 children: sI ? `${WI("Nobody dies")} ${TI} ${WI("in your game, so this may not help")}.` : `${WI("Studio sees no deaths")} ${TI} (${WI("the earliest")}, ${RI.earliest.name}, ${WI("comes at")} ${eI} ${WI("min on average")}), ${WI("so this may not be … [truncated]
+                                 children: xs ? `${fs("Nobody dies")} ${Gs} ${fs("in your game, so this may not help")}.` : `${fs("Studio sees no deaths")} ${Gs} (${fs("the earliest")}, ${ds.earliest.name}, ${fs("comes at")} ${Ys} ${fs("min on average")}), ${fs("so this may not be … [truncated]
```

#### 2436. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27247` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27247) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27247)

```diff
-                               } = (0, JI.H)(), OI = TI.blocks.flatMap((II => {
+                               } = (0, Ls.I)(), Es = Gs.blocks.flatMap((ss => {
```

#### 2437. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27249-L27250` → after: `L27249-L27250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27249-L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27249-L27250) · [Before (L27249-L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27249-L27250)

```diff
-                                 return "list" === II.kind ? [null !== (RI = null === (sI = II.items[0]) || void 0 === sI ? void 0 : sI.text) && void 0 !== RI ? RI : ""] : "paragraph" === II.kind ? [II.text] : []
-                               }))[0], lI = null !== (RI = null !== (sI = null !== (WI = null !== (QI = TI.title) && void 0 !== QI ? QI : null === eI ? null : EU(eI, MI)) && void 0 !== WI ? WI : TI.target) && void 0 !== sI ? sI : OI) && void 0 !== RI ? RI : null;
+                                 return "list" === ss.kind ? [null !== (ds = null === (xs = ss.items[0]) || void 0 === xs ? void 0 : xs.text) && void 0 !== ds ? ds : ""] : "paragraph" === ss.kind ? [ss.text] : []
+                               }))[0], qs = null !== (ds = null !== (xs = null !== (fs = null !== (Bs = Gs.title) && void 0 !== Bs ? Bs : null === Ys ? null : wI(Ys, rs)) && void 0 !== fs ? fs : Gs.target) && void 0 !== xs ? xs : Es) && void 0 !== ds ? ds : null;
```

#### 2438. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27253` → after: `L27253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27253) · [Before (L27253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27253)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2439. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27290` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27290) · [Before (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27290)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2440. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27348` → after: `L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27348) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27348)

```diff
-                                 return null !== (II = ov(qI, XI, KI)) && void 0 !== II ? II : function(II, RI, sI, WI) {
+                                 return null !== (ss = jS(Vs, Fs, Ws)) && void 0 !== ss ? ss : function(ss, ds, xs, fs) {
```

#### 2441. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27352` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27352) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27352)

```diff
-                                   const gI = null !== (QI = bY[eI[1].toLowerCase()]) && void 0 !== QI ? QI : Number(eI[1]),
+                                   const Xs = null !== (Bs = Lm[Ys[1].toLowerCase()]) && void 0 !== Bs ? Bs : Number(Ys[1]),
```

#### 2442. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27358` → after: `L27358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27358) · [Before (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27358)

```diff
-                                       return null !== (RI = null === (sI = xY.exec(II)) || void 0 === sI ? void 0 : sI[1]) && void 0 !== RI ? RI : null
+                                       return null !== (ds = null === (xs = Vm.exec(ss)) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : null
```

#### 2443. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27362` → after: `L27362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27362) · [Before (L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27362)

```diff
-                                     zI = null !== (TI = RI.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== TI ? TI : [],
+                                     ws = null !== (Gs = ds.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== Gs ? Gs : [],
```

#### 2444. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27365` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27365) · [Before (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27365)

```diff
-                                   return null !== AI && 0 !== OI.length && JI && void 0 !== qI ? ov([`if (Date.now() - ${qI}[${AI}] >= ${6e4*gI}) {`, ...OI.map((II => `  ${II}`)), "}"].join("\n"), "onPlayerJoin", WI) : null
+                                   return null !== Ns && 0 !== Es.length && Ls && void 0 !== Vs ? jS([`if (Date.now() - ${Vs}[${Ns}] >= ${6e4*Xs}) {`, ...Es.map((ss => `  ${ss}`)), "}"].join("\n"), "onPlayerJoin", fs) : null
```

#### 2445. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27381` → after: `L27381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27381) · [Before (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27381)

```diff
-                                     }))).size ? RI[0] : null !== (AI = null === (cI = jY(WI, II, sI)[0]) || void 0 === cI ? void 0 : cI.event) && void 0 !== AI ? AI : null,
+                                     }))).size ? ds[0] : null !== (Ns = null === (Ks = Rm(fs, ss, xs)[0]) || void 0 === Ks ? void 0 : Ks.event) && void 0 !== Ns ? Ns : null,
```

#### 2446. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27397` → after: `L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27397) · [Before (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27397)

```diff
-                                   XI = new Set([...null !== (TI = JI.params) && void 0 !== TI ? TI : [], ...null !== (eI = JI.idNames) && void 0 !== eI ? eI : [], ...null !== (gI = null === (MI = JI.body) || void 0 === MI ? void 0 : MI.locals) && void 0 !== gI ? gI : []]),
+                                   Fs = new Set([...null !== (Gs = Ls.params) && void 0 !== Gs ? Gs : [], ...null !== (Ys = Ls.idNames) && void 0 !== Ys ? Ys : [], ...null !== (Xs = null === (rs = Ls.body) || void 0 === rs ? void 0 : rs.locals) && void 0 !== Xs ? Xs : []]),
```

#### 2447. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27401-L27402` → after: `L27401-L27402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27401-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27401-L27402) · [Before (L27401-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27401-L27402)

```diff
-                                       eI = null !== (RI = null === (WI = II.numberExpression) || void 0 === WI ? void 0 : WI.trim()) && void 0 !== RI ? RI : "",
-                                       gI = null === TI ? void 0 : (null !== (QI = sI.functions) && void 0 !== QI ? QI : []).find((II => II.name === TI[TI.length - 1])),
+                                       Ys = null !== (ds = null === (fs = ss.numberExpression) || void 0 === fs ? void 0 : fs.trim()) && void 0 !== ds ? ds : "",
+                                       Xs = null === Gs ? void 0 : (null !== (Bs = xs.functions) && void 0 !== Bs ? Bs : []).find((ss => ss.name === Gs[Gs.length - 1])),
```

#### 2448. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27415` → after: `L27415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27415) · [Before (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27415)

```diff
-                               }(XI, qI, KI, kI) : null), [nI, XI, qI, KI, kI]), LI = null !== (RI = null === nI || void 0 === nI ? void 0 : nI.code) && void 0 !== RI ? RI : qI, CI = null !== (sI = null !== (QI = null === nI || void 0 === nI ? void 0 : nI.where) && void 0 !== QI ? … [truncated]
+                               }(Fs, Vs, Ws, ps) : null), [Us, Fs, Vs, Ws, ps]), ys = null !== (ds = null === Us || void 0 === Us ? void 0 : Us.code) && void 0 !== ds ? ds : Vs, Zs = null !== (xs = null !== (Bs = null === Us || void 0 === Us ? void 0 : Us.where) && void 0 !== Bs ? … [truncated]
```

#### 2449. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27440` → after: `L27440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27440) · [Before (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27440)

```diff
-                                 const RI = null === FI ? LI : FI.code;
+                                 const ds = null === Cs ? ys : Cs.code;
```

#### 2450. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27444` → after: `L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27444) · [Before (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27444)

```diff
-                                   runnable: null === sI || null === WI ? sI : {
+                                   runnable: null === xs || null === fs ? xs : {
```

#### 2451. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27450` → after: `L27450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27450) · [Before (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27450)

```diff
-                               }), [FI, LI, CI, KI, rI, dI]), VI = null !== (TI = null === iI || void 0 === iI ? void 0 : iI.code) && void 0 !== TI ? TI : null, DI = (0, WI.useMemo)((() => null === (null === iI || void 0 === iI ? void 0 : iI.once) || null === iI ? [] : [iI.once.na … [truncated]
+                               }), [Cs, ys, Zs, Ws, cs, Hs]), as = null !== (Gs = null === As || void 0 === As ? void 0 : As.code) && void 0 !== Gs ? Gs : null, ls = (0, fs.useMemo)((() => null === (null === As || void 0 === As ? void 0 : As.once) || null === As ? [] : [As.once.na … [truncated]
```

#### 2452. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27453` → after: `L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27453) · [Before (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27453)

```diff
-                                 const gI = (null !== (TI = QI.messages) && void 0 !== TI ? TI : []).filter((II => !II.text.includes("\u2026"))),
+                                 const Xs = (null !== (Gs = Bs.messages) && void 0 !== Gs ? Gs : []).filter((ss => !ss.text.includes("\u2026"))),
```

#### 2453. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27473` → after: `L27473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27473) · [Before (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27473)

```diff
-                                     line: null !== (cI = sI.line) && void 0 !== cI ? cI : null,
+                                     line: null !== (Ks = xs.line) && void 0 !== Ks ? Ks : null,
```

#### 2454. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27500` → after: `L27500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27500) · [Before (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27500)

```diff
-                                     line: null !== (wI = II.line) && void 0 !== wI ? wI : null,
+                                     line: null !== (is = ss.line) && void 0 !== is ? is : null,
```

#### 2455. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27505` → after: `L27505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27505) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27505)

```diff
-                                   kI = mO.test(`${null!==sI&&void 0!==sI?sI:""}\n${WI}`);
+                                   ps = lX.test(`${null!==xs&&void 0!==xs?xs:""}\n${fs}`);
```

#### 2456. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27515` → after: `L27515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27515) · [Before (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27515)

```diff
-                                   line: null !== (bI = EI.line) && void 0 !== bI ? bI : null,
+                                   line: null !== (us = Os.line) && void 0 !== us ? us : null,
```

#### 2457. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27518-L27519` → after: `L27518-L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27518-L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27518-L27519) · [Before (L27518-L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27518-L27519)

```diff
-                                 const xI = (null !== (eI = QI.calls) && void 0 !== eI ? eI : []).filter((II => "giveItem" === II.name && QO(II.where) === qI && void 0 !== II.strings[0]));
-                                 return VO.test(null !== sI && void 0 !== sI ? sI : "") && II.split("\n").some((II => /\bapi\.giveItem\s*\(/.test(II) && null !== JO(II, RI, QI, !0))) && xI.length > 0 ? {
+                                 const gs = (null !== (Ys = Bs.calls) && void 0 !== Ys ? Ys : []).filter((ss => "giveItem" === ss.name && YX(ss.where) === Vs && void 0 !== ss.strings[0]));
+                                 return oX.test(null !== xs && void 0 !== xs ? xs : "") && ss.split("\n").some((ss => /\bapi\.giveItem\s*\(/.test(ss) && null !== FX(ss, ds, Bs, !0))) && gs.length > 0 ? {
```

#### 2458. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27526` → after: `L27526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27526) · [Before (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27526)

```diff
-                                 const WI = new Set([...(null !== RI && void 0 !== RI ? RI : "").matchAll(sO)].map((II => {
+                                 const fs = new Set([...(null !== ds && void 0 !== ds ? ds : "").matchAll(BX)].map((ss => {
```

#### 2459. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27530-L27531` → after: `L27530-L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27530-L27531) · [Before (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27530-L27531)

```diff
-                                 return !!(null === RI || 0 === WI.size ? /\bonPlayerJoin\s*=/.test(II) : 1 === WI.size && WI.has("onPlayerJoin")) && (sK(II).split("\n").some((II => Pv.test(II) && yv.test(II))) || hv.test(null !== sI && void 0 !== sI ? sI : ""))
-                               }(VI, CI, wI)), [VI, CI, wI]), YI = fI && function(II) {
+                                 return !!(null === ds || 0 === fs.size ? /\bonPlayerJoin\s*=/.test(ss) : 1 === fs.size && fs.has("onPlayerJoin")) && (GS(ss).split("\n").some((ss => dS.test(ss) && xS.test(ss))) || fS.test(null !== xs && void 0 !== xs ? xs : ""))
+                               }(as, Zs, is)), [as, Zs, is]), Qs = Is && function(ss) {
```

#### 2460. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27533` → after: `L27533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27533) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27533)

```diff
-                               }(VI), UI = (0, WI.useMemo)((() => az(VI)), [VI]), GI = (0, WI.useMemo)((() => gJ(VI, CI, KI)), [VI, CI, KI]), uI = (0, WI.useMemo)((() => function(II, RI) {
+                               }(as), ks = (0, fs.useMemo)((() => DN(as)), [as]), Ps = (0, fs.useMemo)((() => EK(as, Zs, Ws)), [as, Zs, Ws]), ns = (0, fs.useMemo)((() => function(ss, ds) {
```

#### 2461. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27539` → after: `L27539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27539) · [Before (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27539)

```diff
-                                 for (const [, TI] of(0, tT.e)(WI, yH, tT.m)) hH.has(TI) || sI.has(TI) || OJ.has(TI) || PH.has(TI) || dl.has(TI) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(TI) || QI.includ … [truncated]
+                                 for (const [, Gs] of(0, QJ.g)(fs, fe, QJ.k)) Je.has(Gs) || xs.has(Gs) || NK.has(Gs) || xe.has(Gs) || Ur.has(Gs) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(Gs) || Bs.includ … [truncated]
```

#### 2462. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27541` → after: `L27541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27541) · [Before (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27541)

```diff
-                               }(VI, KI)), [VI, KI]), NI = (0, WI.useMemo)((() => Gp(VI, xI.apiNames)), [VI, xI.apiNames]), aI = (0, WI.useMemo)((() => Qp(VI, KI)), [VI, KI]), {
+                               }(as, Ws)), [as, Ws]), Ms = (0, fs.useMemo)((() => he(as, gs.apiNames)), [as, gs.apiNames]), ts = (0, fs.useMemo)((() => re(as, Ws)), [as, Ws]), {
```

#### 2463. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27544` → after: `L27544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27544) · [Before (L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27544)

```diff
-                                 const II = [...Cp(null !== LI && void 0 !== LI ? LI : "", oI, !0), ...Cp(EI, oI)];
+                                 const ss = [...ae(null !== ys && void 0 !== ys ? ys : "", hs, !0), ...ae(Os, hs)];
```

#### 2464. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27551` → after: `L27551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27551) · [Before (L27551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27551)

```diff
-                                 if (null === VI) return {
+                                 if (null === as) return {
```

#### 2465. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27566` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27566) · [Before (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27566)

```diff
-                                   const [, AI, cI, zI] = lI, JI = YO(cI), qI = null !== (QI = null === JI || void 0 === JI ? void 0 : JI.key) && void 0 !== QI ? QI : cI, XI = `${qI}: ${zI.trim()},`, wI = null === RI || null === (TI = Rl.exec(RI)) || void 0 === TI ? void 0 : TI[1] … [truncated]
+                                   const [, Ns, Ks, ws] = qs, Ls = PX(Ks), Vs = null !== (Bs = null === Ls || void 0 === Ls ? void 0 : Ls.key) && void 0 !== Bs ? Bs : Ks, Fs = `${Vs}: ${ws.trim()},`, is = null === ds || null === (Gs = Jr.exec(ds)) || void 0 === Gs ? void 0 : Gs[1] … [truncated]
```

#### 2466. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27577` → after: `L27577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27577) · [Before (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27577)

```diff
-                                     code: `${EI[1]} ${cI} = ${zI.trim()}`,
+                                     code: `${Os[1]} ${Ks} = ${ws.trim()}`,
```

#### 2467. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27593` → after: `L27593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27593) · [Before (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27593)

```diff
-                                     xI = void 0 !== kI && kI.startsWith(`${qI}:`) ? kI : null !== bI && bI[1] === cI ? `${qI}: ${bI[2].trim()},` : null;
+                                     gs = void 0 !== ps && ps.startsWith(`${Vs}:`) ? ps : null !== us && us[1] === Ks ? `${Vs}: ${us[2].trim()},` : null;
```

#### 2468. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27596` → after: `L27596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27596) · [Before (L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27596)

```diff
-                                     where: `${WI("Replace the line")} \`${xI}\` ${WI("inside")} \`${JI.object}\``
+                                     where: `${fs("Replace the line")} \`${gs}\` ${fs("inside")} \`${Ls.object}\``
```

#### 2469. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27599` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27599) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27599)

```diff
-                                     where: void 0 === wI ? `${WI("Replace the line starting")} \`${qI}:\` ${WI("inside")} \`${JI.object}\`` : RI
+                                     where: void 0 === is ? `${fs("Replace the line starting")} \`${Vs}:\` ${fs("inside")} \`${Ls.object}\`` : ds
```

#### 2470. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27601` → after: `L27601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27601) · [Before (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27601)

```diff
-                                 }(VI, CI, HI, SI, pI);
+                                 }(as, Zs, Rs, es, Ss);
```

#### 2471. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27606` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27606) · [Before (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27606)

```diff
-                               }), [VI, CI, HI, SI, pI]), RR = (0, WI.useMemo)((() => AK(yI, hI, KI)), [yI, hI, KI]), sR = (0, WI.useMemo)((() => null === yI || null === vI ? [] : function(II, RI) {
+                               }), [as, Zs, Rs, es, Ss]), xj = (0, fs.useMemo)((() => LS(sj, jj, Ws)), [sj, jj, Ws]), fj = (0, fs.useMemo)((() => null === sj || null === bs ? [] : function(ss, ds) {
```

#### 2472. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27610` → after: `L27610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27610) · [Before (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27610)

```diff
-                                     eI = null === TI ? void 0 : null !== (sI = RI.get(TI[1])) && void 0 !== sI ? sI : RI.get(null !== (WI = null === (QI = YO(TI[1])) || void 0 === QI ? void 0 : QI.key) && void 0 !== WI ? WI : ""),
+                                     Ys = null === Gs ? void 0 : null !== (xs = ds.get(Gs[1])) && void 0 !== xs ? xs : ds.get(null !== (fs = null === (Bs = PX(Gs[1])) || void 0 === Bs ? void 0 : Bs.key) && void 0 !== fs ? fs : ""),
```

#### 2473. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27620` → after: `L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27620) · [Before (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27620)

```diff
-                                 if (null !== mI) return null !== (II = mI.added) && void 0 !== II ? II : {
+                                 if (null !== zs) return null !== (ss = zs.added) && void 0 !== ss ? ss : {
```

#### 2474. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27628` → after: `L27628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27628) · [Before (L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27628)

```diff
-                                 }], ...JJ(VI, CI, KI, DI)];
+                                 }], ...FK(as, Zs, Ws, ls)];
```

#### 2475. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27643-L27646` → after: `L27643-L27646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27643-L27646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27643-L27646) · [Before (L27643-L27646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27643-L27646)

```diff
-                               }), [mI, iI, VI, CI, KI, DI]), QR = null === RR ? hI : 0 === WR.top.length ? SI("Paste at the bottom of your World Code") : WR.join.length > 0 ? SI("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === WR.top.leng … [truncated]
-                                 const II = null !== mI ? mI.unresolved : qJ(VI, CI, KI, DI);
-                                 return null === RR ? II : II.filter((II => !RR.params.includes(II)))
-                               }), [mI, VI, CI, KI, DI, RR]), eR = null === UI && null === GI && 0 === NI.length && 0 === uI.length && (null !== mI || 0 === TR.length) && !fI, gR = eR && (null === (null === iI || void 0 === iI ? void 0 : iI.once) || null !== (null === iI || void 0 … [truncated]
+                               }), [zs, As, as, Zs, Ws, ls]), Bj = null === xj ? jj : 0 === Jj.top.length ? es("Paste at the bottom of your World Code") : Jj.join.length > 0 ? es("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === Jj.top.leng … [truncated]
+                                 const ss = null !== zs ? zs.unresolved : iK(as, Zs, Ws, ls);
+                                 return null === xj ? ss : ss.filter((ss => !xj.params.includes(ss)))
+                               }), [zs, as, Zs, Ws, ls, xj]), Yj = null === ks && null === Ps && 0 === Ms.length && 0 === ns.length && (null !== zs || 0 === Gj.length) && !Is, Xj = Yj && (null === (null === As || void 0 === As ? void 0 : As.once) || null !== (null === As || void 0 … [truncated]
```

#### 2476. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27653` → after: `L27653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27653) · [Before (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27653)

```diff
-                                   return `${II.slice(0,TI)}${RI.test} && ${WI.cond}${II.slice(TI+WI.cond.length)}`
+                                   return `${ss.slice(0,Gs)}${ds.test} && ${fs.cond}${ss.slice(Gs+fs.cond.length)}`
```

#### 2477. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27657` → after: `L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27657) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27657)

```diff
-                                 return null === TI || /^(?:const|let|var|class|function)\b/.test(TI) || /;\s*\S/.test(Ov(TI)) ? [`if (${RI.test}) {`, ...QI.map((II => `  ${II}`)), "}"].join("\n") : `if (${RI.test}) ${TI}`
+                                 return null === Gs || /^(?:const|let|var|class|function)\b/.test(Gs) || /;\s*\S/.test(KR(Gs)) ? [`if (${ds.test}) {`, ...Bs.map((ss => `  ${ss}`)), "}"].join("\n") : `if (${ds.test}) ${Gs}`
```

#### 2478. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27665` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27665) · [Before (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27665)

```diff
-                               }(MR.after, OR) : lR ? null : gR && null === RR ? vn(Qr(yI, hI, KI, EI), EI, KI) : null), [MR, OR, lR, gR, RR, yI, hI, KI, EI]), cR = null !== (eI = null === mI || void 0 === mI ? void 0 : mI.added) && void 0 !== eI ? eI : null, zR = (0, WI.useMemo)( … [truncated]
+                               }(rj.after, Ej) : qj ? null : Xj && null === xj ? bH(Xb(sj, jj, Ws, Os), Os, Ws) : null), [rj, Ej, qj, Xj, xj, sj, jj, Ws, Os]), Kj = null !== (Ys = null === zs || void 0 === zs ? void 0 : zs.added) && void 0 !== Ys ? Ys : null, wj = (0, fs.useMemo)( … [truncated]
```

#### 2479. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27676` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27676) · [Before (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27676)

```diff
-                                 ["leftOut", (null !== (gI = null === FI || void 0 === FI ? void 0 : FI.leftOut.length) && void 0 !== gI ? gI : 0) > 0],
+                                 ["leftOut", (null !== (Xs = null === Cs || void 0 === Cs ? void 0 : Cs.leftOut.length) && void 0 !== Xs ? Xs : 0) > 0],
```

#### 2480. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27682` → after: `L27682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27682) · [Before (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27682)

```diff
-                               }))) || void 0 === OI ? void 0 : OI[0]) && void 0 !== MI ? MI : null, qR = II => !rI || JR === II, XR = qR("leftOut") ? LU(null !== (lI = null === FI || void 0 === FI ? void 0 : FI.leftOut) && void 0 !== lI ? lI : [], rI) : [], wR = (0, WI.useMemo)(( … [truncated]
+                               }))) || void 0 === Es ? void 0 : Es[0]) && void 0 !== rs ? rs : null, Vj = ss => !cs || Lj === ss, Fj = Vj("leftOut") ? cI(null !== (qs = null === Cs || void 0 === Cs ? void 0 : Cs.leftOut) && void 0 !== qs ? qs : [], cs) : [], ij = (0, fs.useMemo)(( … [truncated]
```

#### 2481. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27689` → after: `L27689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27689) · [Before (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27689)

```diff
-                                 if ((null !== (WI = RI.match(/\([^()]*\)/g)) && void 0 !== WI ? WI : []).some((II => !BZ.test(II))) || DZ.test(RI) || Wr(II)) return null;
+                                 if ((null !== (fs = ds.match(/\([^()]*\)/g)) && void 0 !== fs ? fs : []).some((ss => !av.test(ss))) || zv.test(ds) || Yb(ss)) return null;
```

#### 2482. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27694` → after: `L27694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27694) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27694)

```diff
-                                 return (0, tT.e)(eI, /return(?![\w$])/, tT.m).length > 0 || QI.body.locals.some((II => eJ(eI, II) && !TJ(eI, II))) ? null : {
+                                 return (0, QJ.g)(Ys, /return(?![\w$])/, QJ.k).length > 0 || Bs.body.locals.some((ss => rK(Ys, ss) && !XK(Ys, ss))) ? null : {
```

#### 2483. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27700-L27701` → after: `L27700-L27701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27700-L27701) · [Before (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27700-L27701)

```diff
-                                 const RI = II === hI ? wR : null,
-                                   sI = II === hI && null !== ZI && hI === ZI.name ? ZI : null;
+                                 const ds = ss === jj ? ij : null,
+                                   xs = ss === jj && null !== Ts && jj === Ts.name ? Ts : null;
```

#### 2484. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27716` → after: `L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27716) · [Before (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27716)

```diff
-                                       title: `${RI.after.source}, ${SI("line")} ${RI.after.line}: ${RI.after.text}`,
+                                       title: `${ds.after.source}, ${es("line")} ${ds.after.line}: ${ds.after.text}`,
```

#### 2485. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27742` → after: `L27742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27742) · [Before (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27742)

```diff
-                                       children: [(0, jI.jsx)(bI.b, {
+                                       children: [(0, vs.jsx)(us.e, {
```

#### 2486. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27747` → after: `L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27747) · [Before (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27747)

```diff
-                                       code: null !== (AI = null !== (cI = null === RR || void 0 === RR ? void 0 : RR.code) && void 0 !== cI ? cI : OR) && void 0 !== AI ? AI : yI,
+                                       code: null !== (Ns = null !== (Ks = null === xj || void 0 === xj ? void 0 : xj.code) && void 0 !== Ks ? Ks : Ej) && void 0 !== Ns ? Ns : sj,
```

#### 2487. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27752` → after: `L27752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27752) · [Before (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27752)

```diff
-                                       children: mY(null !== (zI = null !== (JI = null === RR || void 0 === RR ? void 0 : RR.code) && void 0 !== JI ? JI : OR) && void 0 !== zI ? zI : yI, "next-change-code", xI, "pasteCode")
+                                       children: Tm(null !== (ws = null !== (Ls = null === xj || void 0 === xj ? void 0 : xj.code) && void 0 !== Ls ? Ls : Ej) && void 0 !== ws ? ws : sj, "next-change-code", gs, "pasteCode")
```

#### 2488. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27791` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27791) · [Before (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27791)

```diff
-                                     }), "):", " ", null === BI.line ? `"${BI.text}"` : (0, jI.jsx)("code", {
+                                     }), "):", " ", null === os.line ? `"${os.text}"` : (0, vs.jsx)("code", {
```

#### 2489. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27874` → after: `L27874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27874) · [Before (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27874)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2490. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27892` → after: `L27892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27892) · [Before (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27892)

```diff
-                                   children: [QI > 0 && (QI === RI.length - 1 ? ` ${sI("and")} ` : ", "), (0, jI.jsx)("code", {
+                                   children: [Bs > 0 && (Bs === ds.length - 1 ? ` ${xs("and")} ` : ", "), (0, vs.jsx)("code", {
```

#### 2491. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27901` → after: `L27901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27901) · [Before (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27901)

```diff
-                               return II.length <= 1 ? null !== (sI = II[0]) && void 0 !== sI ? sI : "" : `${II.slice(0,-1).join(", ")} ${RI("and")} ${II[II.length-1]}`
+                               return ss.length <= 1 ? null !== (xs = ss[0]) && void 0 !== xs ? xs : "" : `${ss.slice(0,-1).join(", ")} ${ds("and")} ${ss[ss.length-1]}`
```

#### 2492. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27914` → after: `L27914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27914) · [Before (L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27914)

```diff
-                                   children: "gives" === RI.kind ? `${WI("You already give")} ${FU(RI.items,WI)}.` : WI(II ? "You already have this welcome message." : "You already have this message.")
+                                   children: "gives" === ds.kind ? `${fs("You already give")} ${vI(ds.items,fs)}.` : fs(ss ? "You already have this welcome message." : "You already have this message.")
```

#### 2493. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27926` → after: `L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27926) · [Before (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27926)

```diff
-                                   }), "): ", null === RI.line ? `"${RI.text}"` : (0, jI.jsx)("code", {
+                                   }), "): ", null === ds.line ? `"${ds.text}"` : (0, vs.jsx)("code", {
```

#### 2494. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27942` → after: `L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27942) · [Before (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27942)

```diff
-                                   children: `api.${RI}`
+                                   children: `api.${ds}`
```

#### 2495. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27957` → after: `L27957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27957) · [Before (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27957)

```diff
-                                   children: `const ${RI} = ${sI}`
+                                   children: `const ${ds} = ${xs}`
```

#### 2496. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27984` → after: `L27984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27984) · [Before (L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27984)

```diff
-                                 of null !== (AI = null === sI || void 0 === sI ? void 0 : sI.renames) && void 0 !== AI ? AI : []) {
+                                 of null !== (Ns = null === xs || void 0 === xs ? void 0 : xs.renames) && void 0 !== Ns ? Ns : []) {
```

#### 2497. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27990` → after: `L27990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L27990) · [Before (L27990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L27990)

```diff
-                                 }, `young-${cI}`))
+                                 }, `young-${Ks}`))
```

#### 2498. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28008` → after: `L28008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28008) · [Before (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28008)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2499. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28019` → after: `L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28019) · [Before (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28019)

```diff
-                               return 1 === sI.length ? `${RI("line")} ${sI[0]}` : `${RI("lines")} ${FU(sI.map(String),RI)}`
+                               return 1 === xs.length ? `${ds("line")} ${xs[0]}` : `${ds("lines")} ${vI(xs.map(String),ds)}`
```

#### 2500. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28035` → after: `L28035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28035) · [Before (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28035)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2501. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28098` → after: `L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28098) · [Before (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28098)

```diff
-                                 }), " ", WI ? eI : gI]
+                                 }), " ", fs ? Ys : Xs]
```

#### 2502. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28131` → after: `L28131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28131) · [Before (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28131)

```diff
-                                     children: [(0, jI.jsx)(bI.b, {
+                                     children: [(0, vs.jsx)(us.e, {
```

#### 2503. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28177` → after: `L28177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28177) · [Before (L28177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28177)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2504. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28221` → after: `L28221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28221) · [Before (L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28221)

```diff
-                                     children: "insert" === RI.kind ? `  ${II}` : II
+                                     children: "insert" === ds.kind ? `  ${ss}` : ss
```

#### 2505. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28223` → after: `L28223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28223) · [Before (L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28223)

```diff
-                                 }, `added-${sI}`))), "insert" === RI.kind && RI.next.map(((II, RI) => (0, jI.jsxs)("span", {
+                                 }, `added-${xs}`))), "insert" === ds.kind && ds.next.map(((ss, ds) => (0, vs.jsxs)("span", {
```

#### 2506. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28229` → after: `L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28229) · [Before (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28229)

```diff
-                                     children: `  ${II}`
+                                     children: `  ${ss}`
```

#### 2507. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28231` → after: `L28231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28231) · [Before (L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28231)

```diff
-                                 }, `next-${RI}`))), "insert" === RI.kind && RI.next.length >= GU && (0, jI.jsxs)("span", {
+                                 }, `next-${ds}`))), "insert" === ds.kind && ds.next.length >= oI && (0, vs.jsxs)("span", {
```

#### 2508. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28263` → after: `L28263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28263) · [Before (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28263)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2509. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28323` → after: `L28323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28323) · [Before (L28323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28323)

```diff
-                               return [II, ...RI.map((II => "string" === typeof II ? II : "code" in II ? II.code : ""))].join(" ")
+                               return [ss, ...ds.map((ss => "string" === typeof ss ? ss : "code" in ss ? ss.code : ""))].join(" ")
```

#### 2510. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28336` → after: `L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28336) · [Before (L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28336)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2511. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28339` → after: `L28339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28339) · [Before (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28339)

```diff
-                                 }), QI("Your events"), (0, jI.jsx)(bI.b, {
+                                 }), Bs("Your events"), (0, vs.jsx)(us.e, {
```

#### 2512. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28347` → after: `L28347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28347) · [Before (L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28347)

```diff
-                                 return void 0 === WI ? null : `${RI("Only")} ${Ie(WI)} ${RI("players this week, so these are hints.")}`
+                                 return void 0 === fs ? null : `${ds("Only")} ${fB(fs)} ${ds("players this week, so these are hints.")}`
```

#### 2513. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28357` → after: `L28357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28357) · [Before (L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28357)

```diff
-                                     eI = "spot" === TI.kind && cz(II.eventType) && "" !== TI.value ? `${II.eventType}: ${TI.value}` : null,
+                                     Ys = "spot" === Gs.kind && LN(ss.eventType) && "" !== Gs.value ? `${ss.eventType}: ${Gs.value}` : null,
```

#### 2514. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28399` → after: `L28399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28399) · [Before (L28399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28399)

```diff
-                                   missing: `${QI("Want to see what players do? Add one tracking line: see")} "${null!==WI&&void 0!==WI?WI:""}" ${QI("below.")}`,
+                                   missing: `${Bs("Want to see what players do? Add one tracking line: see")} "${null!==fs&&void 0!==fs?fs:""}" ${Bs("below.")}`,
```

#### 2515. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28408` → after: `L28408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28408) · [Before (L28408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28408)

```diff
-                                   const II = TI.days < 7 ? ` (${TI.days} ${1===TI.days?QI("day"):QI("days")})` : "",
+                                   const ss = Gs.days < 7 ? ` (${Gs.days} ${1===Gs.days?Bs("day"):Bs("days")})` : "",
```

#### 2516. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28410` → after: `L28410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28410) · [Before (L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28410)

```diff
-                                   eI = 0 === TI.players ? QI("No players this week, so treat the reasons below as guesses.") : `${QI("Only")} ${TI.players} ${RI}${II}: ${QI("too few to tell why people leave, so treat the reasons below as guesses.")}`, gI = TI.eventTypes
+                                   Ys = 0 === Gs.players ? Bs("No players this week, so treat the reasons below as guesses.") : `${Bs("Only")} ${Gs.players} ${ds}${ss}: ${Bs("too few to tell why people leave, so treat the reasons below as guesses.")}`, Xs = Gs.eventTypes
```

#### 2517. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28413` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28413) · [Before (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28413)

```diff
-                                 0 === RI.length && gI.length > 0 ? MI = [`${QI("You already log")} `, ...iS(gI.slice(0, mS), QI), `: ${QI("they will say more as players come.")}`] : 0 === RI.length && null !== WI && (MI = [`${QI("Start with the line under")} "${WI}" ${QI("below." … [truncated]
+                                 0 === ds.length && Xs.length > 0 ? rs = [`${Bs("You already log")} `, ...ou(Xs.slice(0, mu), Bs), `: ${Bs("they will say more as players come.")}`] : 0 === ds.length && null !== fs && (rs = [`${Bs("Start with the line under")} "${fs}" ${Bs("below." … [truncated]
```

#### 2518. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28415` → after: `L28415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28415) · [Before (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28415)

```diff
-                                 return RI.length > 0 ? OI = [`${QI("Studio shows each one after about")} ${zS} ${QI("players send it")}: `, {
+                                 return ds.length > 0 ? Es = [`${Bs("Studio shows each one after about")} ${iu} ${Bs("players send it")}: `, {
```

#### 2519. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28417` → after: `L28417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28417) · [Before (L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28417)

```diff
-                                 }] : "fewPlayers" === TI.kind && (OI = [`${QI("Studio can say why players leave after about")} ${cS} ${QI("players a week")}: `, {
+                                 }] : "fewPlayers" === Gs.kind && (Es = [`${Bs("Studio can say why players leave after about")} ${Fu} ${Bs("players a week")}: `, {
```

#### 2520. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28430` → after: `L28430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28430) · [Before (L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28430)

```diff
-                               }), zI = `${sI.length} ${1===sI.length?gI("event to log"):gI("events to log")}`;
+                               }), ws = `${xs.length} ${1===xs.length?Xs("event to log"):Xs("events to log")}`;
```

#### 2521. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28437` → after: `L28437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28437) · [Before (L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28437)

```diff
-                                   children: [(0, jI.jsx)(bI.b, {
+                                   children: [(0, vs.jsx)(us.e, {
```

#### 2522. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28452` → after: `L28452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28452) · [Before (L28452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28452)

```diff
-                                 }), 0 === sI.length ? cI : (0, jI.jsxs)("details", {
+                                 }), 0 === xs.length ? Ks : (0, vs.jsxs)("details", {
```

#### 2523. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28455` → after: `L28455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28455) · [Before (L28455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28455)

```diff
-                                     children: [(0, jI.jsx)(bI.b, {
+                                     children: [(0, vs.jsx)(us.e, {
```

#### 2524. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28509` → after: `L28509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28509) · [Before (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28509)

```diff
-                                           className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${II.verdict}`,
+                                           className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${ss.verdict}`,
```

#### 2525. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28521` → after: `L28521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28521) · [Before (L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28521)

```diff
-                                     className: `StudioAiJourneyStep StudioAiJourneyStep-${II.verdict}`,
+                                     className: `StudioAiJourneyStep StudioAiJourneyStep-${ss.verdict}`,
```

#### 2526. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28557` → after: `L28557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28557) · [Before (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28557)

```diff
-                                 children: [(0, jI.jsx)(bI.b, {
+                                 children: [(0, vs.jsx)(us.e, {
```

#### 2527. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28608` → after: `L28608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28608) · [Before (L28608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28608)

```diff
-                               } = (0, JI.H)(), [FI, iI] = (0, WI.useState)(null), mI = null !== kI && function(II) {
+                               } = (0, Ls.I)(), [Cs, As] = (0, fs.useState)(null), zs = null !== ps && function(ss) {
```

#### 2528. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28622` → after: `L28622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28622) · [Before (L28622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28622)

```diff
-                               const VI = (0, WI.useMemo)((() => null === FI || null === kI ? null : {
+                               const as = (0, fs.useMemo)((() => null === Cs || null === ps ? null : {
```

#### 2529. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L28628-L28629` → after: `L28628-L28629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR28628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L28628-L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/110.js#L28628-L28629) · [Before (L28628-L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/110.js#L28628-L28629)

```diff
-                                   for (const [, sI] of(0, tT.e)(II, Up, tT.m))
-                                     if (!RI.has(`api.${sI}`)) return !0;
+                                   for (const [, xs] of(0, QJ.g)(ss, te, QJ.k))
+                                     if (!ds.has(`api.${xs}`)) return !0;
```
