# Changed — Bundle Modifications Report (Part 121 / 140)

- **Updated at**: `2026-12-30T00:22 JST`
- **Part**: `121 / 140` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (182 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f)

#### 6. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === ek.source) return ek.why ? `? (${ek.why})` : "?";
-       const Ck = "client_hints" === ek.source && "windows" === kk.os ? `${Gk(ek.version)}, ` : "";
-       return `${ek.version} (${Ck}${Tk[ek.source]})`
+       if ("none" === bh.source) return bh.why ? `? (${bh.why})` : "?";
+       const Bh = "client_hints" === bh.source && "windows" === hh.os ? `${Zh(bh.version)}, ` : "";
+       return `${bh.version} (${Bh}${kh[bh.source]})`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (ek = kk.fullVersionList) && void 0 !== ek ? ek : []).filter((kk => {
+       return (null !== (bh = hh.fullVersionList) && void 0 !== bh ? bh : []).filter((hh => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== ek ? ek : Ck[0];
-       return null !== Xk && void 0 !== Xk ? Xk : null
+         }))) && void 0 !== bh ? bh : Bh[0];
+       return null !== xh && void 0 !== xh ? xh : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${ek} ${Ck}`
+         return `${bh} ${Bh}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${kk.platform} ${kk.platformVersion||"?"}, ${ek.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
+       return `${hh.platform} ${hh.platformVersion||"?"}, ${bh.join(", ")||"?"}, ${hh.architecture||"?"} ${hh.bitness||"?"}-bit, model ${hh.model||"?"}, mobile ${hh.mobile}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   43585: (kk, ek, Ck) => {
+   43300: (hh, bh, Bh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var Xk = Ck(6347),
-       Sk = Ck(43594),
-       Tk = Ck(43567);
+     var xh = Bh(6183),
+       Vh = Bh(43304),
+       kh = Bh(43286);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let Ck = Pk(`?${ek}`).slice(1);
-       return Ck === ek && (Ck = Jk(ek)), Ck === ek ? kk : encodeURIComponent(Ck)
+       let Bh = fh(`?${bh}`).slice(1);
+       return Bh === bh && (Bh = th(bh)), Bh === bh ? hh : encodeURIComponent(Bh)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const Tk = (null !== (Sk = Qk(Ck)) && void 0 !== Sk ? Sk : Ck).toLowerCase();
-         if (ik.has(Tk)) return `${ek}${Ck}=${Vk}`;
-         if (Gk.has(Tk) && "" !== Xk) return `${ek}${Ck}=<masked>`;
+         const kh = (null !== (Vh = Hh(Bh)) && void 0 !== Vh ? Vh : Bh).toLowerCase();
+         if (vh.has(kh)) return `${bh}${Bh}=${Rh}`;
+         if (Zh.has(kh) && "" !== xh) return `${bh}${Bh}=<masked>`;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return wk === Xk ? kk : `${ek}${Ck}=${wk}`
-       })).replace(dk, `$1${Vk}`) : kk
+         return Oh === xh ? hh : `${bh}${Bh}=${Oh}`
+       })).replace(oh, `$1${Rh}`) : hh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return Kk.test(kk) ? Vk : Pk(kk)
+       return Th.test(hh) ? Rh : fh(hh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               Ck && "object" === typeof Ck && (ek.type === Xk.e.Plugin && "string" === typeof kk.plugin && kk.plugin.includes("console") ? Uk(Ck) : yk(Ck))
+               Bh && "object" === typeof Bh && (bh.type === xh.c.Plugin && "string" === typeof hh.plugin && hh.plugin.includes("console") ? lh(Bh) : wh(Bh))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === Xk ? ek.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : fk.has(Xk) && "A" !== Ck.tagName ? ck(kk, ek) : lk.has(Xk) || pk.has(Xk) || Xk.startsWith("data-pad-") && !nk.has(Xk) ? ek : ek.replace(/\S/g, "*")
+       return "style" === xh ? bh.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Lh.has(xh) && "A" !== Bh.tagName ? Kh(hh, bh) : ih.has(xh) || Yh.has(xh) || xh.startsWith("data-pad-") && !Qh.has(xh) ? bh : bh.replace(/\S/g, "*")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [Ck = "", ...Xk] = ek.pathname.split("/").slice(1), Sk = `/${Ck}${Xk.some((kk=>""!==kk))?"/*":""}`;
-       return kk.startsWith("/") ? Sk : `${ek.origin}${Sk}`
+       const [Bh = "", ...xh] = bh.pathname.split("/").slice(1), Vh = `/${Bh}${xh.some((hh=>""!==hh))?"/*":""}`;
+       return hh.startsWith("/") ? Vh : `${bh.origin}${Vh}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(kk.properties.$snapshot_data), rk(kk.properties), "$screen" === kk.event && String(kk.properties.$screen_name).startsWith("custom: ") && (kk.properties.$screen_name = `custom: ${String(kk.properties.game_analytics_id)}`), rk(kk.properties.$set), rk(kk.properties.$set_once … [truncated]
+       }(hh.properties.$snapshot_data), Sh(hh.properties), "$screen" === hh.event && String(hh.properties.$screen_name).startsWith("custom: ") && (hh.properties.$screen_name = `custom: ${String(hh.properties.game_analytics_id)}`), Sh(hh.properties.$set), Sh(hh.properties.$set_once … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const jk = Xk.j.map((kk => `.${kk}`)).join(", "),
+     const Nh = xh.f.map((hh => `.${hh}`)).join(", "),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== ek && void 0 !== ek && ek.closest(jk) && !ek.closest(Lk) ? kk : kk.replace(/\S/g, "*")
+       return null !== bh && void 0 !== bh && bh.closest(Nh) && !bh.closest(gh) ? hh : hh.replace(/\S/g, "*")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: kk.showsChat ? Ik : null,
+             maskTextFn: hh.showsChat ? Dh : null,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...sk, (ek = kk.ownOrigins, `img[src^="http"]${ek.map((kk=>`:not([src^="${kk}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: kk.showsChat ? Lk : `${Lk}, ${jk}`,
+             blockSelector: [...ch, (bh = hh.ownOrigins, `img[src^="http"]${bh.map((hh=>`:not([src^="${hh}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: hh.showsChat ? gh : `${gh}, ${Nh}`,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: kk.showsInputs ? Dk : null
+             maskInputFn: hh.showsInputs ? qh : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L363` → after: `L360-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L360-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L371) · [Before (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L363)

```diff
-     var Hk = Ck(6429),
-       vk = Ck(7527),
-       mk = Ck(7545),
-       Ok = Ck(937),
+     var Gh = Bh(6260),
+       yh = Bh(7317),
+       Ph = Bh(7331),
+       rh = Bh(925),
+       Uh = Bh(933),
+       Ah = Bh(6239),
+       Mh = Bh(2280),
+       Eh = Bh(14184),
+       uh = Bh(14179),
+       hb = Bh(87),
+       bb = Bh(944),
+       Bb = Bh(1043),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L365-L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L373) · [Before (L365-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L365-L373)

```diff
-       Nk = Ck(6405),
-       Bk = Ck(2421),
-       Fk = Ck(14322),
-       ke = Ck(14320),
-       ee = Ck(116),
-       Ce = Ck(959),
-       Xe = Ck(1086),
-       Se = Ck(963),
-       oe = Ck(7563);
+       Vb = Bh(7359);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, Se.c)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, xb.g)()) / 100],
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (kk = ["rec2020", "p3"].find((kk => matchMedia(`(color-gamut: ${kk})`).matches))) && void 0 !== kk ? kk : "srgb"],
+         ["display_gamut", null !== (hh = ["rec2020", "p3"].find((hh => matchMedia(`(color-gamut: ${hh})`).matches))) && void 0 !== hh ? hh : "srgb"],
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, gk.A)()],
-         ["gpu_class", (0, Ok.r)(kk)],
-         ["gpu_model", (0, gk.D)()]
+         ["gpu_family", (0, Uh.x)()],
+         ["gpu_class", (0, rh.p)(hh)],
+         ["gpu_model", (0, Uh.y)()]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== kk && we.test(kk) ? kk : null
+       return void 0 !== hh && Ob.test(hh) ? hh : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, ke.c)(), (0, oe.q)()]).then((kk => {
+         Promise.all([(0, uh.b)(), (0, Vb.q)()]).then((hh => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               Tk = null === kk ? null : (0, Fk.e)(kk),
+               kh = null === hh ? null : (0, Eh.c)(hh),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: Xe.o,
-                 hintsPlatformVersion: null !== Sk && void 0 !== Sk ? Sk : void 0
+                 appIosVersion: Bb.p,
+                 hintsPlatformVersion: null !== Vh && void 0 !== Vh ? Vh : void 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, oe.d)()],
-               ["cpu_architecture", (0, oe.h)()],
+               ["android_model", (0, Vb.b)()],
+               ["cpu_architecture", (0, Vb.i)()],
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== Tk && null !== wk ? `${Tk.brand.slice(0,40)} ${wk}` : null],
-               ["real_os_version", null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.version) && void 0 !== ek ? ek : null],
-               ["real_os_version_source", null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.source) && void 0 !== Ck ? Ck : null],
-               ["windows_release", "windows" === Xk && null !== Sk ? (0, Fk.o)(Sk) : null]
+               ["browser_full_version", null !== kh && null !== Oh ? `${kh.brand.slice(0,40)} ${Oh}` : null],
+               ["real_os_version", null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.version) && void 0 !== bh ? bh : null],
+               ["real_os_version_source", null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.source) && void 0 !== Bh ? Bh : null],
+               ["windows_release", "windows" === xh && null !== Vh ? (0, Eh.p)(Vh) : null]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const Ck = null !== (kk = null === (ek = Bk.appBridge.appHello) || void 0 === ek ? void 0 : ek.build) && void 0 !== kk ? kk : "";
+             const Bh = null !== (hh = null === (bh = Mh.appBridge.appHello) || void 0 === bh ? void 0 : bh.build) && void 0 !== hh ? hh : "";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L444)

