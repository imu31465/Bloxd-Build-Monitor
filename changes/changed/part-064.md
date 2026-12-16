# Changed — Bundle Modifications Report (Part 064 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `64 / 80` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (200 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990)

```diff
-           })), dD && sD.e.startSessionRecording({
+           })), gI && rI.d.startSessionRecording({
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993)

```diff
-           }), this.expectedSessionId = FD.recordingId, sD.e.onSessionId((DD => {
-             DD !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${DD} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = iI.recordingId, rI.d.onSessionId((II => {
+             II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: tJ.e
+               client_build: kJ.c
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-             sD.e.register(kD), null !== DD.videoStatus && sD.e.register({
+             rI.d.register(pI), null !== II.videoStatus && rI.d.register({
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010)

```diff
-             }), sD.e.setPersonProperties(kD, {
+             }), rI.d.setPersonProperties(pI, {
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2018-L2019` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018-L2019) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018-L2019)

```diff
-                 sD.e.register({
-                   replay_visit_key: (0, LJ.g)(DD)
+                 rI.d.register({
+                   replay_visit_key: (0, qJ.i)(II)
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), KJ.h.zj("sessionReplayLowFps", {
+               }), GJ.p.Mx("sessionReplayLowFps", {
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), KJ.h.zj("sessionReplayLowFps", {
+               }), GJ.p.Mx("sessionReplayLowFps", {
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (JD = DD.posthog.dashboardHost) && void 0 !== JD ? JD : DD.posthog.apiHost,
+             dashboardHost: null !== (JI = II.posthog.dashboardHost) && void 0 !== JI ? JI : II.posthog.apiHost,
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2044` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044) · [Before (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044)

```diff
-             getSessionId: () => sD.e.get_session_id(),
+             getSessionId: () => rI.d.get_session_id(),
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053)

```diff
-         sD.e.capture(DD, JD)
+         rI.d.capture(II, JI)
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056)

```diff
-         sD.e.capture(DD, JD, {
+         rI.d.capture(II, JI, {
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062)

```diff
-         sD.e.capture(DD, JD, {
+         rI.d.capture(II, JI, {
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2083` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083) · [Before (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083)

```diff
-         sD.e.register({
+         rI.d.register({
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(kD.j.videoPaused, {
+         this.heldMarkers.add(pI.q.videoPaused, {
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101)

```diff
-         sD.e.stopSessionRecording(), sD.e.register({
+         rI.d.stopSessionRecording(), rI.d.register({
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106)

```diff
-         this.stopDomRecording(), sD.e.set_config({
+         this.stopDomRecording(), rI.d.set_config({
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115)

```diff
-         return !(null === (DD = sD.e.sessionRecording) || void 0 === DD || !DD.started) && (gD().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (II = rI.d.sessionRecording) || void 0 === II || !II.started) && (aI().rrweb.record.takeFullSnapshot(), !0)
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(kD.j.clock, {
-           epochMs: (0, mF.e)(),
+         this.clockMarked = this.addReplayMarker(pI.q.clock, {
+           epochMs: (0, ji.b)(),
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || sD.e.sessionRecordingStarted()) && null !== (JD = null === (FD = sD.e.sessionRecording) || void 0 === FD ? void 0 : FD.tryAddCustomEvent(DD, kD)) && void 0 !== JD && JD
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || rI.d.sessionRecordingStarted()) && null !== (JI = null === (iI = rI.d.sessionRecording) || void 0 === iI ? void 0 : iI.tryAddCustomEvent(II, pI)) && void 0 !== JI && JI
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2148` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148) · [Before (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(JD), sD.e.register(JD), this.firstGameJoined || (this.firstGameJoined = !0, sD.e.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(JI), rI.d.register(JI), this.firstGameJoined || (this.firstGameJoined = !0, rI.d.setPersonProperties(void 0, {
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165)

```diff
-         sD.e.register(DD), JD && sD.e.setPersonProperties(DD)
+         rI.d.register(II), JI && rI.d.setPersonProperties(II)
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2187-L2188` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188) · [Before (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188)

```diff
-         JD !== this.lastTagsJson && (this.lastTagsJson = JD, sD.e.register(DD), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, sD.e.setPersonProperties(this.tags.toProperties())
+         JI !== this.lastTagsJson && (this.lastTagsJson = JI, rI.d.register(II), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, rI.d.setPersonProperties(this.tags.toProperties())
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192)

```diff
-         for (const DD of this.gameContextKeys) sD.e.unregister(DD);
+         for (const II of this.gameContextKeys) rI.d.unregister(II);
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   42517: (DD, JD, FD) => {
+   42865: (II, JI, iI) => {
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       e: () => UD
+       b: () => mI
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   42542: (DD, JD, FD) => {
+   42882: (II, JI, iI) => {
```

#### 184. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2212-L2214` → after: `L2212-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2212-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214) · [Before (L2212-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214)

```diff
-       b: () => sD,
-       d: () => xD,
-       f: () => UD
+       e: () => rI,
+       h: () => EI,
+       k: () => mI
```

#### 185. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var kD = FD(2167);
+     var pI = iI(2311);
```

#### 186. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (xD(), null !== (uD = JD.signal) && void 0 !== uD && uD.aborted || (0, kD.e)()) throw pD;
+           if (EI(), null !== (wI = JI.signal) && void 0 !== wI && wI.aborted || (0, pI.b)()) throw MI;
```

#### 187. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (JD = this.inFlightLabels.get(DD)) && void 0 !== JD ? JD : 0) > 0
+         return (null !== (JI = this.inFlightLabels.get(II)) && void 0 !== JI ? JI : 0) > 0
```

#### 188. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== DD && this.inFlightLabels.set(DD, (null !== (FD = this.inFlightLabels.get(DD)) && void 0 !== FD ? FD : 0) + JD)
+         void 0 !== II && this.inFlightLabels.set(II, (null !== (iI = this.inFlightLabels.get(II)) && void 0 !== iI ? iI : 0) + JI)
```

#### 189. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   42617: (DD, JD, FD) => {
+   42965: (II, JI, iI) => {
```

#### 190. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271-L2273` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273) · [Before (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273)

```diff
-       c: () => uD,
-       g: () => dD,
-       k: () => xD
+       e: () => wI,
+       i: () => gI,
+       m: () => EI
```

#### 191. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var kD = FD(42542),
-       sD = FD(1473);
+     var pI = iI(42882),
+       rI = iI(1592);
```

#### 192. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const UD = (0, kD.f)(JSON.stringify({
+       const mI = (0, pI.k)(JSON.stringify({
```

#### 193. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const JD = (0, kD.f)(JSON.stringify(pD)) + 1;
+         const JI = (0, pI.k)(JSON.stringify(MI)) + 1;
```

#### 194. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const kD = (0, sD.t)(UD);
+       const pI = (0, rI.v)(mI);
```

#### 195. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === FD ? kD : (0, sD.k)([kD, FD])
+             signal: void 0 === iI ? pI : (0, rI.n)([pI, iI])
```

#### 196. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === xD || "dropped" === xD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uD&&void 0!==uD?uD:UD.status}`), xD) : "sent" === xD ? "uploaded" : "retryLater"
+         return "refused" === EI || "dropped" === EI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==wI&&void 0!==wI?wI:mI.status}`), EI) : "sent" === EI ? "uploaded" : "retryLater"
```

#### 197. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   9608: (DD, JD, FD) => {
+   9981: (II, JI, iI) => {
```

#### 198. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(DD)})`
+           return `failed (${String(II)})`
```

#### 199. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   42534: (DD, JD, FD) => {
+   42876: (II, JI, iI) => {
```

#### 200. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2355` → after: `L2355-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2355-L2356) · [Before (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2355)

```diff
-       f: () => UD,
+       d: () => mI,
+       g: () => EI,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1-L2)

```diff
- export const id = 73;
- export const ids = [73];
+ export const id = 75;
+ export const ids = [75];
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   42606: () => {
+   42952: () => {
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == DD(FD) ? FD : FD + ""
+           return "symbol" == II(iI) ? iI : iI + ""
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${hD.source}`, "i"), new RegExp(hD.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${DI.source}`, "i"), new RegExp(DI.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const kD = `${DD}.${String(FD)}`;
+         const pI = `${II}.${String(iI)}`;
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof DD ? null !== (JD = DD.__rrweb_layer__) && void 0 !== JD ? JD : DD.__posthog_layer__ : void 0
+               return "function" == typeof II ? null !== (JI = II.__rrweb_layer__) && void 0 !== JI ? JI : II.__posthog_layer__ : void 0
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             nD = (null == DD ? void 0 : DD.toString().includes("[native code]")) ? DD : null
+             KI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, HD = [], oD = 0, RD = (JD = DD) && JD > 0 ? JD : null, YD = VD(), MD = bD)
+         }, TI = [], dI = 0, SI = (JI = II) && JI > 0 ? JI : null, oI = NI(), fI = AI)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (ED -= 1) > 0 ? ND : (ND.durationMs = VD() - YD, ND.deferredStylesheetCount = oD, PD.deferredCount += oD, RD = null, KD(ND.durationMs, MD) ? ND : aD = ND)
+         } : (jI -= 1) > 0 ? sI : (sI.durationMs = NI() - oI, sI.deferredStylesheetCount = dI, YI.deferredCount += dI, SI = null, GI(sI.durationMs, fI) ? sI : tI = sI)
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == kJ(JD) ? JD : JD + ""
+           return "symbol" == pJ(JI) ? JI : JI + ""
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const FD = ["@import", `url(${JSON.stringify(DD.href)})`];
-         return "" === DD.layerName ? FD.push("layer") : DD.layerName && FD.push(`layer(${DD.layerName})`), DD.supportsText && FD.push(`supports(${DD.supportsText})`), DD.media.length && FD.push(DD.media.mediaText), FD.join(" ") + ";"
+         const iI = ["@import", `url(${JSON.stringify(II.href)})`];
+         return "" === II.layerName ? iI.push("layer") : II.layerName && iI.push(`layer(${II.layerName})`), II.supportsText && iI.push(`supports(${II.supportsText})`), II.media.length && iI.push(II.media.mediaText), iI.join(" ") + ";"
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return DD && null !== (JD = null === (FD = this.getMeta(DD)) || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : -1
+           return II && null !== (JI = null === (iI = this.getMeta(II)) || void 0 === iI ? void 0 : iI.id) && void 0 !== JI ? JI : -1
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const FD = this.vY(DD);
+           const iI = this.YG(II);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return kD ? sD ? xD && fJ.has(SJ(FD)) ? kD : "*".repeat(kD.length) : UD ? UD(FD, kD, JD) : kD : kD
+         return pI ? rI ? EI && ZJ.has(hJ(iI)) ? pI : "*".repeat(pI.length) : mI ? mI(iI, pI, JI) : pI : pI
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (CJ.test(dD) || ZJ.test(dD)) return `url(${uD}${dD}${uD})`;
-           if (VJ.test(dD)) return `url(${uD}${dD}${uD})`;
-           if ("/" === dD[0]) return `url(${uD}${function(DD){let JD="";return JD=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],JD=JD.split("?")[0],JD}(JD)+dD}${uD})`;
+           if (CJ.test(gI) || FJ.test(gI)) return `url(${wI}${gI}${wI})`;
+           if (NJ.test(gI)) return `url(${wI}${gI}${wI})`;
+           if ("/" === gI[0]) return `url(${wI}${function(II){let JI="";return JI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],JI=JI.split("?")[0],JI}(JI)+gI}${wI})`;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${uD}${pD.join("/")}${uD})`
+           return `url(${wI}${MI.join("/")}${wI})`
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const xD = sD.toDataURL(FD || "image/webp", null != kD ? kD : .4),
-                     dD = JD.length > xD.length ? xD : JD;
+                   const EI = rI.toDataURL(iI || "image/webp", null != pI ? pI : .4),
+                     gI = JI.length > EI.length ? EI : JI;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(DD, kD) : "style" === FD ? bJ(kD, oJ(DD)) : "object" === JD && "data" === FD ? HJ(DD, kD) : kD : HJ(DD, kD)
+         }(II, pI) : "style" === iI ? AJ(pI, dJ(II)) : "object" === JI && "data" === iI ? TJ(II, pI) : pI : TJ(II, pI)
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (sD.closest(`.${JD}`)) return !0
+               if (rI.closest(`.${JI}`)) return !0
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (TD >= iD) return JF = !0, DF || (DF = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${iD}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (VI >= bI) return Ji = !0, Ii || (Ii = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${bI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${kD}! Error: ${DD}`)
+                         console.warn(`Cannot inline img src=${pI}! Error: ${II}`)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${JD}px`,
-                     rr_height: `${kD}px`,
-                     rr_left: `${Math.floor(sD+((null===(VD=FD.defaultView)||void 0===VD?void 0:VD.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(UD+((null===(bD=FD.defaultView)||void 0===bD?void 0:bD.scrollY)||0))}px`
+                     rr_width: `${JI}px`,
+                     rr_height: `${pI}px`,
+                     rr_left: `${Math.floor(rI+((null===(NI=iI.defaultView)||void 0===NI?void 0:NI.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(mI+((null===(AI=iI.defaultView)||void 0===AI?void 0:AI.scrollY)||0))}px`
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${JD}`, DD)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${JI}`, II)
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (JD = null == kD ? void 0 : kD[1]) && void 0 !== JD ? JD : null
+                 return null !== (JI = null == pI ? void 0 : pI[1]) && void 0 !== JI ? JI : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           vY: () => (console.warn(pF), null),
+           YG: () => (console.warn(ui), null),
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return DD ? DD.nodeType === DD.ELEMENT_NODE ? DD : ZD.parentElement(DD) : null
+         return II ? II.nodeType === II.ELEMENT_NODE ? II : FI.parentElement(II) : null
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (JD = this.styleIDMap.get(DD)) && void 0 !== JD ? JD : -1
+           return null !== (JI = this.styleIDMap.get(II)) && void 0 !== JI ? JI : -1
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof FD ? FD : function(DD) {
+         return "boolean" == typeof iI ? iI : function(II) {
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         iF = (DD, JD) => `${DD}@${JD}`,
+         Gi = (II, JI) => `${II}@${JI}`,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 FD = VD() - DD, kD = JD, ED > 0 || KD(FD, null != kD ? kD : bD) || FD > vD.slowestBatchMs && (vD.slowestBatchMs = FD)
+                 iI = NI() - II, pI = JI, jI > 0 || GI(iI, null != pI ? pI : AI) || iI > OI.slowestBatchMs && (OI.slowestBatchMs = iI)
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     xD = null !== (JD = DD.attributeNamespace) && void 0 !== JD ? JD : null;
+                     EI = null !== (JI = II.attributeNamespace) && void 0 !== JI ? JI : null;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === FD) return `xlink:${JD}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === FD) return `xml:${JD}`;
-                       if ("http://www.w3.org/2000/xmlns/" === FD) return "xmlns" === JD ? JD : `xmlns:${JD}`;
+                       if ("http://www.w3.org/1999/xlink" === iI) return `xlink:${JI}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === iI) return `xml:${JI}`;
+                       if ("http://www.w3.org/2000/xmlns/" === iI) return "xmlns" === JI ? JI : `xmlns:${JI}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return sD ? `${sD}:${JD}` : JD
+                       return rI ? `${rI}:${JI}` : JI
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         kD !== JD.style.getPropertyValue(DD) || sD !== JD.style.getPropertyPriority(DD) ? pD.styleDiff[DD] = "" === sD ? kD : [kD, sD] : pD._unchangedStyles[DD] = [kD, sD]
+                         pI !== JI.style.getPropertyValue(II) || rI !== JI.style.getPropertyPriority(II) ? MI.styleDiff[II] = "" === rI ? pI : [pI, rI] : MI._unchangedStyles[II] = [pI, rI]
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const jD = `${pD},${zD}`;
+             const xI = `${MI},${uI}`;
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         xD = FD.getId("#document" === JD.nodeName ? JD : ZD.host(JD));
+         EI = iI.getId("#document" === JI.nodeName ? JI : FI.host(JI));
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === rD && GD && hD && FD.querySelectorAll(`input[type="radio"][name="${GD}"]`).forEach((DD => {
+                 "radio" === LI && XI && DI && iI.querySelectorAll(`input[type="radio"][name="${XI}"]`).forEach((II => {
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return UD.CSSStyleSheet.prototype.insertRule.apply(this, [`${DD} { ${JD} }`, FD])
+                 return mI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${JI} }`, iI])
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof JD ? JD : JSON.stringify(Array.from(new Uint8Array(JD)))
+                   fontSource: "string" == typeof JI ? JI : JSON.stringify(Array.from(new Uint8Array(JI)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 xt: dD
+                 Lk: gI
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${JD}`)
+                   console.warn(`Custom element callback failed for ${JI}`)
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const JD of DD.plugins) jD(`plugin:${JD.name}`, (() => JD.observer(JD.callback, FD, JD.options)))
+           for (const JI of II.plugins) xI(`plugin:${JI.name}`, (() => JI.observer(JI.callback, iI, JI.options)))
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof JD || 0 > JD ? JD : null !== (kD = (FD || this.getLocalIdToRemoteIdMap(DD)).get(JD)) && void 0 !== kD ? kD : -1
+             return "number" != typeof JI || 0 > JI ? JI : null !== (pI = (iI || this.getLocalIdToRemoteIdMap(II)).get(JI)) && void 0 !== pI ? pI : -1
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (JD = null !== (FD = null === (kD = this.attachedIframes.get(DD)) || void 0 === kD ? void 0 : kD.element) && void 0 !== FD ? FD : this.iframeElementsById.get(DD)) && void 0 !== JD ? JD : null
+             return null !== (JI = null !== (iI = null === (pI = this.attachedIframes.get(II)) || void 0 === pI ? void 0 : pI.element) && void 0 !== iI ? iI : this.iframeElementsById.get(II)) && void 0 !== JI ? JI : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return JD.data.xt.forEach((JD => {
+                     return JI.data.Lk.forEach((JI => {
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               FD = (null == JD ? void 0 : JD.element) || this.iframeElementsById.get(DD) || this.mirror.vY(DD);
+               iI = (null == JI ? void 0 : JI.element) || this.iframeElementsById.get(II) || this.mirror.YG(II);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const UD = null !== (FD = null === (sD = ZD.host(DD)) || void 0 === sD ? void 0 : sD.ownerDocument) && void 0 !== FD ? FD : JD,
+             const mI = null !== (iI = null === (rI = FI.host(II)) || void 0 === rI ? void 0 : rI.ownerDocument) && void 0 !== iI ? iI : JI,
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return JD && "object" == typeof JD ? JD : null
+                     return JI && "object" == typeof JI ? JI : null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof UD.usage ? UD.usage | dD : dD
+                     usage: "number" == typeof mI.usage ? mI.usage | gI : gI
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${DD}`, ...FD)
+         console.warn(`[replay] canvas capture: ${II}`, ...iI)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return nk(`disabled because the encode worker did not start. ${fk}`, DD), void uD()
+               return np(`disabled because the encode worker did not start. ${cp}`, II), void wI()
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               tD = !0, nk(`stopped because the encode worker failed. ${fk}`, DD), cancelAnimationFrame(rD), null === (JD = zD.terminate) || void 0 === JD || JD.call(zD), this.resetFrameDedup = null
+               kI = !0, np(`stopped because the encode worker failed. ${cp}`, II), cancelAnimationFrame(LI), null === (JI = uI.terminate) || void 0 === JI || JI.call(uI), this.resetFrameDedup = null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (JD.media && "string" == typeof JD.media.mediaText) return `@media ${JD.media.mediaText} {`;
+                           if (JI.media && "string" == typeof JI.media.mediaText) return `@media ${JI.media.mediaText} {`;
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${DD.selectorText} {${FD?" "+FD:""}`
+                             return `${II.selectorText} {${iI?" "+iI:""}`
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in JD) return "string" != typeof JD.containerQuery || JD.containerName && !rJ.test(JD.containerName) ? null : `@container ${JD.containerName?`${JD.containerName} `:""}${JD.containerQuery} {`;
+                           if ("containerName" in JI) return "string" != typeof JI.containerQuery || JI.containerName && !LJ.test(JI.containerName) ? null : `@container ${JI.containerName?`${JI.containerName} `:""}${JI.containerQuery} {`;
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === kD || "Object" === kD || "CSSSupportsRule" === kD ? `@supports ${JD.conditionText} {` : null
+                             return "" === pI || "Object" === pI || "CSSSupportsRule" === pI ? `@supports ${JI.conditionText} {` : null
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof JD.name ? "keyText" in JD.cssRules[0] ? rJ.test(JD.name) ? `@keyframes ${JD.name} {` : null : "" === JD.name ? "@layer {" : GJ.test(JD.name) ? `@layer ${JD.name} {` : null : null
+                           return "string" == typeof JI.name ? "keyText" in JI.cssRules[0] ? LJ.test(JI.name) ? `@keyframes ${JI.name} {` : null : "" === JI.name ? "@layer {" : XJ.test(JI.name) ? `@layer ${JI.name} {` : null : null
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let xD = DD > 0 ? DD : 1;
+                     let EI = II > 0 ? II : 1;
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => FD ? kD : null,
+                   text: () => iI ? pI : null,
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   zD && this.pendingDeferredSheets.delete(xD), KD(jD = VD() - uD, null != (tD = pD) ? tD : bD) || (PD.totalMs += jD, jD > PD.slowestSliceMs && (PD.slowestSliceMs = jD))
+                   uI && this.pendingDeferredSheets.delete(EI), GI(xI = NI() - wI, null != (kI = MI) ? kI : AI) || (YI.totalMs += xI, xI > YI.slowestSliceMs && (YI.slowestSliceMs = xI))
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== LD ? LD : {
+           } : void 0 !== qI ? qI : {
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4228` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228)

```diff
-                   const DD = ik.vY(kD.node.id);
+                   const II = jp.YG(pI.node.id);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562)

```diff
-               const FD = ik.vY(JD);
+               const iI = jp.YG(JI);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 UD = null !== (DD = null !== (JD = null !== (FD = null !== (kD = sD.fullscreenElement) && void 0 !== kD ? kD : sD.webkitFullscreenElement) && void 0 !== FD ? FD : sD.mozFullScreenElement) && void 0 !== JD ? JD : sD.msFullscreenElement) && void 0 !== DD ? DD : null … [truncated]
+                 mI = null !== (II = null !== (JI = null !== (iI = null !== (pI = rI.fullscreenElement) && void 0 !== pI ? pI : rI.webkitFullscreenElement) && void 0 !== iI ? iI : rI.mozFullScreenElement) && void 0 !== JI ? JI : rI.msFullscreenElement) && void 0 !== II ? II : null … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${Yk.source}`, "i"), new RegExp(Yk.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${tp.source}`, "i"), new RegExp(tp.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == Nk(JD) ? JD : JD + ""
+           return "symbol" == Tp(JI) ? JI : JI + ""
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${DD}:${JD})` : `${this.fileName}:${DD}:${JD}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${II}:${JI})` : `${this.fileName}:${II}:${JI}`
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!JD) throw new Error(`Cannot parse given url: ${DD}`);
+             if (!JI) throw new Error(`Cannot parse given url: ${II}`);
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           sD.length > 1 && (FD += `:eq(${sD.indexOf(DD)})`), JD = FD + (JD ? ">" + JD : ""), DD = kD
+           rI.length > 1 && (iI += `:eq(${rI.indexOf(II)})`), JI = iI + (JI ? ">" + JI : ""), II = pI
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return FD.stringLengthLimit && JD.length > FD.stringLengthLimit && (JD = `${JD.slice(0,FD.stringLengthLimit)}...`), JD
+             return iI.stringLengthLimit && JI.length > iI.stringLengthLimit && (JI = `${JI.slice(0,iI.stringLengthLimit)}...`), JI
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             JD.reason instanceof Error ? (FD = JD.reason, sD = [wk(`Uncaught (in promise) ${FD.name}: ${FD.message}`, kD.stringifyOptions)]) : (FD = new Error, sD = [wk("Uncaught (in promise)", kD.stringifyOptions), wk(JD.reason, kD.stringifyOptions)]), DD({
+             JI.reason instanceof Error ? (iI = JI.reason, rI = [Bp(`Uncaught (in promise) ${iI.name}: ${iI.message}`, pI.stringifyOptions)]) : (iI = new Error, rI = [Bp("Uncaught (in promise)", pI.stringifyOptions), Bp(JI.reason, pI.stringifyOptions)]), II({
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof DD ? null !== (JD = DD.__rrweb_layer__) && void 0 !== JD ? JD : DD.__posthog_layer__ : void 0
+                   return "function" == typeof II ? null !== (JI = II.__rrweb_layer__) && void 0 !== JI ? JI : II.__posthog_layer__ : void 0
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const xs = null != Ds ? Ds : {},
+       const gr = null != ir ? ir : {},
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return JD > FD && (kD.warn("min cannot be greater than max."), JD = FD), Bs(DD) ? DD > FD ? (kD.warn(" cannot be  greater than max: " + FD + ". Using max value instead."), FD) : JD > DD ? (kD.warn(" cannot be less than min: " + JD + ". Using min value instead."), JD) : DD … [truncated]
+         return JI > iI && (pI.warn("min cannot be greater than max."), JI = iI), Hr(II) ? II > iI ? (pI.warn(" cannot be  greater than max: " + iI + ". Using max value instead."), iI) : JI > II ? (pI.warn(" cannot be less than min: " + JI + ". Using min value instead."), JI) : II … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(Is, `Native gzip produced invalid output: ${DD}`)
+           }(cr, `Native gzip produced invalid output: ${II}`)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               FD.error(`You must initialize PostHog before calling ${DD}`)
+               iI.error(`You must initialize PostHog before calling ${II}`)
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (JD, FD) => ms(`${DD} ${JD}`, FD)
+             createLogger: (JI, iI) => Wr(`${II} ${JI}`, iI)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != kD ? kD : {};
+         } = null != pI ? pI : {};
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5273)

```diff
-         as = DD => {
+         tr = II => {
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (ts(DD)) return null !== (JD = DD.__posthog_layer__) && void 0 !== JD ? JD : DD.__rrweb_layer__
+           if (kr(II)) return null !== (JI = II.__posthog_layer__) && void 0 !== JI ? JI : II.__rrweb_layer__
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return hs(DD) && DD ? DD : JD
+             return Dr(II) && II ? II : JI
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(DU, null !== (JD = DD.payloadSizeLimitBytes) && void 0 !== JD ? JD : DU)
+         return Math.min(Im, null !== (JI = II.payloadSizeLimitBytes) && void 0 !== JI ? JI : Im)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return hs(sD) && (sD = parseInt(sD)), sD > FD ? `[SessionRecording] ${kD} body too large to record (${sD} bytes)` : DD
+         return Dr(rI) && (rI = parseInt(rI)), rI > iI ? `[SessionRecording] ${pI} body too large to record (${rI} bytes)` : II
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return Ls(xD) ? xD : UD(xD)
+         return qr(EI) ? EI : mI(EI)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${VU}: ${DD}`
+         return `${Nm}: ${II}`
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${DD} bytes)`
+         return `[SessionReplay] Body too large to record (> ${II} bytes)`
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (UD && xD) return `Content-Type ${UD} is not supported`;
+             if (mI && EI) return `Content-Type ${mI} is not supported`;
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === JD ? yx : (null == DD ? void 0 : DD.get_property(FD ? kD + FD : sD)) === UD ? tx : ex
+         return 0 === JI ? DE : (null == II ? void 0 : II.get_property(iI ? pI + iI : rI)) === mI ? eE : PE
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === JD.matching && (null !== (kD = null == FD ? void 0 : FD.get(JD.url)) && void 0 !== kD ? kD : new RegExp(JD.url)).test(DD)
+           return "regex" === JI.matching && (null !== (pI = null == iI ? void 0 : iI.get(JI.url)) && void 0 !== pI ? pI : new RegExp(JI.url)).test(II)
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return DD.includes("trigger_activated") ? tx : DD.includes("trigger_pending") ? ex : yx
+         return II.includes("trigger_activated") ? eE : II.includes("trigger_pending") ? PE : DE
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   UD = Ls(JD) ? !0 === JD : FD ? JD === FD : !!JD
+                   mI = qr(JI) ? !0 === JI : iI ? JI === iI : !!JI
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return JD ? dx : "trigger_activated" === FD ? ux : "trigger_pending" === FD ? px : !1 === DD.isSampled ? xx : ux
+         return JI ? wE : "trigger_activated" === iI ? ME : "trigger_pending" === iI ? uE : !1 === II.isSampled ? gE : ME
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return FD && "trigger_pending" === JD ? px : FD && "trigger_disabled" === JD || kD && !DD.isSampled ? xx : !0 === DD.isSampled ? dx : ux
+         return iI && "trigger_pending" === JI ? uE : iI && "trigger_disabled" === JI || pI && !II.isSampled ? gE : !0 === II.isSampled ? wE : ME
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var kD = new(DD instanceof Ex ? Ex : DD instanceof Yx ? Yx : Kx)(FD - JD);
+           var pI = new(II instanceof oE ? oE : II instanceof fE ? fE : jE)(iI - JI);
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696)

```diff
-           }, this.vt = DD => this._rrweb.mirror.vY(DD), this.bt = DD => {
+           }, this.vt = II => this._rrweb.mirror.YG(II), this.bt = II => {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (JD = null === (FD = DD.removes) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : 0) + (null !== (kD = null === (sD = DD.attributes) || void 0 === sD ? void 0 : sD.length) && void 0 !== kD ? kD : 0) + (null !== (UD = null === (xD = DD.te … [truncated]
+             return (null !== (JI = null === (iI = II.removes) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : 0) + (null !== (pI = null === (rI = II.attributes) || void 0 === rI ? void 0 : rI.length) && void 0 !== pI ? pI : 0) + (null !== (mI = null === (EI = II.te … [truncated]
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (FD = this.it.bucketSize) && void 0 !== FD ? FD : 100,
-             refillRate: null !== (kD = this.it.refillRate) && void 0 !== kD ? kD : 10,
+             bucketSize: null !== (iI = this.it.bucketSize) && void 0 !== iI ? iI : 100,
+             refillRate: null !== (pI = this.it.refillRate) && void 0 !== pI ? pI : 10,
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (sD = this.it.bytesBucketSize) && void 0 !== sD ? sD : 0, this.ht = null !== (UD = this.it.bytesRefillRate) && void 0 !== UD ? UD : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (rI = this.it.bytesBucketSize) && void 0 !== rI ? rI : 0, this.ht = null !== (mI = this.it.bytesRefillRate) && void 0 !== mI ? mI : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = Bs(xD) && Number.isFinite(xD) && xD > 0 ? xD : 3e5
+           this.xt = Hr(EI) && Number.isFinite(EI) && EI > 0 ? EI : 3e5
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const kD = "person" === DD.type ? FD : JD,
+           const pI = "person" === II.type ? iI : JI,
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return JD ? DD : "!" + DD
+         return JI ? II : "!" + II
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return Bs(FD) ? FD : null
+             return Hr(iI) ? iI : null
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             zD && (jD ? this.qt("sampled") : Id.warn(`Sample rate (${FD}) has determined that this sessionId (${DD}) will not be sent to the server.`)), null === (JD = this._instance.persistence) || void 0 === JD || JD.register({
+             uI && (xI ? this.qt("sampled") : ng.warn(`Sample rate (${iI}) has determined that this sessionId (${II}) will not be sent to the server.`)), null === (JI = this._instance.persistence) || void 0 === JI || JI.register({
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return sD ? dx : kD ? px : xx
+               return rI ? wE : pI ? uE : gE
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 pD = "string" == typeof JD && JD !== DD, zD = Bs(FD) && FD !== UD, uD = JD === DD && Bs(FD) && FD === UD && Ls(kD) ? kD : null
+                 MI = "string" == typeof JI && JI !== II, uI = Hr(iI) && iI !== mI, wI = JI === II && Hr(iI) && iI === mI && qr(pI) ? pI : null
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((JD => "trigger_pending" !== JD.triggerStatusNoSideEffects(DD) ? [] : JD.getPendingTriggerConditions(DD).map((DD => `trigger group "${JD.group.name}": ${DD}`))))
+             return this.Gt.flatMap((JI => "trigger_pending" !== JI.triggerStatusNoSideEffects(II) ? [] : JI.getPendingTriggerConditions(II).map((II => `trigger group "${JI.group.name}": ${II}`))))
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           sD = 0 > kD ? FD : FD.slice(kD + 1);
+           rI = 0 > pI ? iI : iI.slice(pI + 1);
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return JD(sD) ? sD : void 0
+           return JI(rI) ? rI : void 0
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return sD.length ? sD : void 0
+           return rI.length ? rI : void 0
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               FD = "string" == typeof DD ? [DD] : zs(DD) ? DD : [],
+               iI = "string" == typeof II ? [II] : xr(II) ? II : [],
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const kD = "@type" === pD ? UD.length ? "string" == typeof sD ? UD[0] : UD : void 0 : "@id" === pD ? Od(gd(DD, pD), JD) : ld(gd(DD, pD), FD.maskUrl);
+           const pI = "@type" === MI ? mI.length ? "string" == typeof rI ? mI[0] : mI : void 0 : "@id" === MI ? Rg(dg(II, MI), JI) : Yg(dg(II, MI), iI.maskUrl);
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return ys(uD) || Xd(dD, "@graph", uD), Object.keys(dD).length ? dD : null
+         return Pr(wI) || Ug(gI, "@graph", wI), Object.keys(gI).length ? gI : null
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return zs(DD) && 0 === DD.length ? (yu = null !== (JD = yu) && void 0 !== JD ? JD : ju([]), yu) : ju(DD)
+         return xr(II) && 0 === II.length ? (ew = null !== (JI = ew) && void 0 !== JI ? JI : uw([]), ew) : uw(II)
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return zs(DD) && 0 === DD.length ? yu || (hu = null !== (JD = hu) && void 0 !== JD ? JD : tu([]).then((DD => (yu = DD, DD))).catch((DD => {
+           return xr(II) && 0 === II.length ? ew || (Pw = null !== (JI = Pw) && void 0 !== JI ? JI : xw([]).then((II => (ew = II, II))).catch((II => {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return Bs(JD) ? JD : null
+           return Hr(JI) ? JI : null
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (DD = null === (JD = this.re) || void 0 === JD ? void 0 : JD.getMinimumDuration(this.sessionId)) && void 0 !== DD ? DD : null
+           return null !== (II = null === (JI = this.re) || void 0 === JI ? void 0 : JI.getMinimumDuration(this.sessionId)) && void 0 !== II ? II : null
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return Bs(FD) && Bs(kD) ? kD - FD : null
+             return Hr(iI) && Hr(pI) ? pI - iI : null
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             jD = null !== (UD = null == zD ? void 0 : zD.maskAllInputs) && void 0 !== UD ? UD : null == pD ? void 0 : pD.maskAllInputs,
-             tD = null !== (xD = null == zD ? void 0 : zD.maskTextSelector) && void 0 !== xD ? xD : null == pD ? void 0 : pD.maskTextSelector,
-             eD = null !== (dD = null == zD ? void 0 : zD.blockSelector) && void 0 !== dD ? dD : null == pD ? void 0 : pD.blockSelector,
-             yD = null !== (uD = null == zD ? void 0 : zD.maskAllElementAttributes) && void 0 !== uD ? uD : null == pD ? void 0 : pD.maskAllElementAttributes;
+             xI = null !== (mI = null == uI ? void 0 : uI.maskAllInputs) && void 0 !== mI ? mI : null == MI ? void 0 : MI.maskAllInputs,
+             kI = null !== (EI = null == uI ? void 0 : uI.maskTextSelector) && void 0 !== EI ? EI : null == MI ? void 0 : MI.maskTextSelector,
+             eI = null !== (gI = null == uI ? void 0 : uI.blockSelector) && void 0 !== gI ? gI : null == MI ? void 0 : MI.blockSelector,
+             PI = null !== (wI = null == uI ? void 0 : uI.maskAllElementAttributes) && void 0 !== wI ? wI : null == MI ? void 0 : MI.maskAllElementAttributes;
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             pD = null !== (JD = null !== (FD = null == dD ? void 0 : dD.recordCanvas) && void 0 !== FD ? FD : null == uD ? void 0 : uD.enabled) && void 0 !== JD && JD,
-             zD = null !== (kD = null !== (sD = null == dD ? void 0 : dD.canvasFps) && void 0 !== sD ? sD : null == uD ? void 0 : uD.fps) && void 0 !== kD ? kD : 4;
-           let jD = null !== (UD = null !== (xD = null == dD ? void 0 : dD.canvasQuality) && void 0 !== xD ? xD : null == uD ? void 0 : uD.quality) && void 0 !== UD ? UD : .4;
+             MI = null !== (JI = null !== (iI = null == gI ? void 0 : gI.recordCanvas) && void 0 !== iI ? iI : null == wI ? void 0 : wI.enabled) && void 0 !== JI && JI,
+             uI = null !== (pI = null !== (rI = null == gI ? void 0 : gI.canvasFps) && void 0 !== rI ? rI : null == wI ? void 0 : wI.fps) && void 0 !== pI ? pI : 4;
+           let xI = null !== (mI = null !== (EI = null == gI ? void 0 : gI.canvasQuality) && void 0 !== EI ? EI : null == wI ? void 0 : wI.quality) && void 0 !== mI ? mI : .4;
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != FD ? FD : JD
+           return null != iI ? iI : JI
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             pD = !!(Ls(dD) ? dD : uD);
+             MI = !!(qr(gI) ? gI : wI);
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840)

```diff
-           if (this.Gj && ts(UD))
+           if (this.Hx && kr(mI))
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7860-L7861` → after: `L7860-L7861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7860-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7860-L7861) · [Before (L7860-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7860-L7861)

```diff
-                       const sD = as(DD.name);
-                       let UD = 0 === JD.indexOf("http") ? null === (kD = as(JD)) || void 0 === kD ? void 0 : kD.pathname : JD;
+                       const rI = tr(II.name);
+                       let mI = 0 === JI.indexOf("http") ? null === (pI = tr(JI)) || void 0 === pI ? void 0 : pI.pathname : JI;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !FD && JD.isInitial ? FD : kD(kD({}, JD), {}, {
+                   return !iI && JI.isInitial ? iI : pI(pI({}, JI), {}, {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return Gs(xD) && UD ? (zU.add(UD), UD) : null != xD ? xD : void 0
+                   return Xr(EI) && mI ? (um.add(mI), mI) : null != EI ? EI : void 0
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7901` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901)

```diff
-               })(this._instance.config, this.Gj, DD)), {}, {
+               })(this._instance.config, this.Hx, II)), {}, {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (FD = null == kD ? void 0 : kD.name) && void 0 !== FD ? FD : null == kD ? void 0 : kD.url
+             return null !== (iI = null == pI ? void 0 : pI.name) && void 0 !== iI ? iI : null == pI ? void 0 : pI.url
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return Bs(DD) && Number.isFinite(DD) && DD >= 1e3 && 36e5 >= DD ? DD : 6e4
+             return Hr(II) && Number.isFinite(II) && II >= 1e3 && 36e5 >= II ? II : 6e4
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (JD = null === (FD = this._instance.config.session_recording) || void 0 === FD ? void 0 : FD.full_snapshot_interval_millis) && void 0 !== JD ? JD : 3e5
+           return null !== (JI = null === (iI = this._instance.config.session_recording) || void 0 === iI ? void 0 : iI.full_snapshot_interval_millis) && void 0 !== JI ? JI : 3e5
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const FD = "url" === DD ? vU : PU;
+               const iI = "url" === II ? Om : Ym;
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             JD = es(DD) ? DD : JSON.parse(DD)
+             JI = er(II) ? II : JSON.parse(II)
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const kD = null !== (FD = JD.cache_timestamp) && void 0 !== FD ? FD : Date.now();
+             const pI = null !== (iI = JI.cache_timestamp) && void 0 !== iI ? iI : Date.now();
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const FD = `${this.sessionId}:${DD}`;
-           FD !== this.Vn && (this.Vn = FD, Uu.info(`holding buffer: ${DD}. nothing is uploaded until the user interacts with the page`))
+           const iI = `${this.sessionId}:${II}`;
+           iI !== this.Vn && (this.Vn = iI, rw.info(`holding buffer: ${II}. nothing is uploaded until the user interacts with the page`))
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const LD = null !== (kD = null !== (sD = null !== (UD = null == rD ? void 0 : rD.currentSessionId) && void 0 !== UD ? UD : null == GD ? void 0 : GD.nextSessionId) && void 0 !== sD ? sD : null == BD ? void 0 : BD.sessionId) && void 0 !== kD ? kD : this.Xt,
-             SD = null !== (xD = null !== (dD = null !== (uD = null == rD ? void 0 : rD.currentWindowId) && void 0 !== uD ? uD : null == GD ? void 0 : GD.nextWindowId) && void 0 !== dD ? dD : null == BD ? void 0 : BD.windowId) && void 0 !== xD ? xD : this.je;
+           const qI = null !== (pI = null !== (rI = null !== (mI = null == LI ? void 0 : LI.currentSessionId) && void 0 !== mI ? mI : null == XI ? void 0 : XI.nextSessionId) && void 0 !== rI ? rI : null == HI ? void 0 : HI.sessionId) && void 0 !== pI ? pI : this.Xt,
+             hI = null !== (EI = null !== (gI = null !== (wI = null == LI ? void 0 : LI.currentWindowId) && void 0 !== wI ? wI : null == XI ? void 0 : XI.nextWindowId) && void 0 !== gI ? gI : null == HI ? void 0 : HI.windowId) && void 0 !== EI ? EI : this.je;
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (DD = null === (JD = this.re) || void 0 === JD ? void 0 : JD.getPendingTriggerConditions(this.sessionId)) && void 0 !== DD ? DD : []
+           return null !== (II = null === (JI = this.re) || void 0 === JI ? void 0 : JI.getPendingTriggerConditions(this.sessionId)) && void 0 !== II ? II : []
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             kD = `${this.sessionId}:${FD}`;
+             pI = `${this.sessionId}:${iI}`;
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), Uu.info(`buffering: ${FD}`))
+           }), rw.info(`buffering: ${iI}`))
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const DD = null != jD ? jD : {},
+             const II = null != xI ? xI : {},
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (kD = FD(DD)) && void 0 !== kD ? kD : null
+                 return null !== (pI = iI(II)) && void 0 !== pI ? pI : null
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (JD.maskAllInputs = null === (sD = this.ln.maskAllInputs) || void 0 === sD || sD, JD.maskTextSelector = null !== (UD = this.ln.maskTextSelector) && void 0 !== UD ? UD : void 0, JD.blockSelector = null !== (xD = this.ln.blockSelector) && void 0 !== xD ? xD … [truncated]
+           }), this.ln && (JI.maskAllInputs = null === (rI = this.ln.maskAllInputs) || void 0 === rI || rI, JI.maskTextSelector = null !== (mI = this.ln.maskTextSelector) && void 0 !== mI ? mI : void 0, JI.blockSelector = null !== (EI = this.ln.blockSelector) && void 0 !== EI ? EI … [truncated]
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (DD = this.Bn) && void 0 !== DD ? DD : new ed(uD, {
+           this.Bn = null !== (II = this.Bn) && void 0 !== II ? II : new Pg(wI, {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const FD = `Too many mutations on node '${DD}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const iI = `Too many mutations on node '${II}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return JD.maskAllElementAttributes || JD.maskAttributeFn || (null == FD ? void 0 : FD.length) && !FD.includes("id") ? Ed : FD => {
+                 return JI.maskAllElementAttributes || JI.maskAttributeFn || (null == iI ? void 0 : iI.length) && !iI.includes("id") ? jg : iI => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (163 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1-L2)

```diff
- export const id = 74;
- export const ids = [74];
+ export const id = 76;
+ export const ids = [76];
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   42493: (DD, JD, FD) => {
+   42842: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var dD = FD(42501).c,
-       uD = FD(42503).e,
+     var gI = iI(42850).b,
+       wI = iI(42854).e,
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23)

```diff
-     JD.c = function(DD) {
+     JI.e = function(II) {
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   42503: (DD, JD) => {
+   42854: (II, JI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   42501: (DD, JD) => {
+   42850: (II, JI) => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175)

```diff
-     }, JD.c = UD
+     }, JI.b = mI
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   42482: (DD, JD, FD) => {
+   42831: (II, JI, iI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L218-L221` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L221) · [Before (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L221)

```diff
-     var xD = FD(5495),
-       dD = FD(1730),
-       uD = FD(22),
-       pD = FD(38263);
+     var EI = iI(5765),
+       gI = iI(1836),
+       wI = iI(19),
+       MI = iI(38615);
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223)

```diff
-       jD = xD.c,
+       xI = EI.e,
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255)

```diff
-           return eD.includes(rD(DD)) || DD.type === xD.b.Custom && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.tag) === xD.j.active
+           return eI.includes(LI(II)) || II.type === EI.b.Custom && (null === (JI = II.data) || void 0 === JI ? void 0 : JI.tag) === EI.q.active
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292)

```diff
-         const JD = DD.slice(0, pD.m);
-         this.firstUrl ??= JD, this.urls.size < pD.j && !this.urls.has(JD) && this.urlsLength + JD.length <= pD.h && (this.urls.add(JD), this.urlsLength += JD.length)
+         const JI = II.slice(0, MI.q);
+         this.firstUrl ??= JI, this.urls.size < MI.n && !this.urls.has(JI) && this.urlsLength + JI.length <= MI.j && (this.urls.add(JI), this.urlsLength += JI.length)
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305)

```diff
-           if (sD = JD ? DD : sD, dD) null !== (UD = kD) && void 0 !== UD && UD.isActive && (FD += Math.max(1, kD.end - kD.start)), kD = {
+           if (rI = JI ? II : rI, gI) null !== (mI = pI) && void 0 !== mI && mI.isActive && (iI += Math.max(1, pI.end - pI.start)), pI = {
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315)

```diff
-     const BD = pD.e / 3;
+     const HI = MI.f / 3;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413)

```diff
-       return xD.byteLength > pD.b || dD > pD.e ? (console.warn(`Session replay: dropped a ${dD}-byte page recording chunk, over the size limits`), null) : {
+       return EI.byteLength > MI.c || gI > MI.f ? (console.warn(`Session replay: dropped a ${gI}-byte page recording chunk, over the size limits`), null) : {
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421)

```diff
-     var qD = FD(42486);
+     var yI = iI(42838);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465)

```diff
-               return JD.length <= pD.e || (console.warn(`Session replay: dropped a page recording chunk of ${JD.length} characters, over the size limits`), !1)
+               return JI.length <= MI.f || (console.warn(`Session replay: dropped a page recording chunk of ${JI.length} characters, over the size limits`), !1)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499)

```diff
-           DD.packed ??= (0, qD.e)(DD.text.text)
+           II.packed ??= (0, yI.d)(II.text.text)
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L550-L558` → after: `L550-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558)

```diff
-     var cD = FD(42511),
-       CD = FD(42525),
-       ZD = FD(5965),
-       VD = FD(42517),
-       bD = FD(9339),
-       TD = FD(42521),
-       iD = FD(42542),
-       mD = FD(42544),
-       KD = FD(42553);
+     var nI = iI(42857),
+       CI = iI(42872),
+       FI = iI(6252),
+       NI = iI(42865),
+       AI = iI(9698),
+       VI = iI(42869),
+       bI = iI(42882),
+       WI = iI(42884),
+       GI = iI(42887);
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L561)

```diff
-       return (0, TD.d)().manifestUrl
+       return (0, VI.e)().manifestUrl
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576)

```diff
-         const sD = Math.round((0, VD.e)());
+         const rI = Math.round((0, NI.b)());
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603)

```diff
-         DD > (null !== (FD = null === (kD = this.manifest.still) || void 0 === kD ? void 0 : kD.atMs) && void 0 !== FD ? FD : -1 / 0) && (this.manifest.still = {
+         II > (null !== (iI = null === (pI = this.manifest.still) || void 0 === pI ? void 0 : pI.atMs) && void 0 !== iI ? iI : -1 / 0) && (this.manifest.still = {
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624)

```diff
-           joinedAtMs: Math.round((0, VD.e)()),
+           joinedAtMs: Math.round((0, NI.b)()),
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L642-L644` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L642-L644) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L642-L644)

```diff
-         const UD = (0, bD.l)(sD.furthestStep, DD.furthestStep),
-           xD = Math.max(null !== (JD = sD.unboundKeyPresses) && void 0 !== JD ? JD : 0, null !== (FD = DD.unboundKeyPresses) && void 0 !== FD ? FD : 0);
-         return (UD !== sD.furthestStep || xD !== (null !== (kD = sD.unboundKeyPresses) && void 0 !== kD ? kD : 0)) && (void 0 !== UD && (sD.furthestStep = UD), xD > 0 && (sD.unboundKeyPresses = xD), !0)
+         const mI = (0, AI.j)(rI.furthestStep, II.furthestStep),
+           EI = Math.max(null !== (JI = rI.unboundKeyPresses) && void 0 !== JI ? JI : 0, null !== (iI = II.unboundKeyPresses) && void 0 !== iI ? iI : 0);
+         return (mI !== rI.furthestStep || EI !== (null !== (pI = rI.unboundKeyPresses) && void 0 !== pI ? pI : 0)) && (void 0 !== mI && (rI.furthestStep = mI), EI > 0 && (rI.unboundKeyPresses = EI), !0)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648)

```diff
-         DD && null === DD.leftAtMs && (DD.leftAtMs = Math.round((0, VD.e)()))
+         II && null === II.leftAtMs && (II.leftAtMs = Math.round((0, NI.b)()))
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660)

```diff
-         if (this.sending) return void(this.queuedSend = ND(null !== (JD = this.queuedSend) && void 0 !== JD ? JD : [], DD));
+         if (this.sending) return void(this.queuedSend = sI(null !== (JI = this.queuedSend) && void 0 !== JI ? JI : [], II));
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673)

```diff
-           of null !== (JD = this.prepareSend(DD)) && void 0 !== JD ? JD : []) {
+           of null !== (JI = this.prepareSend(II)) && void 0 !== JI ? JI : []) {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675)

```diff
-           iD.d.sendBeacon(ED(), JSON.stringify(FD)) || (0, mD.c)(ED(), FD)
+           bI.h.sendBeacon(jI(), JSON.stringify(iI)) || (0, WI.e)(jI(), iI)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684)

```diff
-           const DD = await (0, mD.c)(ED(), JD);
+           const II = await (0, WI.e)(jI(), JI);
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705)

```diff
-         this.manifest.endedAtMs = Math.round((0, VD.e)());
+         this.manifest.endedAtMs = Math.round((0, NI.b)());
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710)

```diff
-         }), (0, KD.b)(this.requestBase(this.manifest.endedAtMs), JD)
+         }), (0, GI.d)(this.requestBase(this.manifest.endedAtMs), JI)
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821)

```diff
-         const UD = this.manifest.requestBase(Math.max(Math.round((0, VD.e)()), sD.endMs)),
+         const mI = this.manifest.requestBase(Math.max(Math.round((0, NI.b)()), rI.endMs)),
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831)

```diff
-             domChunks: [(0, ZD.g)(new Uint8Array(DD.bytes))]
+             domChunks: [(0, FI.l)(new Uint8Array(II.bytes))]
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833)

```diff
-         (0, mD.c)(ED(), xD).then((JD => {
+         (0, WI.e)(jI(), EI).then((JI => {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L842-L843` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L843) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L843)

```diff
-     var RD = FD(5566),
-       HD = FD(105),
+     var SI = iI(5811),
+       TI = iI(114),
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L845-L846` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L845-L846) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L845-L846)

```diff
-       gD = FD(27),
-       vD = FD(7001);
+       aI = iI(32),
+       OI = iI(7347);
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L852-L853` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L852-L853) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L852-L853)

```diff
-       const JD = gD.h.getItem(DD);
-       return "number" === typeof JD && Number.isFinite(JD) ? JD : null
+       const JI = aI.g.getItem(II);
+       return "number" === typeof JI && Number.isFinite(JI) ? JI : null
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L857)

```diff
-       const sD = gD.h.getItem(DD);
+       const rI = aI.g.getItem(II);
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L862-L863` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L863) · [Before (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L863)

```diff
-       const JD = gD.h.getItem("replayGrab");
-       return "stream" === JD ? [(0, RD.d)()] : "videoFrame" === JD || "bitmap" === JD ? [] : DD
+       const JI = aI.g.getItem("replayGrab");
+       return "stream" === JI ? [(0, SI.c)()] : "videoFrame" === JI || "bitmap" === JI ? [] : II
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L865-L868` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868) · [Before (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868)

```diff
-     var XD = FD(38259),
-       wD = FD(1473),
-       WD = FD(42561),
-       AD = FD(42568);
+     var lI = iI(38613),
+       vI = iI(1592),
+       zI = iI(42894),
+       BI = iI(42898);
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871)

```diff
-       return `replayJoiner/${DD}`
+       return `replayJoiner/${II}`
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875)

```diff
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iD.d;
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bI.h;
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L880-L881` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L880-L881) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L880-L881)

```diff
-           kD = XD.q + (0, XD.t)(FD.size);
-         return this.post(XD.j, FD, FD.size, kD, DD.sequence)
+           pI = lI.q + (0, lI.x)(iI.size);
+         return this.post(lI.i, iI, iI.size, pI, II.sequence)
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return this.post(XD.b, JD, (0, iD.f)(JD), 2 * XD.q, DD.sequence)
+         return this.post(lI.c, JI, (0, bI.k)(JI), 2 * lI.q, II.sequence)
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888)

```diff
-         return !this.keepalive.isInFlight(DJ(DD.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${XD.o}`, JSON.stringify(DD))
+         return !this.keepalive.isInFlight(IJ(II.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${lI.m}`, JSON.stringify(II))
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891)

```diff
-         const UD = `${this.baseUrl}${DD}`,
+         const mI = `${this.baseUrl}${II}`,
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898)

```diff
-             signal: (0, wD.t)(kD)
+             signal: (0, vI.v)(pI)
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901)

```diff
-           dD = FD <= iD.b ? await this.keepalive.fetch(UD, xD, FD, DJ(sD)) : await fetch(UD, xD);
-         if (!dD.ok) throw new AD.b(`Part joiner ${DD} failed with ${dD.status}`, dD.status);
+           gI = iI <= bI.e ? await this.keepalive.fetch(mI, EI, iI, IJ(rI)) : await fetch(mI, EI);
+         if (!gI.ok) throw new BI.c(`Part joiner ${II} failed with ${gI.status}`, gI.status);
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908)

```diff
-         releaseUrl: `${DD.url}${XD.o}`,
+         releaseUrl: `${II.url}${lI.m}`,
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911)

```diff
-           url: `${DD.url}${XD.m}`,
+           url: `${II.url}${lI.k}`,
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916)

```diff
-     var kJ = FD(7014);
+     var pJ = iI(7359);
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L938) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L938)

```diff
-           lateUploadUntilMs: JD.expiresAtMs + CD.f,
+           lateUploadUntilMs: JI.expiresAtMs + CI.g,
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L942)

```diff
-         }, null === (sD = navigator.locks) || void 0 === sD || sD.request((0, kJ.q)(JD.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (rI = navigator.locks) || void 0 === rI || rI.request((0, pJ.n)(JI.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996)

```diff
-         this.record.nextDomSequence = Math.max(null !== (sD = this.record.nextDomSequence) && void 0 !== sD ? sD : 0, DD + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (rI = this.record.nextDomSequence) && void 0 !== rI ? rI : 0, II + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034)

```diff
-         gD.h.setItem(kJ.n, !0)
+         aI.g.setItem(pJ.i, !0)
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098)

```diff
-     var dJ = FD(41146),
+     var gJ = iI(41562),
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1102)

```diff
-       return uJ()('/*! For license information please see sessionReplayVideo.worker.a26a55c7.worker.js.LICENSE.txt */\n(()=>{var DD={6:()=>{}},JD={};function FD(kD){var sD=JD[kD];if(void 0!==sD)return sD.exports;var UD=JD[kD]={exports:{}};return DD[kD](UD,UD.exports,FD),UD.export … [truncated]
+       return wJ()('/*! For license information please see sessionReplayVideo.worker.8faed0f5.worker.js.LICENSE.txt */\n(()=>{var II={11:()=>{}},JI={};function iI(pI){var rI=JI[pI];if(void 0!==rI)return rI.exports;var mI=JI[pI]={exports:{}};return II[pI](mI,mI.exports,iI),mI.expor … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1155` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1155) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1155)

```diff
-         this.requester = "requestFrame" in kD ? kD : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(FD), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in pI ? pI : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(iI), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1182)

```diff
-             this.stream === JD && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${DD instanceof Error?DD.message:String(DD)}`))
+             this.stream === JI && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${II instanceof Error?II.message:String(II)}`))
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1239)

```diff
-             const kD = JD.width * JD.height < DD.width * DD.height ? JD : DD;
+             const pI = JI.width * JI.height < II.width * II.height ? JI : II;
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1307` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307)

```diff
-         !(DD instanceof DOMException && "InvalidStateError" === DD.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${DD instanceof Error?DD.message:String(DD)}`))
+         !(II instanceof DOMException && "InvalidStateError" === II.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${II instanceof Error?II.message:String(II)}`))
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320)

```diff
-     var rJ = FD(1578);
+     var LJ = iI(1689);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1333` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333)

```diff
-         const JD = (0, rJ.ab)().gameRender();
+         const JI = (0, LJ.$)().gameRender();
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1336` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1336) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1336)

```diff
-         return this.canvas = JD.canvas, this.observe(JD.canvas, null !== (DD = JD.contextEvents) && void 0 !== DD ? DD : JD.canvas), FD ? this.events.onCanvasSwapped(JD) : this.events.onFirstCanvas(JD), JD
+         return this.canvas = JI.canvas, this.observe(JI.canvas, null !== (II = JI.contextEvents) && void 0 !== II ? II : JI.canvas), iI ? this.events.onCanvasSwapped(JI) : this.events.onFirstCanvas(JI), JI
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1449)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${JD.sequence}; uploading ${kD?"every held segment":"it"} straight to storage.`, DD), "unreachable" === FD && (this.downUntilMs = this.options.nowMs() + LJ);
+             console.warn(`Session replay part joiner failed on video segment ${JI.sequence}; uploading ${pI?"every held segment":"it"} straight to storage.`, II), "unreachable" === iI && (this.downUntilMs = this.options.nowMs() + qJ);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1475` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1475) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1475)

```diff
-             if (void 0 === FD) throw new SJ("missing", `the joiner asked for part ${JD} of ${DD.parts.length}`);
+             if (void 0 === iI) throw new hJ("missing", `the joiner asked for part ${JI} of ${II.parts.length}`);
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1498` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1498) · [Before (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1498)

```diff
-         if ("refused" === DD.outcome) return this.refused = !0, new SJ("refused", `refused: ${DD.reason}`);
+         if ("refused" === II.outcome) return this.refused = !0, new hJ("refused", `refused: ${II.reason}`);
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1500)

```diff
-         return new SJ(JD, `answered ${DD.outcome}`)
+         return new hJ(JI, `answered ${II.outcome}`)
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1516)

```diff
-     const nJ = iD.b;
+     const KJ = bI.e;
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657)

```diff
-             return null !== sD && sD >= this.nextTelemetrySequence() && (null !== (UD = null === (xD = this.telemetry) || void 0 === xD ? void 0 : xD.sequence) && void 0 !== UD ? UD : -1) <= sD && void 0 !== FD.telemetryTarget && (this.telemetry = {
+             return null !== rI && rI >= this.nextTelemetrySequence() && (null !== (mI = null === (EI = this.telemetry) || void 0 === EI ? void 0 : EI.sequence) && void 0 !== mI ? mI : -1) <= rI && void 0 !== iI.telemetryTarget && (this.telemetry = {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1683` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1683) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1683)

```diff
-       return `${DD}:${JD}`
+       return `${II}:${JI}`
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1714) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1714)

```diff
-           return null !== (DD = this.nextSequence.get("telemetry")) && void 0 !== DD ? DD : 0
+           return null !== (II = this.nextSequence.get("telemetry")) && void 0 !== II ? II : 0
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1758)

```diff
-         const sD = null !== (JD = null !== (FD = null === (kD = DD.part) || void 0 === kD ? void 0 : kD.sequence) && void 0 !== FD ? FD : DD.sequence) && void 0 !== JD ? JD : null;
+         const rI = null !== (JI = null !== (iI = null === (pI = II.part) || void 0 === pI ? void 0 : pI.sequence) && void 0 !== iI ? iI : II.sequence) && void 0 !== JI ? JI : null;
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1764) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1764)

```diff
-             sequence: null !== sD && void 0 !== sD ? sD : this.takeSequence(DD.kind)
+             sequence: null !== rI && void 0 !== rI ? rI : this.takeSequence(II.kind)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1775` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1775) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1775)

```diff
-         const FD = null !== (JD = this.nextSequence.get(DD)) && void 0 !== JD ? JD : 0;
+         const iI = null !== (JI = this.nextSequence.get(II)) && void 0 !== JI ? JI : 0;
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1813` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= DD.bytes.byteLength, "uploaded" !== JD.type ? (this.callbacks.onDropped(DD, JD.reason, DD.sequence), this.segmentBroken(DD), "refused" !== JD.type || this.stopped || "telemetry" !== DD.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= II.bytes.byteLength, "uploaded" !== JI.type ? (this.callbacks.onDropped(II, JI.reason, II.sequence), this.segmentBroken(II), "refused" !== JI.type || this.stopped || "telemetry" !== II.kind || (console. … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1830` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1830) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1830)

```diff
-                 throw new Error(`rejected for now: ${FD.reason}`)
+                 throw new Error(`rejected for now: ${iI.reason}`)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1837)

```diff
-               if (kD instanceof AD.b && null !== kD.status && kD.status < 500 && !mJ.has(kD.status) && (null === kD.storageCode || !KJ.has(kD.storageCode))) return console.warn(`Session replay ${DD.kind} segment ${DD.sequence} refused by storage:`, kD), {
+               if (pI instanceof BI.c && null !== pI.status && pI.status < 500 && !WJ.has(pI.status) && (null === pI.storageCode || !GJ.has(pI.storageCode))) return console.warn(`Session replay ${II.kind} segment ${II.sequence} refused by storage:`, pI), {
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1848-L1849` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1848-L1849) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1848-L1849)

```diff
-               UD = void 0 === DD.part ? "" : ` part ${DD.part.index}`;
-             if (console.warn(`Session replay ${DD.kind} segment ${DD.sequence}${UD} upload failed:`, kD), kD instanceof AD.b && (403 === kD.status && (JD = null, void 0 !== DD.part && this.targets.expire(DD.kind, DD.sequence, DD.part.index)), ++FD >= this.options.maxAttempts)) re … [truncated]
+               mI = void 0 === II.part ? "" : ` part ${II.part.index}`;
+             if (console.warn(`Session replay ${II.kind} segment ${II.sequence}${mI} upload failed:`, pI), pI instanceof BI.c && (403 === pI.status && (JI = null, void 0 !== II.part && this.targets.expire(II.kind, II.sequence, II.part.index)), ++iI >= this.options.maxAttempts)) re … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1867)

```diff
-           return "rejected" in FD ? FD : {
+           return "rejected" in iI ? iI : {
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1890` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1890) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1890)

```diff
-         return "rejected" in sD ? sD : {
+         return "rejected" in rI ? rI : {
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2008)

```diff
-           }, null !== (kD = DD.completeUntilIndex) && void 0 !== kD ? kD : 0)
+           }, null !== (pI = II.completeUntilIndex) && void 0 !== pI ? pI : 0)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2036-L2038` → after: `L2036-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2036-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036-L2038) · [Before (L2036-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036-L2038)

```diff
-     var NJ = FD(5830),
-       aJ = FD(7022),
-       RJ = FD(6992);
+     var sJ = iI(6094),
+       tJ = iI(7365),
+       SJ = iI(7338);
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2042)

```diff
-       maxBytes: (oJ = 64, gJ = CD.j, 9 + oJ * YJ(gJ))
+       maxBytes: (dJ = 64, aJ = CI.o, 9 + dJ * oJ(aJ))
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2057` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2057) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2057)

```diff
-             void 0 === DD.noVideo ? this.attachToCanvas(DD) : (0, aJ.l)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = DD.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === II.noVideo ? this.attachToCanvas(II) : (0, tJ.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = II.noVideo, this.setVideoStatus("unsupported", null))
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2089)

```diff
-           console.warn(`Session replay couldn't start its ${kD}; recording DOM and events without it.`, sD), this.videoUnavailable(`${kD} couldn't start: ${sD instanceof Error?sD.message:String(sD)}`)
+           console.warn(`Session replay couldn't start its ${pI}; recording DOM and events without it.`, rI), this.videoUnavailable(`${pI} couldn't start: ${rI instanceof Error?rI.message:String(rI)}`)
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095)

```diff
-           xD = (0, CD.o)(JD),
+           EI = (0, CI.s)(JI),
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2103` → after: `L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2103) · [Before (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2103)

```diff
-         this.beginCapture(UD, pD), this.joiner = uD, this.deps.debug.joiner = null !== (FD = null === uD || void 0 === uD ? void 0 : uD.stats) && void 0 !== FD ? FD : null;
+         this.beginCapture(mI, MI), this.joiner = wI, this.deps.debug.joiner = null !== (iI = null === wI || void 0 === wI ? void 0 : wI.stats) && void 0 !== iI ? iI : null;
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2105)

```diff
-           jD = (0, RD.d)();
+           xI = (0, SI.c)();
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2119)

```diff
-           journalRecordingId: null !== (kD = null === (sD = this.deps.journal) || void 0 === sD ? void 0 : sD.recordingId) && void 0 !== kD ? kD : null
+           journalRecordingId: null !== (pI = null === (rI = this.deps.journal) || void 0 === rI ? void 0 : rI.recordingId) && void 0 !== pI ? pI : null
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139)

```diff
-           pausedChanged: RJ.h
+           pausedChanged: SJ.k
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2160` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2160) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2160)

```diff
-           pausedChanged: RJ.h
+           pausedChanged: SJ.k
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167)

```diff
-           console.error("Session replay video worker error.", JD.message), this.worker === DD && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${JD.message||"it didn't load"}`))
+           console.error("Session replay video worker error.", JI.message), this.worker === II && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${JI.message||"it didn't load"}`))
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201)

```diff
-               atMs: (0, VD.e)(),
+               atMs: (0, NI.b)(),
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2205` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${DD.level} (${DD.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${II.level} (${II.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2216)

```diff
-         (0, aJ.l)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = JD, "stopped_error" === DD && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(DD, JD))
+         (0, tJ.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = JI, "stopped_error" === II && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(II, JI))
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2219` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219)

```diff
-         this.videoStatus = DD, (0, aJ.l)(DD) || (0, NJ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, RJ.l)(DD, JD)
+         this.videoStatus = II, (0, tJ.q)(II) || (0, sJ.e)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, SJ.o)(II, JI)
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2224` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2224) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2224)

```diff
-         console.warn(`Session replay stats: ${JD} fps encoded, ${DD.encodeWidth}x${DD.encodeHeight} ${DD.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${JI} fps encoded, ${II.encodeWidth}x${II.encodeHeight} ${II.hardwareAcceleration}`)
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2227` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2227) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2227)

```diff
-         (0, aJ.l)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, tJ.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2244` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2244) · [Before (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2244)

```diff
-     const OJ = 3 * iD.b / 4,
+     const QJ = 3 * bI.e / 4,
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2250` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2250) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2250)

```diff
-     var XJ = FD(42576);
+     var lJ = iI(42907);
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2253` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2253) · [Before (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2253)

```diff
-         maxBytes: CD.j
+         maxBytes: CI.o
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2258` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2258) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2258)

```diff
-         let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iD.d;
+         let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bI.h;
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2272` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2272) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2272)

```diff
-         const UD = FD.byteLength <= wJ.maxBytes ? FD : kD;
+         const mI = iI.byteLength <= vJ.maxBytes ? iI : pI;
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282)

```diff
-         if (this.stopped || null === FD || FD.atMs <= (null !== (DD = null === (JD = this.queued) || void 0 === JD ? void 0 : JD.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
+         if (this.stopped || null === iI || iI.atMs <= (null !== (II = null === (JI = this.queued) || void 0 === JI ? void 0 : JI.atMs) && void 0 !== II ? II : -1 / 0)) return;
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2312` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312)

```diff
-         if (this.stopped || null === sD || sD.atMs <= (null !== (DD = null === (JD = this.manifest.contents.still) || void 0 === JD ? void 0 : JD.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
+         if (this.stopped || null === rI || rI.atMs <= (null !== (II = null === (JI = this.manifest.contents.still) || void 0 === JI ? void 0 : JI.atMs) && void 0 !== II ? II : -1 / 0)) return;
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315)

```diff
-         const xD = null !== (kD = null === UD || void 0 === UD ? void 0 : UD.sequence) && void 0 !== kD ? kD : this.nextSequence,
+         const EI = null !== (pI = null === mI || void 0 === mI ? void 0 : mI.sequence) && void 0 !== pI ? pI : this.nextSequence,
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2327` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327) · [Before (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327)

```diff
-         }, JD, WJ, this.keepalive)) && void 0 !== FD ? FD : null;
+         }, JI, zJ, this.keepalive)) && void 0 !== iI ? iI : null;
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2332` → after: `L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2332) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2332)

```diff
-         } = (0, XJ.d)(DD, JD, WJ);
+         } = (0, lJ.i)(II, JI, zJ);
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2346-L2351` → after: `L2346-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351) · [Before (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351)

```diff
-     var DF = FD(7008),
-       JF = FD(42578),
-       FF = FD(42581),
-       kF = FD(42601),
-       sF = FD(9341),
-       UF = FD(9349);
+     var Ii = iI(7355),
+       Ji = iI(42910),
+       ii = iI(42918),
+       ri = iI(42941),
+       mi = iI(9702),
+       Ei = iI(9704);
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358)

```diff
-         this.writer = new sF.e((0, VD.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new mi.d((0, NI.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2361-L2363` → after: `L2361-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2361-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2361-L2363) · [Before (L2361-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2361-L2363)

```diff
-         null !== DD && (this.setActionBits(DD.getActionBits(), (0, VD.e)()), this.setPointerLocked(DD.isPointerLocked(), (0, VD.e)()), this.unsubscribers.push(DD.onKey(((DD, JD, kD, sD, UD, xD) => {
-           const dD = (0, UF.i)(DD);
-           UD || !FD ? this.writer.writeKey(xF(xD), dD, JD, kD, sD) : 0 !== dD && null === (0, UF.j)(DD) && this.writer.writeKey(xF(xD), 0, JD, kD, sD)
+         null !== II && (this.setActionBits(II.getActionBits(), (0, NI.b)()), this.setPointerLocked(II.isPointerLocked(), (0, NI.b)()), this.unsubscribers.push(II.onKey(((II, JI, pI, rI, mI, EI) => {
+           const gI = (0, Ei.d)(II);
+           mI || !iI ? this.writer.writeKey(gi(EI), gI, JI, pI, rI) : 0 !== gI && null === (0, Ei.f)(II) && this.writer.writeKey(gi(EI), 0, JI, pI, rI)
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2368-L2370` → after: `L2368-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2368-L2370) · [Before (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2368-L2370)

```diff
-         })))), this.unsubscribers.push((0, rJ.R)((() => {
-           const DD = (0, rJ.i)();
-           this.writer.writeFrame((0, VD.e)() - DD, DD), this.framesSinceFpsSample++, JD()
+         })))), this.unsubscribers.push((0, LJ.P)((() => {
+           const II = (0, LJ.h)();
+           this.writer.writeFrame((0, NI.b)() - II, II), this.framesSinceFpsSample++, JI()
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2374` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2374) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2374)

```diff
-         this.writer.writeState((0, VD.e)(), {
+         this.writer.writeState((0, NI.b)(), {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387)

```diff
-         this.writer.writeEvent((0, VD.e)(), DD)
+         this.writer.writeEvent((0, NI.b)(), II)
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2403` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403)

```diff
-           JD = (0, VD.e)(),
+           JI = (0, NI.b)(),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2422) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2422)

```diff
-     var uF = FD(42604);
+     var Mi = iI(42950);
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2427` → after: `L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2427) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2427)

```diff
-         const kD = JD.dryRun ? null : null !== (FD = DD.partJoiner) && void 0 !== FD ? FD : null,
+         const pI = JI.dryRun ? null : null !== (iI = II.partJoiner) && void 0 !== iI ? iI : null,
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429)

```diff
-           xD = JD.dryRun ? new XJ.b : new XJ.c((0, TD.d)().segmentUploadUrl, {
+           EI = JI.dryRun ? new lJ.e : new lJ.g((0, VI.e)().segmentUploadUrl, {
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438-L2441` → after: `L2438-L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441) · [Before (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441)

```diff
-               maxFps: null !== (JD = lD("replayMaxFps")) && void 0 !== JD ? JD : xD.maxFps,
-               maxMacroblocks: null !== (FD = lD("replayMaxMacroblocks")) && void 0 !== FD ? FD : xD.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (kD = lD("replayCaptureBudgetMs")) && void 0 !== kD ? kD : xD.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (sD = lD("replayCaptureCostFloorMs")) && void 0 !== sD ? sD : xD.captureFrameCostFloorMs,
+               maxFps: null !== (JI = RI("replayMaxFps")) && void 0 !== JI ? JI : EI.maxFps,
+               maxMacroblocks: null !== (iI = RI("replayMaxMacroblocks")) && void 0 !== iI ? iI : EI.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (pI = RI("replayCaptureBudgetMs")) && void 0 !== pI ? pI : EI.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (rI = RI("replayCaptureCostFloorMs")) && void 0 !== rI ? rI : EI.captureFrameCostFloorMs,
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2455-L2456` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456)

```diff
-         const jD = (0, aJ.c)(dD);
-         this.videoConfig = dD && (0, aJ.f)(dD), (0, NJ.k)((0, aJ.l)(jD) ? "video" : "dom_only", DD), this.manifest = new MD(DD.recordingId, DD.uploadToken, !JD.dryRun, {
+         const xI = (0, tJ.d)(gI);
+         this.videoConfig = gI && (0, tJ.i)(gI), (0, sJ.e)((0, tJ.q)(xI) ? "video" : "dom_only", II), this.manifest = new fI(II.recordingId, II.uploadToken, !JI.dryRun, {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469)

```diff
-             if ("videoSegments" === JD) null === (kD = this.video.uploads) || void 0 === kD || kD.listed(FD.sequence, null !== (sD = FD.parts) && void 0 !== sD ? sD : null);
+             if ("videoSegments" === JI) null === (pI = this.video.uploads) || void 0 === pI || pI.listed(iI.sequence, null !== (rI = iI.parts) && void 0 !== rI ? rI : null);
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         }), !JD.dryRun && kF.d.supported && (this.journal = new UJ(new kF.d, DD, this.manifest.contents, (0, TD.d)())), this.debug = function() {
+         }), !JI.dryRun && ri.d.supported && (this.journal = new mJ(new ri.d, II, this.manifest.contents, (0, VI.e)())), this.debug = function() {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-             this.debug.uploadedBytesByKind[DD.kind] = (null !== (FD = this.debug.uploadedBytesByKind[DD.kind]) && void 0 !== FD ? FD : 0) + DD.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(DD.meta, JD, DD.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[II.kind] = (null !== (iI = this.debug.uploadedBytesByKind[II.kind]) && void 0 !== iI ? iI : 0) + II.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(II.meta, JI, II.bytes), this.pageExi … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2502` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502)

```diff
-             if (console.warn(`Session replay dropped a ${DD.kind} segment: ${JD}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === DD.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (kD = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${II.kind} segment: ${JI}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === II.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (pI = this.video.uplo … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-             this.stop(`uploads refused: ${DD}`)
+             this.stop(`uploads refused: ${II}`)
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2549` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549)

```diff
-             logStats: !0 === gD.h.getItem("replayLogStats")
+             logStats: !0 === aI.g.getItem("replayLogStats")
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-           const JD = null !== (DD = (0, vD.d)() ? oD.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== DD ? DD : gD.h.getItem("replayPostHogHost");
+           const JI = null !== (II = (0, OI.f)() ? dI.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== II ? II : aI.g.getItem("replayPostHogHost");
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2570)

```diff
-           }) : null, uD.h.subscribe("sessionReplayLowFps", (DD => {
+           }) : null, wI.p.subscribe("sessionReplayLowFps", (II => {
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-           })), uD.h.subscribe("sessionReplayStayProgress", (DD => {
+           })), wI.p.subscribe("sessionReplayStayProgress", (II => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577)

```diff
-           })), uD.h.subscribe("sessionReplayGameQuit", (DD => {
+           })), wI.p.subscribe("sessionReplayGameQuit", (II => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583` → after: `L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583)

```diff
-           })), null !== JD.currentGame && (this.listStay(JD.currentGame), uD.h.zj("sessionReplayStayOpened", JD.currentGame.gameNameWithVariation)), this.start(DD.expiresAtMs), this.dom = null, null !== tD) {
+           })), null !== JI.currentGame && (this.listStay(JI.currentGame), wI.p.Mx("sessionReplayStayOpened", JI.currentGame.gameNameWithVariation)), this.start(II.expiresAtMs), this.dom = null, null !== kI) {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2587` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2587) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2587)

```diff
-           }, this.journal, new cD.b, JD.dryRun ? null : new aD(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
+           }, this.journal, new nI.c, JI.dryRun ? null : new tI(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602)

```diff
-         return null !== (DD = null === (JD = this.videoConfig) || void 0 === JD ? void 0 : JD.manifestIntervalMs) && void 0 !== DD ? DD : 3e4
+         return null !== (II = null === (JI = this.videoConfig) || void 0 === JI ? void 0 : JI.manifestIntervalMs) && void 0 !== II ? II : 3e4
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === JD ? FD : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === JI ? iI : {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620)

```diff
-         }), this.flushTelemetry(), this.listStay(DD), uD.h.zj("sessionReplayStayOpened", DD.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(II), wI.p.Mx("sessionReplayStayOpened", II.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2645` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645)

```diff
-         }), (0, xD.q)(this.recording));
+         }), (0, EI.u)(this.recording));
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2651` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2651) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2651)

```diff
-         (0, aJ.e)((() => {
+         (0, tJ.f)((() => {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2653) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2653)

```diff
-         }), JD), null !== this.journal && (0, DF.e)(JD)
+         }), JI), null !== this.journal && (0, Ii.d)(JI)
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658)

```diff
-           console.warn(`Session replay stopped recording: ${DD}`), this.debug.stoppedReason = DD, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${II}`), this.debug.stoppedReason = II, this.lifetime.abort();
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, RJ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (JD = this.dom) || void 0 === JD || JD.cut(), null === (FD = this.dom) || void 0 === FD || FD.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, SJ.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (JI = this.dom) || void 0 === JI || JI.cut(), null === (iI = this.dom) || void 0 === iI || iI.close(), this.video.endVideo(), this … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2669` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2669) · [Before (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2669)

```diff
-         } = this.video.canvasWatch, sD = (0, dD.f)();
+         } = this.video.canvasWatch, rI = (0, gI.c)();
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-           canvas: null !== (DD = FD.backing) && void 0 !== DD ? DD : FD.canvas,
+           canvas: null !== (II = iI.backing) && void 0 !== II ? II : iI.canvas,
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2734` → after: `L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734)

```diff
-   38263: (DD, JD, FD) => {
+   38615: (II, JI, iI) => {
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2736-L2738` → after: `L2736-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2736-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2736-L2737) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2736-L2738)

```diff
-       b: () => kD,
-       e: () => sD,
-       h: () => dD,
+       c: () => pI,
+       f: () => rI,
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2740` → after: `L2739-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2739-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739-L2740) · [Before (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2740)

```diff
-       m: () => xD
+       n: () => mI,
+       q: () => EI
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-   38259: (DD, JD, FD) => {
+   38613: (II, JI, iI) => {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750)

```diff
-       b: () => UD,
+       c: () => mI,
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2752` → after: `L2752-L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2752-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2752-L2753) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2752)

```diff
-       j: () => sD,
+       i: () => rI,
+       k: () => gI,
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2756-L2757` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2756-L2757) · [Before (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2756-L2757)

```diff
-       r: () => pD,
-       t: () => jD
+       u: () => MI,
+       x: () => xI
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759)

```diff
-     var kD = FD(38263);
+     var pI = iI(38615);
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2764` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2764) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2764)

```diff
-       uD = kD.b,
+       wI = pI.c,
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772)

```diff
-   9341: (DD, JD, FD) => {
+   9702: (II, JI, iI) => {
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2774` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2774) · [Before (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2774)

```diff
-       e: () => CD,
+       d: () => CI,
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777)

```diff
-     var kD = FD(9349);
+     var pI = iI(9704);
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2823` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823)

```diff
-         FD.setUint8(kD, pD), FD.setUint32(kD + 1, this.timeUnits(DD), !0), FD.setUint16(kD + 5, cD(JD.backingWidth), !0), FD.setUint16(kD + 7, cD(JD.backingHeight), !0), FD.setUint16(kD + 9, cD(JD.cssWidth), !0), FD.setUint16(kD + 11, cD(JD.cssHeight), !0), FD.setUint16(kD + 13,  … [truncated]
+         iI.setUint8(pI, MI), iI.setUint32(pI + 1, this.timeUnits(II), !0), iI.setUint16(pI + 5, nI(JI.backingWidth), !0), iI.setUint16(pI + 7, nI(JI.backingHeight), !0), iI.setUint16(pI + 9, nI(JI.cssWidth), !0), iI.setUint16(pI + 11, nI(JI.cssHeight), !0), iI.setUint16(pI + 13,  … [truncated]
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838)

```diff
-         this.view.setUint8(UD, tD), this.view.setUint32(UD + 1, this.timeUnits(DD), !0), this.view.setUint8(UD + 5, JD), this.view.setUint8(UD + 6, (FD ? BD : 0) | (kD ? LD : 0) | (sD ? SD : 0)), this.length += GD
+         this.view.setUint8(mI, kI), this.view.setUint32(mI + 1, this.timeUnits(II), !0), this.view.setUint8(mI + 5, JI), this.view.setUint8(mI + 6, (iI ? HI : 0) | (pI ? qI : 0) | (rI ? hI : 0)), this.length += XI
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2860` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860)

```diff
-       if (FD < xD || FD > UD || JD.getUint32(0, !0) !== sD) throw new Error(`Not a version ${xD}-${UD} replay telemetry chunk`);
+       if (iI < EI || iI > mI || JI.getUint32(0, !0) !== rI) throw new Error(`Not a version ${EI}-${mI} replay telemetry chunk`);
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2890` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890)

```diff
-             renderer: null !== (bD = qD[JD.getUint8(VD + 15)]) && void 0 !== bD ? bD : "unknown",
+             renderer: null !== (AI = yI[JI.getUint8(NI + 15)]) && void 0 !== AI ? AI : "unknown",
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899)

```diff
-             event: null !== (TD = ID[JD.getUint8(VD + 5)]) && void 0 !== TD ? TD : "none"
+             event: null !== (VI = cI[JI.getUint8(NI + 5)]) && void 0 !== VI ? VI : "none"
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906)

```diff
-           if (DD !== tD || !CD.inputRecorded) throw new Error(`Unknown replay telemetry record type ${DD} at byte ${VD}`);
+           if (II !== kI || !CI.inputRecorded) throw new Error(`Unknown replay telemetry record type ${II} at byte ${NI}`);
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912)

