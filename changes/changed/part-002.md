# Changed — Bundle Modifications Report (Part 002 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `2 / 134` (**393** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/294.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/294.css` (338 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638)

#### 234. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1650-L1651` → after: `L1505-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1505-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1505-L1508) · [Before (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1650-L1651)

```diff
-   .FortsPlate .FortsPlateDetail {
-     font-size: 1.25rem
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaTopBar {
+     gap: .6rem;
+     padding: .2rem .6rem
```

#### 235. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1655-L1661` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1512-L1515) · [Before (L1655-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1655-L1661)

```diff
- @keyframes FortsBump {
-   0% {
-     scale: 1.8
-   }
- 
-   to {
-     scale: 1
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaTopBar {
+     gap: .6rem;
+     padding: .2rem .6rem
```

#### 236. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1665` → after: `L1519-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1519-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1519-L1528) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1665)

```diff
- @keyframes FortsPulse {
+ .SecretSantaClock {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   font-size: 1.9em;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .25rem;
+   line-height: 1
+ }
```

#### 237. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1667-L1670` → after: `L1530-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1530-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1530-L1532) · [Before (L1667-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1667-L1670)

```diff
-   0%,
-   to {
-     scale: 1
-   }
+ .SecretSantaClock .SecretSantaClockIcon {
+   font-size: .6em
+ }
```

#### 238. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1672-L1674` → after: `L1534-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1534-L1535) · [Before (L1672-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1672-L1674)

```diff
-   50% {
-     scale: 1.08
-   }
+ .SecretSantaClock.Rush {
+   color: #fcd373
```

#### 239. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1677-L1679` → after: `L1538-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1538-L1541) · [Before (L1677-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1677-L1679)