```diff
-               ["app_build", Te.test(Ck) ? Ck : null]
+               ["app_build", kb.test(Bh) ? Bh : null]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, Nk.k)((kk => {
+         })), (0, Ah.p)((hh => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const ek = (0, Hk.h)(kk, "TV");
+         const bh = (0, Gh.i)(hh, "jR");
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, mk.l)(Ck)]
+           ["refresh_hz_band", (0, Ph.h)(Bh)]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var ue = Ck(438),
-       Ke = Ck(814);
+     var Wb = Bh(423),
+       Tb = Bh(810);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (ek = Ck.recording_reason) && void 0 !== ek ? ek : "unknown",
+         panel_entry_reason: null !== (bh = Bh.recording_reason) && void 0 !== bh ? bh : "unknown",
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [Xk, Sk] of Object.entries(ek)) Ck[`${kk}${Xk}`] = Sk;
+       for (const [xh, Vh] of Object.entries(bh)) Bh[`${hh}${xh}`] = Vh;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var ce = Ck(1227),
-       Ae = Ck(8021);
+     var Kb = Bh(1189),
+       mb = Bh(7781);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (Xk = null === (Sk = Ck) || void 0 === Sk ? void 0 : Sk.suppressed) && void 0 !== Xk ? Xk : 0
+           suppressed: null !== (xh = null === (Vh = Bh) || void 0 === Vh ? void 0 : Vh.suppressed) && void 0 !== xh ? xh : 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return Xk.pathname = `${Xk.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(ek)}`, Xk.searchParams.set("timestamp", String(Math.round(Ck - 5e3))), Xk.toString()
+       return xh.pathname = `${xh.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(bh)}`, xh.searchParams.set("timestamp", String(Math.round(Bh - 5e3))), xh.toString()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (Sk = ek.fingerprint) && void 0 !== Sk ? Sk : null,
+           error_fingerprint: null !== (Vh = bh.fingerprint) && void 0 !== Vh ? Vh : null,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(Ck, (null !== (ek = this.unboundKeyPresses.get(Ck)) && void 0 !== ek ? ek : 0) + Xk)
+           this.unboundKeyPresses.set(Bh, (null !== (bh = this.unboundKeyPresses.get(Bh)) && void 0 !== bh ? bh : 0) + xh)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (kk = this.gamesJoined[0]) && void 0 !== kk ? kk : "",
+             first_game: null !== (hh = this.gamesJoined[0]) && void 0 !== hh ? hh : "",
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const Ck = null !== (ek = this.firstGame.leftAtMs) && void 0 !== ek ? ek : kk;
-         return null !== Ck && Ck - this.firstGame.joinedAtMs < Xk.x
-       }
-     }
-     var ne = Ck(745),
-       fe = Ck(460),
-       Ze = Ck(156),
-       ae = Ck(1340),
-       qe = Ck(149),
-       be = Ck(21),
-       re = Ck(2756),
-       Me = Ck(1817),
-       je = Ck(26),
-       Le = Ck(1808),
-       ze = Ck(1635),
-       he = Ck(2064),
- ... (5 more removed lines; see GitHub link above)
+         const Bh = null !== (bh = this.firstGame.leftAtMs) && void 0 !== bh ? bh : hh;
+         return null !== Bh && Bh - this.firstGame.joinedAtMs < xh.n
+       }
+     }
+     var Qb = Bh(734),
+       Lb = Bh(437),
+       pb = Bh(133),
+       db = Bh(1305),
+       Ib = Bh(128),
+       Jb = Bh(19),
+       Sb = Bh(2639),
+       ab = Bh(1757),
+       Nb = Bh(23),
+       gb = Bh(1748),
+       Fb = Bh(1594),
+       sb = Bh(1968),
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", kk.message, kk.filename ? `${kk.filename}:${kk.lineno}:${kk.colno}` : null, ek instanceof Error ? ek.name : null, (0, Ie.d)(kk))
+             this.captureError("error", hh.message, hh.filename ? `${hh.filename}:${hh.lineno}:${hh.colno}` : null, bh instanceof Error ? bh.name : null, (0, Db.c)(hh))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691)

```diff
-             this.captureError("unhandled_rejection", ek instanceof Error ? ek.message : String(ek), null, ek instanceof Error ? ek.name : null, (0, Ie.d)(kk))
-           })), je.k.subscribe("unrecoverableError", (kk => {
+             this.captureError("unhandled_rejection", bh instanceof Error ? bh.message : String(bh), null, bh instanceof Error ? bh.name : null, (0, Db.c)(hh))
+           })), Nb.i.subscribe("unrecoverableError", (hh => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   wk = !(null !== Xk && ek.startTime - Xk.endMs < 50) || ek.duration >= 3 * (null !== (Ck = null === (Sk = Xk) || void 0 === Sk ? void 0 : Sk.durationMs) && void 0 !== Ck ? Ck : 0);
+                   Oh = !(null !== xh && bh.startTime - xh.endMs < 50) || bh.duration >= 3 * (null !== (Bh = null === (Vh = xh) || void 0 === Vh ? void 0 : Vh.durationMs) && void 0 !== Bh ? Bh : 0);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, te.j)(ek)
+                   mainThreadMs: (0, jb.l)(bh)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const ek = (0, ze.sb)().gameRender();
+         const bh = (0, Fb.Jb)().gameRender();
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const Ck = null !== (kk = ek.contextEvents) && void 0 !== kk ? kk : ek.canvas;
+         const Bh = null !== (hh = bh.contextEvents) && void 0 !== hh ? hh : bh.canvas;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const ik = this.errorThrottle.allow(`${kk}:${wk}`, Date.now());
+         const vh = this.errorThrottle.allow(`${hh}:${Oh}`, Date.now());
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(Xk.u.error, {
+         }), this.replay.addReplayMarker(xh.l.error, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           GV: Math.round(ek),
+           yR: Math.round(bh),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var He = Ck(10433),
-       ve = Ck(447),
-       me = Ck(1386);
+     var Gb = Bh(10172),
+       yb = Bh(429),
+       Pb = Bh(1342);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         ek - (null !== Ck && void 0 !== Ck ? Ck : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Xk && Sk && Tk && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         bh - (null !== Bh && void 0 !== Bh ? Bh : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && xh && Vh && kh && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const Fe = He.e.indexOf("first_input"),
-       kC = He.e.indexOf("first_move"),
+     const Eb = Gb.i.indexOf("first_input"),
+       ub = Gb.i.indexOf("first_move"),
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = kk, this.quitContext = ek, this.deps = Ck, this.ladder = new Oe(He.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ye({
+         this.replay = hh, this.quitContext = bh, this.deps = Bh, this.ladder = new rb(Gb.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new wb({
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), je.k.subscribe("sessionReplayStayOpened", (kk => {
+         this.reachStep("page_loaded"), Nb.i.subscribe("sessionReplayStayOpened", (hh => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), je.k.subscribe("pointerLockUpdate", (kk => {
+         })), Nb.i.subscribe("pointerLockUpdate", (hh => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), je.k.subscribe("localBlockMined", (() => {
+         })), Nb.i.subscribe("localBlockMined", (() => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), je.k.subscribe("blockChangeRefused", (() => {
+         })), Nb.i.subscribe("blockChangeRefused", (() => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), je.k.subscribe("controlsTutorialShown", (kk => {
+         })), Nb.i.subscribe("controlsTutorialShown", (hh => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), je.k.subscribe("showShopTouchTutorial", (() => {
+         })), Nb.i.subscribe("showShopTouchTutorial", (() => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), je.k.subscribe("appManagerUpdated|menuStack", (kk => {
+         })), Nb.i.subscribe("appManagerUpdated|menuStack", (hh => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new Oe(He.e, "first_move"),
+           ladder: new rb(Gb.i, "first_move"),
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (kk = this.quitContext.getLastInputAtMs()) && void 0 !== kk ? kk : 0, null !== (ek = null === (Ck = this.currentStay) || void 0 === Ck ? void 0 : Ck.playableAtMs) && void 0 !== ek ? ek : 0),
+           lastInputAtMs: Math.max(null !== (hh = this.quitContext.getLastInputAtMs()) && void 0 !== hh ? hh : 0, null !== (bh = null === (Bh = this.currentStay) || void 0 === Bh ? void 0 : Bh.playableAtMs) && void 0 !== bh ? bh : 0),
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const Ck = (0, me.M)(kk);
+         const Bh = (0, Pb.I)(hh);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const Xk = "pause" === Ck.kind || Ck.page === ve.q.SETTINGS;
-         this.menuOpened("pause" === Ck.kind ? "pause" : Ck.page, Xk ? "first_settings_open" : null), Xk && !(0, me.e)(ek) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const xh = "pause" === Bh.kind || Bh.page === yb.o.SETTINGS;
+         this.menuOpened("pause" === Bh.kind ? "pause" : Bh.page, xh ? "first_settings_open" : null), xh && !(0, Pb.i)(bh) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const ek = `controls_tutorial_${kk}`;
+         const bh = `controls_tutorial_${hh}`;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== kk && kk.unboundKeyPresses < He.i && (kk.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== hh && hh.unboundKeyPresses < Gb.k && (hh.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (kk = this.ladder.furthest) && void 0 !== kk ? kk : "",
+           furthest_step: null !== (hh = this.ladder.furthest) && void 0 !== hh ? hh : "",
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999)

```diff
-         null !== this.ladder.reach(kk) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Xk.u.step, {
-           step: He.b.indexOf(kk)
+         null !== this.ladder.reach(hh) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(xh.l.step, {
+           step: Gb.e.indexOf(hh)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (Ck = ek.ladder.furthest) && void 0 !== Ck ? Ck : void 0,
+           furthestStep: null !== (Bh = bh.ladder.furthest) && void 0 !== Bh ? Bh : void 0,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           Xk = null !== (kk = null === (ek = this.currentStay) || void 0 === ek ? void 0 : ek.playableAtMs) && void 0 !== kk ? kk : null;
+           xh = null !== (hh = null === (bh = this.currentStay) || void 0 === bh ? void 0 : bh.playableAtMs) && void 0 !== hh ? hh : null;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Xk.u.frustration, {
-           signal: He.d.indexOf(kk)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(xh.l.frustration, {
+           signal: Gb.h.indexOf(hh)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (kk = null === (ek = this.currentStay) || void 0 === ek ? void 0 : ek.ladder.furthestStepIndex) && void 0 !== kk ? kk : 1 / 0) < kC) {
+         if (0 === this.moveSubscriptions.length && (null !== (hh = null === (bh = this.currentStay) || void 0 === bh ? void 0 : bh.ladder.furthestStepIndex) && void 0 !== hh ? hh : 1 / 0) < ub) {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [je.k.subscribe("usedKeyboard", kk), je.k.subscribe("stickMoved", kk)]
+           this.moveSubscriptions = [Nb.i.subscribe("usedKeyboard", hh), Nb.i.subscribe("stickMoved", hh)]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const kk of this.moveSubscriptions) je.k.unsubscribe(kk);
+         for (const hh of this.moveSubscriptions) Nb.i.unsubscribe(hh);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (ek = SC.find((ek => kk.includes(ek)))) && void 0 !== ek ? ek : "none"
+       return null !== (bh = xB.find((bh => hh.includes(bh)))) && void 0 !== bh ? bh : "none"
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return TC(ek.lastHitchAtMs, kk.nowMs, 15e3) && Sk.push("quit_after_hitch"), TC(ek.lastDeathAtMs, kk.nowMs, 15e3) && Sk.push("quit_after_death"), kk.loading ? Sk.push("quit_during_load") : "page" !== kk.quitFrom || kk.inGame && !kk.menuOpen || Sk.push("quit_in_menu"),  … [truncated]
+             return kB(bh.lastHitchAtMs, hh.nowMs, 15e3) && Vh.push("quit_after_hitch"), kB(bh.lastDeathAtMs, hh.nowMs, 15e3) && Vh.push("quit_after_death"), hh.loading ? Vh.push("quit_during_load") : "page" !== hh.quitFrom || hh.inGame && !hh.menuOpen || Vh.push("quit_in_menu"),  … [truncated]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return TC(ek.lastDeathAtMs, kk, 1e4) || TC(null !== (Ck = ek.lastErrorAtMs) && void 0 !== Ck ? Ck : null, kk, 1e4)
+             return kB(bh.lastDeathAtMs, hh, 1e4) || kB(null !== (Bh = bh.lastErrorAtMs) && void 0 !== Bh ? Bh : null, hh, 1e4)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         ek.includes("quit_during_load") && (Xk.last_load_step = null !== (Sk = this.lastLoadStep) && void 0 !== Sk ? Sk : "none");
-         null !== kk.gameName && (Xk.game_name_with_variation = kk.gameName, Xk.game_name = (0, Ze.Kb)(kk.gameName));
+         bh.includes("quit_during_load") && (xh.last_load_step = null !== (Vh = this.lastLoadStep) && void 0 !== Vh ? Vh : "none");
+         null !== hh.gameName && (xh.game_name_with_variation = hh.gameName, xh.game_name = (0, pb.wb)(hh.gameName));
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var GC = Ck(10447);
+     var ZB = Bh(10179);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1263) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1263)

```diff
-             in_game: "inGame" === be.b.get("gameState"),
+             in_game: "inGame" === Jb.d.get("gameState"),
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), je.k.subscribe("leaveGame", (() => {
+         })), Nb.i.subscribe("leaveGame", (() => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const Sk = null !== (ek = (0, GC.j)(kk)) && void 0 !== ek ? ek : kk;
-         this.counts.set(Sk, (null !== (Ck = this.counts.get(Sk)) && void 0 !== Ck ? Ck : 0) + 1), this.timer ??= setTimeout((() => {
+         const Vh = null !== (bh = (0, ZB.j)(hh)) && void 0 !== bh ? bh : hh;
+         this.counts.set(Vh, (null !== (Bh = this.counts.get(Vh)) && void 0 !== Bh ? Bh : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, Ze.Kb)(this.game),
+           game_name: null === this.game ? null : (0, pb.wb)(this.game),
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var YC = Ck(417);
+     var nB = Bh(395);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (ek = null === (Ck = YC.k[kk]) || void 0 === Ck ? void 0 : Ck.toLowerCase()) && void 0 !== ek ? ek : String(kk)
+       return null !== (bh = null === (Bh = nB.j[hh]) || void 0 === Bh ? void 0 : Bh.toLowerCase()) && void 0 !== bh ? bh : String(hh)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var KC = Ck(769);
+     var TB = Bh(757);
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const kk = (0, KC.c)();
+         const hh = (0, TB.b)();
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (kk = null === (ek = xC()) || void 0 === ek ? void 0 : ek.loadEventStart) && void 0 !== kk ? kk : performance.now())
+             load_ms: Math.round(null !== (hh = null === (bh = XB()) || void 0 === bh ? void 0 : bh.loadEventStart) && void 0 !== hh ? hh : performance.now())
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = kk, this.quitContext = ek, this.settings = be.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = hh, this.quitContext = bh, this.settings = Jb.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         je.k.subscribe("purchaseStarted", (kk => {
+         Nb.i.subscribe("purchaseStarted", (hh => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), je.k.subscribe("purchaseEnded", (kk => {
+         })), Nb.i.subscribe("purchaseEnded", (hh => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), je.k.subscribe("adRequested", (kk => {
+         })), Nb.i.subscribe("adRequested", (hh => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), je.k.subscribe("appManagerUpdated|soundOnFromAd", (kk => {
+         })), Nb.i.subscribe("appManagerUpdated|soundOnFromAd", (hh => {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), je.k.subscribe("appManagerUpdated|clientEscMenuOptions", (kk => {
-           be.b.isApplyingDefaults ? this.settings = kk : this.onSettingsChanged(kk)
+         })), Nb.i.subscribe("appManagerUpdated|clientEscMenuOptions", (hh => {
+           Jb.d.isApplyingDefaults ? this.settings = hh : this.onSettingsChanged(hh)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.adKind) && void 0 !== kk ? kk : "unknown",
-           provider: null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.provider) && void 0 !== ek ? ek : null,
+           ad_kind: null !== (hh = null === xh || void 0 === xh ? void 0 : xh.adKind) && void 0 !== hh ? hh : "unknown",
+           provider: null !== (bh = null === xh || void 0 === xh ? void 0 : xh.provider) && void 0 !== bh ? bh : null,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === be.b.get("gameState")
+           in_game: "inGame" === Jb.d.get("gameState")
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, ne.n)(kk)) {
-         case fe.b.DISCORD_GUILD:
+       switch ((0, Qb.k)(hh)) {
+         case Lb.c.DISCORD_GUILD:
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case fe.b.DISCORD_DM:
+         case Lb.c.DISCORD_DM:
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, ne.B)(kk) ? "public" : "private"
+           return (0, Qb.t)(hh) ? "public" : "private"
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             je.k.Xd("sessionReplayGameQuit", {
+             Nb.i.OW("sessionReplayGameQuit", {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof Xk ? Xk : null
+               gameName: "string" === typeof xh ? xh : null
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1586)

```diff
-           isJoinAbandoned: De.f,
+           isJoinAbandoned: qb.i,
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => be.b.get("isTouchScreen"),
-             getInputDevice: () => be.b.get("activeInputDevice"),
+             isTouchScreen: () => Jb.d.get("isTouchScreen"),
+             getInputDevice: () => Jb.d.get("activeInputDevice"),
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               je.k.Xd("sessionReplayStayProgress", kk)
+               Nb.i.OW("sessionReplayStayProgress", hh)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const Ck = be.b.get("gameState");
-         "inGame" === Ck ? this.joinConnectedGame() : "loadingScreen" !== Ck && "findingLobby" !== Ck || this.leaves.joinStarted(), this.subscribeToGameFlow(), new AC(this.replay, this.leaves.quitContext).start(), new JC(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const Bh = Jb.d.get("gameState");
+         "inGame" === Bh ? this.joinConnectedGame() : "loadingScreen" !== Bh && "findingLobby" !== Bh || this.leaves.joinStarted(), this.subscribeToGameFlow(), new mB(this.replay, this.leaves.quitContext).start(), new tB(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.Iy()
+           this.ZC()
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const Xk = null !== (ek = null === (Ck = this.flows.stay) || void 0 === Ck ? void 0 : Ck.playableAtMs) && void 0 !== ek ? ek : null;
+           const xh = null !== (bh = null === (Bh = this.flows.stay) || void 0 === Bh ? void 0 : Bh.playableAtMs) && void 0 !== bh ? bh : null;
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         je.k.subscribe("joinedGame", (kk => {
+         Nb.i.subscribe("joinedGame", (hh => {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, De.f)() || this.onJoinedGame(ek, Ck)
-         })), je.k.subscribe("leaveGame", (() => {
+           (0, qb.i)() || this.onJoinedGame(bh, Bh)
+         })), Nb.i.subscribe("leaveGame", (() => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const Ck = null !== (kk = null === (ek = this.flows.stay) || void 0 === ek ? void 0 : ek.name) && void 0 !== kk ? kk : null;
+           const Bh = null !== (hh = null === (bh = this.flows.stay) || void 0 === bh ? void 0 : bh.name) && void 0 !== hh ? hh : null;
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), je.k.subscribe("replayViewer|replayLoaded", (() => {
+         })), Nb.i.subscribe("replayViewer|replayLoaded", (() => {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), je.k.subscribe("matchmakeAndPlayStepCompleted", (kk => {
+         })), Nb.i.subscribe("matchmakeAndPlayStepCompleted", (hh => {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), je.k.subscribe("leftPlayPage", (() => {
+         })), Nb.i.subscribe("leftPlayPage", (() => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), je.k.subscribe("joinFailed", (kk => {
+         })), Nb.i.subscribe("joinFailed", (hh => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), je.k.subscribe("kickedForAfk", (() => {
+         })), Nb.i.subscribe("kickedForAfk", (() => {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (kk = null === (ek = this.flows.stay) || void 0 === ek ? void 0 : ek.name) && void 0 !== kk ? kk : null)
-         })), je.k.subscribe("unwantedLeftGame", (kk => {
+           this.leaves.kickedForAfk(null !== (hh = null === (bh = this.flows.stay) || void 0 === bh ? void 0 : bh.name) && void 0 !== hh ? hh : null)
+         })), Nb.i.subscribe("unwantedLeftGame", (hh => {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), je.k.subscribe("appManagerUpdated|gameState", (kk => {
+         })), Nb.i.subscribe("appManagerUpdated|gameState", (hh => {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: be.b.get("gameEntrySource")
+             entry_source: Jb.d.get("gameEntrySource")
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), je.k.subscribe("appManagerUpdated|gameEntrySource", (kk => {
+         })), Nb.i.subscribe("appManagerUpdated|gameEntrySource", (hh => {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), je.k.subscribe("sessionReplayPlayerKill", (kk => {
+         })), Nb.i.subscribe("sessionReplayPlayerKill", (hh => {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, De.f)() || (0, Le.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, qb.i)() || (0, gb.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, Le.d)()) return;
+         if ((0, gb.e)()) return;
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705-L1707` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707) · [Before (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707)

```diff
-         const Ck = (0, ne.B)(ek),
-           Xk = be.b.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, kk, "autoReconnect" === Xk || "manualReconnect" === Xk), "inGame" === be.b.get("gameState") && this.flows.gamePlayable();
+         const Bh = (0, Qb.t)(bh),
+           xh = Jb.d.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, hh, "autoReconnect" === xh || "manualReconnect" === xh), "inGame" === Jb.d.get("gameState") && this.flows.gamePlayable();
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, Ze.Kb)(kk),
+             game_name: (0, pb.wb)(hh),
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, ae.c)(kk, Ck),
-             is_custom_game: (0, qe.k)(kk),
+             game_analytics_id: (0, db.i)(hh, Bh),
+             is_custom_game: (0, Ib.i)(hh),
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: Tk.is_custom_game ? `custom: ${Tk.game_analytics_id}` : Tk.game_name
+           $screen_name: kh.is_custom_game ? `custom: ${kh.game_analytics_id}` : kh.game_name
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(Xk.u.death, Tk)
+             }), this.replay.addReplayMarker(xh.l.death, kh)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.pd();
+         this.flows.pW();
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(Tk && Ck && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / ek : null);
-         const wk = Tk ? (0, Me.g)() : null;
+         this.replay.addFpsSample(kh && Bh && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / bh : null);
+         const Oh = kh ? (0, ab.f)() : null;
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== wk && this.replay.addPingSample(wk), this.framesThisTick = 0, this.lastTickMs = kk, this.ticks++, this.ticks % 2 === 0) && (Tk && (this.inputSinceActiveMarker || !0 === (null === (ik = (0, se.c)()) || void 0 === ik ? void 0 : ik.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== Oh && this.replay.addPingSample(Oh), this.framesThisTick = 0, this.lastTickMs = hh, this.ticks++, this.ticks % 2 === 0) && (kh && (this.inputSinceActiveMarker || !0 === (null === (vh = (0, cb.c)()) || void 0 === vh ? void 0 : vh.isHeld())) && this.replay.addRepl … [truncated]
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var RC = Ck(43501),
-       lC = Ck(1541),
-       pC = Ck(1522),
-       nC = Ck(43507),
-       fC = Ck(43596);
+     var CB = Bh(43234),
+       iB = Bh(1493),
+       YB = Bh(1473),
+       QB = Bh(43237),
+       LB = Bh(43311);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = kk, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (ek = … [truncated]
+         this.uploadToken = hh, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (bh = … [truncated]
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           Xk = (0, nC.i)(JSON.stringify(Ck));
-         Ck.properties.length > RC.k || Ck.event.length > RC.j || aC(this.uploadToken) + Xk > RC.e ? console.warn(`Session replay timeline event ${Ck.event.slice(0,RC.j)} is too large for index-server; dropped.`) : (this.queue.push({
+           xh = (0, QB.g)(JSON.stringify(Bh));
+         Bh.properties.length > CB.m || Bh.event.length > CB.i || dB(this.uploadToken) + xh > CB.d ? console.warn(`Session replay timeline event ${Bh.event.slice(0,CB.i)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && ek.length < RC.i && this.queue[0].uploadToken === kk.uploadToken && Ck + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && bh.length < CB.g && this.queue[0].uploadToken === hh.uploadToken && Bh + this.queue[0].bytes <= 32768;) {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const Tk of kk.events)(++Tk.attempts < 3 ? Xk : Sk).push(Tk);
-         Sk.length > 0 && (this.settle(kk, Sk), console.error(`Session replay timeline: dropped ${Sk.length} events after 3 attempts.`)), this.rejournal(kk, Xk), this.retries.push(...Xk), this.trimToCap()
+         for (const kh of hh.events)(++kh.attempts < 3 ? xh : Vh).push(kh);
+         Vh.length > 0 && (this.settle(hh, Vh), console.error(`Session replay timeline: dropped ${Vh.length} events after 3 attempts.`)), this.rejournal(hh, xh), this.retries.push(...xh), this.trimToCap()
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           Sk = await this.post(this.url, Xk, (0, nC.i)(Xk), ek), Tk = await (0, fC.g)(Sk)
+           Vh = await this.post(this.url, xh, (0, QB.g)(xh), bh), kh = await (0, LB.e)(Vh)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === Tk.outcome ? console.error(`Session replay timeline upload failed with ${Sk.status}; dropped ${kk.events.length} events.`) : "refused" === Tk.outcome && console.warn(`Session replay timeline refused: ${Tk.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === kh.outcome ? console.error(`Session replay timeline upload failed with ${Vh.status}; dropped ${hh.events.length} events.`) : "refused" === kh.outcome && console.warn(`Session replay timeline refused: ${kh.reason}; dropping this recording's events.`),  … [truncated]
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var MC = Ck(43482),
-       jC = Ck(7987),
-       LC = Ck(1644);
+     var aB = Bh(43212),
+       NB = Bh(7740),
+       gB = Bh(1600);
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1956)

```diff
-                 supportedCompression: [Sk.d.GZipJS],
+                 supportedCompression: [Vh.e.GZipJS],
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, Xk.K)(Ck),
-             showsInputs: (0, Xk.M)(Ck),
-             allowAutomatedBrowsers: (0, jC.e)((0, jC.i)(), !1),
+             showsChat: (0, xh.y)(Bh),
+             showsInputs: (0, xh.z)(Bh),
+             allowAutomatedBrowsers: (0, NB.c)((0, NB.i)(), !1),
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1993) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L1993)

```diff
-             kk !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${kk} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+             hh !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${hh} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: ue.b
+               client_build: Wb.c
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2019)

```diff
-                   replay_visit_key: (0, Ae.g)(kk)
+                   replay_visit_key: (0, mb.e)(hh)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2022-L2024` → after: `L2022-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2022-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2022-L2024) · [Before (L2022-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2022-L2024)

```diff
-               Ck = (0, ce.u)();
-             null !== Ck && ek(Ck), (0, ce.q)(ek)
-           }(Ck.anonymised), this.fpsMonitor = new Tk.c({
+               Bh = (0, Kb.B)();
+             null !== Bh && bh(Bh), (0, Kb.y)(bh)
+           }(Bh.anonymised), this.fpsMonitor = new kh.e({
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), je.k.Xd("sessionReplayLowFps", {
+               }), Nb.i.OW("sessionReplayLowFps", {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), je.k.Xd("sessionReplayLowFps", {
+               }), Nb.i.OW("sessionReplayLowFps", {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (ek = kk.posthog.dashboardHost) && void 0 !== ek ? ek : kk.posthog.apiHost,
+             dashboardHost: null !== (bh = hh.posthog.dashboardHost) && void 0 !== bh ? bh : hh.posthog.apiHost,
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(Xk.u.videoPaused, {
+         this.heldMarkers.add(xh.l.videoPaused, {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(Xk.u.clock, {
-           epochMs: (0, MC.c)(),
+         this.clockMarked = this.addReplayMarker(xh.l.clock, {
+           epochMs: (0, aB.b)(),
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   43482: (kk, ek, Ck) => {
+   43212: (hh, bh, Bh) => {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       c: () => Tk
+       b: () => kh
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   43507: (kk, ek, Ck) => {
+   43237: (hh, bh, Bh) => {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2212` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2212) · [Before (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2212)

```diff
-       d: () => Sk,
+       c: () => Vh,
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2214` → after: `L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2214) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2214)

```diff
-       i: () => Tk
+       g: () => kh
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var Xk = Ck(2344);
+     var xh = Bh(2206);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (wk(), null !== (Gk = ek.signal) && void 0 !== Gk && Gk.aborted || (0, Xk.e)()) throw Vk;
+           if (Oh(), null !== (Zh = bh.signal) && void 0 !== Zh && Zh.aborted || (0, xh.d)()) throw Rh;
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (ek = this.inFlightLabels.get(kk)) && void 0 !== ek ? ek : 0) > 0
+         return (null !== (bh = this.inFlightLabels.get(hh)) && void 0 !== bh ? bh : 0) > 0
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== kk && this.inFlightLabels.set(kk, (null !== (Ck = this.inFlightLabels.get(kk)) && void 0 !== Ck ? Ck : 0) + ek)
+         void 0 !== hh && this.inFlightLabels.set(hh, (null !== (Bh = this.inFlightLabels.get(hh)) && void 0 !== Bh ? Bh : 0) + bh)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   43596: (kk, ek, Ck) => {
+   43311: (hh, bh, Bh) => {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2272-L2273` → after: `L2272-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2272-L2273) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2272-L2273)

```diff
-       g: () => ik,
-       k: () => wk
+       e: () => vh,
+       f: () => Oh
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var Xk = Ck(43507),
-       Sk = Ck(1541);
+     var xh = Bh(43237),
+       Vh = Bh(1493);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const Tk = (0, Xk.i)(JSON.stringify({
+       const kh = (0, xh.g)(JSON.stringify({
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const ek = (0, Xk.i)(JSON.stringify(Vk)) + 1;
+         const bh = (0, xh.g)(JSON.stringify(Rh)) + 1;
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === Ck ? Xk : (0, Sk.t)([Xk, Ck])
+             signal: void 0 === Bh ? xh : (0, Vh.p)([xh, Bh])
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === wk || "dropped" === wk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gk&&void 0!==Gk?Gk:Tk.status}`), wk) : "sent" === wk ? "uploaded" : "retryLater"
+         return "refused" === Oh || "dropped" === Oh ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Zh&&void 0!==Zh?Zh:kh.status}`), Oh) : "sent" === Oh ? "uploaded" : "retryLater"
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   14320: (kk, ek, Ck) => {
+   14179: (hh, bh, Bh) => {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       c: () => Sk
+       b: () => Vh
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(kk)})`
+           return `failed (${String(hh)})`
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   43501: (kk, ek, Ck) => {
+   43234: (hh, bh, Bh) => {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2354` → after: `L2354-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2354-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2354-L2355) · [Before (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2354)

```diff
-       e: () => Sk,
+       d: () => Vh,
+       g: () => kh,
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2356-L2357` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8fR2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-3d3cc30b9cf3f5c4d3e4124d8ae1a2f17f29f7a20abec5bb1ce3d2e48d95dc8f) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2357) · [Before (L2356-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHog.js#L2356-L2357)

```diff
-       j: () => wk,
-       k: () => ik,
+       m: () => vh,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (132 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   43576: () => {
+   43292: () => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == kk(Ck) ? Ck : Ck + ""
+           return "symbol" == hh(Bh) ? Bh : Bh + ""
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${Jk.source}`, "i"), new RegExp(Jk.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${th.source}`, "i"), new RegExp(th.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const Xk = `${kk}.${String(Ck)}`;
+         const xh = `${hh}.${String(Bh)}`;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof kk ? null !== (ek = kk.__rrweb_layer__) && void 0 !== ek ? ek : kk.__posthog_layer__ : void 0
+               return "function" == typeof hh ? null !== (bh = hh.__rrweb_layer__) && void 0 !== bh ? bh : hh.__posthog_layer__ : void 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             Rk = (null == kk ? void 0 : kk.toString().includes("[native code]")) ? kk : null
+             Ch = (null == hh ? void 0 : hh.toString().includes("[native code]")) ? hh : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, Ik = [], tk = 0, sk = (ek = kk) && ek > 0 ? ek : null, zk = ak(), hk = qk)
+         }, Dh = [], jh = 0, ch = (bh = hh) && bh > 0 ? bh : null, Fh = dh(), sh = Ih)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (Lk -= 1) > 0 ? Dk : (Dk.durationMs = ak() - zk, Dk.deferredStylesheetCount = tk, vk.deferredCount += tk, sk = null, jk(Dk.durationMs, hk) ? Dk : Ek = Dk)
+         } : (gh -= 1) > 0 ? qh : (qh.durationMs = dh() - Fh, qh.deferredStylesheetCount = jh, yh.deferredCount += jh, ch = null, Nh(qh.durationMs, sh) ? qh : zh = qh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == Se(ek) ? ek : ek + ""
+           return "symbol" == xb(bh) ? bh : bh + ""
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const Ck = ["@import", `url(${JSON.stringify(kk.href)})`];
-         return "" === kk.layerName ? Ck.push("layer") : kk.layerName && Ck.push(`layer(${kk.layerName})`), kk.supportsText && Ck.push(`supports(${kk.supportsText})`), kk.media.length && Ck.push(kk.media.mediaText), Ck.join(" ") + ";"
+         const Bh = ["@import", `url(${JSON.stringify(hh.href)})`];
+         return "" === hh.layerName ? Bh.push("layer") : hh.layerName && Bh.push(`layer(${hh.layerName})`), hh.supportsText && Bh.push(`supports(${hh.supportsText})`), hh.media.length && Bh.push(hh.media.mediaText), Bh.join(" ") + ";"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return kk && null !== (ek = null === (Ck = this.getMeta(kk)) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : -1
+           return hh && null !== (bh = null === (Bh = this.getMeta(hh)) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : -1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return Xk ? Sk ? wk && Ue.has(ye(Ck)) ? Xk : "*".repeat(Xk.length) : Tk ? Tk(Ck, Xk, ek) : Xk : Xk
+         return xh ? Vh ? Oh && lb.has(wb(Bh)) ? xh : "*".repeat(xh.length) : kh ? kh(Bh, xh, bh) : xh : xh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (fe.test(ik) || Ze.test(ik)) return `url(${Gk}${ik}${Gk})`;
-           if (ae.test(ik)) return `url(${Gk}${ik}${Gk})`;
-           if ("/" === ik[0]) return `url(${Gk}${function(kk){let ek="";return ek=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],ek=ek.split("?")[0],ek}(ek)+ik}${Gk})`;
+           if (Lb.test(vh) || pb.test(vh)) return `url(${Zh}${vh}${Zh})`;
+           if (db.test(vh)) return `url(${Zh}${vh}${Zh})`;
+           if ("/" === vh[0]) return `url(${Zh}${function(hh){let bh="";return bh=hh.indexOf("//")>-1?hh.split("/").slice(0,3).join("/"):hh.split("/")[0],bh=bh.split("?")[0],bh}(bh)+vh}${Zh})`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${Gk}${Vk.join("/")}${Gk})`
+           return `url(${Zh}${Rh.join("/")}${Zh})`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const wk = Sk.toDataURL(Ck || "image/webp", null != Xk ? Xk : .4),
-                     ik = ek.length > wk.length ? wk : ek;
+                   const Oh = Vh.toDataURL(Bh || "image/webp", null != xh ? xh : .4),
+                     vh = bh.length > Oh.length ? Oh : bh;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(kk, Xk) : "style" === Ck ? qe(Xk, te(kk)) : "object" === ek && "data" === Ck ? Ie(kk, Xk) : Xk : Ie(kk, Xk)
+         }(hh, xh) : "style" === Bh ? Ib(xh, jb(hh)) : "object" === bh && "data" === Bh ? Db(hh, xh) : xh : Db(hh, xh)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Sk.closest(`.${ek}`)) return !0
+               if (Vh.closest(`.${bh}`)) return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (bk >= rk) return CC = !0, eC || (eC = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rk}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (Jh >= Sh) return bB = !0, hB || (hB = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Sh}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${Xk}! Error: ${kk}`)
+                         console.warn(`Cannot inline img src=${xh}! Error: ${hh}`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${ek}px`,
-                     rr_height: `${Xk}px`,
-                     rr_left: `${Math.floor(Sk+((null===(ak=Ck.defaultView)||void 0===ak?void 0:ak.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(Tk+((null===(qk=Ck.defaultView)||void 0===qk?void 0:qk.scrollY)||0))}px`
+                     rr_width: `${bh}px`,
+                     rr_height: `${xh}px`,
+                     rr_left: `${Math.floor(Vh+((null===(dh=Bh.defaultView)||void 0===dh?void 0:dh.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(kh+((null===(Ih=Bh.defaultView)||void 0===Ih?void 0:Ih.scrollY)||0))}px`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ek}`, kk)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${bh}`, hh)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (ek = null == Xk ? void 0 : Xk[1]) && void 0 !== ek ? ek : null
+                 return null !== (bh = null == xh ? void 0 : xh[1]) && void 0 !== bh ? bh : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return kk ? kk.nodeType === kk.ELEMENT_NODE ? kk : Zk.parentElement(kk) : null
+         return hh ? hh.nodeType === hh.ELEMENT_NODE ? hh : ph.parentElement(hh) : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (ek = this.styleIDMap.get(kk)) && void 0 !== ek ? ek : -1
+           return null !== (bh = this.styleIDMap.get(hh)) && void 0 !== bh ? bh : -1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof Ck ? Ck : function(kk) {
+         return "boolean" == typeof Bh ? Bh : function(hh) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         rC = (kk, ek) => `${kk}@${ek}`,
+         SB = (hh, bh) => `${hh}@${bh}`,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 Ck = ak() - kk, Xk = ek, Lk > 0 || jk(Ck, null != Xk ? Xk : qk) || Ck > Hk.slowestBatchMs && (Hk.slowestBatchMs = Ck)
+                 Bh = dh() - hh, xh = bh, gh > 0 || Nh(Bh, null != xh ? xh : Ih) || Bh > Gh.slowestBatchMs && (Gh.slowestBatchMs = Bh)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     wk = null !== (ek = kk.attributeNamespace) && void 0 !== ek ? ek : null;
+                     Oh = null !== (bh = hh.attributeNamespace) && void 0 !== bh ? bh : null;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === Ck) return `xlink:${ek}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === Ck) return `xml:${ek}`;
-                       if ("http://www.w3.org/2000/xmlns/" === Ck) return "xmlns" === ek ? ek : `xmlns:${ek}`;
+                       if ("http://www.w3.org/1999/xlink" === Bh) return `xlink:${bh}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === Bh) return `xml:${bh}`;
+                       if ("http://www.w3.org/2000/xmlns/" === Bh) return "xmlns" === bh ? bh : `xmlns:${bh}`;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return Sk ? `${Sk}:${ek}` : ek
+                       return Vh ? `${Vh}:${bh}` : bh
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         Xk !== ek.style.getPropertyValue(kk) || Sk !== ek.style.getPropertyPriority(kk) ? Vk.styleDiff[kk] = "" === Sk ? Xk : [Xk, Sk] : Vk._unchangedStyles[kk] = [Xk, Sk]
+                         xh !== bh.style.getPropertyValue(hh) || Vh !== bh.style.getPropertyPriority(hh) ? Rh.styleDiff[hh] = "" === Vh ? xh : [xh, Vh] : Rh._unchangedStyles[hh] = [xh, Vh]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const dk = `${Vk},${Yk}`;
+             const oh = `${Rh},${nh}`;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         wk = Ck.getId("#document" === ek.nodeName ? ek : Zk.host(ek));
+         Oh = Bh.getId("#document" === bh.nodeName ? bh : ph.host(bh));
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === Pk && xk && Jk && Ck.querySelectorAll(`input[type="radio"][name="${xk}"]`).forEach((kk => {
+                 "radio" === fh && Xh && th && Bh.querySelectorAll(`input[type="radio"][name="${Xh}"]`).forEach((hh => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return Tk.CSSStyleSheet.prototype.insertRule.apply(this, [`${kk} { ${ek} }`, Ck])
+                 return kh.CSSStyleSheet.prototype.insertRule.apply(this, [`${hh} { ${bh} }`, Bh])
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof ek ? ek : JSON.stringify(Array.from(new Uint8Array(ek)))
+                   fontSource: "string" == typeof bh ? bh : JSON.stringify(Array.from(new Uint8Array(bh)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 Ld: ik
+                 eW: vh
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${ek}`)
+                   console.warn(`Custom element callback failed for ${bh}`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const ek of kk.plugins) dk(`plugin:${ek.name}`, (() => ek.observer(ek.callback, Ck, ek.options)))
+           for (const bh of hh.plugins) oh(`plugin:${bh.name}`, (() => bh.observer(bh.callback, Bh, bh.options)))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof ek || 0 > ek ? ek : null !== (Xk = (Ck || this.getLocalIdToRemoteIdMap(kk)).get(ek)) && void 0 !== Xk ? Xk : -1
+             return "number" != typeof bh || 0 > bh ? bh : null !== (xh = (Bh || this.getLocalIdToRemoteIdMap(hh)).get(bh)) && void 0 !== xh ? xh : -1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (ek = null !== (Ck = null === (Xk = this.attachedIframes.get(kk)) || void 0 === Xk ? void 0 : Xk.element) && void 0 !== Ck ? Ck : this.iframeElementsById.get(kk)) && void 0 !== ek ? ek : null
+             return null !== (bh = null !== (Bh = null === (xh = this.attachedIframes.get(hh)) || void 0 === xh ? void 0 : xh.element) && void 0 !== Bh ? Bh : this.iframeElementsById.get(hh)) && void 0 !== bh ? bh : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return ek.data.Ld.forEach((ek => {
+                     return bh.data.eW.forEach((bh => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const Tk = null !== (Ck = null === (Sk = Zk.host(kk)) || void 0 === Sk ? void 0 : Sk.ownerDocument) && void 0 !== Ck ? Ck : ek,
+             const kh = null !== (Bh = null === (Vh = ph.host(hh)) || void 0 === Vh ? void 0 : Vh.ownerDocument) && void 0 !== Bh ? Bh : bh,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return ek && "object" == typeof ek ? ek : null
+                     return bh && "object" == typeof bh ? bh : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof Tk.usage ? Tk.usage | ik : ik
+                     usage: "number" == typeof kh.usage ? kh.usage | vh : vh
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${kk}`, ...Ck)
+         console.warn(`[replay] canvas capture: ${hh}`, ...Bh)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return RX(`disabled because the encode worker did not start. ${UX}`, kk), void Gk()
+               return Cx(`disabled because the encode worker did not start. ${lx}`, hh), void Zh()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               uk = !0, RX(`stopped because the encode worker failed. ${UX}`, kk), cancelAnimationFrame(Pk), null === (ek = Yk.terminate) || void 0 === ek || ek.call(Yk), this.resetFrameDedup = null
+               Wh = !0, Cx(`stopped because the encode worker failed. ${lx}`, hh), cancelAnimationFrame(fh), null === (bh = nh.terminate) || void 0 === bh || bh.call(nh), this.resetFrameDedup = null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (ek.media && "string" == typeof ek.media.mediaText) return `@media ${ek.media.mediaText} {`;
+                           if (bh.media && "string" == typeof bh.media.mediaText) return `@media ${bh.media.mediaText} {`;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${kk.selectorText} {${Ck?" "+Ck:""}`
+                             return `${hh.selectorText} {${Bh?" "+Bh:""}`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in ek) return "string" != typeof ek.containerQuery || ek.containerName && !Pe.test(ek.containerName) ? null : `@container ${ek.containerName?`${ek.containerName} `:""}${ek.containerQuery} {`;
+                           if ("containerName" in bh) return "string" != typeof bh.containerQuery || bh.containerName && !fb.test(bh.containerName) ? null : `@container ${bh.containerName?`${bh.containerName} `:""}${bh.containerQuery} {`;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === Xk || "Object" === Xk || "CSSSupportsRule" === Xk ? `@supports ${ek.conditionText} {` : null
+                             return "" === xh || "Object" === xh || "CSSSupportsRule" === xh ? `@supports ${bh.conditionText} {` : null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof ek.name ? "keyText" in ek.cssRules[0] ? Pe.test(ek.name) ? `@keyframes ${ek.name} {` : null : "" === ek.name ? "@layer {" : xe.test(ek.name) ? `@layer ${ek.name} {` : null : null
+                           return "string" == typeof bh.name ? "keyText" in bh.cssRules[0] ? fb.test(bh.name) ? `@keyframes ${bh.name} {` : null : "" === bh.name ? "@layer {" : Xb.test(bh.name) ? `@layer ${bh.name} {` : null : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let wk = kk > 0 ? kk : 1;
+                     let Oh = hh > 0 ? hh : 1;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => Ck ? Xk : null,
+                   text: () => Bh ? xh : null,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   Yk && this.pendingDeferredSheets.delete(wk), jk(dk = ak() - Gk, null != (uk = Vk) ? uk : qk) || (vk.totalMs += dk, dk > vk.slowestSliceMs && (vk.slowestSliceMs = dk))
+                   nh && this.pendingDeferredSheets.delete(Oh), Nh(oh = dh() - Zh, null != (Wh = Rh) ? Wh : Ih) || (yh.totalMs += oh, oh > yh.slowestSliceMs && (yh.slowestSliceMs = oh))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== Ak ? Ak : {
+           } : void 0 !== mh ? mh : {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 Tk = null !== (kk = null !== (ek = null !== (Ck = null !== (Xk = Sk.fullscreenElement) && void 0 !== Xk ? Xk : Sk.webkitFullscreenElement) && void 0 !== Ck ? Ck : Sk.mozFullScreenElement) && void 0 !== ek ? ek : Sk.msFullscreenElement) && void 0 !== kk ? kk : null … [truncated]
+                 kh = null !== (hh = null !== (bh = null !== (Bh = null !== (xh = Vh.fullscreenElement) && void 0 !== xh ? xh : Vh.webkitFullscreenElement) && void 0 !== Bh ? Bh : Vh.mozFullScreenElement) && void 0 !== bh ? bh : Vh.msFullscreenElement) && void 0 !== hh ? hh : null … [truncated]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${zX.source}`, "i"), new RegExp(zX.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Fx.source}`, "i"), new RegExp(Fx.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == DX(ek) ? ek : ek + ""
+           return "symbol" == qx(bh) ? bh : bh + ""
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${kk}:${ek})` : `${this.fileName}:${kk}:${ek}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${hh}:${bh})` : `${this.fileName}:${hh}:${bh}`
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!ek) throw new Error(`Cannot parse given url: ${kk}`);
+             if (!bh) throw new Error(`Cannot parse given url: ${hh}`);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           Sk.length > 1 && (Ck += `:eq(${Sk.indexOf(kk)})`), ek = Ck + (ek ? ">" + ek : ""), kk = Xk
+           Vh.length > 1 && (Bh += `:eq(${Vh.indexOf(hh)})`), bh = Bh + (bh ? ">" + bh : ""), hh = xh
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return Ck.stringLengthLimit && ek.length > Ck.stringLengthLimit && (ek = `${ek.slice(0,Ck.stringLengthLimit)}...`), ek
+             return Bh.stringLengthLimit && bh.length > Bh.stringLengthLimit && (bh = `${bh.slice(0,Bh.stringLengthLimit)}...`), bh
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             ek.reason instanceof Error ? (Ck = ek.reason, Sk = [NX(`Uncaught (in promise) ${Ck.name}: ${Ck.message}`, Xk.stringifyOptions)]) : (Ck = new Error, Sk = [NX("Uncaught (in promise)", Xk.stringifyOptions), NX(ek.reason, Xk.stringifyOptions)]), kk({
+             bh.reason instanceof Error ? (Bh = bh.reason, Vh = [Ax(`Uncaught (in promise) ${Bh.name}: ${Bh.message}`, xh.stringifyOptions)]) : (Bh = new Error, Vh = [Ax("Uncaught (in promise)", xh.stringifyOptions), Ax(bh.reason, xh.stringifyOptions)]), hh({
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof kk ? null !== (ek = kk.__rrweb_layer__) && void 0 !== ek ? ek : kk.__posthog_layer__ : void 0
+                   return "function" == typeof hh ? null !== (bh = hh.__rrweb_layer__) && void 0 !== bh ? bh : hh.__posthog_layer__ : void 0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const oS = null != kS ? kS : {},
+       const VV = null != ux ? ux : {},
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return ek > Ck && (Xk.warn("min cannot be greater than max."), ek = Ck), JS(kk) ? kk > Ck ? (Xk.warn(" cannot be  greater than max: " + Ck + ". Using max value instead."), Ck) : ek > kk ? (Xk.warn(" cannot be less than min: " + ek + ". Using min value instead."), ek) : kk … [truncated]
+         return bh > Bh && (xh.warn("min cannot be greater than max."), bh = Bh), tV(hh) ? hh > Bh ? (xh.warn(" cannot be  greater than max: " + Bh + ". Using max value instead."), Bh) : bh > hh ? (xh.warn(" cannot be less than min: " + bh + ". Using min value instead."), bh) : hh … [truncated]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(US, `Native gzip produced invalid output: ${kk}`)
+           }(lV, `Native gzip produced invalid output: ${hh}`)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               Ck.error(`You must initialize PostHog before calling ${kk}`)
+               Bh.error(`You must initialize PostHog before calling ${hh}`)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (ek, Ck) => qS(`${kk} ${ek}`, Ck)
+             createLogger: (bh, Bh) => IV(`${hh} ${bh}`, Bh)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != Xk ? Xk : {};
+         } = null != xh ? xh : {};
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (VS(kk)) return null !== (ek = kk.__posthog_layer__) && void 0 !== ek ? ek : kk.__rrweb_layer__
+           if (RV(hh)) return null !== (bh = hh.__posthog_layer__) && void 0 !== bh ? bh : hh.__rrweb_layer__
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return uS(kk) && kk ? kk : ek
+             return WV(hh) && hh ? hh : bh
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(BS, null !== (ek = kk.payloadSizeLimitBytes) && void 0 !== ek ? ek : BS)
+         return Math.min(MV, null !== (bh = hh.payloadSizeLimitBytes) && void 0 !== bh ? bh : MV)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return uS(Sk) && (Sk = parseInt(Sk)), Sk > Ck ? `[SessionRecording] ${Xk} body too large to record (${Sk} bytes)` : kk
+         return WV(Vh) && (Vh = parseInt(Vh)), Vh > Bh ? `[SessionRecording] ${xh} body too large to record (${Vh} bytes)` : hh
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return PS(wk) ? wk : Tk(wk)
+         return fV(Oh) ? Oh : kh(Oh)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${Zo}: ${kk}`
+         return `${Lk}: ${hh}`
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${kk} bytes)`
+         return `[SessionReplay] Body too large to record (> ${hh} bytes)`
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (Tk && wk) return `Content-Type ${Tk} is not supported`;
+             if (kh && Oh) return `Content-Type ${kh} is not supported`;
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === ek ? KT : (null == kk ? void 0 : kk.get_property(Ck ? Xk + Ck : Sk)) === Tk ? dT : uT
+         return 0 === bh ? WO : (null == hh ? void 0 : hh.get_property(Bh ? xh + Bh : Vh)) === kh ? nO : oO
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === ek.matching && (null !== (Xk = null == Ck ? void 0 : Ck.get(ek.url)) && void 0 !== Xk ? Xk : new RegExp(ek.url)).test(kk)
+           return "regex" === bh.matching && (null !== (xh = null == Bh ? void 0 : Bh.get(bh.url)) && void 0 !== xh ? xh : new RegExp(bh.url)).test(hh)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return kk.includes("trigger_activated") ? dT : kk.includes("trigger_pending") ? uT : KT
+         return hh.includes("trigger_activated") ? nO : hh.includes("trigger_pending") ? oO : WO
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   Tk = PS(ek) ? !0 === ek : Ck ? ek === Ck : !!ek
+                   kh = fV(bh) ? !0 === bh : Bh ? bh === Bh : !!bh
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return ek ? wT : "trigger_activated" === Ck ? iT : "trigger_pending" === Ck ? GT : !1 === kk.isSampled ? TT : iT
+         return bh ? kO : "trigger_activated" === Bh ? OO : "trigger_pending" === Bh ? vO : !1 === hh.isSampled ? VO : OO
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return Ck && "trigger_pending" === ek ? GT : Ck && "trigger_disabled" === ek || Xk && !kk.isSampled ? TT : !0 === kk.isSampled ? wT : iT
+         return Bh && "trigger_pending" === bh ? vO : Bh && "trigger_disabled" === bh || xh && !hh.isSampled ? VO : !0 === hh.isSampled ? kO : OO
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var Xk = new(kk instanceof jT ? jT : kk instanceof LT ? LT : MT)(Ck - ek);
+           var xh = new(hh instanceof aO ? aO : hh instanceof NO ? NO : SO)(Bh - bh);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (ek = null === (Ck = kk.removes) || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0) + (null !== (Xk = null === (Sk = kk.attributes) || void 0 === Sk ? void 0 : Sk.length) && void 0 !== Xk ? Xk : 0) + (null !== (Tk = null === (wk = kk.te … [truncated]
+             return (null !== (bh = null === (Bh = hh.removes) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) + (null !== (xh = null === (Vh = hh.attributes) || void 0 === Vh ? void 0 : Vh.length) && void 0 !== xh ? xh : 0) + (null !== (kh = null === (Oh = hh.te … [truncated]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (Ck = this.it.bucketSize) && void 0 !== Ck ? Ck : 100,
-             refillRate: null !== (Xk = this.it.refillRate) && void 0 !== Xk ? Xk : 10,
+             bucketSize: null !== (Bh = this.it.bucketSize) && void 0 !== Bh ? Bh : 100,
+             refillRate: null !== (xh = this.it.refillRate) && void 0 !== xh ? xh : 10,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (Sk = this.it.bytesBucketSize) && void 0 !== Sk ? Sk : 0, this.ht = null !== (Tk = this.it.bytesRefillRate) && void 0 !== Tk ? Tk : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (Vh = this.it.bytesBucketSize) && void 0 !== Vh ? Vh : 0, this.ht = null !== (kh = this.it.bytesRefillRate) && void 0 !== kh ? kh : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = JS(wk) && Number.isFinite(wk) && wk > 0 ? wk : 3e5
+           this.xt = tV(Oh) && Number.isFinite(Oh) && Oh > 0 ? Oh : 3e5
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const Xk = "person" === kk.type ? Ck : ek,
+           const xh = "person" === hh.type ? Bh : bh,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return ek ? kk : "!" + kk
+         return bh ? hh : "!" + hh
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return JS(Ck) ? Ck : null
+             return tV(Bh) ? Bh : null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             Yk && (dk ? this.qt("sampled") : pw.warn(`Sample rate (${Ck}) has determined that this sessionId (${kk}) will not be sent to the server.`)), null === (ek = this._instance.persistence) || void 0 === ek || ek.register({
+             nh && (oh ? this.qt("sampled") : Cv.warn(`Sample rate (${Bh}) has determined that this sessionId (${hh}) will not be sent to the server.`)), null === (bh = this._instance.persistence) || void 0 === bh || bh.register({
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return Sk ? wT : Xk ? GT : TT
+               return Vh ? kO : xh ? vO : VO
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 Vk = "string" == typeof ek && ek !== kk, Yk = JS(Ck) && Ck !== Tk, Gk = ek === kk && JS(Ck) && Ck === Tk && PS(Xk) ? Xk : null
+                 Rh = "string" == typeof bh && bh !== hh, nh = tV(Bh) && Bh !== kh, Zh = bh === hh && tV(Bh) && Bh === kh && fV(xh) ? xh : null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((ek => "trigger_pending" !== ek.triggerStatusNoSideEffects(kk) ? [] : ek.getPendingTriggerConditions(kk).map((kk => `trigger group "${ek.group.name}": ${kk}`))))
+             return this.Gt.flatMap((bh => "trigger_pending" !== bh.triggerStatusNoSideEffects(hh) ? [] : bh.getPendingTriggerConditions(hh).map((hh => `trigger group "${bh.group.name}": ${hh}`))))
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           Sk = 0 > Xk ? Ck : Ck.slice(Xk + 1);
+           Vh = 0 > xh ? Bh : Bh.slice(xh + 1);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return ek(Sk) ? Sk : void 0
+           return bh(Vh) ? Vh : void 0
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return Sk.length ? Sk : void 0
+           return Vh.length ? Vh : void 0
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               Ck = "string" == typeof kk ? [kk] : GS(kk) ? kk : [],
+               Bh = "string" == typeof hh ? [hh] : ZV(hh) ? hh : [],
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const Xk = "@type" === Vk ? Tk.length ? "string" == typeof Sk ? Tk[0] : Tk : void 0 : "@id" === Vk ? vw(Iw(kk, Vk), ek) : Hw(Iw(kk, Vk), Ck.maskUrl);
+           const xh = "@type" === Rh ? kh.length ? "string" == typeof Vh ? kh[0] : kh : void 0 : "@id" === Rh ? ev(zv(hh, Rh), bh) : jv(zv(hh, Rh), Bh.maskUrl);
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return dS(Gk) || Ow(ik, "@graph", Gk), Object.keys(ik).length ? ik : null
+         return oV(Zh) || yv(vh, "@graph", Zh), Object.keys(vh).length ? vh : null
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return GS(kk) && 0 === kk.length ? (ui = null !== (ek = ui) && void 0 !== ek ? ek : Vi([]), ui) : Vi(kk)
+         return ZV(hh) && 0 === hh.length ? (nZ = null !== (bh = nZ) && void 0 !== bh ? bh : vZ([]), nZ) : vZ(hh)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return GS(kk) && 0 === kk.length ? ui || (Ki = null !== (ek = Ki) && void 0 !== ek ? ek : Yi([]).then((kk => (ui = kk, kk))).catch((kk => {
+           return ZV(hh) && 0 === hh.length ? nZ || (oZ = null !== (bh = oZ) && void 0 !== bh ? bh : ZZ([]).then((hh => (nZ = hh, hh))).catch((hh => {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return JS(ek) ? ek : null
+           return tV(bh) ? bh : null
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (kk = null === (ek = this.re) || void 0 === ek ? void 0 : ek.getMinimumDuration(this.sessionId)) && void 0 !== kk ? kk : null
+           return null !== (hh = null === (bh = this.re) || void 0 === bh ? void 0 : bh.getMinimumDuration(this.sessionId)) && void 0 !== hh ? hh : null
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return JS(Ck) && JS(Xk) ? Xk - Ck : null
+             return tV(Bh) && tV(xh) ? xh - Bh : null
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             dk = null !== (Tk = null == Yk ? void 0 : Yk.maskAllInputs) && void 0 !== Tk ? Tk : null == Vk ? void 0 : Vk.maskAllInputs,
-             uk = null !== (wk = null == Yk ? void 0 : Yk.maskTextSelector) && void 0 !== wk ? wk : null == Vk ? void 0 : Vk.maskTextSelector,
-             Kk = null !== (ik = null == Yk ? void 0 : Yk.blockSelector) && void 0 !== ik ? ik : null == Vk ? void 0 : Vk.blockSelector,
-             Qk = null !== (Gk = null == Yk ? void 0 : Yk.maskAllElementAttributes) && void 0 !== Gk ? Gk : null == Vk ? void 0 : Vk.maskAllElementAttributes;
+             oh = null !== (kh = null == nh ? void 0 : nh.maskAllInputs) && void 0 !== kh ? kh : null == Rh ? void 0 : Rh.maskAllInputs,
+             Wh = null !== (Oh = null == nh ? void 0 : nh.maskTextSelector) && void 0 !== Oh ? Oh : null == Rh ? void 0 : Rh.maskTextSelector,
+             Th = null !== (vh = null == nh ? void 0 : nh.blockSelector) && void 0 !== vh ? vh : null == Rh ? void 0 : Rh.blockSelector,
+             Hh = null !== (Zh = null == nh ? void 0 : nh.maskAllElementAttributes) && void 0 !== Zh ? Zh : null == Rh ? void 0 : Rh.maskAllElementAttributes;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             Vk = null !== (ek = null !== (Ck = null == ik ? void 0 : ik.recordCanvas) && void 0 !== Ck ? Ck : null == Gk ? void 0 : Gk.enabled) && void 0 !== ek && ek,
-             Yk = null !== (Xk = null !== (Sk = null == ik ? void 0 : ik.canvasFps) && void 0 !== Sk ? Sk : null == Gk ? void 0 : Gk.fps) && void 0 !== Xk ? Xk : 4;
-           let dk = null !== (Tk = null !== (wk = null == ik ? void 0 : ik.canvasQuality) && void 0 !== wk ? wk : null == Gk ? void 0 : Gk.quality) && void 0 !== Tk ? Tk : .4;
+             Rh = null !== (bh = null !== (Bh = null == vh ? void 0 : vh.recordCanvas) && void 0 !== Bh ? Bh : null == Zh ? void 0 : Zh.enabled) && void 0 !== bh && bh,
+             nh = null !== (xh = null !== (Vh = null == vh ? void 0 : vh.canvasFps) && void 0 !== Vh ? Vh : null == Zh ? void 0 : Zh.fps) && void 0 !== xh ? xh : 4;
+           let oh = null !== (kh = null !== (Oh = null == vh ? void 0 : vh.canvasQuality) && void 0 !== Oh ? Oh : null == Zh ? void 0 : Zh.quality) && void 0 !== kh ? kh : .4;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != Ck ? Ck : ek
+           return null != Bh ? Bh : bh
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             Vk = !!(PS(ik) ? ik : Gk);
+             Rh = !!(fV(vh) ? vh : Zh);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !Ck && ek.isInitial ? Ck : Xk(Xk({}, ek), {}, {
+                   return !Bh && bh.isInitial ? Bh : xh(xh({}, bh), {}, {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return QS(wk) && Tk ? (io.add(Tk), Tk) : null != wk ? wk : void 0
+                   return HV(Oh) && kh ? (vk.add(kh), kh) : null != Oh ? Oh : void 0
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (Ck = null == Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : null == Xk ? void 0 : Xk.url
+             return null !== (Bh = null == xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null == xh ? void 0 : xh.url
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return JS(kk) && Number.isFinite(kk) && kk >= 1e3 && 36e5 >= kk ? kk : 6e4
+             return tV(hh) && Number.isFinite(hh) && hh >= 1e3 && 36e5 >= hh ? hh : 6e4
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (ek = null === (Ck = this._instance.config.session_recording) || void 0 === Ck ? void 0 : Ck.full_snapshot_interval_millis) && void 0 !== ek ? ek : 3e5
+           return null !== (bh = null === (Bh = this._instance.config.session_recording) || void 0 === Bh ? void 0 : Bh.full_snapshot_interval_millis) && void 0 !== bh ? bh : 3e5
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const Ck = "url" === kk ? Wo : Ho;
+               const Bh = "url" === hh ? jk : ek;
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             ek = YS(kk) ? kk : JSON.parse(kk)
+             bh = nV(hh) ? hh : JSON.parse(hh)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const Xk = null !== (Ck = ek.cache_timestamp) && void 0 !== Ck ? Ck : Date.now();
+             const xh = null !== (Bh = bh.cache_timestamp) && void 0 !== Bh ? Bh : Date.now();
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const Ck = `${this.sessionId}:${kk}`;
-           Ck !== this.Vn && (this.Vn = Ck, Si.info(`holding buffer: ${kk}. nothing is uploaded until the user interacts with the page`))
+           const Bh = `${this.sessionId}:${hh}`;
+           Bh !== this.Vn && (this.Vn = Bh, bZ.info(`holding buffer: ${hh}. nothing is uploaded until the user interacts with the page`))
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const Ak = null !== (Xk = null !== (Sk = null !== (Tk = null == Pk ? void 0 : Pk.currentSessionId) && void 0 !== Tk ? Tk : null == xk ? void 0 : xk.nextSessionId) && void 0 !== Sk ? Sk : null == ck ? void 0 : ck.sessionId) && void 0 !== Xk ? Xk : this.Xt,
-             yk = null !== (wk = null !== (ik = null !== (Gk = null == Pk ? void 0 : Pk.currentWindowId) && void 0 !== Gk ? Gk : null == xk ? void 0 : xk.nextWindowId) && void 0 !== ik ? ik : null == ck ? void 0 : ck.windowId) && void 0 !== wk ? wk : this.je;
+           const mh = null !== (xh = null !== (Vh = null !== (kh = null == fh ? void 0 : fh.currentSessionId) && void 0 !== kh ? kh : null == Xh ? void 0 : Xh.nextSessionId) && void 0 !== Vh ? Vh : null == Kh ? void 0 : Kh.sessionId) && void 0 !== xh ? xh : this.Xt,
+             wh = null !== (Oh = null !== (vh = null !== (Zh = null == fh ? void 0 : fh.currentWindowId) && void 0 !== Zh ? Zh : null == Xh ? void 0 : Xh.nextWindowId) && void 0 !== vh ? vh : null == Kh ? void 0 : Kh.windowId) && void 0 !== Oh ? Oh : this.je;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (kk = null === (ek = this.re) || void 0 === ek ? void 0 : ek.getPendingTriggerConditions(this.sessionId)) && void 0 !== kk ? kk : []
+           return null !== (hh = null === (bh = this.re) || void 0 === bh ? void 0 : bh.getPendingTriggerConditions(this.sessionId)) && void 0 !== hh ? hh : []
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             Xk = `${this.sessionId}:${Ck}`;
+             xh = `${this.sessionId}:${Bh}`;
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), Si.info(`buffering: ${Ck}`))
+           }), bZ.info(`buffering: ${Bh}`))
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const kk = null != dk ? dk : {},
+             const hh = null != oh ? oh : {},
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (Xk = Ck(kk)) && void 0 !== Xk ? Xk : null
+                 return null !== (xh = Bh(hh)) && void 0 !== xh ? xh : null
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (ek.maskAllInputs = null === (Sk = this.ln.maskAllInputs) || void 0 === Sk || Sk, ek.maskTextSelector = null !== (Tk = this.ln.maskTextSelector) && void 0 !== Tk ? Tk : void 0, ek.blockSelector = null !== (wk = this.ln.blockSelector) && void 0 !== wk ? wk … [truncated]
+           }), this.ln && (bh.maskAllInputs = null === (Vh = this.ln.maskAllInputs) || void 0 === Vh || Vh, bh.maskTextSelector = null !== (kh = this.ln.maskTextSelector) && void 0 !== kh ? kh : void 0, bh.blockSelector = null !== (Oh = this.ln.blockSelector) && void 0 !== Oh ? Oh … [truncated]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (kk = this.Bn) && void 0 !== kk ? kk : new uw(Gk, {
+           this.Bn = null !== (hh = this.Bn) && void 0 !== hh ? hh : new ov(Zh, {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const Ck = `Too many mutations on node '${kk}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const Bh = `Too many mutations on node '${hh}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bfR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8ff73beabd771dc2bb28dade52914c91f90e9be7bb82a2d3ad3e09d18f9be2bf) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return ek.maskAllElementAttributes || ek.maskAttributeFn || (null == Ck ? void 0 : Ck.length) && !Ck.includes("id") ? jw : Ck => {
+                 return bh.maskAllElementAttributes || bh.maskAttributeFn || (null == Bh ? void 0 : Bh.length) && !Bh.includes("id") ? Sv : Bh => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (163 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   43438: (kk, ek, Ck) => {
+   43181: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L45-L48` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L45-L48) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L45-L48)

```diff
-     var wk = Ck(6347),
-       ik = Ck(1817),
-       Gk = Ck(26),
-       Vk = Ck(40078);
+     var Oh = Bh(6183),
+       vh = Bh(1757),
+       Zh = Bh(23),
+       Rh = Bh(39741);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L50)

```diff
-       dk = wk.i,
+       oh = Oh.d,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L68)

```diff
-       return kk.type === wk.e.IncrementalSnapshot ? null === (ek = kk.data) || void 0 === ek ? void 0 : ek.source : void 0
+       return hh.type === Oh.c.IncrementalSnapshot ? null === (bh = hh.data) || void 0 === bh ? void 0 : bh.source : void 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L82)

```diff
-           return Kk.includes(Pk(kk)) || kk.type === wk.e.Custom && (null === (ek = kk.data) || void 0 === ek ? void 0 : ek.tag) === wk.u.active
+           return Th.includes(fh(hh)) || hh.type === Oh.c.Custom && (null === (bh = hh.data) || void 0 === bh ? void 0 : bh.tag) === Oh.l.active
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L87)

```diff
-           if (kk.type === wk.e.Custom && "$json_ld" === (null === Ck || void 0 === Ck ? void 0 : Ck.tag)) return;
+           if (hh.type === Oh.c.Custom && "$json_ld" === (null === Bh || void 0 === Bh ? void 0 : Bh.tag)) return;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L94)

```diff
-         if (kk.type === wk.e.Plugin && "rrweb/console@1" === (null === Xk || void 0 === Xk ? void 0 : Xk.plugin)) {
+         if (hh.type === Oh.c.Plugin && "rrweb/console@1" === (null === xh || void 0 === xh ? void 0 : xh.plugin)) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L118)

```diff
-         const ek = kk.slice(0, Vk.n);
+         const bh = hh.slice(0, Rh.l);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L132)

```diff
-           if (Sk = ek ? kk : Sk, ik) null !== (Tk = Xk) && void 0 !== Tk && Tk.isActive && (Ck += Math.max(1, Xk.end - Xk.start)), Xk = {
+           if (Vh = bh ? hh : Vh, vh) null !== (kh = xh) && void 0 !== kh && kh.isActive && (Bh += Math.max(1, xh.end - xh.start)), xh = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L164)

```diff
-           !this.isEmpty && this.chars + Sk.length > this.chunkChars && (Xk.push(this.finish()), Tk = !1), Tk || (this.counter.addMessage(), Tk = !0), this.counter.addEvent(kk), this.lines.push(Sk), this.chars += Sk.length, this.startMs = Math.min(this.startMs, kk.timestamp), this … [truncated]
+           !this.isEmpty && this.chars + Vh.length > this.chunkChars && (xh.push(this.finish()), kh = !1), kh || (this.counter.addMessage(), kh = !0), this.counter.addEvent(hh), this.lines.push(Vh), this.chars += Vh.length, this.startMs = Math.min(this.startMs, hh.timestamp), this … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L240)

```diff
-       return wk.byteLength > Vk.b || ik > Vk.f ? (console.warn(`Session replay: dropped a ${ik}-byte page recording chunk, over the size limits`), null) : {
+       return Oh.byteLength > Rh.c || vh > Rh.f ? (console.warn(`Session replay: dropped a ${vh}-byte page recording chunk, over the size limits`), null) : {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L248)

```diff
-     var lk = Ck(43442);
+     var ih = Bh(43186);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L292)

```diff
-               return ek.length <= Vk.f || (console.warn(`Session replay: dropped a page recording chunk of ${ek.length} characters, over the size limits`), !1)
+               return bh.length <= Rh.f || (console.warn(`Session replay: dropped a page recording chunk of ${bh.length} characters, over the size limits`), !1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L326)

```diff
-           kk.packed ??= (0, lk.c)(kk.text.text)
+           hh.packed ??= (0, ih.b)(hh.text.text)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L377-L385` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L377-L385) · [Before (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L377-L385)

```diff
-     var nk = Ck(43474),
-       fk = Ck(43496),
-       Zk = Ck(6832),
-       ak = Ck(43482),
-       qk = Ck(10433),
-       bk = Ck(43487),
-       rk = Ck(43507),
-       Mk = Ck(43513),
-       jk = Ck(43520);
+     var Qh = Bh(43209),
+       Lh = Bh(43225),
+       ph = Bh(6715),
+       dh = Bh(43212),
+       Ih = Bh(10172),
+       Jh = Bh(43219),
+       Sh = Bh(43237),
+       ah = Bh(43242),
+       Nh = Bh(43248);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L403)

```diff
-         const Sk = Math.round((0, ak.c)());
+         const Vh = Math.round((0, dh.b)());
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L430)

```diff
-         kk > (null !== (Ck = null === (Xk = this.manifest.still) || void 0 === Xk ? void 0 : Xk.atMs) && void 0 !== Ck ? Ck : -1 / 0) && (this.manifest.still = {
+         hh > (null !== (Bh = null === (xh = this.manifest.still) || void 0 === xh ? void 0 : xh.atMs) && void 0 !== Bh ? Bh : -1 / 0) && (this.manifest.still = {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L451)

```diff
-           joinedAtMs: Math.round((0, ak.c)()),
+           joinedAtMs: Math.round((0, dh.b)()),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L469-L471` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L469-L471) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L469-L471)

```diff
-         const Tk = (0, qk.l)(Sk.furthestStep, kk.furthestStep),
-           wk = Math.max(null !== (ek = Sk.unboundKeyPresses) && void 0 !== ek ? ek : 0, null !== (Ck = kk.unboundKeyPresses) && void 0 !== Ck ? Ck : 0);
-         return (Tk !== Sk.furthestStep || wk !== (null !== (Xk = Sk.unboundKeyPresses) && void 0 !== Xk ? Xk : 0)) && (void 0 !== Tk && (Sk.furthestStep = Tk), wk > 0 && (Sk.unboundKeyPresses = wk), !0)
+         const kh = (0, Ih.n)(Vh.furthestStep, hh.furthestStep),
+           Oh = Math.max(null !== (bh = Vh.unboundKeyPresses) && void 0 !== bh ? bh : 0, null !== (Bh = hh.unboundKeyPresses) && void 0 !== Bh ? Bh : 0);
+         return (kh !== Vh.furthestStep || Oh !== (null !== (xh = Vh.unboundKeyPresses) && void 0 !== xh ? xh : 0)) && (void 0 !== kh && (Vh.furthestStep = kh), Oh > 0 && (Vh.unboundKeyPresses = Oh), !0)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L475)

```diff
-         kk && null === kk.leftAtMs && (kk.leftAtMs = Math.round((0, ak.c)()))
+         hh && null === hh.leftAtMs && (hh.leftAtMs = Math.round((0, dh.b)()))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L487)

```diff
-         if (this.sending) return void(this.queuedSend = Dk(null !== (ek = this.queuedSend) && void 0 !== ek ? ek : [], kk));
+         if (this.sending) return void(this.queuedSend = qh(null !== (bh = this.queuedSend) && void 0 !== bh ? bh : [], hh));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L500)

```diff
-           of null !== (ek = this.prepareSend(kk)) && void 0 !== ek ? ek : []) {
+           of null !== (bh = this.prepareSend(hh)) && void 0 !== bh ? bh : []) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L502)

```diff
-           rk.e.sendBeacon(Lk(), JSON.stringify(Ck)) || (0, Mk.c)(Lk(), Ck)
+           Sh.e.sendBeacon(gh(), JSON.stringify(Bh)) || (0, ah.d)(gh(), Bh)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L511)

```diff
-           const kk = await (0, Mk.c)(Lk(), ek);
+           const hh = await (0, ah.d)(gh(), bh);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L532)

```diff
-         this.manifest.endedAtMs = Math.round((0, ak.c)());
+         this.manifest.endedAtMs = Math.round((0, dh.b)());
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L537)

```diff
-         }), (0, jk.d)(this.requestBase(this.manifest.endedAtMs), ek)
+         }), (0, Nh.b)(this.requestBase(this.manifest.endedAtMs), bh)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L648)

```diff
-         const Tk = this.manifest.requestBase(Math.max(Math.round((0, ak.c)()), Sk.endMs)),
+         const kh = this.manifest.requestBase(Math.max(Math.round((0, dh.b)()), Vh.endMs)),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L658)

```diff
-             domChunks: [(0, Zk.h)(new Uint8Array(kk.bytes))]
+             domChunks: [(0, ph.e)(new Uint8Array(hh.bytes))]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L660)

```diff
-         (0, Mk.c)(Lk(), wk).then((ek => {
+         (0, ah.d)(gh(), Oh).then((bh => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L669-L671` → after: `L669-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L669-L671) · [Before (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L669-L671)

```diff
-     var sk = Ck(6475),
-       Ik = Ck(116),
-       tk = Ck(129),
+     var ch = Bh(6311),
+       Dh = Bh(87),
+       jh = Bh(93),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L673)

```diff
-       Hk = Ck(7987);
+       Gh = Bh(7740);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L679-L680` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L679-L680) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L679-L680)

```diff
-       const ek = Wk.f.getItem(kk);
-       return "number" === typeof ek && Number.isFinite(ek) ? ek : null
+       const bh = eh.e.getItem(hh);
+       return "number" === typeof bh && Number.isFinite(bh) ? bh : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L684)

```diff
-       const Sk = Wk.f.getItem(kk);
+       const Vh = eh.e.getItem(hh);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L689-L690` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L689-L690) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L689-L690)

```diff
-       const ek = Wk.f.getItem("replayGrab");
-       return "stream" === ek ? [(0, sk.b)()] : "videoFrame" === ek || "bitmap" === ek ? [] : kk
+       const bh = eh.e.getItem("replayGrab");
+       return "stream" === bh ? [(0, ch.d)()] : "videoFrame" === bh || "bitmap" === bh ? [] : hh
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L692-L695` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L692-L695) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L692-L695)

```diff
-     var Nk = Ck(40075),
-       Bk = Ck(1541),
-       Fk = Ck(43525),
-       ke = Ck(43533);
+     var Ah = Bh(39739),
+       Mh = Bh(1493),
+       Eh = Bh(43253),
+       uh = Bh(43255);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L698)

```diff
-       return `replayJoiner/${kk}`
+       return `replayJoiner/${hh}`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L707-L708) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L707-L708)

```diff
-           Xk = Nk.o + (0, Nk.t)(Ck.size);
-         return this.post(Nk.h, Ck, Ck.size, Xk, kk.sequence)
+           xh = Ah.p + (0, Ah.s)(Bh.size);
+         return this.post(Ah.i, Bh, Bh.size, xh, hh.sequence)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L712)

```diff
-         return this.post(Nk.c, ek, (0, rk.i)(ek), 2 * Nk.o, kk.sequence)
+         return this.post(Ah.b, bh, (0, Sh.g)(bh), 2 * Ah.p, hh.sequence)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L715)

```diff
-         return !this.keepalive.isInFlight(ee(kk.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Nk.m}`, JSON.stringify(kk))
+         return !this.keepalive.isInFlight(hb(hh.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ah.o}`, JSON.stringify(hh))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L718)

```diff
-         const Tk = `${this.baseUrl}${kk}`,
+         const kh = `${this.baseUrl}${hh}`,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L727-L728)

```diff
-           ik = Ck <= rk.d ? await this.keepalive.fetch(Tk, wk, Ck, ee(Sk)) : await fetch(Tk, wk);
-         if (!ik.ok) throw new ke.b(`Part joiner ${kk} failed with ${ik.status}`, ik.status);
+           vh = Bh <= Sh.c ? await this.keepalive.fetch(kh, Oh, Bh, hb(Vh)) : await fetch(kh, Oh);
+         if (!vh.ok) throw new uh.b(`Part joiner ${hh} failed with ${vh.status}`, vh.status);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L735)

```diff
-         releaseUrl: `${kk.url}${Nk.m}`,
+         releaseUrl: `${hh.url}${Ah.o}`,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L738-L739` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L738-L739) · [Before (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L738-L739)

```diff
-           url: `${kk.url}${Nk.i}`,
-           maxBytes: Nk.e
+           url: `${hh.url}${Ah.m}`,
+           maxBytes: Ah.f
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L743)

```diff
-     var Se = Ck(8004);
+     var xb = Bh(7757);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L765)

```diff
-           lateUploadUntilMs: ek.expiresAtMs + fk.f,
+           lateUploadUntilMs: bh.expiresAtMs + Lh.e,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L769)

```diff
-         }, null === (Sk = navigator.locks) || void 0 === Sk || Sk.request((0, Se.w)(ek.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (Vh = navigator.locks) || void 0 === Vh || Vh.request((0, xb.u)(bh.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L823)

```diff
-         this.record.nextDomSequence = Math.max(null !== (Sk = this.record.nextDomSequence) && void 0 !== Sk ? Sk : 0, kk + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (Vh = this.record.nextDomSequence) && void 0 !== Vh ? Vh : 0, hh + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L861)

```diff
-         Wk.f.setItem(Se.o, !0)
+         eh.e.setItem(xb.l, !0)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L925` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L925) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L925)

```diff
-     var ie = Ck(42245),
+     var vb = Bh(41990),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L929)

```diff
-       return Ge()('/*! For license information please see sessionReplayVideo.worker.bd73acd4.worker.js.LICENSE.txt */\n(()=>{var kk={13:()=>{}},ek={};function Ck(Xk){var Sk=ek[Xk];if(void 0!==Sk)return Sk.exports;var Tk=ek[Xk]={exports:{}};return kk[Xk](Tk,Tk.exports,Ck),Tk.expor … [truncated]
+       return Zb()('/*! For license information please see sessionReplayVideo.worker.4315f252.worker.js.LICENSE.txt */\n(()=>{var hh={15:()=>{}},bh={};function Bh(xh){var Vh=bh[xh];if(void 0!==Vh)return Vh.exports;var kh=bh[xh]={exports:{}};return hh[xh](kh,kh.exports,Bh),kh.expor … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L982)

```diff
-         this.requester = "requestFrame" in Xk ? Xk : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Ck), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in xh ? xh : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Bh), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1009` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1009) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1009)

```diff
-             this.stream === ek && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${kk instanceof Error?kk.message:String(kk)}`))
+             this.stream === bh && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${hh instanceof Error?hh.message:String(hh)}`))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1034)

```diff
-           Zd: {
+           TO: {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1066)

```diff
-             const Xk = ek.width * ek.height < kk.width * kk.height ? ek : kk;
+             const xh = bh.width * bh.height < hh.width * hh.height ? bh : hh;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1084)

```diff
-           }(0 === Ck.width ? ek.Zd : Ck, ek.Zd, this.grab.maxMacroblocks);
+           }(0 === Bh.width ? bh.TO : Bh, bh.TO, this.grab.maxMacroblocks);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1119` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1119) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1119)

```diff
-           Zd: ek.Zd,
+           TO: bh.TO,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1134` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1134) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1134)

```diff
-         !(kk instanceof DOMException && "InvalidStateError" === kk.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${kk instanceof Error?kk.message:String(kk)}`))
+         !(hh instanceof DOMException && "InvalidStateError" === hh.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${hh instanceof Error?hh.message:String(hh)}`))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1147)

```diff
-     var Pe = Ck(1635);
+     var fb = Bh(1594);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1160) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1160)

```diff
-         const ek = (0, Pe.sb)().gameRender();
+         const bh = (0, fb.Jb)().gameRender();
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1163)

```diff
-         return this.canvas = ek.canvas, this.observe(ek.canvas, null !== (kk = ek.contextEvents) && void 0 !== kk ? kk : ek.canvas), Ck ? this.events.onCanvasSwapped(ek) : this.events.onFirstCanvas(ek), ek
+         return this.canvas = bh.canvas, this.observe(bh.canvas, null !== (hh = bh.contextEvents) && void 0 !== hh ? hh : bh.canvas), Bh ? this.events.onCanvasSwapped(bh) : this.events.onFirstCanvas(bh), bh
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1276` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1276) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1276)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${ek.sequence}; uploading ${Xk?"every held segment":"it"} straight to storage.`, kk), "unreachable" === Ck && (this.downUntilMs = this.options.nowMs() + Ae);
+             console.warn(`Session replay part joiner failed on video segment ${bh.sequence}; uploading ${xh?"every held segment":"it"} straight to storage.`, hh), "unreachable" === Bh && (this.downUntilMs = this.options.nowMs() + mb);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1302)

```diff
-             if (void 0 === Ck) throw new ye("missing", `the joiner asked for part ${ek} of ${kk.parts.length}`);
+             if (void 0 === Bh) throw new wb("missing", `the joiner asked for part ${bh} of ${hh.parts.length}`);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1325)

```diff
-         if ("refused" === kk.outcome) return this.refused = !0, new ye("refused", `refused: ${kk.reason}`);
+         if ("refused" === hh.outcome) return this.refused = !0, new wb("refused", `refused: ${hh.reason}`);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1327` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1327) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1327)

```diff
-         return new ye(ek, `answered ${kk.outcome}`)
+         return new wb(bh, `answered ${hh.outcome}`)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1343` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1343) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1343)

```diff
-     const Re = rk.d;
+     const Cb = Sh.c;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1484)

```diff
-             return null !== Sk && Sk >= this.nextTelemetrySequence() && (null !== (Tk = null === (wk = this.telemetry) || void 0 === wk ? void 0 : wk.sequence) && void 0 !== Tk ? Tk : -1) <= Sk && void 0 !== Ck.telemetryTarget && (this.telemetry = {
+             return null !== Vh && Vh >= this.nextTelemetrySequence() && (null !== (kh = null === (Oh = this.telemetry) || void 0 === Oh ? void 0 : Oh.sequence) && void 0 !== kh ? kh : -1) <= Vh && void 0 !== Bh.telemetryTarget && (this.telemetry = {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1510` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1510) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1510)

```diff
-       return `${kk}:${ek}`
+       return `${hh}:${bh}`
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1541` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1541) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1541)

```diff
-           return null !== (kk = this.nextSequence.get("telemetry")) && void 0 !== kk ? kk : 0
+           return null !== (hh = this.nextSequence.get("telemetry")) && void 0 !== hh ? hh : 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1585` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1585) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1585)

```diff
-         const Sk = null !== (ek = null !== (Ck = null === (Xk = kk.part) || void 0 === Xk ? void 0 : Xk.sequence) && void 0 !== Ck ? Ck : kk.sequence) && void 0 !== ek ? ek : null;
+         const Vh = null !== (bh = null !== (Bh = null === (xh = hh.part) || void 0 === xh ? void 0 : xh.sequence) && void 0 !== Bh ? Bh : hh.sequence) && void 0 !== bh ? bh : null;
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1591` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1591) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1591)

```diff
-             sequence: null !== Sk && void 0 !== Sk ? Sk : this.takeSequence(kk.kind)
+             sequence: null !== Vh && void 0 !== Vh ? Vh : this.takeSequence(hh.kind)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1602)

```diff
-         const Ck = null !== (ek = this.nextSequence.get(kk)) && void 0 !== ek ? ek : 0;
+         const Bh = null !== (bh = this.nextSequence.get(hh)) && void 0 !== bh ? bh : 0;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1640)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= kk.bytes.byteLength, "uploaded" !== ek.type ? (this.callbacks.onDropped(kk, ek.reason, kk.sequence), this.segmentBroken(kk), "refused" !== ek.type || this.stopped || "telemetry" !== kk.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= hh.bytes.byteLength, "uploaded" !== bh.type ? (this.callbacks.onDropped(hh, bh.reason, hh.sequence), this.segmentBroken(hh), "refused" !== bh.type || this.stopped || "telemetry" !== hh.kind || (console. … [truncated]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1657)

```diff
-                 throw new Error(`rejected for now: ${Ck.reason}`)
+                 throw new Error(`rejected for now: ${Bh.reason}`)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1664)

```diff
-               if (Xk instanceof ke.b && null !== Xk.status && Xk.status < 500 && !Me.has(Xk.status) && (null === Xk.storageCode || !je.has(Xk.storageCode))) return console.warn(`Session replay ${kk.kind} segment ${kk.sequence} refused by storage:`, Xk), {
+               if (xh instanceof uh.b && null !== xh.status && xh.status < 500 && !ab.has(xh.status) && (null === xh.storageCode || !Nb.has(xh.storageCode))) return console.warn(`Session replay ${hh.kind} segment ${hh.sequence} refused by storage:`, xh), {
```