```diff
-               code: null !== (iD = kD.e[JD.getUint8(VD + 5)]) && void 0 !== iD ? iD : kD.e[0],
+               code: null !== (bI = pI.c[JI.getUint8(NI + 5)]) && void 0 !== bI ? bI : pI.c[0],
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41146: DD => {
+   41562: II => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L1-L2)

```diff
- export const id = 75;
- export const ids = [75];
+ export const id = 77;
+ export const ids = [77];
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42620: (DD, JD, FD) => {
+   42974: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var kD = FD(42525),
-       sD = FD(27),
-       UD = FD(42511),
-       xD = FD(42486),
-       dD = FD(42521),
-       uD = FD(1473);
+     var pI = iI(42872),
+       rI = iI(32),
+       mI = iI(42857),
+       EI = iI(42838),
+       gI = iI(42869),
+       wI = iI(1592);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         sD = (0, uD.t)(pD),
-         UD = void 0 === FD ? sD : (0, uD.k)([FD, sD]);
+         rI = (0, wI.v)(MI),
+         mI = void 0 === iI ? rI : (0, wI.n)([iI, rI]);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
+         if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${JD}; uploading it from the journal.`, dD), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${JI}; uploading it from the journal.`, gI), null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var jD = FD(42544),
-       tD = FD(42601),
-       eD = FD(7014),
-       yD = FD(42617);
-     var hD = FD(42553);
+     var xI = iI(42884),
+       kI = iI(42941),
+       eI = iI(7359),
+       PI = iI(42965);
+     var DI = iI(42887);
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${kD} segment ${sD}; skipping it.`, dD), "refused"
+         return console.warn(`Session replay couldn't mux late ${pI} segment ${rI}; skipping it.`, gI), "refused"
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in dD ? (console.warn(`Session replay late ${kD} segment ${sD} refused: ${dD.reason}`), dD.retryable ? "retryLater" : "refused") : (await FD.put(dD.uploadUrl, xD, UD, dD.ifNoneMatch), "uploaded")
+         return "rejected" in gI ? (console.warn(`Session replay late ${pI} segment ${rI} refused: ${gI.reason}`), gI.retryable ? "retryLater" : "refused") : (await iI.put(gI.uploadUrl, EI, mI, gI.ifNoneMatch), "uploaded")
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${kD} segment ${sD} upload failed; trying again later.`, dD), "retryLater"
+         return console.warn(`Session replay late ${pI} segment ${rI} upload failed; trying again later.`, gI), "retryLater"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         UD = (null !== (kD = FD.domSegments) && void 0 !== kD ? kD : []).filter((DD => DD.endMs <= sD));
+         mI = (null !== (pI = iI.domSegments) && void 0 !== pI ? pI : []).filter((II => II.endMs <= rI));
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const xD of (0, hD.f)({
+       for (const EI of (0, DI.h)({
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var BD = FD(42627),
-       LD = FD(42639),
-       SD = FD(42699),
-       fD = FD(42727),
-       nD = FD(42714);
+     var HI = iI(42981),
+       qI = iI(42999),
+       hI = iI(43050),
+       ZI = iI(43078),
+       KI = iI(43061);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107)

```diff
-         this.output = new BD.c({
-           format: new LD.h({
+         this.output = new HI.e({
+           format: new qI.j({
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new SD.e
-         }), this.source = new fD.l(DD), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new hI.d
+         }), this.source = new ZI.f(II), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const sD = new nD.e(DD, JD, (FD - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const rI = new KI.d(II, JI, (iI - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (DD = this.addingTimestampUs) && void 0 !== DD ? DD : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (II = this.addingTimestampUs) && void 0 !== II ? II : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     FD(42517);
+     iI(42865);
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== sD && (null === FD || sD.partsLanded > FD.partsLanded) ? sD : FD
+       return void 0 !== rI && (null === iI || rI.partsLanded > iI.partsLanded) ? rI : iI
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${pD} in time; uploading it from the journal.`, dD), JD = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${MI} in time; uploading it from the journal.`, gI), JI = null
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${JD.recordingId}; trying again later.`, fD), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${JI.recordingId}; trying again later.`, ZI), {
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === FD ? DD : Math.max(DD, FD + 1)
+             return null === iI ? II : Math.max(II, iI + 1)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 yD = null !== (UD = null !== (xD = null === tD || void 0 === tD ? void 0 : tD.completeUntilUs) && void 0 !== xD ? xD : null === jD || void 0 === jD ? void 0 : jD.completeUntilUs) && void 0 !== UD ? UD : null,
+                 PI = null !== (mI = null !== (EI = null === kI || void 0 === kI ? void 0 : kI.completeUntilUs) && void 0 !== EI ? EI : null === xI || void 0 === xI ? void 0 : xI.completeUntilUs) && void 0 !== mI ? mI : null,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === yD ? zD : zD.filter((DD => DD.timestampUs >= yD))),
+                 }(null === PI ? uI : uI.filter((II => II.timestampUs >= PI))),
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (FD = JD.nextDomSequence) && void 0 !== FD ? FD : 0);
+           }), null !== (iI = JI.nextDomSequence) && void 0 !== iI ? iI : 0);
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${JD.recordingId} from its journal.`, fD)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${JI.recordingId} from its journal.`, ZI)
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 kD = null !== (jD = null === FD || void 0 === FD ? void 0 : FD.sequence) && void 0 !== jD ? jD : pD.nextSequence;
+                 pI = null !== (xI = null === iI || void 0 === iI ? void 0 : iI.sequence) && void 0 !== xI ? xI : MI.nextSequence;
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${JD.recordingId} from its journal.`, fD)
+               console.warn(`Session replay couldn't drop what it sent of ${JI.recordingId} from its journal.`, ZI)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           uD = (0, yD.k)(JD.uploadToken, dD, UD, DD.nowMs());
+           wI = (0, PI.m)(JI.uploadToken, gI, mI, II.nowMs());
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var KD = FD(42561),
-       ED = FD(42576);
+     var GI = iI(42894),
+       jI = iI(42907);
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557)