```diff
- @keyframes FortsReadyPop {
-   0% {
-     scale: 1.2
+ @media(prefers-reduced-motion:no-preference) {
+   .SecretSantaClock.Rush .SecretSantaClockBeat {
+     animation: secretSantaClockBeat .45s ease-out;
+     display: inline-block
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1682-L1683` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1544-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1544-L1545) · [Before (L1682-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1682-L1683)

```diff
-   to {
-     scale: 1
+   .SecretSantaClock.Rush .SecretSantaClockIcon {
+     animation: secretSantaClockShake .5s ease-in-out infinite alternate
```

#### 241. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1687-L1696` → after: `L1549-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1549-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1549-L1551) · [Before (L1687-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1687-L1696)

```diff
- @keyframes FortsShake {
- 
-   0%,
-   to {
-     translate: 0 0
-   }
- 
-   25% {
-     translate: -4px 0
-   }
+ .SecretSantaClock.Urgent {
+   color: #ff8a80
+ }
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1698-L1699` → after: `L1553-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1553-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1553-L1555) · [Before (L1698-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1698-L1699)

```diff
-   50% {
-     translate: 4px 0
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaClock {
+     font-size: 1.6em
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1702-L1703` → after: `L1559-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1559-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1559-L1561) · [Before (L1702-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1702-L1703)

```diff
-   75% {
-     translate: -2px 0
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaClock {
+     font-size: 1.6em
```

#### 244. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1707` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1565) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1707)

```diff
- @keyframes FortsHitmarker {
+ @keyframes secretSantaClockBeat {
```

#### 245. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1709-L1717` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1567) · [Before (L1709-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1709-L1717)

```diff
-     opacity: 1;
-     rotate: -30deg;
-     scale: .4
-   }
- 
-   60% {
-     opacity: 1;
-     rotate: 0deg;
-     scale: 1.1
+     transform: scale(1.25)
```

#### 246. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1721-L1722` → after: `L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1571) · [Before (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1721-L1722)

```diff
-     opacity: 0;
-     scale: 1.25
+     transform: scale(1)
```

#### 247. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1726` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1575) · [Before (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1726)

```diff
- @keyframes FortsChip {
+ @keyframes secretSantaClockShake {
```

#### 248. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1728` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1577) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1728)

```diff
-     scale: 1.25
+     transform: rotate(-12deg)
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1732` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1581) · [Before (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1732)

```diff
-     scale: 1
+     transform: rotate(12deg)
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1736-L1745` → after: `L1585-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1585-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1585-L1591) · [Before (L1736-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1736-L1745)

```diff
- @keyframes FortsTicks {
-   0% {
-     opacity: 1;
-     scale: .7
-   }
- 
-   40% {
-     opacity: 1;
-     scale: 1.1
-   }
+ .SecretSantaScore {
+   align-items: baseline;
+   border-left: 1px solid hsla(0, 0%, 95%, .1);
+   display: inline-flex;
+   gap: .4rem;
+   padding-left: .9rem
+ }
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1747-L1749` → after: `L1593-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1593-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1593-L1595) · [Before (L1747-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1747-L1749)

```diff
-   to {
-     opacity: 0;
-     scale: 1.15
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaScore {
+     padding-left: .6rem
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1753-L1755` → after: `L1599-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1599-L1601) · [Before (L1753-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1753-L1755)

```diff
- @keyframes FortsFadeIn {
-   0% {
-     opacity: 0
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaScore {
+     padding-left: .6rem
```

#### 253. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1759-L1763` → after: `L1605-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1605-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1605-L1613) · [Before (L1759-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1759-L1763)

```diff
- @keyframes FortsDrop {
-   0% {
-     opacity: 0;
-     translate: -50% -1.5rem
-   }
+ .SecretSantaPoints {
+   font-feature-settings: "tnum";
+   animation: secretSantaPop .35s ease-out;
+   color: #ffb914;
+   display: inline-block;
+   font-size: 1.5em;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   line-height: 1
```

#### 254. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1766-L1768` → after: `L1616-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1616-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1616-L1618) · [Before (L1766-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1766-L1768)

```diff
- @keyframes FortsSpin {
-   to {
-     rotate: 1turn
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaPoints {
+     font-size: 1.3em
```

#### 255. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1772-L1774` → after: `L1622-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1622-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1622-L1624) · [Before (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1772-L1774)

```diff
- @keyframes FortsDrain {
-   0% {
-     width: 100%
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaPoints {
+     font-size: 1.3em
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1777-L1779` → after: `L1628-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1628-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1628-L1632) · [Before (L1777-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1777-L1779)

```diff
-   to {
-     width: 0
-   }
+ .SecretSantaRank {
+   font-feature-settings: "tnum";
+   color: #cfcfcf;
+   font-variant-numeric: tabular-nums;
+   font-weight: 700
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1782` → after: `L1635-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1635-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1635-L1653) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1782)

```diff
- @keyframes FortsBob {
+ .SecretSantaYouTab {
+   align-items: stretch;
+   animation: secretSantaPop .35s ease-out;
+   background: rgba(38, 52, 93, .85);
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-shadow: none;
+   box-sizing: border-box;
+   color: #fff;
+   color: #cfcfcf;
+   display: flex;
+   flex-direction: column;
+   font-weight: 600;
+   line-height: 1.2;
+   overflow: hidden;
+ ... (3 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1784-L1786` → after: `L1655-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1655-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1655-L1657) · [Before (L1784-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1784-L1786)

```diff
-   0%,
-   to {
-     translate: 0 0
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaYouTab {
+     font-size: .9em
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1789-L1790` → after: `L1661-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1661-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1661-L1663) · [Before (L1789-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1789-L1790)

```diff
-   50% {
-     translate: 0 -.3rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaYouTab {
+     font-size: .9em
```

#### 260. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1794-L1798` → after: `L1667-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1667-L1668) · [Before (L1794-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1794-L1798)

```diff
- @keyframes FortsPlateIn {
-   0% {
-     opacity: 0;
-     scale: .7
-   }
+ .SecretSantaYouTab>* {
+   padding: .15rem .8rem
```

#### 261. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1801-L1804` → after: `L1671-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1671-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1671-L1677) · [Before (L1801-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1801-L1804)

```diff
- @keyframes FortsUrgent {
-   50% {
-     color: #ffcc4d
-   }
+ .SecretSantaYouTab .SecretSantaHuntedBanner {
+   background: #e34f4f;
+   color: #fff;
+   font-size: 1.15em;
+   font-weight: 800;
+   padding-block: .2rem;
+   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f
```

#### 262. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1807-L1811` → after: `L1680-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1680-L1682) · [Before (L1807-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1807-L1811)

```diff
- @keyframes FortsLeave {
-   to {
-     opacity: 0;
-     translate: 0 .75rem
-   }
+ .SecretSantaYouTab .SecretSantaHuntedBanner .svg-inline--fa,
+ .SecretSantaYouTab .SecretSantaHuntedBanner.svg-inline--fa {
+   paint-order: stroke fill
```

#### 263. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1814-L1818` → after: `L1685-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1685-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1685-L1690) · [Before (L1814-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1814-L1818)

```diff
- @keyframes FortsBigOut {
-   to {
-     opacity: 0;
-     scale: .9
-   }
+ .SecretSantaYouTab .SecretSantaHuntedBanner .svg-inline--fa path:only-of-type,
+ .SecretSantaYouTab .SecretSantaHuntedBanner.svg-inline--fa path:only-of-type {
+   stroke: #0f0f0f;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 264. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1821-L1825` → after: `L1693-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1693-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1693-L1696) · [Before (L1821-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1821-L1825)

```diff
- @keyframes FortsChipIn {
-   0% {
-     opacity: 0;
-     scale: 1.6
-   }
+ .SecretSantaYouTab .SecretSantaSpotted {
+   color: #ff8a80;
+   font-weight: 800
+ }
```

#### 265. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1827-L1830` → after: `L1698-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1698-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1698-L1711) · [Before (L1827-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1827-L1830)

```diff
-   60% {
-     opacity: 1;
-     scale: .95
-   }
+ .SecretSantaMapPanel {
+   --ss-map-max: clamp(220px, 23rem, 400px);
+   container-type: size;
+   align-items: center;
+   bottom: max(var(--hud-safe-bottom, var(--notchBottom)) + 4.5rem, var(--ss-map-bottom, 0px));
+   display: flex;
+   justify-content: flex-end;
+   pointer-events: none;
+   position: fixed;
+   right: calc(var(--hud-safe-right, var(--notchRight)) + .5rem);
+   top: max(var(--hud-safe-top, var(--notchTop)) + 4.5rem, var(--ss-map-top, 0px));
+   width: var(--ss-map-max);
+   z-index: 0
+ }
```

#### 266. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1832-L1833` → after: `L1713-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1713-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1713-L1717) · [Before (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1832-L1833)

```diff
-   to {
-     scale: 1
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaMapPanel {
+     --ss-map-max: min(46vh, 180px);
+     bottom: max(var(--hud-safe-bottom, var(--notchBottom)) + .5rem, var(--ss-map-bottom, 0px));
+     top: max(var(--hud-safe-top, var(--notchTop)) + 3.5rem, var(--ss-map-top, 0px))
```

#### 267. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1837-L1840` → after: `L1721-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1721-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1721-L1724) · [Before (L1837-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1837-L1840)

```diff
- @keyframes FortsBigIn {
-   0% {
-     opacity: 0;
-     scale: 1.8
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaMapPanel {
+     --ss-map-max: min(38vw, 150px);
+     top: max(var(--hud-safe-top, var(--notchTop)) + 4.5rem, var(--ss-map-top, 0px), 50% - 34px)
```

#### 268. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1844-L1848` → after: `L1728-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1728-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1728-L1734) · [Before (L1844-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1844-L1848)

```diff
- @keyframes FortsRibbonIn {
-   0% {
-     opacity: 0;
-     rotate: -6deg;
-     scale: .4
+ .SecretSantaMapPanel .SecretSantaMinimap {
+   --ss-map-size: max(min(100cqw, 100cqh), 80px)
+ }
+ 
+ @supports not (width:1cqw) {
+   .SecretSantaMapPanel .SecretSantaMinimap {
+     --ss-map-size: var(--ss-map-max)
```

#### 269. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1852` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1738-L1739) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1852)

```diff
- .FortsMarkers {
+ .SecretSantaFlash {
+   background: #eef4ff;
```

#### 270. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1854` → after: `L1741-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1741-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1741-L1751) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1854)

```diff
-   overflow: hidden;
+   opacity: 0;
+   pointer-events: none;
+   position: fixed;
+   visibility: visible;
+   z-index: -1
+ }
+ 
+ .SecretSantaRing {
+   display: none;
+   height: max(3.4rem, 40px);
+   left: 50%;
```

#### 271. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1860-L1861` → after: `L1760-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1760-L1761) · [Before (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1860-L1861)

```diff
- .FortsMarkers .FortsThawRings {
-   fill: none;
+ .SecretSantaRing svg {
+   display: block;
```

#### 272. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1865` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1764) · [Before (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1865)

```diff
-   position: absolute;
+   rotate: -90deg;
```

#### 273. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1869-L1871` → after: `L1768-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1768-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1768-L1770) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1869-L1871)

```diff
- .FortsMarkers .FortsThawRings path {
-   stroke-dasharray: 10 7;
-   stroke-linejoin: round
+ .SecretSantaRing circle {
+   fill: none;
+   stroke-width: 3.5
```

#### 274. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1874-L1876` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1773-L1774) · [Before (L1874-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1874-L1876)

```diff
- .FortsMarkers .FortsThawRings .FortsRingShade {
-   stroke: rgba(18, 32, 46, .55);
-   stroke-width: 6
+ .SecretSantaRing .SecretSantaRingTrack {
+   stroke: rgba(26, 31, 46, .6)
```

#### 275. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1879-L1881` → after: `L1777-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1777-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1777-L1779) · [Before (L1879-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1879-L1881)

```diff
- .FortsMarkers .FortsThawRings .FortsRingLine {
-   stroke: hsla(0, 0%, 100%, .9);
-   stroke-width: 3
+ .SecretSantaRing .SecretSantaRingFill {
+   stroke: #ffb914;
+   stroke-linecap: round
```

#### 276. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1884-L1885` → after: `L1782-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1782-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1782-L1784) · [Before (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1884-L1885)

```diff
- .FortsMarkers .FortsThawRings .InRange path {
-   stroke-dasharray: none
+ .SecretSantaRing.Naughty,
+ .SecretSantaRing.Wrapping {
+   display: block
```

#### 277. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1888-L1889` → after: `L1787-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1787-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1787-L1788) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1888-L1889)

```diff
- .FortsMarkers .FortsThawRings .InRange .FortsRingShade {
-   stroke-width: 7
+ .SecretSantaRing.Naughty .SecretSantaRingFill {
+   stroke: #e34f4f
```

#### 278. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1892-L1894` → after: `L1791-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1791-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1791-L1792) · [Before (L1892-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1892-L1894)

```diff
- .FortsMarkers .FortsThawRings .InRange .FortsRingLine {
-   stroke: #5dff8f;
-   stroke-width: 4
+ .SecretSantaRing.Cancelled .SecretSantaRingFill {
+   stroke: #cfcfcf
```

#### 279. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1897-L1898` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1795) · [Before (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1897-L1898)

```diff
- .FortsMarkers .FortsThawBar {
-   font-feature-settings: "tnum";
+ .SecretSantaRing .SecretSantaNaughty {
```

#### 280. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1900-L1902` → after: `L1797-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1797-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1797-L1800) · [Before (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1900-L1902)

```diff
-   background: #12202e;
-   border: 2px solid #5dff8f;
-   box-shadow: 0 0 0 2px #12202e, 0 .3125rem 0 2px #12202e;
+   background: rgba(38, 52, 93, .85);
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
```

#### 281. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1904-L1908` → after: `L1802-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1802-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1802-L1804) · [Before (L1904-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1904-L1908)

```diff
-   display: none;
-   font-size: .8125rem;
-   font-variant-numeric: tabular-nums;
-   font-weight: 900;
-   gap: .5rem;
+   display: flex;
+   flex-direction: column;
+   font-size: max(1rem, 12px);
```

#### 282. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1910-L1911` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1806-L1807) · [Before (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1910-L1911)

```diff
-   letter-spacing: .06em;
-   padding: .375rem .75rem;
+   line-height: 1.25;
+   padding: .25rem .6rem;
```

#### 283. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1913-L1914` → after: `L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1809) · [Before (L1913-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1913-L1914)

```diff
-   text-transform: uppercase;
-   top: calc(50% + 2.5rem);
+   top: calc(100% + .4rem);
```

#### 284. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1919-L1920` → after: `L1814-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1814-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1814-L1820) · [Before (L1919-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1919-L1920)

```diff
- .FortsMarkers .FortsThawBar.Shown {
-   display: flex
+ @media(orientation:landscape)and (max-height:500px)and (pointer:coarse) {
+   html:not(.HudMove-interact) body.SecretSantaMatchOrFinish .SecretSantaRing .SecretSantaNaughty {
+     left: auto;
+     right: calc(100% + .4rem);
+     top: calc(50% + .4rem);
+     translate: none
+   }
```

#### 285. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1923-L1928` → after: `L1823-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1823-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1823-L1825) · [Before (L1923-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1923-L1928)

```diff
- .FortsMarkers .FortsThawBar .FortsThawBarTrack {
-   background: hsla(0, 0%, 100%, .2);
-   border: 2px solid #12202e;
-   height: .75rem;
-   overflow: hidden;
-   width: 8rem
+ .SecretSantaRing .SecretSantaNaughtyTitle {
+   color: #ff8a80;
+   font-size: 1.15em
```

#### 286. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1931-L1936` → after: `L1828-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1828-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1828-L1831) · [Before (L1931-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1931-L1936)

```diff
- .FortsMarkers .FortsThawBar .FortsThawBarFill {
-   background: #5dff8f;
-   height: 100%;
-   transform: scaleX(0);
-   transform-origin: left center
- }
+ @keyframes secretSantaPop {
+   0% {
+     transform: scale(1)
+   }
```

#### 287. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1938-L1941` → after: `L1833-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1833-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1833-L1835) · [Before (L1938-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1938-L1941)

```diff
- .FortsMarkers .FortsThawBar .FortsThawBarSeconds {
-   color: #5dff8f;
-   min-width: 2.75rem
- }
+   40% {
+     transform: scale(1.25)
+   }
```

#### 288. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1943-L1944` → after: `L1837-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1837-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1837-L1839) · [Before (L1943-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1943-L1944)

```diff
- .FortsMarkers.SelfFrozen .FortsMarker.Kind-frozenFriend {
-   opacity: .6
+   to {
+     transform: scale(1)
+   }
```

#### 289. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1947-L1949` → after: `L1842-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1842-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1842-L1847) · [Before (L1947-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1947-L1949)

```diff
- .FortsMarkers.SelfFrozen .FortsMarker.Kind-frozenFriend .FortsMarkerIcon {
-   animation: none;
-   background: #5a6470
+ body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi .RightInfoDivContainer .RightInfoDiv {
+   background: rgba(38, 52, 93, .85);
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   max-width: min(34rem, 46vw)
```

#### 290. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1952-L1953` → after: `L1850-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1850-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1850-L1853) · [Before (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1952-L1953)

```diff
- .FortsMarkers.SelfFrozen .FortsMarker.Kind-frozenFriend .FortsThawOut {
-   display: none
+ body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi .RightInfoDivContainer .RightInfoDiv .RightInfoDivInner {
+   font-size: max(1.15rem, 13px);
+   line-height: 1.35;
+   padding: .6rem .9rem
```

#### 291. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1956-L1958` → after: `L1856-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1856-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1856-L1861) · [Before (L1956-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1956-L1958)

```diff
- .FortsMarkers.SelfFrozen .FortsMarker.Kind-frozenFriend .FortsThawBlocked {
-   color: #fff;
-   display: inline
+ @media(orientation:landscape)and (max-height:500px) {
+   body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi .RightInfoDivContainer .RightInfoDiv .RightInfoDivInner {
+     font-size: max(.95rem, 11px);
+     line-height: 1.25;
+     padding: .4rem .6rem
+   }
```

#### 292. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1961-L1975` → after: `L1864-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1864-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1864-L1869) · [Before (L1961-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1961-L1975)

```diff
- .FortsMarkers .FortsMarker {
-   align-items: center;
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   font-size: .8125rem;
-   font-weight: 900;
-   left: 0;
-   position: absolute;
-   text-shadow: -1px -1px 0 #12202e, -1px 0 0 #12202e, -1px 1px 0 #12202e, 0 -1px 0 #12202e, 0 0 0 #12202e, 0 1px 0 #12202e, 1px -1px 0 #12202e, 1px 0 0 #12202e, 1px 1px 0 #12202e;
-   top: 0;
-   transform: translate(-50%, -50%);
-   translate: -100vw -100vh;
-   will-change: translate
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi .RightInfoDivContainer .RightInfoDiv .RightInfoDivInner {
+     font-size: max(.95rem, 11px);
+     line-height: 1.25;
+     padding: .4rem .6rem
+   }
```

#### 293. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1977-L1979` → after: `L1871-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1871-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1871-L1879) · [Before (L1977-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1977-L1979)

```diff
- .FortsMarkers .FortsMarker .svg-inline--fa,
- .FortsMarkers .FortsMarker.svg-inline--fa {
-   paint-order: stroke fill
+   body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi .RightInfoDivContainer .RightInfoDiv {
+     background: #22283b;
+     margin: 0;
+     max-height: none;
+     max-width: calc(100vw - var(--notchRight) - 66px);
+     position: fixed;
+     right: calc(var(--notchRight) + 58px);
+     top: calc(var(--notchTop) + 40px)
+   }
```

#### 294. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1982-L1987` → after: `L1882-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1882-L1885) · [Before (L1982-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1982-L1987)

```diff
- .FortsMarkers .FortsMarker .svg-inline--fa path:only-of-type,
- .FortsMarkers .FortsMarker.svg-inline--fa path:only-of-type {
-   stroke: #12202e;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ @media(orientation:landscape)and (max-height:500px) {
+   body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi:has(.RespawnBackgroundScreen):not(:has(.HidableBannerWrapperHidden .RespawnBackgroundScreen)) .RightInfoDivContainer .RightInfoDiv {
+     max-width: calc(50vw - 13rem)
+   }
```

#### 295. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1990-L1994` → after: `L1888-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1888-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1888-L1891) · [Before (L1990-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1990-L1994)

```diff
- .FortsMarkers .FortsMarker .FortsMarkerIcon {
-   border: 3px solid #12202e;
-   height: 2.125rem;
-   padding: .25rem;
-   width: 2.125rem
+ @media(orientation:portrait)and (max-width:600px) {
+   body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi:has(.RespawnBackgroundScreen):not(:has(.HidableBannerWrapperHidden .RespawnBackgroundScreen)) .RightInfoDivContainer .RightInfoDiv {
+     visibility: hidden
+   }
```

#### 296. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1997-L2000` → after: `L1894-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1894-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1894-L1897) · [Before (L1997-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L1997-L2000)

```diff
- .FortsMarkers .FortsMarker.Kind-frozenFriend .FortsMarkerIcon {
-   animation: FortsPulse 1.2s ease-in-out infinite;
-   background: #2c86c9;
-   color: #fff
+ @media(orientation:portrait)and (max-width:600px) {
+   body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi:has(.Chat.Chatting) .RightInfoDivContainer .RightInfoDiv {
+     visibility: hidden
+   }
```

#### 297. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2003-L2004` → after: `L1900-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1900-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1900-L1914) · [Before (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2003-L2004)

```diff
- .FortsMarkers .FortsMarker .FortsThawIcon {
-   position: relative
+ body.SecretSantaMode .InGameUi.HiddenByCamera .TouchComponentsButtons,
+ body.SecretSantaMode .InGameUi.HiddenByCamera .TouchInteractHit,
+ body.SecretSantaMode .InGameUi.HiddenByCamera .TouchMovementWrapper,
+ body.SecretSantaMode .InGameUi[data-camera-fade] .TouchComponentsButtons,
+ body.SecretSantaMode .InGameUi[data-camera-fade] .TouchInteractHit,
+ body.SecretSantaMode .InGameUi[data-camera-fade] .TouchMovementWrapper,
+ body.SecretSantaPodium .InGameUi .Chat:not(.Chatting) .ChatMessages,
+ body.SecretSantaPodium .InGameUi .EffectInfosWrapper,
+ body.SecretSantaPodium .InGameUi .HotBarRow,
+ body.SecretSantaPodium .InGameUi .RespawnBackgroundScreen,
+ body.SecretSantaPodium .InGameUi .RightInfoDivContainer,
+ body.SecretSantaPodium .InGameUi .TouchComponentsButtons,
+ body.SecretSantaPodium .InGameUi .TouchInteractHit,
+ body.SecretSantaPodium .InGameUi .TouchMovementWrapper {
+   visibility: hidden
```

#### 298. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2007-L2014` → after: `L1917-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1917-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1917-L1921) · [Before (L2007-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2007-L2014)

```diff
- .FortsMarkers .FortsMarker .FortsThawMeter {
-   fill: none;
-   height: calc(100% + .875rem);
-   inset: -.4375rem;
-   overflow: visible;
-   position: absolute;
-   transform: rotate(-90deg);
-   width: calc(100% + .875rem)
+ .SecretSantaIntroSteps {
+   display: flex;
+   flex-direction: column;
+   gap: .9rem;
+   text-align: left
```

#### 299. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2017-L2023` → after: `L1924-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1924-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1924-L1927) · [Before (L2017-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2017-L2023)

```diff
- .FortsMarkers .FortsMarker .FortsThawMeter .FortsThawMeterFill {
-   stroke: #5dff8f;
-   stroke-width: 4;
-   stroke-linecap: round;
-   stroke-dasharray: 100;
-   stroke-dashoffset: 100;
-   filter: drop-shadow(0 0 1px #12202e)
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaIntroSteps {
+     gap: .45rem
+   }
```

#### 300. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2026-L2029` → after: `L1930-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1930-L1933) · [Before (L2026-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2026-L2029)

```diff
- .FortsMarkers .FortsMarker .FortsThawBlocked,
- .FortsMarkers .FortsMarker .FortsThawIn {
-   color: #5dff8f;
-   display: none
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps {
+     gap: .7rem
+   }
```

#### 301. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2032-L2033` → after: `L1936-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1936-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1936-L1939) · [Before (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2032-L2033)

```diff
- .FortsMarkers .FortsMarker.InRange .FortsThawOut {
-   display: none
+ .SecretSantaIntroSteps .SecretSantaIntroStep {
+   align-items: center;
+   display: flex;
+   gap: 1rem
```

#### 302. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2036-L2037` → after: `L1942-L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1942-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1942-L1945) · [Before (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2036-L2037)

```diff
- .FortsMarkers .FortsMarker.InRange .FortsThawIn {
-   display: inline
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaIntroSteps .SecretSantaIntroStep {
+     gap: .7rem
+   }
```

#### 303. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2040-L2042` → after: `L1948-L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1948-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1948-L1955) · [Before (L2040-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2040-L2042)

```diff
- .FortsMarkers .FortsMarker.InRange .FortsMarkerIcon {
-   animation: none;
-   background: #1f8a4c
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps .SecretSantaIntroStep {
+     grid-gap: 3px 8px;
+     align-items: center;
+     display: grid;
+     gap: 3px 8px;
+     grid-template-columns: auto 1fr
+   }
```

#### 304. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2045-L2047` → after: `L1958-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1958-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1958-L1971) · [Before (L2045-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2045-L2047)

```diff
- .FortsMarkers .FortsMarker.Kind-present .FortsMarkerIcon {
-   animation: FortsBob 1s ease-in-out infinite;
-   background: #ffcc4d
+ .SecretSantaIntroSteps .SecretSantaIntroBadge {
+   align-items: center;
+   background: color-mix(in srgb, #ffb914 22%, #26345d);
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   color: #ffb914;
+   display: flex;
+   flex: none;
+   font-size: max(2.1rem, 19px);
+   height: max(4.2rem, 38px);
+   justify-content: center;
+   line-height: 1;
+   width: max(4.2rem, 38px)
```

#### 305. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2050-L2051` → after: `L1974-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1974-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1974-L1979) · [Before (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2050-L2051)

```diff
- .FortsMarkers .FortsMarker {
-   transition: opacity .15s, scale .15s
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaIntroSteps .SecretSantaIntroBadge {
+     font-size: 16px;
+     height: 32px;
+     width: 32px
+   }
```

#### 306. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2054-L2065` → after: `L1982-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1982-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1982-L1987) · [Before (L2054-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2054-L2065)

```diff
- .FortsMarkers .FortsMarker>span {
-   background: #12202e;
-   border: 2px solid #ffcc4d;
-   box-shadow: 0 .1875rem 0 #12202e;
-   color: #ffcc4d;
-   font-size: .8125rem;
-   font-weight: 900;
-   letter-spacing: .06em;
-   margin-top: .1875rem;
-   padding: .0625rem .375rem;
-   text-shadow: none;
-   text-transform: uppercase
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps .SecretSantaIntroBadge {
+     font-size: 13px;
+     height: 26px;
+     width: 26px
+   }
```

#### 307. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2068-L2069` → after: `L1990-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1990-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1990-L1994) · [Before (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2068-L2069)

```diff
- .FortsMarkers .FortsMarker.Kind-frozenFriend {
-   flex-direction: column-reverse
+ .SecretSantaIntroSteps .SecretSantaIntroText {
+   display: flex;
+   flex-direction: column;
+   gap: .15rem;
+   min-width: 0
```

#### 308. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2072-L2075` → after: `L1997-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1997-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L1997-L2000) · [Before (L2072-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2072-L2075)

```diff
- .FortsMarkers .FortsMarker.Kind-frozenFriend>span {
-   border-color: #5dff8f;
-   color: #5dff8f;
-   margin: 0 0 .1875rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps .SecretSantaIntroText {
+     display: contents
+   }
```

#### 309. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2078-L2083` → after: `L2003-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2003-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2003-L2008) · [Before (L2078-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2078-L2083)

```diff
- .FortsMarkers .FortsMarker.Kind-streak .FortsMarkerIcon {
-   animation: FortsPulse 1.2s ease-in-out infinite;
-   background: radial-gradient(circle at 50% 35%, #fff3c4, #f0a500);
-   border: 3px solid #c8102e;
-   box-shadow: 0 0 0 2px #12202e;
-   padding: .125rem
+ .SecretSantaIntroSteps .SecretSantaIntroTitle {
+   color: #ffb914;
+   font-size: max(2.3rem, 20px);
+   font-weight: 900;
+   line-height: 1.1;
+   text-shadow: -2px -2px 0 #0f0f0f, -2px -1px 0 #0f0f0f, -2px 0 0 #0f0f0f, -2px 1px 0 #0f0f0f, -2px 2px 0 #0f0f0f, -1px -2px 0 #0f0f0f, -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, -1px 2px 0 #0f0f0f, 0 -2px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0 … [truncated]
```

#### 310. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2086-L2088` → after: `L2011-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2011-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2011-L2013) · [Before (L2086-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2086-L2088)

```diff
- .FortsMarkers .FortsMarker.Kind-streak>span {
-   border-color: #c8102e;
-   color: #ffcc4d
+ .SecretSantaIntroSteps .SecretSantaIntroTitle .svg-inline--fa,
+ .SecretSantaIntroSteps .SecretSantaIntroTitle.svg-inline--fa {
+   paint-order: stroke fill
```

#### 311. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2091-L2092` → after: `L2016-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2016-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2016-L2021) · [Before (L2091-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2091-L2092)

```diff
- .FortsMarkers .FortsMarker.Kind-frozenFriend>.FortsThawBlocked {
-   color: #c9d4df
+ .SecretSantaIntroSteps .SecretSantaIntroTitle .svg-inline--fa path:only-of-type,
+ .SecretSantaIntroSteps .SecretSantaIntroTitle.svg-inline--fa path:only-of-type {
+   stroke: #0f0f0f;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 4px;
+   stroke-linejoin: round
```

#### 312. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2095-L2096` → after: `L2024-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2024-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2024-L2027) · [Before (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2095-L2096)

```diff
- .FortsMarkers .FortsMarker.AtEdge {
-   scale: .75
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaIntroSteps .SecretSantaIntroTitle {
+     font-size: 18px
+   }
```

#### 313. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2099-L2100` → after: `L2030-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2030-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2030-L2033) · [Before (L2099-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2099-L2100)

```diff
- .FortsMarkers .FortsMarker.AtEdge>span {
-   display: none
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps .SecretSantaIntroTitle {
+     font-size: 19px
+   }
```

#### 314. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2103-L2111` → after: `L2036-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2036-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2036-L2040) · [Before (L2103-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2103-L2111)

```diff
- .FortsMarkers .FortsMarker.AtEdge:after {
-   border-bottom: .5rem solid transparent;
-   border-left: .625rem solid #12202e;
-   border-top: .5rem solid transparent;
-   content: "";
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%) rotate(var(--edgeDeg, 0deg)) translateX(1.75rem)
+ .SecretSantaIntroSteps .SecretSantaIntroLine {
+   color: #fff;
+   font-size: max(1.6rem, 15px);
+   font-weight: 800;
+   line-height: 1.25
```

#### 315. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2114-L2116` → after: `L2043-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2043-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2043-L2046) · [Before (L2114-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2114-L2116)

```diff
- .FortsMarkers .FortsMarker.NearCentre {
-   opacity: .55;
-   scale: .8
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaIntroSteps .SecretSantaIntroLine {
+     font-size: 14px
+   }
```

#### 316. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2119-L2120` → after: `L2049-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2049-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2049-L2053) · [Before (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2119-L2120)

```diff
- .FortsMarkers .FortsMarker.NearCentre>span {
-   display: none
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps .SecretSantaIntroLine {
+     font-size: 15px;
+     grid-column: 1/-1
+   }
```

#### 317. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2123-L2124` → after: `L2056-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2056-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2056-L2066) · [Before (L2123-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2123-L2124)

```diff
- .FortsMarkers .FortsMarker.Kind-frozenFriend.InRange {
-   opacity: 0
+ .SecretSantaIntroSteps .SecretSantaIntroCoal {
+   align-items: center;
+   border-top: 1px solid hsla(0, 0%, 95%, .1);
+   color: #f2f2f2;
+   display: flex;
+   font-size: max(1.35rem, 13px);
+   font-weight: 800;
+   gap: .6rem;
+   line-height: 1.25;
+   margin-top: .2rem;
+   padding-top: .8rem
```

#### 318. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2127-L2139` → after: `L2069-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2069-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2069-L2072) · [Before (L2127-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2127-L2139)

```diff
- @media(max-width:760px) {
-   .FortsMarkers .FortsMarker>span {
-     font-size: 1rem
-   }
- 
-   .FortsMarkers .FortsThawBar {
-     font-size: 1rem;
-     top: calc(50% + 2.75rem)
-   }
- 
-   .FortsMarkers .FortsThawBar .FortsThawBarTrack {
-     height: 1rem;
-     width: 9rem
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaIntroSteps .SecretSantaIntroCoal {
+     margin-top: 0;
+     padding-top: .45rem
```

#### 319. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2142-L2143` → after: `L2076-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2076-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2076-L2078) · [Before (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2142-L2143)

```diff
-   .FortsMarkers .FortsMarker {
-     font-size: 1.125rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaIntroSteps .SecretSantaIntroCoal {
+     font-size: 13px
```

#### 320. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2146-L2149` → after: `L2082-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2082-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2082-L2083) · [Before (L2146-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2146-L2149)

```diff
-   .FortsMarkers .FortsMarker .FortsMarkerIcon {
-     height: 2.75rem;
-     width: 2.75rem
-   }
+ .SecretSantaIntroSteps .SecretSantaIntroCoal svg {
+   color: #ffb914
```

#### 321. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2251` → after: `L2185-L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2185-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2185-L2187) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2251)

```diff
- .FortsFrozen {
+ .SecretSantaSnowTitle {
+   align-items: center;
+   display: none;
```

#### 322. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2254-L2255` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2193) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2254-L2255)

```diff
-   position: fixed;
-   z-index: 1
+   position: fixed
```

#### 323. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2258-L2263` → after: `L2196-L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2196-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2196-L2199) · [Before (L2258-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2258-L2263)

```diff
- .FortsFrozen .FortsFrost {
-   animation: FortsFadeIn .25s ease-out;
-   background: radial-gradient(ellipse at center, transparent 45%, rgba(201, 236, 255, .55) 75%, rgba(234, 248, 255, .92) 100%), repeating-conic-gradient(from 10deg at 50% 50%, hsla(0, 0%, 100%, .06) 0deg 4deg, transparent 4deg 13deg);
-   box-shadow: inset 0 0 6rem hsla(0, 0%, 100%, .75);
-   inset: 0;
-   position: absolute
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaSnowTitle {
+     padding-bottom: 0
+   }
```

#### 324. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2266-L2269` → after: `L2202-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2202-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2202-L2207) · [Before (L2266-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2266-L2269)

```diff
- .FortsFrozen .FortsFrozenCard {
-   background: linear-gradient(180deg, #3a82bd, #1b456e);
-   border: 3px solid #ffcc4d;
-   box-shadow: 0 0 0 2px #12202e, 0 .3125rem 0 2px #12202e, inset 0 .1875rem 0 hsla(0, 0%, 100%, .22), inset 0 -.25rem 0 rgba(18, 32, 46, .3);
+ .SecretSantaSnowTitle .SecretSantaSnowTitleCard {
+   align-items: stretch;
+   background: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
```

#### 325. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2331-L2361` → after: `L2211-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2211-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2211-L2214) · [Before (L2331-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2331-L2361)

```diff
-   font-size: .8125rem;
-   font-weight: 900;
-   gap: .375rem;
-   justify-content: center;
-   letter-spacing: .06em;
-   text-shadow: -1px -1px 0 #12202e, -1px 0 0 #12202e, -1px 1px 0 #12202e, 0 -1px 0 #12202e, 0 0 0 #12202e, 0 1px 0 #12202e, 1px -1px 0 #12202e, 1px 0 0 #12202e, 1px 1px 0 #12202e;
-   text-transform: uppercase
- }
- 
- .FortsFrozen .FortsFrozenBy .svg-inline--fa,
- .FortsFrozen .FortsFrozenBy.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .FortsFrozen .FortsFrozenBy .svg-inline--fa path:only-of-type,
- .FortsFrozen .FortsFrozenBy.svg-inline--fa path:only-of-type {
- ... (15 more removed lines; see GitHub link above)
+   flex-direction: column;
+   max-width: min(92vw, 54rem);
+   padding: 1.4rem 2.4rem 1.2rem;
+   width: max-content
```

#### 326. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2364-L2369` → after: `L2217-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2217-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2217-L2221) · [Before (L2364-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2364-L2369)

```diff
- .FortsFrozen .FortsFrozenArrow .svg-inline--fa path:only-of-type,
- .FortsFrozen .FortsFrozenArrow.svg-inline--fa path:only-of-type {
-   stroke: #12202e;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaSnowTitle .SecretSantaSnowTitleCard {
+     max-width: min(86vw, 560px);
+     padding: .6rem 1.4rem .5rem
+   }
```

#### 327. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2372-L2376` → after: `L2224-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2224-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2224-L2229) · [Before (L2372-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2372-L2376)

```diff
- .FortsFrozen .FortsFrozenMeterRow {
-   align-items: center;
-   display: flex;
-   gap: .625rem;
-   margin: .375rem 0 .25rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaSnowTitle .SecretSantaSnowTitleCard {
+     max-width: calc(100vw - var(--notchRight)*2 - 124px);
+     padding-block: .9rem .7rem;
+     padding-inline: .8rem
+   }
```

#### 328. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2379-L2380` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2232) · [Before (L2379-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2379-L2380)

```diff
- .FortsFrozen .FortsFrozenSeconds {
-   font-feature-settings: "tnum";
+ .SecretSantaSnowTitle .SecretSantaSnowTitleName {
```

#### 329. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2382-L2383` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2234) · [Before (L2382-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2382-L2383)

```diff
-   font-size: 2rem;
-   font-variant-numeric: tabular-nums;
+   font-size: max(3.6rem, 30px);
```

#### 330. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2385-L2387` → after: `L2236-L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2236-L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2236-L2240) · [Before (L2385-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2385-L2387)

```diff
-   line-height: 1;
-   min-width: 2.5rem;
-   text-shadow: -2px -2px 0 #12202e, -2px -1px 0 #12202e, -2px 0 0 #12202e, -2px 1px 0 #12202e, -2px 2px 0 #12202e, -1px -2px 0 #12202e, -1px -1px 0 #12202e, -1px 0 0 #12202e, -1px 1px 0 #12202e, -1px 2px 0 #12202e, 0 -2px 0 #12202e, 0 -1px 0 #12202e, 0 0 0 #12202e, 0 1px 0 #12202 … [truncated]
+   line-height: 1.1;
+   margin-bottom: 1.1rem;
+   text-align: center;
+   text-shadow: -2px -2px 0 #0f0f0f, -2px -1px 0 #0f0f0f, -2px 0 0 #0f0f0f, -2px 1px 0 #0f0f0f, -2px 2px 0 #0f0f0f, -1px -2px 0 #0f0f0f, -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, -1px 2px 0 #0f0f0f, 0 -2px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0 … [truncated]
+   white-space: nowrap
```

#### 331. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2390-L2391` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2243-L2244) · [Before (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2390-L2391)

```diff
- .FortsFrozen .FortsFrozenSeconds .svg-inline--fa,
- .FortsFrozen .FortsFrozenSeconds.svg-inline--fa {
+ .SecretSantaSnowTitle .SecretSantaSnowTitleName .svg-inline--fa,
+ .SecretSantaSnowTitle .SecretSantaSnowTitleName.svg-inline--fa {
```

#### 332. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2395-L2397` → after: `L2248-L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2248-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2248-L2250) · [Before (L2395-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2395-L2397)

```diff
- .FortsFrozen .FortsFrozenSeconds .svg-inline--fa path:only-of-type,
- .FortsFrozen .FortsFrozenSeconds.svg-inline--fa path:only-of-type {
-   stroke: #12202e;
+ .SecretSantaSnowTitle .SecretSantaSnowTitleName .svg-inline--fa path:only-of-type,
+ .SecretSantaSnowTitle .SecretSantaSnowTitleName.svg-inline--fa path:only-of-type {
+   stroke: #0f0f0f;
```

#### 333. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2403-L2459` → after: `L2256-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2256-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2256-L2259) · [Before (L2403-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2403-L2459)

```diff
- .FortsFrozen .FortsFrozenMeter {
-   background: rgba(18, 32, 46, .4);
-   border: 3px solid #12202e;
-   flex: 1 1;
-   height: 1rem;
-   overflow: hidden
- }
- 
- .FortsFrozen .FortsFrozenMeter i {
-   animation: FortsDrain linear forwards;
-   background: linear-gradient(90deg, #fff, #8fe3ff);
-   display: block;
-   height: 100%
- }
- 
- .FortsFrozen .FortsFrozenHint {
- ... (41 more removed lines; see GitHub link above)
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaSnowTitle .SecretSantaSnowTitleName {
+     font-size: 24px;
+     margin-bottom: .5rem
```

#### 334. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2463-L2516` → after: `L2263-L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2263-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2263-L2267) · [Before (L2463-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2463-L2516)

```diff
- .FortsSplats {
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: fixed;
-   z-index: 1
- }
- 
- .FortsSplat {
-   --splatColour: #fff;
-   --splatReach: 1.75rem;
-   height: 0;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 0
- ... (38 more removed lines; see GitHub link above)
+ @media(orientation:portrait)and (max-width:600px) {
+   .SecretSantaSnowTitle .SecretSantaSnowTitleName {
+     font-size: 24px;
+     margin-bottom: .7rem
+   }
```

#### 335. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2519-L2534` → after: `L2270-L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2270-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2270-L2272) · [Before (L2519-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2519-L2534)

```diff
- .FortsSplat b {
-   animation: FortsSplatLabel .8s ease-out forwards;
-   background: #8fe3ff;
-   border: 2px solid #12202e;
-   bottom: 3.5rem;
-   color: #12202e;
-   font-size: .8125rem;
-   font-weight: 900;
-   left: 0;
-   letter-spacing: .06em;
-   padding: .0625rem .375rem;
-   position: absolute;
-   text-shadow: none;
-   text-transform: uppercase;
-   translate: -50% 0;
-   white-space: nowrap
+ .SecretSantaSnowTitle .SecretSantaSnowTitleIcon {
+   color: #fc6464;
+   margin-right: .35em
```

#### 336. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2537-L2551` → after: `L2275-L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2275-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2275-L2284) · [Before (L2537-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2537-L2551)

```diff
- @keyframes FortsSplatRay {
-   0% {
-     opacity: 1;
-     transform: translateY(-.25rem) scaleY(.3)
-   }
- 
-   55% {
-     opacity: 1;
-     transform: translateY(-1rem) scaleY(1)
-   }
- 
-   to {
-     opacity: 0;
-     transform: translateY(-1.75rem) scaleY(.4)
-   }
+ .SecretSantaSnowTitle .SecretSantaSnowTitleClose {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: max(1.15rem, 12px);
+   font-weight: 800;
+   gap: .45em;
+   justify-content: center;
+   margin-top: .9rem;
+   visibility: hidden
```

#### 337. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2554-L2562` → after: `L2287-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2287-L2289) · [Before (L2554-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2554-L2562)

```diff
- @keyframes FortsSplatPuff {
-   0% {
-     opacity: 1;
-     scale: .3
-   }
- 
-   to {
-     opacity: 0;
-     scale: 1.4
+ @media(orientation:landscape)and (max-height:500px) {
+   .SecretSantaSnowTitle .SecretSantaSnowTitleClose {
+     margin-top: .35rem
```

#### 338. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L2566-L2584` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/294.css#L2293-L2294) · [Before (L2566-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/294.css#L2566-L2584)

```diff
- @keyframes FortsSplatLabel {
-   0% {
-     opacity: 0;
-     scale: .6
-   }
- 
-   20% {
-     opacity: 1;
-     scale: 1.1
-   }
- 
-   75% {
-     opacity: 1
-   }
- 
-   to {
- ... (3 more removed lines; see GitHub link above)
+ .SecretSantaSnowTitle.Closable .SecretSantaSnowTitleClose {
+   visibility: visible
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/729.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/css/729.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-00bf99d2be58b89c0750666894cad94a4679b61485ef2fc69bf7d8702d1e599c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/729.css` (Changed code · before: `L1-L187` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-00bf99d2be58b89c0750666894cad94a4679b61485ef2fc69bf7d8702d1e599cR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-00bf99d2be58b89c0750666894cad94a4679b61485ef2fc69bf7d8702d1e599c) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/729.css#L1-L2) · [Before (L1-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/729.css#L1-L187)

```diff
- .HyperRankWelcome {
-   animation-delay: .5s;
-   background: radial-gradient(circle at 78% 42%, #2e80ee, transparent 50%), linear-gradient(135deg, #1a1f2e, #222a9f 58%, #2671d7);
-   height: 100vh;
-   height: 100dvh;
-   overflow-y: auto;
-   width: 100vw
- }
- 
- .HyperRankWelcome .HyperRankWelcomeBody {
-   align-items: center;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   justify-content: center;
- ... (171 more removed lines; see GitHub link above)
+ .WorldCodeAiExternalLink {
+   text-decoration: underline;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/730.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/css/730.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9)

#### 1. `bundles/preprod.bloxd.io/chunks/css/730.css` (Changed code · before: `L1` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/730.css#L1-L2) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/730.css#L1)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+ .CustomTexturePackDownloaderLogoLoaderContainer {
+   align-items: center;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/730.css` (Changed code · before: `L84-L85` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/730.css#L7-L8) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/730.css#L84-L85)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
-   font-size: 3rem
+ .CustomTexturePackDownloaderLogoLoaderContainer .LogoLoader {
+   font-size: 10rem
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/730.css` (Changed code · before: `L88-L93` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/730.css#L11-L13) · [Before (L88-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/730.css#L88-L93)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyTitleContainer {
-   align-items: center;
-   display: flex;
-   flex: none;
-   margin-right: 5rem;
-   padding-bottom: 1.5rem
+ .CustomTexturePackDownloaderSubtitleText .CustomTexturePackDownloaderWarningText {
+   color: #fcd373;
+   padding-top: 1rem
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/730.css` (Changed code · before: `L96-L99` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8142836e8806cd7d0c4e36d13d7d2583fe481e9d22105bd65c2b489df93e7ea9) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/730.css#L16-L18) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/730.css#L96-L99)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyTitleContainer .CreateCustomLobbyTitle {
-   font-size: 3rem;
-   font-weight: 700;
-   text-align: left
+ .CustomTexturePackDownloaderSubtitleText .CustomTexturePackDownloaderSecondaryText {
+   color: #a4a4a4;
+   padding-top: 1rem
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/96.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/css/96.css` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7)

#### 1. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L279)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L500` → after: `L509-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L509-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L509-L513) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L500)

```diff
- .AccountSettings.AccountSettingsLocked>:not(.AccountSettingsInGameWarning) {
+ .AccountSettings .AccountSettingsLockable {
+   display: contents
+ }
+ 
+ .AccountSettings .AccountSettingsLockable.AccountSettingsLocked>* {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L850` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L790) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L850)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L1382` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L1348) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L1382)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2704` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2676) · [Before (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2704)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopCategoryDescription {
+ .ShopBody .ShopCategoryDescription {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2713` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2685) · [Before (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2713)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems {
+ .ShopBody .ShopItems {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2725` → after: `L2697-L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2697-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2697-L2704) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2725)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem {
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems {
+     box-sizing: border-box;
+     grid-template-columns: minmax(0, 1fr)
+   }
+ }
+ 
+ .ShopBody .ShopItems .ShopItem {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2738` → after: `L2717-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2717-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2717-L2723) · [Before (L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2738)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:first-child {
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem {
+     flex-wrap: wrap
+   }
+ }
+ 
+ .ShopBody .ShopItems .ShopItem:first-child {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2742` → after: `L2727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2727) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2742)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(2) {
+ .ShopBody .ShopItems .ShopItem:nth-child(2) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2746` → after: `L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2731) · [Before (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2746)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(3) {
+ .ShopBody .ShopItems .ShopItem:nth-child(3) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2750` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2735) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2750)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(4) {
+ .ShopBody .ShopItems .ShopItem:nth-child(4) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2754` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2739) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2754)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(5) {
+ .ShopBody .ShopItems .ShopItem:nth-child(5) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2758` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2743) · [Before (L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2758)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(6) {
+ .ShopBody .ShopItems .ShopItem:nth-child(6) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2762` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2747) · [Before (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2762)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(7) {
+ .ShopBody .ShopItems .ShopItem:nth-child(7) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2766` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2751) · [Before (L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2766)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(8) {
+ .ShopBody .ShopItems .ShopItem:nth-child(8) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2770` → after: `L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2755) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2770)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(9) {
+ .ShopBody .ShopItems .ShopItem:nth-child(9) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2774` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2759) · [Before (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2774)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem:nth-child(10) {
+ .ShopBody .ShopItems .ShopItem:nth-child(10) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2778` → after: `L2763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2763) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2778)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInput {
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInput {
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2783` → after: `L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2768) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2783)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInputCanBuy {
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputCanBuy {
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2789` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2774) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2789)

```diff
-   .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInputCanBuy:hover {
+   .ShopBody .ShopItems .ShopItem.ShopItemNoInputCanBuy:hover {
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2794` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2779) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2794)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInputCanBuy.pad-focused {
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputCanBuy.pad-focused {
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2799` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2784) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2799)

```diff
-   .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInputCanBuy:active {
+   .ShopBody .ShopItems .ShopItem.ShopItemNoInputCanBuy:active {
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2804` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2789) · [Before (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2804)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInputSelected {
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputSelected {
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2809` → after: `L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2794) · [Before (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2809)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemNoInputSelected .ShopItemNoInputCost .BuyItemCostAndIcon {
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputSelected .ShopItemNoInputCost .BuyItemCostAndIcon {
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2813` → after: `L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2798) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2813)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem.ShopItemEnchant {
+ .ShopBody .ShopItems .ShopItem.ShopItemEnchant {
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2817` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2802) · [Before (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2817)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .BuyItemCostAndIcon {
+ .ShopBody .ShopItems .ShopItem .BuyItemCostAndIcon {
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2825` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2810) · [Before (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2825)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .BuyItemCostAndIcon .BuyItemIcon {
+ .ShopBody .ShopItems .ShopItem .BuyItemCostAndIcon .BuyItemIcon {
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2833` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2818) · [Before (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2833)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemLeft {
+ .ShopBody .ShopItems .ShopItem .ShopItemLeft {
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2842` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2827) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2842)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight {
+ .ShopBody .ShopItems .ShopItem .ShopItemRight {
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2848` → after: `L2833-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2833-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2833-L2841) · [Before (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2848)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemHeader {
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem .ShopItemRight {
+     flex: 1 1 8rem;
+     min-width: 0;
+     overflow-wrap: anywhere
+   }
+ }
+ 
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemHeader {
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2857` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2850) · [Before (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2857)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemHeader .ShopItemHeaderTitle {
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemHeader .ShopItemHeaderTitle {
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2861` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2854) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2861)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemHeader .ShopItemHeaderDescription {
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemHeader .ShopItemHeaderDescription {
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2866` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2859) · [Before (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2866)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer {
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer {
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2874` → after: `L2867-L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2867-L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2867-L2873) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2874)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputText {
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput {
+     min-width: 0
+   }
+ }
+ 
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputText {
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2879` → after: `L2878-L2885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2878-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2878-L2885) · [Before (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2879)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputDropdown {
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputText {
+     box-sizing: border-box;
+     max-width: 100%
+   }
+ }
+ 
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputDropdown {
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2883` → after: `L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2889) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2883)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputColor {
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputColor {
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2888` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2894) · [Before (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2888)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ItemCostButton {
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ItemCostButton {
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2895` → after: `L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2901) · [Before (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2895)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemNoInputCost {
+ .ShopBody .ShopItems .ShopItem .ShopItemNoInputCost {
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2903` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2909) · [Before (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2903)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemNoInputCost .BuyItemCostAndIcon {
+ .ShopBody .ShopItems .ShopItem .ShopItemNoInputCost .BuyItemCostAndIcon {
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2909` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2915) · [Before (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2909)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemEnchantInfo {
+ .ShopBody .ShopItems .ShopItem .ShopItemEnchantInfo {
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2928` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2934) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2928)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemEnchantInfo .ShopItemEnchantInfoDescription {
+ .ShopBody .ShopItems .ShopItem .ShopItemEnchantInfo .ShopItemEnchantInfoDescription {
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L2934` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R2940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L2940) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L2934)

```diff
- .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItems .ShopItem .ShopItemEnchantInfo .ShopItemEnchantInfoDescription .TextFromServerIngameItem {
+ .ShopBody .ShopItems .ShopItem .ShopItemEnchantInfo .ShopItemEnchantInfoDescription .TextFromServerIngameItem {
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L3529` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L3592) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L3529)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L4057` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L4120) · [Before (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L4057)

```diff
- .SmpHyperLimit {
+ .SmpLink.SmpHyperLimit {
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L4066` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L4133) · [Before (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L4066)

```diff
-   .SmpHyperLimit:before {
+   .SmpLink.SmpHyperLimit:before {
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L4068` → after: `L4135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L4135) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L4068)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L4073` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L4140) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L4073)

```diff
- .SmpHyperLimit .HyperRankLogo {
+ .SmpLink.SmpHyperLimit .HyperRankLogo {
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L5809` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L5906) · [Before (L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L5809)

```diff
-     inset: min(0px, (100% - 44px)/2) max(1.5rem/-2, min(0px, (100% - 44px)/2));
+     inset: min(0px, (100% - 44px)/2) max(1.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L6324` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R6421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L6421) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L6324)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L6744` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L6841) · [Before (L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L6744)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L6831` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L6928) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L6831)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7590-L7591` → after: `L7618-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7618-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7618-L7620) · [Before (L7590-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7590-L7591)

```diff
-   grid-gap: .6rem .8rem;
-   background-color: #463bd9;
+   grid-gap: .7rem .8rem;
+   align-items: center;
+   background: radial-gradient(circle at 78% 42%, #2e80ee, transparent 50%), linear-gradient(135deg, #1a1f2e, #222a9f 58%, #2671d7);
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7593` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7622) · [Before (L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7593)

```diff
-   gap: .6rem .8rem;
+   gap: .7rem .8rem;
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7595-L7596` → after: `L7624-L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7624-L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7624-L7625) · [Before (L7595-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7595-L7596)

```diff
-   grid-template-areas: "icon text rewards" "facts facts facts";
-   grid-template-columns: auto minmax(0, 1fr) auto
+   grid-template-areas: "icon text" "rewards rewards" "facts facts";
+   grid-template-columns: auto minmax(0, 1fr)
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7607-L7612` → after: `L7636-L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7636-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7636-L7641) · [Before (L7607-L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7607-L7612)

```diff
- .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassRewards {
-   align-items: flex-end;
-   display: flex;
-   flex-direction: column;
-   gap: .3rem;
-   grid-area: rewards
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-area: rewards;
+   grid-template-columns: repeat(var(--rewardColumns), minmax(0, 1fr))
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7615-L7618` → after: `L7644-L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7644-L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7644-L7645) · [Before (L7615-L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7615-L7618)

```diff
- .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassCount {
-   color: #85baff;
-   font-size: 1.2rem;
-   font-weight: 900
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile {
+   height: 8rem
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7621-L7623` → after: `L7648-L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7648-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7648-L7649) · [Before (L7621-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7621-L7623)

```diff
- .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured {
-   display: flex;
-   gap: .4rem
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardIcon {
+   font-size: 2.5rem
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7626-L7635` → after: `L7652-L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7652-L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7652-L7653) · [Before (L7626-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7626-L7635)

```diff
- .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassReward {
-   align-items: center;
-   background-color: #1a1f2e;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   display: flex;
-   font-size: 1.6rem;
-   height: 3.2rem;
-   justify-content: center;
-   width: 3.2rem
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardTileName {
+   height: 2.3rem
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7638` → after: `L7656-L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7656-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7656-L7657) · [Before (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7638)

```diff
- .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassReward .SeasonPassRewardIcon {
+ .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassMore {
+   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 95%, .1);
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7641-L7659` → after: `L7665-L7668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7665-L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7665-L7668) · [Before (L7641-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7641-L7659)

```diff
-   height: 100%;
-   justify-content: center;
-   width: 100%
- }
- 
- .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassReward .SeasonPassRewardIconPreview {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: 100%;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   object-fit: contain;
-   width: 100%
- }
- 
- ... (3 more removed lines; see GitHub link above)
+   font-size: 2.2rem;
+   font-weight: 900;
+   height: 8rem;
+   justify-content: center
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7681` → after: `L7690-L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7690-L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7690-L7691) · [Before (L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7681)

```diff
-   color: #3fd2f2
+   color: #3fd2f2;
+   flex: none
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7708-L7709` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7718) · [Before (L7708-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7708-L7709)

```diff
-   grid-template-areas: "icon text" "rewards rewards" "facts facts";
-   grid-template-columns: auto minmax(0, 1fr)
+   gap: .5rem
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7712-L7715` → after: `L7721-L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7721-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7721-L7736) · [Before (L7712-L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7712-L7715)

```diff
- .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassRewards {
-   align-items: center;
-   flex-direction: row;
-   justify-content: space-between
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured {
+   gap: .4rem
+ }
+ 
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile {
+   height: 6rem
+ }
+ 
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardIcon {
+   padding: .25rem
+ }
+ 
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassFeatured .SeasonPassRewardTile .SeasonPassRewardTileName {
+   font-size: .75rem;
+   height: 2rem;
+   padding: 0 .2rem .2rem
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7718-L7720` → after: `L7739-L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7739-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7739-L7741) · [Before (L7718-L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7718-L7720)

```diff
- .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassReward {
-   height: 3rem;
-   width: 3rem
+ .StorePortrait .HyperRankPerkTiles .HyperRankBattlePassPerk .HyperRankBattlePassMore {
+   font-size: 1.6rem;
+   height: 6rem
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7736` → after: `L7757-L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7757-L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7757-L7771) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7736)

```diff
- .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits ul {
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-gap: .6rem 1.2rem;
+   display: grid;
+   gap: .6rem 1.2rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
+ }
+ 
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup {
+   display: flex;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0
+ }
+ 
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup ul {
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7740` → after: `L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7775) · [Before (L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7740)

```diff
-   grid-template-columns: repeat(2, minmax(0, 1fr));
+   grid-template-columns: minmax(0, 1fr);
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7781` → after: `L7840-L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7840-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7840-L7841) · [Before (L7781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7781)

```diff
-   font-weight: 800
+   font-weight: 800;
+   white-space: normal
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L7825` → after: `L7885-L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L7885-L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L7885-L7886) · [Before (L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L7825)

```diff
- .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits ul {
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul,
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L8867-L8912` → after: `L8933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L8933) · [Before (L8867-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L8867-L8912)

```diff
- .DailyDropReveal .DailyDropRevealEquip .DailyDropRevealCustomise {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   color: #85baff;
-   cursor: pointer;
-   font: inherit;
-   font-size: 1.1rem;
-   font-weight: 800;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   position: relative;
-   text-align: inherit;
- ... (30 more removed lines; see GitHub link above)
+ .DailyDropReveal .DailyDropRevealEquip .DailyDropRevealCustomiseArrow {
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/96.css` (Changed code · before: `L10019` → after: `L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7R10040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-98bcf3b44a5d782fe3f8137f5fa2f13addea541d26ea43725d311d8b8a8946d7) · [After (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/96.css#L10040) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/96.css#L10019)

```diff
-   justify-content: center;
+   gap: .6rem;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L696` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L698) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L696)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L782` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L836-L837) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L782)

```diff
-   text-transform: inherit
+   text-transform: inherit;
+   transition: background-color .12s, border-color .12s
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L786-L787` → after: `L841-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L841-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L841-L853) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L786-L787)

```diff
-   .MapVoteStrip .MapVoteCard:hover {
-     background: rgba(57, 73, 128, .6)
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover {
+     background: #394980;
+     border-color: #cfcfcf
+   }
+ 
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
+   }
+ 
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L791-L792` → after: `L857-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L857-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L857-L869) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L791-L792)

```diff
- .MapVoteStrip .MapVoteCard.pad-focused {
-   background: rgba(57, 73, 128, .6)
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused {
+   background: #394980;
+   border-color: #cfcfcf
+ }
+ 
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage img {
+   filter: brightness(1.12);
+   transform: scale(1.06)
+ }
+ 
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .MapVoteCardVoteLabel {
+   opacity: 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L796-L797` → after: `L873-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L873-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L873-L885) · [Before (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L796-L797)

```diff
-   .MapVoteStrip .MapVoteCard:active {
-     background: rgba(57, 73, 128, .6)
+   .MapVoteStrip .MapVoteCard:not(.Mine):active {
+     background: #394980;
+     border-color: #cfcfcf
+   }
+ 
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
+   }
+ 
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L802` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L890-L891) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L802)

```diff
-   border-color: #ffb914
+   border-color: #ffb914;
+   cursor: default
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L974` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L1089) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L974)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L1826-L1827` → after: `L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L1839) · [Before (L1826-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L1826-L1827)

```diff
-   color: #fff;
-   font-size: max(1rem, 12px);
+   font-size: 1em;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css` (Changed code · before: `L1830` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-49e4bf5ba6c89469f51e6fd2c3614215e6b2f3811a4b19760b4d52a3f27c82f0) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L1842-L1843) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-bedwars-bedwarsClient.css#L1830)

```diff
-   padding: .05rem .3rem;
+   margin-left: .75vmin;
+   padding: 0 .5vmin;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fb42f2d0c4857cfa5f89dadbfa7befe4fcf7c1b9dbf92935b0430a7dd5be8c35)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fb42f2d0c4857cfa5f89dadbfa7befe4fcf7c1b9dbf92935b0430a7dd5be8c35R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-fb42f2d0c4857cfa5f89dadbfa7befe4fcf7c1b9dbf92935b0430a7dd5be8c35) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css#L176)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (Changed code · before: `L1993-L2001` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L100-L113) · [Before (L1993-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L1993-L2001)

```diff
- .SecretSantaSnowTitle {
-   align-items: center;
-   display: none;
-   inset: 0;
-   justify-content: center;
-   opacity: 0;
-   padding-bottom: 4vh;
-   pointer-events: none;
-   position: fixed
+ .ControlsTutorialDiv {
+   background-color: rgba(48, 58, 89, .5);
+   border-radius: 0;
+   bottom: 5rem;
+   color: #fff;
+   display: flex;
+   flex-direction: row;
+   font-size: 3rem;
+   gap: 2rem;
+   left: 50%;
+   padding: 1rem;
+   position: absolute;
+   transform: translateX(-50%);
+   z-index: 7
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (Changed code · before: `L2004-L2091` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L116) · [Before (L2004-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2004-L2091)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .SecretSantaSnowTitle {
-     padding-bottom: 0
-   }
- }
- 
- .SecretSantaSnowTitle .SecretSantaSnowTitleCard {
-   align-items: stretch;
-   background: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   flex-direction: column;
- ... (72 more removed lines; see GitHub link above)
+ .ControlsTutorialDiv.Covered {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (Changed code · before: `L2095-L2097` → after: `L120-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03) · [After (L120-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L120-L150) · [Before (L2095-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2095-L2097)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .SecretSantaSnowTitle .SecretSantaSnowTitleClose {
-     margin-top: .35rem
+ .ControlsTutorialDiv .KeyHeader {
+   margin-bottom: 1rem;
+   text-align: center
+ }
+ 
+ .ControlsTutorialDiv .WasdKeysTopRow {
+   margin: auto
+ }
+ 
+ .ControlsTutorialDiv .WasdKeysBottomRow {
+   display: flex;
+   flex-direction: row;
+   gap: .5rem
+ }
+ 
+ .ControlsTutorialDiv .KeyControlDiv {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (410 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L4)

```diff
-     6104: (FF, jF, pF) => {
+     6279: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L7)

```diff
-         f: () => yF
+         g: () => nV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L9)

```diff
-       var HF = pF(1233),
+       var tV = PV(1250),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L11-L17) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L11-L17)

```diff
-         vF = pF(51),
-         WF = pF(1314),
-         tF = pF(6110),
-         KF = pF(2200),
-         zF = pF(3549),
-         CF = pF(6115),
-         qF = pF(1429);
+         fV = PV(70),
+         IV = PV(1338),
+         SV = PV(6285),
+         gV = PV(2271),
+         jV = PV(3727),
+         ZV = PV(6290),
+         cV = PV(1452);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L35)

```diff
-             "--word-delay": `${jF.delayMs}ms`
+             "--word-delay": `${XV.delayMs}ms`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L38)

```diff
-             text: "icon" === jF.kind ? `[[${jF.icon}]]` : jF.text
+             text: "icon" === XV.kind ? `[[${XV.icon}]]` : XV.text
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L49)

```diff
-         } = (0, WF.C)(), HF = (0, vF.useMemo)((() => (0, CF.e)((0, CF.h)(jF).plan.pieces)), [jF, pF.code]);
+         } = (0, IV.F)(), tV = (0, fV.useMemo)((() => (0, ZV.e)((0, ZV.f)(XV).plan.pieces)), [XV, PV.code]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L54)

```diff
-           children: [jF.speakerName && (0, qF.jsx)(KF.d, {
+           children: [XV.speakerName && (0, cV.jsx)(gV.b, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L69)

```diff
-         const FF = (0, zF.h)("dialogue");
+         const VV = (0, jV.k)("dialogue");
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L82)

```diff
-     5992: (FF, jF, pF) => {
+     6131: (VV, XV, PV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L86-L87` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L86-L87) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L86-L87)

```diff
-         var HF = pF(51),
-           oF = pF(1233),
+         var tV = PV(70),
+           pV = PV(1250),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L89-L97` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L89-L97) · [Before (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L89-L97)

```diff
-           WF = pF(1739),
-           tF = pF(1742),
-           KF = pF(20),
-           zF = pF(68),
-           CF = pF(5996),
-           qF = pF(6004),
-           gF = pF(6012),
-           iF = pF(5460),
-           lF = pF(1429);
+           IV = PV(1801),
+           SV = PV(1807),
+           gV = PV(24),
+           jV = PV(87),
+           ZV = PV(6137),
+           cV = PV(6148),
+           bV = PV(6151),
+           kV = PV(5601),
+           LV = PV(1452);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L107)

```diff
-           const WF = `${sF}/${jF}.png`;
+           const IV = `${TV}/${XV}.png`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L115-L116` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L115-L116) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L115-L116)

```diff
-                 maskImage: `url("${WF}")`,
-                 WebkitMaskImage: `url("${WF}")`
+                 maskImage: `url("${IV}")`,
+                 WebkitMaskImage: `url("${IV}")`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L144)

```diff
-             (0, iF.d)(FF).then((() => {
+             (0, kV.e)(VV).then((() => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L171)

```diff
-             "aria-label": pF ? void 0 : `Copy ${jF}`,
+             "aria-label": PV ? void 0 : `Copy ${XV}`,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L182)

```diff
-         CF.e.registerLanguage("javascript", qF.e), CF.e.registerLanguage("typescript", gF.d);
+         ZV.c.registerLanguage("javascript", cV.e), ZV.c.registerLanguage("typescript", bV.c);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L203)

```diff
-               return pF ? CF.e.highlight(FF, {
+               return PV ? ZV.c.highlight(VV, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L241)

```diff
-               }), zF ? "Show less" : `Show all ${tF} lines`]
+               }), jV ? "Show less" : `Show all ${SV} lines`]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L245-L246` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L245-L246) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L245-L246)

```diff
-         var YF = pF(6033);
-         var XF = pF(6014);
+         var EV = PV(6178);
+         var OV = PV(6158);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L305)

```diff
-               setterSnippet: (FF, jF) => `api.setClientOption(playerId, "${FF}", ${jF})`
+               setterSnippet: (VV, XV) => `api.setClientOption(playerId, "${VV}", ${XV})`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L311)

```diff
-               setterSnippet: (FF, jF) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${FF}", ${jF})`
+               setterSnippet: (VV, XV) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${VV}", ${XV})`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L317)

```diff
-               setterSnippet: (FF, jF) => `api.setMobSetting(mobId, "${FF}", ${jF})`
+               setterSnippet: (VV, XV) => `api.setMobSetting(mobId, "${VV}", ${XV})`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L323)

```diff
-               setterSnippet: (FF, jF) => `api.setVehicleSetting(vehicleId, "${FF}", ${jF})`
+               setterSnippet: (VV, XV) => `api.setVehicleSetting(vehicleId, "${VV}", ${XV})`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L428` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L428) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L428)

```diff
-           }, ...XF.d.flatMap((FF => {
+           }, ...OV.e.flatMap((VV => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L440)

```diff
-               if (-1 === jF || -1 === pF || -1 === HF) throw new Error(`Getting started has no "${aF}" section with a code block`);
+               if (-1 === XV || -1 === PV || -1 === tV) throw new Error(`Getting started has no "${uV}" section with a code block`);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L444)

```diff
-                   return `## ${jF}\n\n\`\`\`ts\n${pF}\n\`\`\`\n`
+                   return `## ${XV}\n\n\`\`\`ts\n${PV}\n\`\`\`\n`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L449)

```diff
-                 markdown: `${FF.markdown.slice(0,jF)}${WF}`
+                 markdown: `${VV.markdown.slice(0,XV)}${IV}`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L457)

```diff
-                 markdown: `# Types\n\n${oF}\n\n${vF.join("\n")}`
+                 markdown: `# Types\n\n${pV}\n\n${fV.join("\n")}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L475)

```diff
-                   const KF = null !== (vF = TF[pF]) && void 0 !== vF ? vF : {
+                   const gV = null !== (fV = dV[PV]) && void 0 !== fV ? fV : {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L477)

```diff
-                     summary: `How to use ${pF.toLowerCase()} in World Code.`
+                     summary: `How to use ${PV.toLowerCase()} in World Code.`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L480-L481` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L480-L481) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L480-L481)

```diff
-                     id: `${FF.id}${pF.split(/[^A-Za-z0-9]+/).map((FF=>FF.charAt(0).toUpperCase()+FF.slice(1))).join("")}`,
-                     slug: `${FF.slug}-${LF(pF)}`,
+                     id: `${VV.id}${PV.split(/[^A-Za-z0-9]+/).map((VV=>VV.charAt(0).toUpperCase()+VV.slice(1))).join("")}`,
+                     slug: `${VV.slug}-${aV(PV)}`,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L484-L485` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L484-L485) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L484-L485)

```diff
-                     sourceAnchor: (0, YF.q)(pF),
-                     markdown: `# ${pF}\n\n${xF(tF)}`,
+                     sourceAnchor: (0, EV.p)(PV),
+                     markdown: `# ${PV}\n\n${iV(SV)}`,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L529)

```diff
-           return jF || (jF = (0, YF.t)(FF.markdown, "changelog" === FF.layout ? 3 : 2), nF.set(FF.id, jF)), jF
+           return XV || (XV = (0, EV.x)(VV.markdown, "changelog" === VV.layout ? 3 : 2), QV.set(VV.id, XV)), XV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L539-L540` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L539-L540) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L539-L540)

```diff
-           const oF = pF.length > 0 ? (0, YF.q)(pF.join("-")) : "";
-           for (const WF of null !== (vF = HF.childPageIds) && void 0 !== vF ? vF : []) {
+           const pV = PV.length > 0 ? (0, EV.p)(PV.join("-")) : "";
+           for (const IV of null !== (fV = tV.childPageIds) && void 0 !== fV ? fV : []) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L574-L575` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L574-L575) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L574-L575)

```diff
-           const HF = jF.slug ? `${FF}/${jF.slug}` : FF;
-           return pF ? `${HF}#${pF}` : HF
+           const tV = XV.slug ? `${VV}/${XV.slug}` : VV;
+           return PV ? `${tV}#${PV}` : tV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L577)

```diff
-         var SF = pF(6037);
+         var NV = PV(6187);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L609)

```diff
-           let oF = kF(pF.slice(0, null !== (jF = HF[0]) && void 0 !== jF ? jF : pF.length)).doc;
+           let pV = xV(PV.slice(0, null !== (XV = tV[0]) && void 0 !== XV ? XV : PV.length)).doc;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L612)

```diff
-             const WF = kF(pF.slice(FF, null !== (vF = HF[jF + 1]) && void 0 !== vF ? vF : pF.length)),
+             const IV = xV(PV.slice(VV, null !== (fV = tV[XV + 1]) && void 0 !== fV ? fV : PV.length)),
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L625)

```diff
-           return pF ? null !== (jF = pF[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== jF ? jF : [] : null
+           return PV ? null !== (XV = PV[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== XV ? XV : [] : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L636)

```diff
-               pF && (jF.keys.push(pF[1].startsWith('"') ? pF[1] : `"${pF[1]}"`), jF.values.push(pF[2].trim()))
+               PV && (XV.keys.push(PV[1].startsWith('"') ? PV[1] : `"${PV[1]}"`), XV.values.push(PV[2].trim()))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L645)

```diff
-           return FF.length > uF ? `\n\t| ${FF.join("\n\t| ")}` : FF.join(" | ")
+           return VV.length > AV ? `\n\t| ${VV.join("\n\t| ")}` : VV.join(" | ")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L668)

```diff
-               return null !== (HF = null === (oF = jF.get(pF)) || void 0 === oF ? void 0 : oF.text) && void 0 !== HF ? HF : FF
+               return null !== (tV = null === (pV = XV.get(PV)) || void 0 === pV ? void 0 : pV.text) && void 0 !== tV ? tV : VV
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L723)

```diff
-                 FF ? (WF = FF[1].trim(), KF = "deprecation") : pF.startsWith("@") ? (KF = "otherTag", zF = !0) : "" === pF.trim() ? zF || (KF = "description", tF.push(pF)) : "deprecation" !== KF || /^[A-Z]/.test(pF.trim()) ? "otherTag" !== KF && (KF = "description", tF.push(pF))  … [truncated]
+                 VV ? (IV = VV[1].trim(), gV = "deprecation") : PV.startsWith("@") ? (gV = "otherTag", jV = !0) : "" === PV.trim() ? jV || (gV = "description", SV.push(PV)) : "deprecation" !== gV || /^[A-Z]/.test(PV.trim()) ? "otherTag" !== gV && (gV = "description", SV.push(PV))  … [truncated]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L738)

```diff
-               const jF = (0, YF.r)(BF(FF)).flatMap((FF => FF.blocks));
+               const XV = (0, EV.t)(oV(VV)).flatMap((VV => VV.blocks));
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L783)

```diff
-         var ij = pF(1424);
+         var kX = PV(1447);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L824)

```diff
-             if (FF) return (0, lF.jsx)(WF.d, {
+             if (VV) return (0, LV.jsx)(IV.c, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L856) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L856)

```diff
-           if (oF) return (0, lF.jsx)(WF.d, {
+           if (pV) return (0, LV.jsx)(IV.c, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L876)

```diff
-           for (const HF of jF.matchAll(YF.d)) {
+           for (const tV of XV.matchAll(EV.f)) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L983)

```diff
-               top: oF ? FF.bottom + Ij : Math.max(16, FF.top - Ij - jF)
+               top: pV ? VV.bottom + rX : Math.max(16, VV.top - rX - XV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L991)

```diff
-               "aria-describedby": qF ? RF : void 0,
+               "aria-describedby": cV ? sV : void 0,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1022)

```diff
-                 }), vF && (0, lF.jsxs)(WF.d, {
+                 }), fV && (0, LV.jsxs)(IV.c, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1033)

```diff
-                           const pF = [...document.querySelectorAll(ij.c)],
+                           const PV = [...document.querySelectorAll(kX.b)],
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1049)

```diff
-             }), null !== JF && void 0 !== JF ? JF : document.body)]
+             }), null !== eV && void 0 !== eV ? eV : document.body)]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1052-L1055` → after: `L1052-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1052-L1055) · [Before (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1052-L1055)

```diff
-         var Lj = pF(182),
-           xj = pF(6043),
-           fj = pF(6053),
-           aj = pF(6055);
+         var aX = PV(219),
+           iX = PV(6194),
+           zX = PV(6201),
+           uX = PV(6210);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1058-L1061` → after: `L1058-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1058-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1058-L1061) · [Before (L1058-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1058-L1061)

```diff
-             ZH: 30,
-             yH: .075,
-             JH: 5,
-             RH: !1,
+             wt: 30,
+             nt: .075,
+             et: 5,
+             st: !1,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1065` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1065) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1065)

```diff
-             DH: "fa-solid fa-computer-mouse",
+             Yt: "fa-solid fa-computer-mouse",
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1070)

```diff
-             bH: 3e3,
+             Ct: 3e3,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1075) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1075)

```diff
-             OH: !0,
+             lt: !0,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1078) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1078)

```diff
-             YH: !1
+             Et: !1
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1081-L1084` → after: `L1081-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1081-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1081-L1084) · [Before (L1081-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1081-L1084)

```diff
-             ZH: 30,
-             QH: .25,
-             mH: 3,
-             IH: .8,
+             wt: 30,
+             Ft: .25,
+             Kt: 3,
+             rt: .8,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1086-L1089` → after: `L1086-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1086-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1086-L1089) · [Before (L1086-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1086-L1089)

```diff
-             TH: 1.5,
-             xH: 8,
-             fH: 4,
-             RH: !1,
+             Wt: 1.5,
+             dt: 8,
+             zt: 4,
+             st: !1,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1097)

```diff
-             VH: .15,
+             vt: .15,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1106-L1109` → after: `L1106-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1106-L1109) · [Before (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1106-L1109)

```diff
-             dH: 5,
-             nH: 1200,
-             BH: .15,
-             AH: 3,
+             Bt: 5,
+             Qt: 1200,
+             ot: .15,
+             ht: 3,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1116-L1117` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1116-L1117) · [Before (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1116-L1117)

```diff
-         var Ej = pF(344),
-           dj = pF(2281);
+         var DX = PV(396),
+           BX = PV(2370);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1145` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1145) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1145)

```diff
-           return "string" === typeof FF ? "text" : "entityName" in FF || "translationKey" in FF ? "other" : (0, Ej.zb)(FF) ? "progressBar" : (0, Ej.vb)(FF) ? "keyBinding" : "icon" in FF ? "icon" : "str" in FF && "string" === typeof FF.str ? "text" : "other"
+           return "string" === typeof VV ? "text" : "entityName" in VV || "translationKey" in VV ? "other" : (0, DX.vb)(VV) ? "progressBar" : (0, DX.tb)(VV) ? "keyBinding" : "icon" in VV ? "icon" : "str" in VV && "string" === typeof VV.str ? "text" : "other"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1265` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1265) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1265)

```diff
-                 options: dj.n
+                 options: BX.p
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1292)

```diff
-             const KF = HF(null !== (vF = FF[WF]) && void 0 !== vF ? vF : {}, oF + 1);
+             const gV = tV(null !== (fV = VV[IV]) && void 0 !== fV ? fV : {}, pV + 1);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1315)

```diff
-               return `${Math.round(100*Number(wj(FF,["progress"])))}%`;
+               return `${Math.round(100*Number(RX(VV,["progress"])))}%`;
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1325)

```diff
-           if (Array.isArray(FF)) return `[${FF.map(Pj).join(", ")}]`;
+           if (Array.isArray(VV)) return `[${VV.map(HX).join(", ")}]`;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1329` → after: `L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1329) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1329)

```diff
-               return `${kj.test(jF)?jF:JSON.stringify(jF)}: ${Pj(pF)}`
+               return `${xX.test(XV)?XV:JSON.stringify(XV)}: ${HX(PV)}`
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1331` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1331) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1331)

```diff
-             return 0 === jF.length ? "{}" : `{ ${jF.join(", ")} }`
+             return 0 === XV.length ? "{}" : `{ ${XV.join(", ")} }`
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1338-L1339` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1338-L1339) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1338-L1339)

```diff
-             pF = `[${jF.join(", ")}]`;
-           return pF.length <= 60 ? pF : `[\n${jF.map((FF=>`    ${FF},`)).join("\n")}\n]`
+             PV = `[${XV.join(", ")}]`;
+           return PV.length <= 60 ? PV : `[\n${XV.map((VV=>`    ${VV},`)).join("\n")}\n]`
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1353)

```diff
-               const HF = null !== (pF = FF[oF + 1]) && void 0 !== pF ? pF : "";
+               const tV = null !== (PV = VV[pV + 1]) && void 0 !== PV ? PV : "";
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1358) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1358)

```diff
-               jF += null !== (HF = Fp[vF]) && void 0 !== HF ? HF : vF
+               XV += null !== (tV = VP[fV]) && void 0 !== tV ? tV : fV
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1361) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1361)

```diff
-           return `"${jF}"`
+           return `"${XV}"`
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1368)

```diff
-           return "ProgressBar" === jF.type ? "number" === typeof jF.progress : "StyledKeyBinding" === jF.type ? dj.n.includes(jF.action) : "string" === typeof jF.icon || "string" === typeof jF.str || "string" === typeof jF.entityName || "string" === typeof jF.translationKey
+           return "ProgressBar" === XV.type ? "number" === typeof XV.progress : "StyledKeyBinding" === XV.type ? BX.p.includes(XV.action) : "string" === typeof XV.icon || "string" === typeof XV.str || "string" === typeof XV.entityName || "string" === typeof XV.translationKey
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1417` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1417) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1417)

```diff
-             error: `Part ${pF+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
+             error: `Part ${PV+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1423)

```diff
-         const op = 1 / Lj.i.clientTicksPerSecond,
+         const pP = 1 / aX.e.clientTicksPerSecond,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1432) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1432)

```diff
-             progressBar: Vj.progressBar.DH,
+             progressBar: vX.progressBar.Yt,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1446` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1446) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1446)

```diff
-               return null !== (FF = null === (jF = gF.current) || void 0 === jF ? void 0 : jF.getState()) && void 0 !== FF ? FF : Wp
+               return null !== (VV = null === (XV = bV.current) || void 0 === XV ? void 0 : XV.getState()) && void 0 !== VV ? VV : IP
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1466` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1466) · [Before (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1466)

```diff
-             const vF = new aj.f[jF](Vj[jF], (FF => {
+             const fV = new uX.g[XV](vX[XV], (VV => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1504` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1504) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1504)

```diff
-               "aria-label": "playing" === pF ? `${jF} quick time event: click or press Space` : void 0,
+               "aria-label": "playing" === PV ? `${XV} quick time event: click or press Space` : void 0,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1527` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1527) · [Before (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1527)

```diff
-                   transform: `scale(${WF})`
+                   transform: `scale(${IV})`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1531` → after: `L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1531) · [Before (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1531)

```diff
-                   children: (0, lF.jsx)(xj.d, {
+                   children: (0, LV.jsx)(iX.c, {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1558` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1558) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1558)

```diff
-                     children: "ready" === pF ? `Try ${jF}` : "Play again"
+                     children: "ready" === PV ? `Try ${XV}` : "Play again"
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1578)

```diff
-           const WF = `h${Math.min(jF,6)}`;
+           const IV = `h${Math.min(XV,6)}`;
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1586-L1587` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1586-L1587) · [Before (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1586-L1587)

```diff
-                         href: `#${HF}`,
-                         "aria-label": `Link to ${pF.replace(/`/g,"")}`,children:"#"})]})}function Cp(FF){let{items:jF,ordered:pF}=FF;const HF=pF?"ol":"ul";return(0,lF.jsx)(HF,{className:"DocsList",children:jF.map(((FF,jF)=>(0,lF.jsxs)("li",{children:[(0,lF.jsx)(Oj,{text:FF.text}) … [truncated]
+                         href: `#${tV}`,
+                         "aria-label": `Link to ${PV.replace(/`/g,"")}`,children:"#"})]})}function ZP(VV){let{items:XV,ordered:PV}=VV;const tV=PV?"ol":"ul";return(0,LV.jsx)(tV,{className:"DocsList",children:XV.map(((VV,XV)=>(0,LV.jsxs)("li",{children:[(0,LV.jsx)(lX,{text:VV.text}) … [truncated]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1590` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1590) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1590)

```diff
-                         })\ s * ([ ^ `]+?)\s*\1$/);return jF?jF[2]:null}function bp(FF){return"paragraph"===FF.kind&&""===FF.text.trim()}function Op(FF){const jF={name:FF.heading.text,description:[],params:[],returns:null};let pF="description";for(const oF of FF.blocks)if(!bp(oF) … [truncated]
+                         })\ s * ([ ^ `]+?)\s*\1$/);return XV?XV[2]:null}function CP(VV){return"paragraph"===VV.kind&&""===VV.text.trim()}function lP(VV){const XV={name:VV.heading.text,description:[],params:[],returns:null};let PV="description";for(const pV of VV.blocks)if(!CP(pV) … [truncated]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1628` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1628) · [Before (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1628)

```diff
-                             return `${Tp[FF]}-${(0,YF.q)(jF)}`
+                             return `${dP[VV]}-${(0,EV.p)(XV)}`
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1637)

```diff
-                               for (const oF of (0, YF.r)(jF)) {
+                               for (const pV of (0, EV.t)(XV)) {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1646)

```diff
-                                       for (let FF = 2; pF.has(tF); FF++) tF = `${WF}-${FF}`;
+                                       for (let VV = 2; PV.has(SV); VV++) SV = `${IV}-${VV}`;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1650) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1650)

```diff
-                                         heading: null !== (HF = null === (vF = oF.heading) || void 0 === vF ? void 0 : vF.text) && void 0 !== HF ? HF : ""
+                                         heading: null !== (tV = null === (fV = pV.heading) || void 0 === fV ? void 0 : fV.text) && void 0 !== tV ? tV : ""
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1672-L1673` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1672-L1673) · [Before (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1672-L1673)

```diff
-                           var Ep = pF(3106),
-                             dp = pF(3120);
+                           var DP = PV(3320),
+                             BP = PV(3333);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1676)

```diff
-                             return Object.hasOwn(Ep.h, FF) ? Ep.h[FF] : null
+                             return Object.hasOwn(DP.f, VV) ? DP.f[VV] : null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1733` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1733) · [Before (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1733)

```diff
-                                 WF = null !== (pF = FF.maxColor) && void 0 !== pF ? pF : vF,
+                                 IV = null !== (PV = VV.maxColor) && void 0 !== PV ? PV : fV,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1735) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1735)

```diff
-                                 KF = [Up(vF[0], WF[0], tF) / 255, Up(vF[1], WF[1], tF) / 255, Up(vF[2], WF[2], tF) / 255, Up(null !== (HF = vF[3]) && void 0 !== HF ? HF : 1, null !== (oF = WF[3]) && void 0 !== oF ? oF : 1, tF)];
+                                 gV = [qP(fV[0], IV[0], SV) / 255, qP(fV[1], IV[1], SV) / 255, qP(fV[2], IV[2], SV) / 255, qP(null !== (tV = fV[3]) && void 0 !== tV ? tV : 1, null !== (pV = IV[3]) && void 0 !== pV ? pV : 1, SV)];
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1766` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1766) · [Before (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1766)

```diff
-                                 return HF(pF(oF), pF(oF + 1), vF > 0 ? (jF - FF[oF].at) / vF : 1)
+                                 return tV(PV(pV), PV(pV + 1), fV > 0 ? (XV - VV[pV].at) / fV : 1)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1781)

```diff
-                               FF.pos[vF] += FF.dir[vF] * HF, FF.dir[vF] += (null !== (oF = jF[vF]) && void 0 !== oF ? oF : 0) * pF
+                               VV.pos[fV] += VV.dir[fV] * tV, VV.dir[fV] += (null !== (pV = XV[fV]) && void 0 !== pV ? pV : 0) * PV
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1791` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1791) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1791)

```diff
-                             return `[${FF.map(kp).join(", ")}]`
+                             return `[${VV.map(yP).join(", ")}]`
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1795-L1796` → after: `L1795-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1795-L1796) · [Before (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1795-L1796)

```diff
-                             const pF = `${jF}    `;
-                             return `[\n${(ep(FF)?FF.map((FF=>{const jF=[`${pF}    timeFraction: ${kp(FF.timeFraction)},`,`${pF}    minColor: ${Pp(FF.minColor)},`];return FF.maxColor&&jF.push(`${pF}    maxColor: ${Pp(FF.maxColor)},`),`${pF}{\n${jF.join("\n")}\n${pF}},`})):FF.map(( … [truncated]
+                             const PV = `${XV}    `;
+                             return `[\n${(GP(VV)?VV.map((VV=>{const XV=[`${PV}    timeFraction: ${yP(VV.timeFraction)},`,`${PV}    minColor: ${xP(VV.minColor)},`];return VV.maxColor&&XV.push(`${PV}    maxColor: ${xP(VV.maxColor)},`),`${PV}{\n${XV.join("\n")}\n${PV}},`})):VV.map(( … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1803` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1803) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1803)

```diff
-                             }, `))).join("\n")}\n${jF}]`
+                             }, `))).join("\n")}\n${XV}]`
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1810` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1810) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1810)

```diff
-                             return `${jF?"song":"sound"}:${FF}`
+                             return `${XV?"song":"sound"}:${VV}`
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1872` → after: `L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1872) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1872)

```diff
-                             }), Promise.all([pF.e(267), pF.e(297)]).then((() => pF(42604))).then((pF => {
+                             }), Promise.all([PV.e(268), PV.e(300)]).then((() => PV(43135))).then((PV => {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1887` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1887) · [Before (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1887)

```diff
-                                   }) : (tH = null !== (jF = null === (pF = oH.track) || void 0 === pF ? void 0 : pF.duration) && void 0 !== jF ? jF : 0, CH({
+                                   }) : (It = null !== (XV = null === (PV = tt.track) || void 0 === PV ? void 0 : PV.duration) && void 0 !== XV ? XV : 0, jt({
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1893` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1893) · [Before (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1893)

```diff
-                               console.error(`Could not play docs sound ${FF}`, jF), oF === WH && zH({
+                               console.error(`Could not play docs sound ${VV}`, XV), pV === ft && gt({
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1904)

```diff
-                             if ("playing" === FF.status && vH) return tH = vH.LJ(), vH.pause(), void CH({
+                             if ("playing" === VV.status && pt) return It = pt.jU(), pt.pause(), void jt({
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1917) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1917)

```diff
-                             return vH && "playing" === (null === (FF = oH.track) || void 0 === FF ? void 0 : FF.status) ? vH.LJ() : tH
+                             return pt && "playing" === (null === (VV = tt.track) || void 0 === VV ? void 0 : VV.status) ? pt.jU() : It
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1939) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1939)

```diff
-                               return RH ??= Promise.all([pF.e(89), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(219), pF.e(38), pF.e(272)]).then((() => pF(42602))), RH.then((pF => {
+                               return et ??= Promise.all([PV.e(89), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(219), PV.e(38), PV.e(273)]).then((() => PV(43132))), et.then((PV => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1955` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1955) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1955)

```diff
-                                 return `${FF}-${jF}`
+                                 return `${VV}-${XV}`
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1958)

```diff
-                             return null === pF ? null : `${ap}/${pF}.webp`
+                             return null === PV ? null : `${uP}/${PV}.webp`
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1977)

```diff
-                             if ("icons" === jF) CF = null !== (qF = null === oF || void 0 === oF ? void 0 : oF.getIngameIconUrl(tF)) && void 0 !== qF ? qF : null;
+                             if ("icons" === XV) ZV = null !== (cV = null === pV || void 0 === pV ? void 0 : pV.getIngameIconUrl(SV)) && void 0 !== cV ? cV : null;
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1980-L1981` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1980-L1981) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1980-L1981)

```diff
-                               CF = null !== (gF = null === oF || void 0 === oF ? void 0 : oF.getParticleTextureUrl(null !== (iF = null === (sF = np(tF)) || void 0 === sF ? void 0 : sF.texture) && void 0 !== iF ? iF : tF)) && void 0 !== gF ? gF : null
-                             } else "skins" === jF && (CF = null !== WF && void 0 !== WF ? WF : bH.test(tF) ? `/textures/charSkins/previews/${tF}_preview.png` : null);
+                               ZV = null !== (bV = null === pV || void 0 === pV ? void 0 : pV.getParticleTextureUrl(null !== (kV = null === (TV = QP(SV)) || void 0 === TV ? void 0 : TV.texture) && void 0 !== kV ? kV : SV)) && void 0 !== bV ? bV : null
+                             } else "skins" === XV && (ZV = null !== IV && void 0 !== IV ? IV : Ut.test(SV) ? `/textures/charSkins/previews/${SV}_preview.png` : null);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1990)

```diff
-                               srcSet: CF === WF ? `${CF} 2x` : void 0,
+                               srcSet: ZV === IV ? `${ZV} 2x` : void 0,
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L1994) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L1994)

```diff
-                                 console.warn(`Docs gallery: could not load ${CF}`), zF(!0)
+                                 console.warn(`Docs gallery: could not load ${ZV}`), jV(!0)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2018` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2018) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2018)

```diff
-                               "aria-label": oF ? `Pause ${jF.name}` : `Play ${jF.name}`,
+                               "aria-label": pV ? `Pause ${XV.name}` : `Play ${XV.name}`,
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2055` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2055) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2055)

```diff
-                                 placeholder: `Filter ${pF.length} names\u2026`,
+                                 placeholder: `Filter ${PV.length} names\u2026`,
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2063` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2063) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2063)

```diff
-                                 className: vF()("DocsGalleryGrid", `Kind-${jF}`, {
+                                 className: fV()("DocsGalleryGrid", `Kind-${XV}`, {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2077) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2077)

```diff
-                                     title: `Play "${FF.name}" in the playground and copy its name`,
+                                     title: `Play "${VV.name}" in the playground and copy its name`,
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2106) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2106)

```diff
-                                     title: `Copy "${FF.name}"`,
+                                     title: `Copy "${VV.name}"`,
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2179` → after: `L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2179) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2179)

```diff
-                                 return (0, lF.jsxs)(WF.d, {
+                                 return (0, LV.jsxs)(IV.c, {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2213` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2213) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2213)

```diff
-                                   backgroundImage: `url("${jF.top}")`
+                                   backgroundImage: `url("${XV.top}")`
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2218` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2218) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2218)