```diff
-         uD = new UD.b,
+         wI = new mI.c,
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${kD.recordingId}; forgetting it.`, FD), sD = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${pI.recordingId}; forgetting it.`, iI), rI = {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${kD.recordingId}'s journal.`, FD)
+               console.warn(`Session replay couldn't forget ${pI.recordingId}'s journal.`, iI)
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new ED.c((null !== (JD = DD.endpoints) && void 0 !== JD ? JD : (0, dD.d)()).segmentUploadUrl, {
+             return new jI.g((null !== (JI = II.endpoints) && void 0 !== JI ? JI : (0, gI.e)()).segmentUploadUrl, {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, jD.c)((null !== (FD = DD.endpoints) && void 0 !== FD ? FD : (0, dD.d)()).manifestUrl, JD)
+             return (0, xI.e)((null !== (iI = II.endpoints) && void 0 !== iI ? iI : (0, gI.e)()).manifestUrl, JI)
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await DD.request((0, eD.q)(JD), {
+             await II.request((0, eI.n)(JI), {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: yD.c,
+           postTimeline: PI.e,
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: DD => uD.pack(DD).catch((() => (0, xD.e)(DD))),
+           packDom: II => wI.pack(II).catch((() => (0, EI.d)(II))),
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (JD = DD.lateUploadUntilMs) && void 0 !== JD ? JD : DD.expiresAtMs + kD.f
+             return null !== (JI = II.lateUploadUntilMs) && void 0 !== JI ? JI : II.expiresAtMs + pI.g
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const kD of pD) "live" !== kD.outcome && console.info(`Session replay: ${kD.outcome} what an earlier page load left of ${kD.recordingId} (${kD.videoSegments} video, ${kD.telemetrySegments} telemetry, ${kD.domSegments} page recording, ${kD.timelineEvents} timeline event … [truncated]
-       0 === (await JD.listRecordings()).length && sD.h.removeItem(eD.n)
+       for (const pI of MI) "live" !== pI.outcome && console.info(`Session replay: ${pI.outcome} what an earlier page load left of ${pI.recordingId} (${pI.videoSegments} video, ${pI.telemetrySegments} telemetry, ${pI.domSegments} page recording, ${pI.timelineEvents} timeline event … [truncated]
+       0 === (await JI.listRecordings()).length && rI.g.removeItem(eI.i)
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   42617: (DD, JD, FD) => {
+   42965: (II, JI, iI) => {
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636-L638` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638)

```diff
-       c: () => uD,
-       g: () => dD,
-       k: () => xD
+       e: () => wI,
+       i: () => gI,
+       m: () => EI
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var kD = FD(42542),
-       sD = FD(1473);
+     var pI = iI(42882),
+       rI = iI(1592);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const UD = (0, kD.f)(JSON.stringify({
+       const mI = (0, pI.k)(JSON.stringify({
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const JD = (0, kD.f)(JSON.stringify(pD)) + 1;
+         const JI = (0, pI.k)(JSON.stringify(MI)) + 1;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const kD = (0, sD.t)(UD);
+       const pI = (0, rI.v)(mI);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === FD ? kD : (0, sD.k)([kD, FD])
+             signal: void 0 === iI ? pI : (0, rI.n)([pI, iI])
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === xD || "dropped" === xD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uD&&void 0!==uD?uD:UD.status}`), xD) : "sent" === xD ? "uploaded" : "retryLater"
+         return "refused" === EI || "dropped" === EI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==wI&&void 0!==wI?wI:mI.status}`), EI) : "sent" === EI ? "uploaded" : "retryLater"
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   42705: () => {}
+   43055: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 1. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/spawnDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/spawnDebug.js#L1-L2)

```diff
- export const id = 76;
- export const ids = [76];
+ export const id = 78;
+ export const ids = [78];
```

#### 2. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   56472: (DD, JD, FD) => {
+   57157: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var kD = FD(1633);
+     var pI = iI(1746);
```