```diff
-                                   backgroundImage: `url("${jF.left}")`
+                                   backgroundImage: `url("${XV.left}")`
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2223` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2223) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2223)

```diff
-                                   backgroundImage: `url("${jF.right}")`
+                                   backgroundImage: `url("${XV.right}")`
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2239` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2239) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2239)

```diff
-                                 console.warn(`Docs catalogue: could not load ${jF}`), oF(!0)
+                                 console.warn(`Docs catalogue: could not load ${XV}`), pV(!0)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2250` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2250) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2250)

```diff
-                               WF = (0, tF.q)(),
+                               IV = (0, SV.s)(),
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2258` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2258) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2258)

```diff
-                               const FF = (0, YF.o)(WF.hash),
+                               const VV = (0, EV.m)(IV.hash),
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2302)

```diff
-                                           title: `Show only ${jF} with ${FF.meaning} variants`,
+                                           title: `Show only ${XV} with ${VV.meaning} variants`,
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2325-L2326` → after: `L2325-L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2325-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2325-L2326) · [Before (L2325-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2325-L2326)

```diff
-                                 placeholder: `Search ${pF.entries.length} ${jF}\u2026`,
-                                 label: `Search ${jF}`,
+                                 placeholder: `Search ${PV.entries.length} ${XV}\u2026`,
+                                 label: `Search ${XV}`,
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2388-L2390` → after: `L2388-L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2388-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2388-L2390) · [Before (L2388-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2388-L2390)

```diff
-                           var aH = pF(6092),
-                             VH = pF(1811);
-                           const EH = .95 * aH.c;
+                           var ut = PV(6264),
+                             vt = PV(1900);
+                           const Dt = .95 * ut.b;
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2406` → after: `L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2406) · [Before (L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2406)

```diff
-                             const pF = `${"#".repeat(jF)} `,
+                             const PV = `${"#".repeat(XV)} `,
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2409` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2409) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2409)

```diff
-                             for (const vF of FF.split("\n")) dH(vF) ? oF = !oF : !oF && vF.startsWith(pF) && HF.push(vF.slice(pF.length).trim());
+                             for (const fV of VV.split("\n")) Bt(fV) ? pV = !pV : !pV && fV.startsWith(PV) && tV.push(fV.slice(PV.length).trim());
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2434` → after: `L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2434) · [Before (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2434)

```diff
-                                       const HF = null !== (pF = BH(FF, 2)[0]) && void 0 !== pF ? pF : "";
+                                       const tV = null !== (PV = ot(VV, 2)[0]) && void 0 !== PV ? PV : "";
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2448` → after: `L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2448) · [Before (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2448)

```diff
-                                         return vF = null !== (jF = pF.at(-1)) && void 0 !== jF ? jF : vF, {
+                                         return fV = null !== (XV = PV.at(-1)) && void 0 !== XV ? XV : fV, {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2457` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2457) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2457)

```diff
-                                   groups: pF.length > 1 ? pF : []
+                                   groups: PV.length > 1 ? PV : []
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2465` → after: `L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2465) · [Before (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2465)

```diff
-                                 const pF = (0, aH.v)(HF.slug, jF);
+                                 const PV = (0, ut.u)(tV.slug, XV);
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2467` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2467) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2467)

```diff
-                                   const FF = `${HF.id}#${(0,YF.q)(oF)}`;
+                                   const VV = `${tV.id}#${(0,EV.p)(pV)}`;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2478-L2479` → after: `L2478-L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2478-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2478-L2479) · [Before (L2478-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2478-L2479)

```diff
-                                   path: (0, aH.u)(jF.slug),
-                                   markdown: `# ${jF.title}\n\n${this.resolveLinks(jF,AH(jF))}\n`,
+                                   path: (0, ut.q)(XV.slug),
+                                   markdown: `# ${XV.title}\n\n${this.resolveLinks(XV,ht(XV))}\n`,
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2485` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2485) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2485)

```diff
-                               return `${this.origin}${FF}`
+                               return `${this.origin}${VV}`
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2495` → after: `L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2495) · [Before (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2495)

```diff
-                               }]).filter((FF => FF.markdown.length > aH.c))))
+                               }]).filter((VV => VV.markdown.length > ut.b))))
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2498-L2499` → after: `L2498-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2498-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2498-L2499) · [Before (L2498-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2498-L2499)

```diff
-                               const pF = jF && this.partPaths.get(`${FF.id}#${jF}`) || (0, aH.u)(FF.slug);
-                               return this.url(jF ? `${pF}#${jF}` : pF)
+                               const PV = XV && this.partPaths.get(`${VV.id}#${XV}`) || (0, ut.q)(VV.slug);
+                               return this.url(XV ? `${PV}#${XV}` : PV)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2504-L2505` → after: `L2504-L2505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2504-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2504-L2505) · [Before (L2504-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2504-L2505)

```diff
-                                 const oF = null !== (HF = UF(pF)) && void 0 !== HF ? HF : this.samePageTarget(FF, pF);
-                                 return oF ? `](${this.markdownUrl(oF.page,oF.anchor)})` : jF
+                                 const pV = null !== (tV = qV(PV)) && void 0 !== tV ? tV : this.samePageTarget(VV, PV);
+                                 return pV ? `](${this.markdownUrl(pV.page,pV.anchor)})` : XV
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2509` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2509) · [Before (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2509)

```diff
-                               const pF = (0, YF.q)(jF.slice(1));
+                               const PV = (0, EV.p)(XV.slice(1));
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2521` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2521) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2521)

```diff
-                                   return pF === HF ? pF : `${pF} to ${HF}`
+                                   return PV === tV ? PV : `${PV} to ${tV}`
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2524-L2525` → after: `L2524-L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2524-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2524-L2525) · [Before (L2524-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2524-L2525)

```diff
-                                 WF = oF ? `It covers ${oF}. ` : "",
-                                 tF = `Part ${pF+1} of ${HF} of [${FF.title}](${this.url((0,aH.u)(FF.slug))}). ${WF}[llms.txt](${this.url(aH.j)}) lists every part.`;
+                                 IV = pV ? `It covers ${pV}. ` : "",
+                                 SV = `Part ${PV+1} of ${tV} of [${VV.title}](${this.url((0,ut.q)(VV.slug))}). ${IV}[llms.txt](${this.url(ut.g)}) lists every part.`;
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2527` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2527) · [Before (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2527)

```diff
-                                 path: (0, aH.v)(FF.slug, pF),
+                                 path: (0, ut.u)(VV.slug, PV),
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2529` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2529) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2529)

```diff
-                                 markdown: `# ${FF.title}, part ${pF+1} of ${HF}\n\n${tF}\n\n${this.resolveLinks(FF,vF)}\n`
+                                 markdown: `# ${VV.title}, part ${PV+1} of ${tV}\n\n${SV}\n\n${this.resolveLinks(VV,fV)}\n`
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2533` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2533) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2533)

```diff
-                               const jF = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that … [truncated]
+                               const XV = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that … [truncated]
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2535)

```diff
-                                 jF.push("", `## ${pF.title}`, "");
+                                 XV.push("", `## ${PV.title}`, "");
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2542-L2544` → after: `L2542-L2544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2542-L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2542-L2544) · [Before (L2542-L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2542-L2544)

```diff
-                                     vF = `About ${eH(pF.markdown.length)} tokens${oF.length>0?`, in ${oF.length} parts:`:"."}`;
-                                   jF.push(`- [${HF.title}](${this.url(pF.path)}): ${HF.summary} ${vF}`), oF.forEach(((FF, pF) => {
-                                     jF.push(`  - [Part ${pF+1}${FF.label?`: ${FF.label}`:""}](${this.url(FF.path)})`)
+                                     fV = `About ${Gt(PV.markdown.length)} tokens${pV.length>0?`, in ${pV.length} parts:`:"."}`;
+                                   XV.push(`- [${tV.title}](${this.url(PV.path)}): ${tV.summary} ${fV}`), pV.forEach(((VV, PV) => {
+                                     XV.push(`  - [Part ${PV+1}${VV.label?`: ${VV.label}`:""}](${this.url(VV.path)})`)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2548` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2548) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2548)

```diff
-                               return jF.push("", "## Optional", "", `- [Every page in one file](${this.url(aH.g)}): About ${eH(FF.length)} tokens, for a model with a large context window.`, ""), jF.join("\n")
+                               return XV.push("", "## Optional", "", `- [Every page in one file](${this.url(ut.e)}): About ${Gt(VV.length)} tokens, for a model with a large context window.`, ""), XV.join("\n")
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2557-L2559` → after: `L2557-L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2557-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2557-L2559) · [Before (L2557-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2557-L2559)

```diff
-                                   [aH.n, jF],
-                                   [aH.j, jF],
-                                   [aH.g, FF]
+                                   [ut.l, XV],
+                                   [ut.g, XV],
+                                   [ut.e, VV]
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2570)

```diff
-                             return `${Math.max(1,Math.round(FF/4e3))}K`
+                             return `${Math.max(1,Math.round(VV/4e3))}K`
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2575)

```diff
-                             return GH ??= new UH(VF, VH.b), GH
+                             return Jt ??= new qt(vV, vt.d), Jt
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2577-L2578` → after: `L2577-L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2577-L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2577-L2578) · [Before (L2577-L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2577-L2578)

```diff
-                           var wH = pF(6101);
-                           const cH = [wH.i, wH.s];
+                           var Rt = PV(6271);
+                           const Mt = [Rt.d, Rt.k];
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2581` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2581) · [Before (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2581)

```diff
-                             return SH().getPage(FF.id).parts.length > 0 ? `Read ${aH.m}, then the parts of the Bloxd Code API's ${FF.title} page it lists, so I can ask questions about it.` : `Read ${VH.b}${(0,aH.u)(FF.slug)} so I can ask questions about it. ${wH.q}`
+                             return Nt().getPage(VV.id).parts.length > 0 ? `Read ${ut.h}, then the parts of the Bloxd Code API's ${VV.title} page it lists, so I can ask questions about it.` : `Read ${vt.d}${(0,ut.q)(VV.slug)} so I can ask questions about it. ${Rt.h}`
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2604` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2604) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2604)

```diff
-                                 href: (0, wH.e)(FF, uH(jF)),
+                                 href: (0, Rt.c)(VV, At(XV)),
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2617` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2617) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2617)

```diff
-                             return `#${[0,1,2].map((jF=>Math.round(Math.min(255,Math.max(0,FF[jF]))).toString(16).padStart(2,"0"))).join("")}`
+                             return `#${[0,1,2].map((XV=>Math.round(Math.min(255,Math.max(0,VV[XV]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2642)

```diff
-                                   children: vF === WF ? vF : `${vF}\u2013${WF}`
+                                   children: fV === IV ? fV : `${fV}\u2013${IV}`
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2652)

```diff
-                                   "aria-label": `Minimum ${jF.toLowerCase()}`,
+                                   "aria-label": `Minimum ${XV.toLowerCase()}`,
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2663` → after: `L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2663) · [Before (L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2663)

```diff
-                                   "aria-label": `Maximum ${jF.toLowerCase()}`,
+                                   "aria-label": `Maximum ${XV.toLowerCase()}`,
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2725` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2725) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2725)

```diff
-                                   "aria-label": `Colour ${jF+1}`,
+                                   "aria-label": `Colour ${XV+1}`,
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2751` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2751) · [Before (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2751)

```diff
-                                 const HF = null !== (pF = FF.maxColor) && void 0 !== pF ? pF : FF.minColor;
+                                 const tV = null !== (PV = VV.maxColor) && void 0 !== PV ? PV : VV.minColor;
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2760) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2760)

```diff
-                                       background: `linear-gradient(90deg, ${kH(FF.minColor)}, ${kH(HF)})`
+                                       background: `linear-gradient(90deg, ${xt(VV.minColor)}, ${xt(tV)})`
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2765)

```diff
-                                     "aria-label": `Minimum colour at ${Math.round(100*FF.timeFraction)}%`,
+                                     "aria-label": `Minimum colour at ${Math.round(100*VV.timeFraction)}%`,
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2775)

```diff
-                                     "aria-label": `Maximum colour at ${Math.round(100*FF.timeFraction)}%`,
+                                     "aria-label": `Maximum colour at ${Math.round(100*VV.timeFraction)}%`,
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2797` → after: `L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2797) · [Before (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2797)

```diff
-                                 tF = `${oF}|${vF}|${WF}`;
+                                 SV = `${pV}|${fV}|${IV}`;
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2804` → after: `L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2804) · [Before (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2804)

```diff
-                               return CF ? (CF.imageSmoothingEnabled = !1, CF.drawImage(FF, 0, 0, zF.width, zF.height), CF.globalCompositeOperation = "multiply", CF.fillStyle = `rgb(${oF/31*255}, ${vF/31*255}, ${WF/31*255})`, CF.fillRect(0, 0, zF.width, zF.height), CF.globalCompos … [truncated]
+                               return ZV ? (ZV.imageSmoothingEnabled = !1, ZV.drawImage(VV, 0, 0, jV.width, jV.height), ZV.globalCompositeOperation = "multiply", ZV.fillStyle = `rgb(${pV/31*255}, ${fV/31*255}, ${IV/31*255})`, ZV.fillRect(0, 0, jV.width, jV.height), ZV.globalCompos … [truncated]
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2842` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2842) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2842)

```diff
-                                 console.warn(`Particle preview: could not load the texture ${pF}`)
+                                 console.warn(`Particle preview: could not load the texture ${PV}`)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2968` → after: `L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2968) · [Before (L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2968)

```diff
-                                     jF.globalAlpha = FF.usesAlpha ? Math.min(1, Math.max(0, KF)) : 1, XF ? jF.drawImage(pF.get(XF, vF, WF, tF), oF.x - zF / 2, oF.y - zF / 2, zF, zF) : (jF.fillStyle = `rgb(${255*vF}, ${255*WF}, ${255*tF})`, jF.fillRect(oF.x - zF / 2, oF.y - zF / 2 … [truncated]
+                                     XV.globalAlpha = VV.usesAlpha ? Math.min(1, Math.max(0, gV)) : 1, OV ? XV.drawImage(PV.get(OV, fV, IV, SV), pV.x - jV / 2, pV.y - jV / 2, jV, jV) : (XV.fillStyle = `rgb(${255*fV}, ${255*IV}, ${255*SV})`, XV.fillRect(pV.x - jV / 2, pV.y - jV / 2 … [truncated]
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2995` → after: `L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L2995) · [Before (L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L2995)

```diff
-                               "aria-label": `Preview of a ${jF.texture} particle effect. Drag to turn the view.`
+                               "aria-label": `Preview of a ${XV.texture} particle effect. Drag to turn the view.`
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3027` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3027) · [Before (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3027)

```diff
-                                   const jF = "example" === FF ? Bp : np(FF);
+                                   const XV = "example" === VV ? oP : QP(VV);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3046-L3049` → after: `L3046-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3046-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3046-L3049) · [Before (L3046-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3046-L3049)

```diff
-                                   if (null !== jF) return `${FH}    presetId: "${jF}",\n${jH}\n})`;
-                                   const pF = FF.velocityGradients.map((FF => `        {\n            timeFraction: ${kp(FF.timeFraction)},\n            factor: ${kp(FF.factor)},\n            factor2: ${kp(FF.factor2)},\n        },`)),
-                                     HF = [`    dir1: ${Pp(FF.dir1)},`, `    dir2: ${Pp(FF.dir2)},`, jH, `    texture: "${FF.texture}",`, `    minLifeTime: ${kp(FF.minLifeTime)},`, `    maxLifeTime: ${kp(FF.maxLifeTime)},`, `    minEmitPower: ${kp(FF.minEmitPower)},`, `    maxEmit … [truncated]
-                                   return void 0 !== FF.hideDist && HF.push(`    hideDist: ${kp(FF.hideDist)},`), `${FH}${HF.join("\n")}\n})`
+                                   if (null !== XV) return `${mP}    presetId: "${XV}",\n${Vt}\n})`;
+                                   const PV = VV.velocityGradients.map((VV => `        {\n            timeFraction: ${yP(VV.timeFraction)},\n            factor: ${yP(VV.factor)},\n            factor2: ${yP(VV.factor2)},\n        },`)),
+                                     tV = [`    dir1: ${xP(VV.dir1)},`, `    dir2: ${xP(VV.dir2)},`, Vt, `    texture: "${VV.texture}",`, `    minLifeTime: ${yP(VV.minLifeTime)},`, `    maxLifeTime: ${yP(VV.maxLifeTime)},`, `    minEmitPower: ${yP(VV.minEmitPower)},`, `    maxEmit … [truncated]
+                                   return void 0 !== VV.hideDist && tV.push(`    hideDist: ${yP(VV.hideDist)},`), `${mP}${tV.join("\n")}\n})`
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3051` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3051) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3051)

```diff
-                                 YF = WF.includes(zF.texture) ? WF : [...WF, zF.texture];
+                                 EV = IV.includes(jV.texture) ? IV : [...IV, jV.texture];
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3092)

```diff
-                                     value: null !== qF && void 0 !== qF ? qF : "custom",
+                                     value: null !== cV && void 0 !== cV ? cV : "custom",
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3103` → after: `L3103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3103) · [Before (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3103)

```diff
-                                     }), Ep.d.map((FF => (0, lF.jsx)("option", {
+                                     }), DP.b.map((VV => (0, LV.jsx)("option", {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3114` → after: `L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3114) · [Before (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3114)

```diff
-                                       textureUrl: null !== (pF = null === tF || void 0 === tF ? void 0 : tF.getParticleTextureUrl(zF.texture)) && void 0 !== pF ? pF : null,
+                                       textureUrl: null !== (PV = null === SV || void 0 === SV ? void 0 : SV.getParticleTextureUrl(jV.texture)) && void 0 !== PV ? PV : null,
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3160` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3160) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3160)

```diff
-                                           const pF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.getParticleTextureUrl(FF)) && void 0 !== jF ? jF : null;
+                                           const PV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.getParticleTextureUrl(VV)) && void 0 !== XV ? XV : null;
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3238) · [Before (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3238)

```diff
-                                       value: null !== (oF = zF.gravity[1]) && void 0 !== oF ? oF : 0,
+                                       value: null !== (pV = jV.gravity[1]) && void 0 !== pV ? pV : 0,
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3242` → after: `L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3242) · [Before (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3242)

```diff
-                                           gravity: [null !== (jF = zF.gravity[0]) && void 0 !== jF ? jF : 0, FF, null !== (pF = zF.gravity[2]) && void 0 !== pF ? pF : 0]
+                                           gravity: [null !== (XV = jV.gravity[0]) && void 0 !== XV ? XV : 0, VV, null !== (PV = jV.gravity[2]) && void 0 !== PV ? PV : 0]
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3287-L3288` → after: `L3287-L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3287-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3287-L3288) · [Before (L3287-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3287-L3288)

```diff
-                           var Co = pF(5631),
-                             qo = pF(2200);
+                           var Zp = PV(5781),
+                             cp = PV(2271);
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3291` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3291) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3291)

```diff
-                             return FF ? Co.c.includes(jF) ? FF.getIngameIconUrl(jF) : FF.getItemIconUrl(jF) : null
+                             return VV ? Zp.b.includes(XV) ? VV.getIngameIconUrl(XV) : VV.getItemIconUrl(XV) : null
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3301-L3302` → after: `L3301-L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3301-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3301-L3302) · [Before (L3301-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3301-L3302)

```diff
-                               KF = null !== (jF = null === (pF = oF.style) || void 0 === pF ? void 0 : pF.fontSize) && void 0 !== jF ? jF : "1.8em",
-                               zF = (0, Ej.$b)(oF.style);
+                               gV = null !== (XV = null === (PV = pV.style) || void 0 === PV ? void 0 : PV.fontSize) && void 0 !== XV ? XV : "1.8em",
+                               jV = (0, DX.Yb)(pV.style);
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3317-L3318` → after: `L3317-L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3317-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3317-L3318) · [Before (L3317-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3317-L3318)

```diff
-                                   maskImage: `url("${tF}")`,
-                                   WebkitMaskImage: `url("${tF}")`
+                                   maskImage: `url("${SV}")`,
+                                   WebkitMaskImage: `url("${SV}")`
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3341` → after: `L3341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3341) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3341)

```diff
-                               WF.length > 0 && (oF.push((0, lF.jsx)(qo.d, {
+                               IV.length > 0 && (pV.push((0, LV.jsx)(cp.b, {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3343)

```diff
-                               }, `run-${FF}`)), WF = [])
+                               }, `run-${VV}`)), IV = [])
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3349` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3349) · [Before (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3349)

```diff
-                               }, `icon-${jF}`)))
+                               }, `icon-${XV}`)))
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3362` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3362) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3362)

```diff
-                             return jF.startsWith("#") ? jF : "#000000"
+                             return XV.startsWith("#") ? XV : "#000000"
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3376` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3376) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3376)

```diff
-                                 "aria-label": `${pF} picker`,
+                                 "aria-label": `${PV} picker`,
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3403` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3403) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3403)

```diff
-                               gF = "bloxd" === tF ? Co.c : pF,
+                               bV = "bloxd" === SV ? Zp.b : PV,
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3432` → after: `L3432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3432) · [Before (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3432)

```diff
-                                     children: "bloxd" === FF ? `Bloxd icons (${Co.c.length})` : `Font Awesome (${pF.length})`
+                                     children: "bloxd" === VV ? `Bloxd icons (${Zp.b.length})` : `Font Awesome (${PV.length})`
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3486` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3486) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3486)

```diff
-                             } = jF, tF = FF => "" !== FF || jF.isRequired ? FF : void 0;
+                             } = XV, SV = VV => "" !== VV || XV.isRequired ? VV : void 0;
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3490` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3490) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3490)

```diff
-                                   value: String(null !== pF && void 0 !== pF ? pF : ""),
+                                   value: String(null !== PV && void 0 !== PV ? PV : ""),
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3498` → after: `L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3498) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3498)

```diff
-                                   value: String(null !== pF && void 0 !== pF ? pF : ""),
+                                   value: String(null !== PV && void 0 !== PV ? PV : ""),
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3507` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3507) · [Before (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3507)

```diff
-                                   value: String(null !== pF && void 0 !== pF ? pF : ""),
+                                   value: String(null !== PV && void 0 !== PV ? PV : ""),
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3518` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3518) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3518)

```diff
-                                   value: String(null !== pF && void 0 !== pF ? pF : ""),
+                                   value: String(null !== PV && void 0 !== PV ? PV : ""),
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3525` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3525) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3525)

```diff
-                                 const FF = Array.isArray(pF) ? pF : [],
+                                 const VV = Array.isArray(PV) ? PV : [],
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3527` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3527) · [Before (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3527)

```diff
-                                     oF(FF.length > 0 ? FF : void 0)
+                                     pV(VV.length > 0 ? VV : void 0)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3535` → after: `L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3535) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3535)

```diff
-                                       label: `${WF} ${HF+1}`,
+                                       label: `${IV} ${tV+1}`,
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3537` → after: `L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/100.js#L3537) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/100.js#L3537)

```diff
-                                         jF(FF.map(((FF, jF) => jF === HF ? pF : FF)))
+                                         XV(VV.map(((VV, XV) => XV === tV ? PV : VV)))
```
