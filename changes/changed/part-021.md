# Changed — Bundle Modifications Report (Part 021 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `21 / 85` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L476-L713` → after: `L253-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L253-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L253-L271) · [Before (L476-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L476-L713)

```diff
-       kH = mm => {
-         const Hm = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let Um = aH;
-         const Am = new UH,
-           Dm = xm.l.subscribe("appManagerUpdated|activeInputDevice", (Hm => {
-             mm.deviceChanged(Hm)
-           }));
- ... (222 more removed lines; see GitHub link above)
+       yx = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L724-L725` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L274-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L274-L285) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L724-L725)

```diff
-         SpecialAction1: vH("SpecialAction1"),
-         SpecialAction2: vH("SpecialAction2")
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L727-L728` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L287-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L287-L296) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L727-L728)

```diff
-       uH = (mm, Hm) => {
-         (0, qH.k)(NH.ib.PadAction, mm, 0, 0, (0, qH.j)(Hm, performance.now()))
+       Fx = {
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L730-L731` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L298-L306) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L730-L731)

```diff
-       TH = mm => {
-         uH(mm, IH.id.Down)
+       bx = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L733-L734` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L308-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L308-L325) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L733-L734)

```diff
-       eH = mm => {
-         uH(mm, 0)
+       Vx = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L736-L737` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L327-L338) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L736-L737)

```diff
-       SH = mm => {
-         TH(mm), eH(mm)
+       Dx = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L739-L741` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L340-L349) · [Before (L739-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L739-L741)

```diff
-       rH = () => {
-         const mm = (0, MH.h)();
-         return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
+       ux = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L743-L765` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L351-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L351-L366) · [Before (L743-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L743-L765)

```diff
-       gH = mm => IH.x.playerFlags(mm.api.apiView, 0),
-       yH = mm => null !== mm && IH.x.targetBlockId(mm.api.apiView, 0) !== IH.Sc,
-       EH = () => {
-         const mm = (0, dm.d)(),
-           Hm = new hm;
-         let Um = !1;
-         const xm = (mm, Hm) => {
-             (0, qH.k)(NH.ib.PadLook, IH.nd.Rate, mm, Hm, 0)
-           },
-           Am = () => {
-             Um = !1, Hm.reset(), xm(0, 0)
-           };
-         return {
-           update: (dm, Am, Dm) => {
-             Um || (mm.discardPending(), Um = !0);
-             const Bm = bm(Hm, dm, Am, Dm, performance.now());
- ... (7 more removed lines; see GitHub link above)
+       Px = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L767-L769` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L368-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L368-L377) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L767-L769)

```diff
-       VH = () => {
-         const mm = rH();
-         return null !== mm && 0 !== (gH(mm) & IH.sd.PadSneakToggled)
+       tx = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L771-L891` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L379-L390) · [Before (L771-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L771-L891)

```diff
-       WH = () => {
-         const mm = (mm => {
-           const Hm = mm => function() {
-             return (0, QH.e)(), mm(...arguments)
-           };
-           return {
-             primaryFireDown: Hm((mm => (uH(XH, IH.id.Down | (mm ? IH.id.Repeat : 0)), 0))),
-             primaryFireUp: Hm((() => {
-               eH(XH)
-             })),
-             altFireDown: Hm((() => (TH(tH), 0))),
-             altFireUp: Hm((() => {
-               eH(tH)
-             })),
-             jumpDown: Hm((() => {
-               SH(ZH)
- ... (105 more removed lines; see GitHub link above)
+       Jx = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L950-L1079` → after: `L393-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L393-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L393-L407) · [Before (L950-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L950-L1079)

```diff
-         states: {
-           health: Am({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: Am({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
-             freeSlots: 0
-           }),
-           hotbar: Am({
- ... (114 more removed lines; see GitHub link above)
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1081-L1376` → after: `L409-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L409-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L409-L418) · [Before (L1081-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1081-L1376)

```diff
-         commands: {
-           selectHotbarSlot: Dm,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: Dm,
-           setInventoryOpen: Dm,
-           changeIronChestPasskey: Dm,
-           dragReplayCamera: Dm,
-           applyTemporaryThirdPerson: Dm,
-           holdEmoteWheel: Dm,
-           recordFlyingMiddleText: Dm,
-           focusCrafting: Dm,
-           craftRecipe: () => ({
-             gP: 0,
- ... (280 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       };
+     var Zx = Qm(2070),
+       kx = Qm(2079),
+       ox = Qm(7159),
+       Sx = Qm(7162),
+       Tx = Qm(2077),
+       rx = Qm(6030),
+       dx = Qm(2042),
+       sx = Qm(2093);
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1378-L1380` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L420-L421) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1378-L1380)

```diff
-     function nm(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.gh)];
-       var Hm
+     function Gx(mm, xm, Qm) {
+       return `<${mm}><h2>${(0,dx.e)(xm)}</h2>${Qm}</${mm}>`
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1384-L1387` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L425) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1384-L1387)

```diff
-       return (Fm ??= (0, dm.d)().map((mm => mm.name)), Fm).map((Hm => {
-         return "string" === typeof(Um = mm[Hm]) ? Dm(Um) : Am(Um, Lm);
-         var Um
-       }))
+       return mm.map((mm => `<p>${(0,dx.e)(mm)}</p>`)).join("")
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1391` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L429) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1391)

```diff
-       return Dm(mm)
+       return `<ul>${mm.map((mm=>`<li>${mm}</li>`)).join("")}</ul>`
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1394-L1396` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L432-L433) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1394-L1396)

```diff
-     function Jm(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.aB), Dm(Hm.kB)];
-       var Hm
+     function Ux(mm) {
+       return hx(mm.map(dx.e))
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1399-L1401` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L436-L441) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1399-L1401)

```diff
-     function um(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.JB), Hm.accepted, Hm.uB];
-       var Hm
+     function Nx(mm, xm) {
+       return hx(mm.similarGames.map((mm => {
+         var Qm, Xm;
+         const Om = null !== (Qm = null === (Xm = sx.b[mm]) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== Qm ? Qm : xm(am.c[mm].title);
+         return `<a href="${(0,dx.e)((0,dx.w)(mm))}">${(0,dx.e)(Om)}</a>`
+       })))
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1403-L1406` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L443-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L443-L455) · [Before (L1403-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1403-L1406)

```diff
- 
-     function Tm(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.RB, Hm.lB, Hm.IB];
-       var Hm
+     async function wx(mm, xm) {
+       const Qm = (0, dx.z)(mm);
+       if (!Qm) return null;
+       const am = await (0, sx.g)(Qm),
+         Xm = (0, sx.c)(am),
+         Om = am.faq.map((mm => {
+           let {
+             question: xm,
+             answer: Qm
+           } = mm;
+           return `<h3>${(0,dx.e)(xm)}</h3><p>${(0,dx.e)(Qm)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,dx.e)(am.name)}</h1><p>${(0,dx.e)(am.description)}</p></header>`,Gx("section",Xm.whatIs,fx(am.whatIs)),Gx("section",Xm.howToPlay,fx(am.howToPlay)) … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1409` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L461) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1409)

```diff
-   44815: (mm, Hm, Um) => {
+   42615: (mm, xm, Qm) => {
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1411-L1412` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L463) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1411-L1412)

```diff
-       b: () => dm,
-       f: () => xm
+       e: () => Xm
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1414` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L465) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1414)

```diff
-     const dm = ["creative", "useCreativeInventory"];
+     var am = Qm(110);
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1417` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L468-L469) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L1417)

```diff
-       return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
+       var xm, Qm;
+       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L4-L7)

```diff
-   43448: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => ld,
-       ungzip: () => Rd
+   43723: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => zm
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L11-L348` → after: `L69-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L69-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L69-L101) · [Before (L11-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L11-L348)

```diff
-       let Hm = mm.length;
-       for (; --Hm >= 0;) mm[Hm] = 0
-     }
-     const xm = 256,
-       Am = 286,
-       Dm = 30,
-       Bm = 15,
-       Pm = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       Lm = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       Fm = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       hm = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       bm = new Array(576);
-     dm(bm);
-     const am = new Array(60);
-     dm(am);
-     const km = new Array(512);
- ... (322 more removed lines; see GitHub link above)
+       let {
+         heatmap: xm,
+         scale: Qm,
+         fullyOpaqueFrom: hm,
+         bounds: Em,
+         fitBounds: Bm,
+         schematic: pm,
+         controls: lm,
+         onStepTime: Mm,
+         onShowAllTime: im,
+         onTogglePlaying: Wm,
+         getReadout: qm = null
+       } = mm;
+       const {
+         t: zm
+       } = (0, Vm.A)(), {
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L351-L379` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L104-L107) · [Before (L351-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L351-L379)

```diff
-         } while ((Hm = hm[Hm & Fm]) > Pm && 0 !== --xm);
-         return Dm <= mm.lookahead ? Dm : mm.lookahead
-       },
-       oH = mm => {
-         const Hm = mm.w_size;
-         let Um, dm, xm, Am, Dm;
-         do {
-           if (Am = mm.window_size - mm.lookahead - mm.strstart, mm.strstart >= Hm + (Hm - sH)) {
-             mm.window.set(mm.window.subarray(Hm, Hm + Hm), 0), mm.match_start -= Hm, mm.strstart -= Hm, mm.block_start -= Hm, dm = mm.hash_size, Um = dm;
-             do {
-               xm = mm.head[--Um], mm.head[Um] = xm >= Hm ? xm - Hm : 0
-             } while (--dm);
-             dm = Hm, Um = dm;
-             do {
-               xm = mm.prev[--Um], mm.prev[Um] = xm >= Hm ? xm - Hm : 0
-             } while (--dm);
- ... (13 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(Qm),
+             values: Float64Array.from(am),
+             count: am.length
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L381-L399` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L109-L115) · [Before (L381-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L381-L399)

```diff
-           if (Um = 0, mm.lookahead >= 3 && (mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), 0 !== Um && mm.strstart - Um <= mm.w_size - sH && (mm.match_length = nH(mm, Um)),  … [truncated]
-             if (dm = Ym(mm, mm.strstart - mm.match_start, mm.match_length - 3), mm.lookahead -= mm.match_length, mm.match_length <= mm.max_lazy_match && mm.lookahead >= 3) {
-               mm.match_length--;
-               do {
-                 mm.strstart++, mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart
-               } while (0 !== --mm.match_length);
-               mm.strstart++
-             } else mm.strstart += mm.match_length, mm.match_length = 0, mm.ins_h = mm.window[mm.strstart], mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 1]);
-           else dm = Ym(mm, 0, mm.window[mm.strstart]), mm.lookahead--, mm.strstart++;
-           if (dm && (tH(mm, !1), 0 === mm.strm.avail_out)) return 1
-         }
-         return mm.insert = mm.strstart < 2 ? mm.strstart : 2, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-       },
-       JH = (mm, Hm) => {
-         let Um, dm, xm;
-         for (;;) {
- ... (3 more removed lines; see GitHub link above)
+         }(xm, dx)), [xm, dx]),
+         Ux = Sm * nx.cameraFOV / 100,
+         Nx = yx.height > 0 ? yx.width / yx.height : 1,
+         wx = (0, am.useMemo)((() => function(mm, xm) {
+           return {
+             min: [mm.min[0] - xm[0], mm.min[1] - xm[1], mm.min[2] - xm[2]],
+             max: [mm.max[0] - xm[0] + 1, mm.max[1] - xm[1] + 1, mm.max[2] - xm[2] + 1]
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L401-L452` → after: `L117-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L117-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L117-L130) · [Before (L401-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L401-L452)

```diff
-           if (Um = 0, mm.lookahead >= 3 && (mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), mm.prev_length = mm.match_length, mm.prev_match = mm.match_start, mm.match_length  … [truncated]
-             xm = mm.strstart + mm.lookahead - 3, dm = Ym(mm, mm.strstart - 1 - mm.prev_match, mm.prev_length - 3), mm.lookahead -= mm.prev_length - 1, mm.prev_length -= 2;
-             do {
-               ++mm.strstart <= xm && (mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart)
-             } while (0 !== --mm.prev_length);
-             if (mm.match_available = 0, mm.match_length = 2, mm.strstart++, dm && (tH(mm, !1), 0 === mm.strm.avail_out)) return 1
-           } else if (mm.match_available) {
-             if (dm = Ym(mm, 0, mm.window[mm.strstart - 1]), dm && tH(mm, !1), mm.strstart++, mm.lookahead--, 0 === mm.strm.avail_out) return 1
-           } else mm.match_available = 1, mm.strstart++, mm.lookahead--
-         }
-         return mm.match_available && (dm = Ym(mm, 0, mm.window[mm.strstart - 1]), mm.match_available = 0), mm.insert = mm.strstart < 2 ? mm.strstart : 2, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-       };
- 
-     function uH(mm, Hm, Um, dm, xm) {
-       this.good_length = mm, this.max_lazy = Hm, this.nice_length = Um, this.max_chain = dm, this.func = xm
-     }
- ... (36 more removed lines; see GitHub link above)
+         }(Bm, dx)), [Bm, dx]),
+         Ix = ax(wx, Nx, Ux),
+         Ex = null !== Tx && void 0 !== Tx ? Tx : Ix,
+         Bx = (0, am.useRef)({
+           fittedView: Ix,
+           fieldOfView: Ux,
+           mouseSensitivity: nx.mouseSensitivity,
+           canLock: Dx
+         });
+       Bx.current = {
+         fittedView: Ix,
+         fieldOfView: Ux,
+         mouseSensitivity: nx.mouseSensitivity,
+         canLock: Dx
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L454-L512` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L132-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L132-L148) · [Before (L454-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L454-L512)

```diff
-     var yH = {
-       deflateInit: (mm, Hm) => gH(mm, Hm, IH, 15, 8, RH),
-       deflateInit2: gH,
-       deflateReset: rH,
-       deflateResetKeep: SH,
-       deflateSetHeader: (mm, Hm) => mm && mm.state ? 2 !== mm.state.wrap ? BH : (mm.state.gzhead = Hm, AH) : BH,
-       deflate: (mm, Hm) => {
-         let Um, dm;
-         if (!mm || !mm.state || Hm > xH || Hm < 0) return mm ? QH(mm, BH) : BH;
-         const xm = mm.state;
-         if (!mm.output || !mm.input && 0 !== mm.avail_in || xm.status === KH && Hm !== dH) return QH(mm, 0 === mm.avail_out ? LH : BH);
-         xm.strm = mm;
-         const Am = xm.last_flush;
-         if (xm.last_flush = Hm, 42 === xm.status)
-           if (2 === xm.wrap) mm.adler = 0, jH(xm, 31), jH(xm, 139), jH(xm, 8), xm.gzhead ? (jH(xm, (xm.gzhead.text ? 1 : 0) + (xm.gzhead.hcrc ? 2 : 0) + (xm.gzhead.extra ? 4 : 0) + (xm.gzhead.name ? 8 : 0) + (xm.gzhead.comment ? 16 : 0)), jH(xm, 255 & xm.gzhead.time), jH(xm, xm.g … [truncated]
-           else {
- ... (43 more removed lines; see GitHub link above)
+       const px = (0, am.useMemo)((() => {
+           if (!Ax) return null;
+           const mm = (mm, Qm, am) => {
+               var Xm, Om, nm;
+               return null !== (Xm = null === (Om = xm.frequencies[mm + dx[0]]) || void 0 === Om || null === (nm = Om[Qm + dx[1]]) || void 0 === nm ? void 0 : nm[am + dx[2]]) && void 0 !== Xm ? Xm : 0
+             },
+             am = function(mm, xm, Qm, am) {
+               let Xm = 0,
+                 Om = 1 / 0;
+               for (const ym of [0, 1, 2]) {
+                 if (0 === xm[ym]) {
+                   if (mm[ym] < 0 || mm[ym] > Qm[ym]) return null;
+                   continue
+                 }
+                 const am = (0 - mm[ym]) / xm[ym],
+                   nm = (Qm[ym] - mm[ym]) / xm[ym];
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L514-L523` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L150-L165) · [Before (L514-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L514-L523)

```diff
-               if (mm.match_length = 0, Um = Ym(mm, 0, mm.window[mm.strstart]), mm.lookahead--, mm.strstart++, Um && (tH(mm, !1), 0 === mm.strm.avail_out)) return 1
-             }
-             return mm.insert = 0, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-           })(xm, Hm) : xm.strategy === aH ? ((mm, Hm) => {
-             let Um, dm, xm, Am;
-             const Dm = mm.window;
-             for (;;) {
-               if (mm.lookahead <= NH) {
-                 if (oH(mm), mm.lookahead <= NH && Hm === mH) return 1;
-                 if (0 === mm.lookahead) break
+               if (Xm > Om) return null;
+               const nm = [0, 1, 2].map((am => Math.min(Qm[am] - 1, Math.max(0, Math.floor(mm[am] + xm[am] * Xm))))),
+                 gm = [0, 1, 2].map((mm => Math.sign(xm[mm]))),
+                 Ym = [0, 1, 2].map((Qm => {
+                   if (0 === gm[Qm]) return 1 / 0;
+                   return ((gm[Qm] > 0 ? nm[Qm] + 1 : nm[Qm]) - mm[Qm]) / xm[Qm]
+                 })),
+                 cm = [0, 1, 2].map((mm => 0 === gm[mm] ? 1 / 0 : Math.abs(1 / xm[mm])));
+               let Km = null;
+               for (;;) {
+                 const mm = am(nm[0], nm[1], nm[2]);
+                 if (mm >= 1) return nm;
+                 mm > 0 && (Km = [nm[0], nm[1], nm[2]]);
+                 const xm = Ym[0] < Ym[1] ? Ym[0] < Ym[2] ? 0 : 2 : Ym[1] < Ym[2] ? 1 : 2;
+                 if (Ym[xm] > Om) return Km;
+                 if (nm[xm] += gm[xm], Ym[xm] += cm[xm], nm[xm] < 0 || nm[xm] >= Qm[xm]) return Km
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L525-L528` → after: `L167-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L167-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L167-L186) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L525-L528)

```diff
-               if (mm.match_length = 0, mm.lookahead >= 3 && mm.strstart > 0 && (xm = mm.strstart - 1, dm = Dm[xm], dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm])) {
-                 Am = mm.strstart + NH;
-                 do {} while (dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && xm < Am);
-                 mm.match_length = NH - (Am - xm), mm.match_length > mm.lookahead && (mm.match_length = mm.lookahead)
+             }(Ex.position, xx(Ex), fx, ((xm, am, Xm) => (0, Jm.t)(mm(xm, am, Xm), Qm, hm)));
+           return null === am ? null : {
+             x: am[0] + dx[0],
+             y: am[1] + dx[1],
+             z: am[2] + dx[2],
+             value: mm(am[0], am[1], am[2])
+           }
+         }), [Ax, xm, dx, Ex, fx, Qm, hm]),
+         {
+           keyHandlers: lx
+         } = (0, Am.h)({
+           isEnabled: Ax,
+           claimedKeyCodes: Gm,
+           IU: mm => {
+             rx((xm => function(mm, xm) {
+               const Qm = [Math.sin(mm.heading), 0, Math.cos(mm.heading)],
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L530-L535` → after: `L188-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L188-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L188-L249) · [Before (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L530-L535)

```diff
-               if (mm.match_length >= 3 ? (Um = Ym(mm, 1, mm.match_length - 3), mm.lookahead -= mm.match_length, mm.strstart += mm.match_length, mm.match_length = 0) : (Um = Ym(mm, 0, mm.window[mm.strstart]), mm.lookahead--, mm.strstart++), Um && (tH(mm, !1), 0 === mm.strm.avail_o … [truncated]
-             }
-             return mm.insert = 0, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-           })(xm, Hm) : TH[xm.level].func(xm, Hm);
-           if (3 !== Um && 4 !== Um || (xm.status = KH), 1 === Um || 3 === Um) return 0 === mm.avail_out && (xm.last_flush = -1), AH;
-           if (2 === Um && (Hm === HH ? im(xm) : Hm !== xH && (Gm(xm, 0, 0, !1), Hm === UH && (cH(xm.head), 0 === xm.lookahead && (xm.strstart = 0, xm.block_start = 0, xm.insert = 0))), XH(mm), 0 === mm.avail_out)) return xm.last_flush = -1, AH
+             }(null !== xm && void 0 !== xm ? xm : Bx.current.fittedView, mm)))
+           },
+           onZoomChange: kx
+         });
+       (0, am.useEffect)((() => {
+         const mm = cx.current;
+         if (!mm) return;
+         let xm;
+         try {
+           xm = function(mm, xm) {
+             const Qm = new Xm.b(mm, !0, {
+                 stencil: !1
+               }, !0),
+               am = new Om.e(Qm),
+               [Fm, bm, Vm] = Jm.G;
+             am.clearColor = new cm.f(Fm / 255, bm / 255, Vm / 255, 1);
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L537-L553` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L251-L255) · [Before (L537-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L537-L553)

```diff
-         return Hm !== dH ? AH : xm.wrap <= 0 ? DH : (2 === xm.wrap ? (jH(xm, 255 & mm.adler), jH(xm, mm.adler >> 8 & 255), jH(xm, mm.adler >> 16 & 255), jH(xm, mm.adler >> 24 & 255), jH(xm, 255 & mm.total_in), jH(xm, mm.total_in >> 8 & 255), jH(xm, mm.total_in >> 16 & 255), jH(xm … [truncated]
-       },
-       deflateEnd: mm => {
-         if (!mm || !mm.state) return BH;
-         const Hm = mm.state.status;
-         return 42 !== Hm && 69 !== Hm && 73 !== Hm && 91 !== Hm && Hm !== pH && Hm !== MH && Hm !== KH ? QH(mm, BH) : (mm.state = null, Hm === MH ? QH(mm, PH) : AH)
-       },
-       deflateSetDictionary: (mm, Hm) => {
-         let Um = Hm.length;
-         if (!mm || !mm.state) return BH;
-         const dm = mm.state,
-           xm = dm.wrap;
-         if (2 === xm || 1 === xm && 42 !== dm.status || dm.lookahead) return BH;
-         if (1 === xm && (mm.adler = ym(mm.adler, Hm, Um, 0)), dm.wrap = 0, Um >= dm.w_size) {
-           0 === xm && (cH(dm.head), dm.strstart = 0, dm.block_start = 0, dm.insert = 0);
-           let mm = new Uint8Array(dm.w_size);
- ... (1 more removed lines; see GitHub link above)
+         return Kx.current = xm, xm.engine.runRenderLoop((() => {
+           const mm = xm.camera;
+           mm.fov !== xm.targetFieldOfView && (mm.fov += (xm.targetFieldOfView - mm.fov) * (mm.fov > xm.targetFieldOfView ? .3 : .2), Math.abs(xm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = xm.targetFieldOfView), xm.needsRender = !0), xm.needsRender && (xm.xx.render(), xm.need … [truncated]
+         })), () => {
+           Kx.current = null, xm.engine.dispose()
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L555-L564` → after: `L257-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L257-L280) · [Before (L555-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L555-L564)

```diff
-         const Am = mm.avail_in,
-           Dm = mm.next_in,
-           Bm = mm.input;
-         for (mm.avail_in = Um, mm.next_in = 0, mm.input = Hm, oH(dm); dm.lookahead >= 3;) {
-           let mm = dm.strstart,
-             Hm = dm.lookahead - 2;
-           do {
-             dm.ins_h = vH(dm, dm.ins_h, dm.window[mm + 3 - 1]), dm.prev[mm & dm.w_mask] = dm.head[dm.ins_h], dm.head[dm.ins_h] = mm, mm++
-           } while (--Hm);
-           dm.strstart = mm, dm.lookahead = 2, oH(dm)
+       }), []), (0, am.useEffect)((() => {
+         const mm = cx.current;
+         if (!mm) return;
+         const xm = () => {
+             Px.current = !1, Vx(document.pointerLockElement === mm)
+           },
+           Qm = () => {
+             Px.current && (Px.current = !1, ux(!1))
+           },
+           am = xm => {
+             const Qm = !Bx.current.canLock && document.activeElement === mm && 0 !== (1 & xm.buttons);
+             if (document.pointerLockElement !== mm && !Qm) return;
+             const am = Bx.current.mouseSensitivity * km.f;
+             rx((mm => function(mm, xm, Qm) {
+               const am = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L566-L577` → after: `L282-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L282-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L282-L300) · [Before (L566-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L566-L577)

```diff
-         return dm.strstart += dm.lookahead, dm.block_start = dm.strstart, dm.insert = dm.lookahead, dm.lookahead = 0, dm.match_length = dm.prev_length = 2, dm.match_available = 0, mm.next_in = Dm, mm.input = Bm, mm.avail_in = Am, dm.wrap = xm, AH
-       },
-       deflateInfo: "pako deflate (from Nodeca project)"
-     };
-     const EH = (mm, Hm) => Object.prototype.hasOwnProperty.call(mm, Hm);
-     var VH = function(mm) {
-         const Hm = Array.prototype.slice.call(arguments, 1);
-         for (; Hm.length;) {
-           const Um = Hm.shift();
-           if (Um) {
-             if ("object" !== typeof Um) throw new TypeError(Um + "must be non-object");
-             for (const Hm in Um) EH(Um, Hm) && (mm[Hm] = Um[Hm])
+       }), []), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && 0 !== yx.width && 0 !== yx.height && (mm.engine.resize(), mm.needsRender = !0)
+       }), [yx.width, yx.height]), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && (mm.targetFieldOfView = Ux * (Zx ? Tm : 1))
+       }), [Ux, Zx]), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && function(mm, xm, Qm, am) {
+           const Xm = [],
+             Om = [],
+             nm = [],
+             gm = [];
+           for (let Ym = 0; Ym < xm.count; Ym++) {
+             const mm = xm.values[Ym],
+               cm = (0, Jm.t)(mm, Qm, am);
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L581-L588` → after: `L577-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L577-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L577-L591) · [Before (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L581-L588)

```diff
-       },
-       WH = mm => {
-         let Hm = 0;
-         for (let dm = 0, xm = mm.length; dm < xm; dm++) Hm += mm[dm].length;
-         const Um = new Uint8Array(Hm);
-         for (let dm = 0, xm = 0, Am = mm.length; dm < Am; dm++) {
-           let Hm = mm[dm];
-           Um.set(Hm, xm), xm += Hm.length
+       })), Dm = -Xm[1], um = [];
+       for (const cm of Vm) um.push([new Km.c(Fm[0], Dm, cm), new Km.c(Fm[Fm.length - 1], Dm, cm)]);
+       for (const cm of Fm) um.push([new Km.c(cm, Dm, Vm[0]), new Km.c(cm, Dm, Vm[Vm.length - 1])]);
+       const Pm = (0, em.b)("Heatmap3DChunkGrid", {
+         lines: um
+       }, mm.xx);
+       Pm.color = new cm.e(.45, .6, .78), Pm.mw = !1, Pm.isVisible = ym, mm.chunkGrid = Pm, mm.chunkGridCentre = gm, mm.needsRender = !0
+     }
+ 
+     function Rm(mm, xm, Qm, am) {
+       mm.Mw("matrix", function(mm, xm) {
+         const Qm = new Float32Array(16 * xm);
+         for (let am = 0; am < xm; am++) {
+           const xm = 16 * am;
+           Qm[xm] = 1, Qm[xm + 5] = 1, Qm[xm + 10] = 1, Qm[xm + 12] = mm[3 * am], Qm[xm + 13] = mm[3 * am + 1], Qm[xm + 14] = mm[3 * am + 2], Qm[xm + 15] = 1
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L591-L596` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L594) · [Before (L591-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L591-L596)

```diff
-       };
-     let OH = !0;
-     try {
-       String.fromCharCode.apply(null, new Uint8Array(1))
-     } catch (Id) {
-       OH = !1
+       }(xm, am), 16, !0), mm.Mw("color", Qm, 4, !0), mm.isVisible = am > 0
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L657-L672` → after: `L598-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L598-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L598-L610) · [Before (L657-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L657-L672)

```diff
-       this.options = VH({
-         level: BU,
-         method: LU,
-         Bb: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: PU
-       }, mm || {});
-       let Hm = this.options;
-       Hm.raw && Hm.windowBits > 0 ? Hm.windowBits = -Hm.windowBits : Hm.gzip && Hm.windowBits > 0 && Hm.windowBits < 16 && (Hm.windowBits += 16), this.err = 0, this.BB = "", this.ended = !1, this.chunks = [], this.strm = new iH, this.strm.avail_out = 0;
-       let Um = yH.deflateInit2(this.strm, Hm.level, Hm.method, Hm.windowBits, Hm.memLevel, Hm.strategy);
-       if (Um !== AU) throw new Error(Wm[Um]);
-       if (Hm.header && yH.deflateSetHeader(this.strm, Hm.header), Hm.dictionary) {
-         let mm;
-         if (mm = "string" === typeof Hm.dictionary ? GH(Hm.dictionary) : "[object ArrayBuffer]" === mU.call(Hm.dictionary) ? new Uint8Array(Hm.dictionary) : Hm.dictionary, Um = yH.deflateSetDictionary(this.strm, mm), Um !== AU) throw new Error(Wm[Um]);
-         this._dict_set = !0
+       const {
+         camera: xm,
+         translucent: Qm
+       } = mm, am = [xm.position.x, xm.position.y, xm.position.z], Xm = mm.translucentSortedFrom;
+       if (null !== Xm && Math.hypot(am[0] - Xm[0], am[1] - Xm[1], am[2] - Xm[2]) < hm) return;
+       mm.translucentSortedFrom = am;
+       const Om = new Float64Array(Qm.count),
+         nm = new Uint32Array(Qm.count);
+       for (let cm = 0; cm < Qm.count; cm++) {
+         const mm = Qm.wG[3 * cm] - am[0],
+           xm = Qm.wG[3 * cm + 1] - am[1],
+           Xm = Qm.wG[3 * cm + 2] - am[2];
+         Om[cm] = mm * mm + xm * xm + Xm * Xm, nm[cm] = cm
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L677-L679` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L621-L625) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L677-L679)

```diff
-       const Um = new FU(Hm);
-       if (Um.push(mm, !0), Um.err) throw Um.BB || Wm[Um.err];
-       return Um.result
+       const Qm = (Qm, am, Xm) => new Km.c(0 === Qm ? mm[0] : xm[0], 0 === am ? mm[1] : xm[1], 0 === Xm ? mm[2] : xm[2]),
+         am = [];
+       for (const Xm of [0, 1])
+         for (const mm of [0, 1]) am.push([Qm(0, Xm, mm), Qm(1, Xm, mm)], [Qm(Xm, 0, mm), Qm(Xm, 1, mm)], [Qm(Xm, mm, 0), Qm(Xm, mm, 1)]);
+       return am
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L681-L790` → after: `L627-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L627-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L627-L653) · [Before (L681-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L681-L790)

```diff
-     FU.prototype.push = function(mm, Hm) {
-       const Um = this.strm,
-         dm = this.options.Bb;
-       let xm, Am;
-       if (this.ended) return !1;
-       for (Am = Hm === ~~Hm ? Hm : !0 === Hm ? xU : HU, "string" === typeof mm ? Um.input = GH(mm) : "[object ArrayBuffer]" === mU.call(mm) ? Um.input = new Uint8Array(mm) : Um.input = mm, Um.next_in = 0, Um.avail_in = Um.input.length;;)
-         if (0 === Um.avail_out && (Um.output = new Uint8Array(dm), Um.next_out = 0, Um.avail_out = dm), (Am === UU || Am === dU) && Um.avail_out <= 6) this.onData(Um.output.subarray(0, Um.next_out)), Um.avail_out = 0;
-         else {
-           if (xm = yH.deflate(Um, Am), xm === DU) return Um.next_out > 0 && this.onData(Um.output.subarray(0, Um.next_out)), xm = yH.deflateEnd(this.strm), this.onEnd(xm), this.ended = !0, xm === AU;
-           if (0 !== Um.avail_out) {
-             if (Am > 0 && Um.next_out > 0) this.onData(Um.output.subarray(0, Um.next_out)), Um.avail_out = 0;
-             else if (0 === Um.avail_in) break
-           } else this.onData(Um.output)
-         } return !0
-     }, FU.prototype.onData = function(mm) {
-       this.chunks.push(mm)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function xx(mm) {
+       return [Math.sin(mm.heading) * Math.cos(mm.pitch), -Math.sin(mm.pitch), Math.cos(mm.heading) * Math.cos(mm.pitch)]
+     }
+ 
+     function Qx(mm) {
+       return [Math.cos(mm), 0, -Math.sin(mm)]
+     }
+ 
+     function ax(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: Em,
+         pitch: Bm
+       };
+       const Xm = [mm.max[0] - mm.min[0], mm.max[1] - mm.min[1], mm.max[2] - mm.min[2]],
+         Om = xx(am),
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L792-L845` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L655-L658) · [Before (L792-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L792-L845)

```diff
-           break
-         }
-       } while (Um < dm && xm < Dm);
-       pm = am >> 3, Um -= pm, am -= pm << 3, bm &= (1 << am) - 1, mm.next_in = Um, mm.next_out = xm, mm.avail_in = Um < dm ? dm - Um + 5 : 5 - (Um - dm), mm.avail_out = xm < Dm ? Dm - xm + 257 : 257 - (xm - Dm), Xm.hold = bm, Xm.bits = am
-     };
-     const kU = 15,
-       RU = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
-       lU = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
-       IU = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
-       NU = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
-     var sU = (mm, Hm, Um, dm, xm, Am, Dm, Bm) => {
-       const Pm = Bm.bits;
-       let Lm, Fm, hm, bm, am, km, Rm = 0,
-         lm = 0,
-         Im = 0,
-         Nm = 0,
- ... (38 more removed lines; see GitHub link above)
+       return {
+         position: gx([mm.min[0] + Xm[0] / 2, mm.min[1] + Xm[1] / 2, mm.min[2] + Xm[2] / 2], Yx(Om, -Km * pm)),
+         heading: am.heading,
+         pitch: am.pitch
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L847-L861` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L660) · [Before (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L847-L861)

```diff
-       return 0 !== qm && (xm[am + qm] = Rm - Mm << 24 | 64 << 16), Bm.bits = sm, 0
-     };
-     const {
-       Z_FINISH: pU,
-       Z_BLOCK: MU,
-       Z_TREES: KU,
-       Z_OK: QU,
-       Z_STREAM_END: qU,
-       Z_NEED_DICT: cU,
-       Z_STREAM_ERROR: vU,
-       Z_DATA_ERROR: XU,
-       Z_MEM_ERROR: tU,
-       Z_BUF_ERROR: jU,
-       Z_DEFLATED: ZU
-     } = Om, CU = 12, nU = 30, oU = mm => (mm >>> 24 & 255) + (mm >>> 8 & 65280) + ((65280 & mm) << 8) + ((255 & mm) << 24);
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L863-L864` → after: `L662-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L662-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L662-L675) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L863-L864)

```diff
-     function zU() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Xx(mm, xm, Qm) {
+       const am = nx(mm),
+         Xm = nx(Qm),
+         Om = gx(mm.position, Yx(xm, -1)),
+         nm = [0, 1, 2].reduce(((mm, xm) => gx(mm, Yx(Xm[xm], vx(Om, am[xm])))), [0, 0, 0]);
+       return {
+         position: gx(xm, nm),
+         heading: Qm.heading,
+         pitch: Qm.pitch
+       }
+     }
+ 
+     function Ox(mm) {
+       return Yx(gx(mm.min, mm.max), .5)
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1327-L1336` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L679-L681) · [Before (L1327-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L1327-L1336)

```diff
-       this.options = VH({
-         Bb: 65536,
-         windowBits: 15,
-         to: ""
-       }, mm || {});
-       const Hm = this.options;
-       Hm.raw && Hm.windowBits >= 0 && Hm.windowBits < 16 && (Hm.windowBits = -Hm.windowBits, 0 === Hm.windowBits && (Hm.windowBits = -15)), !(Hm.windowBits >= 0 && Hm.windowBits < 16) || mm && mm.windowBits || (Hm.windowBits += 32), Hm.windowBits > 15 && Hm.windowBits < 48 && 0 = … [truncated]
-       let Um = VU.inflateInit2(this.strm, Hm.windowBits);
-       if (Um !== wU) throw new Error(Wm[Um]);
-       if (this.header = new WU, VU.inflateGetHeader(this.strm, this.header), Hm.dictionary && ("string" === typeof Hm.dictionary ? Hm.dictionary = GH(Hm.dictionary) : "[object ArrayBuffer]" === OU.call(Hm.dictionary) && (Hm.dictionary = new Uint8Array(Hm.dictionary)), Hm.raw && ( … [truncated]
+       const xm = xx(mm),
+         Qm = Qx(mm.heading);
+       return [xm, Qm, cx(xm, Qm)]
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1340-L1342` → after: `L685-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L685-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L685-L772) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/332.js#L1340-L1342)

```diff
-       const Um = new dd(Hm);
-       if (Um.push(mm), Um.err) throw Um.BB || Wm[Um.err];
-       return Um.result
+       return [mm[0] + xm[0], mm[1] + xm[1], mm[2] + xm[2]]
+     }
+ 
+     function Yx(mm, xm) {
+       return [mm[0] * xm, mm[1] * xm, mm[2] * xm]
+     }
+ 
+     function vx(mm, xm) {
+       return mm[0] * xm[0] + mm[1] * xm[1] + mm[2] * xm[2]
+     }
+ 
+     function cx(mm, xm) {
+       return [mm[1] * xm[2] - mm[2] * xm[1], mm[2] * xm[0] - mm[0] * xm[2], mm[0] * xm[1] - mm[1] * xm[0]]
+     }
+   },
+   42797: (mm, xm, Qm) => {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L4-L178) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L4)

```diff
-   43511: (mm, Hm, Um) => {
+   44448: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
+     });
+     const am = "The world isn't loaded, so no blocks can be seen.",
+       Xm = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43033: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Zm,
+       e: () => Am
+     });
+     var am = Qm(4856),
+       Xm = Qm(1920),
+       Om = Qm(54),
+ ... (159 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6-L17` → after: `L180-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L180-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L180-L1199) · [Before (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L6-L17)

```diff
-       default: () => lm
-     });
-     Um(43508);
-     var dm = Um(50),
-       xm = Um(2043),
-       Am = Um(1471),
-       Dm = Um(1814),
-       Bm = Um(1464),
-       Pm = Um(7884),
-       Lm = Um(1997),
-       Fm = Um(1544);
-     let hm;
+       startWasmPadGameplay: () => qx
+     });
+     var am = Qm(13665);
+     var Xm = Qm(23),
+       Om = Qm(13570),
+       nm = Qm(13581),
+       gm = Qm(12932),
+       Ym = Qm(12960),
+       cm = Qm(12940),
+       Km = Qm(12912);
+     class ym {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(mm, xm, Qm) {
+         const am = (0, Km.l)(mm, xm.lookDeadzone);
+ ... (1004 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L21` → after: `L1203-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1203-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1203-L1276) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L21)

```diff
-       void 0 === hm && (hm = null !== (mm = window.bloxdGiftCardCode) && void 0 !== mm ? mm : null, delete window.bloxdGiftCardCode);
+       null === (mm = am) || void 0 === mm || mm()
+     }
+   },
+   44387: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Nm,
+       F: () => rm,
+       J: () => Sm,
+       N: () => km,
+       R: () => sm,
+       S: () => Jm,
+       V: () => Am,
+       X: () => Dm,
+       Z: () => Tm,
+       bb: () => fm,
+       e: () => Xm,
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L25-L26` → after: `L1282-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1282-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1282-L1317) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L25-L26)

```diff
-     function am() {
-       hm = null
+     function cm(mm) {
+       return mm
+     }
+     let Km;
+ 
+     function ym(mm) {
+       return null === mm || "object" !== typeof mm ? mm : [nm(mm.policy), nm(mm.dg)]
+     }
+ 
+     function em(mm) {
+       return null === mm || "object" !== typeof mm ? mm : [Om(mm.sQ, cm), Om(mm.Lg, cm)]
+     }
+ 
+     function Fm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.DK), nm(xm.uK)];
+       var xm
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L28-L29` → after: `L1319-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1319-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1319-L1449) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L28-L29)

```diff
-     var km = Um(39872),
-       Rm = Um(1361);
+ 
+     function Pm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jn, cm), nm(xm.qn), nm(xm.zn), xm.Ln];
+       var xm
+     }
+ 
+     function tm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.CQ), nm(xm.RQ)];
+       var xm
+     }
+ 
+     function Jm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.tY)];
+       var xm
+     }
+ 
+ ... (115 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L32-L56` → after: `L1452-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1452-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1452-L1482) · [Before (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L32-L56)

```diff
-       const {
-         t: mm
-       } = (0, Am.I)(), [Hm] = (0, dm.useState)(bm);
-       return (0, dm.useEffect)((() => am), []), (0, Rm.jsxs)(Pm.g, {
-         children: [(0, Rm.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, Rm.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, Rm.jsx)("h1", {
-               className: "FullyFancyText",
-               children: mm("giftCard:heading")
-             })
-           }), (0, Rm.jsx)(Fm.d, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (9 more removed lines; see GitHub link above)
+       if (null !== Om) return Om;
+       const mm = [],
+         xm = [],
+         Qm = [],
+         nm = [];
+       for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
+       return Om = {
+         leafBeds: mm,
+         woolBeds: xm,
+         strongBeds: Qm,
+         beds: [...mm, ...xm, ...Qm],
+         bedHeads: nm
+       }, Om
+     }
+     const gm = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L59` → after: `L1485-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1485-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1485-L1517) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/333.js#L59)

```diff
-   43508: () => {}
+   43041: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       g: () => Xm,
+       h: () => Ym,
+       k: () => Om,
+       o: () => cm,
+       p: () => am,
+       q: () => gm
+     });
+     let am = function(mm) {
+         return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
+       }({}),
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43636: (mm, Hm, Um) => {
+   43068: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       b: () => Lm
+       d: () => ba,
+       ungzip: () => Fa
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L18` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L11-L12) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L12-L18)

```diff
-       return new Promise(((Hm, Um) => {
-         mm.onsuccess = () => {
-           Hm(mm.result)
-         }, mm.onerror = () => {
-           Um(mm.error)
-         }
-       }))
+       let xm = mm.length;
+       for (; --xm >= 0;) mm[xm] = 0
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L34-L35) · [Before (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L21-L35)

```diff
-     function Dm(mm) {
-       return new Promise(((Hm, Um) => {
-         mm.oncomplete = () => {
-           Hm()
-         }, mm.onerror = () => {
-           Um(mm.error)
-         }, mm.onabort = () => {
-           var Hm;
-           Um(null !== (Hm = mm.error) && void 0 !== Hm ? Hm : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function Bm(mm) {
-       return IDBKeyRange.bound([mm], [mm, []])
+     function Pm(mm, xm, Qm, am, Xm) {
+       this.static_tree = mm, this.extra_bits = xm, this.extra_base = Qm, this.elems = am, this.max_length = Xm, this.has_stree = mm && mm.length
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L39` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L40) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L39)

```diff
-       return IDBKeyRange.bound([mm, Hm], [mm, Hm, []])
+       this.dyn_tree = mm, this.max_code = 0, this.stat_desc = xm
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L41-L52` → after: `L42-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L42-L66) · [Before (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L41-L52)

```diff
-     class Lm {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     am(um);
+     const km = mm => mm < 256 ? bm[mm] : bm[256 + (mm >>> 7)],
+       om = (mm, xm) => {
+         mm.pending_buf[mm.pending++] = 255 & xm, mm.pending_buf[mm.pending++] = xm >>> 8 & 255
+       },
+       Sm = (mm, xm, Qm) => {
+         mm.bi_valid > 16 - Qm ? (mm.bi_buf |= xm << mm.bi_valid & 65535, om(mm, mm.bi_buf), mm.bi_buf = xm >> 16 - mm.bi_valid, mm.bi_valid += Qm - 16) : (mm.bi_buf |= xm << mm.bi_valid & 65535, mm.bi_valid += Qm)
+       },
+       Tm = (mm, xm, Qm) => {
+         Sm(mm, Qm[2 * xm], Qm[2 * xm + 1])
+       },
+       rm = (mm, xm) => {
+         let Qm = 0;
+         do {
+           Qm |= 1 & mm, mm >>>= 1, Qm <<= 1
+         } while (--xm > 0);
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L54-L83` → after: `L68-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L68-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L68-L128) · [Before (L54-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L54-L83)

```diff
-       }
-       putRecording(mm) {
-         this.write(["recordings"], (Hm => {
-           Hm.objectStore("recordings").put(mm)
-         }))
-       }
-       putVideoSequence(mm, Hm, Um) {
-         this.write(["recordings", "videoSequences"], (dm => {
-           dm.objectStore("recordings").put(mm), dm.objectStore("videoSequences").put({
-             recordingId: mm.recordingId,
-             segmentId: Hm,
-             sequence: Um
-           })
-         }))
-       }
-       appendVideo(mm, Hm) {
- ... (14 more removed lines; see GitHub link above)
+       },
+       sm = mm => {
+         let xm;
+         for (xm = 0; xm < Om; xm++) mm.dyn_ltree[2 * xm] = 0;
+         for (xm = 0; xm < nm; xm++) mm.dyn_dtree[2 * xm] = 0;
+         for (xm = 0; xm < 19; xm++) mm.bl_tree[2 * xm] = 0;
+         mm.dyn_ltree[512] = 1, mm.opt_len = mm.static_len = 0, mm.last_lit = mm.matches = 0
+       },
+       Gm = mm => {
+         mm.bi_valid > 8 ? om(mm, mm.bi_buf) : mm.bi_valid > 0 && (mm.pending_buf[mm.pending++] = mm.bi_buf), mm.bi_buf = 0, mm.bi_valid = 0
+       },
+       fm = (mm, xm, Qm, am) => {
+         const Xm = 2 * xm,
+           Om = 2 * Qm;
+         return mm[Xm] < mm[Om] || mm[Xm] === mm[Om] && am[xm] <= am[Qm]
+       },
+ ... (45 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L85-L170` → after: `L130-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L130-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L130-L208) · [Before (L85-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L85-L170)

```diff
-         }))
-       }
-       removeVideoChunks(mm, Hm) {
-         this.write(["videoChunks"], (Um => {
-           Um.objectStore("videoChunks").delete(Pm(mm, Hm))
-         }))
-       }
-       removeVideo(mm, Hm) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Um => {
-           Um.objectStore("videoHeaders").delete([mm, Hm]), Um.objectStore("videoChunks").delete(Pm(mm, Hm)), Um.objectStore("videoSequences").delete([mm, Hm]), Um.objectStore("videoProgress").delete([mm, Hm])
-         }))
-       }
-       putTelemetry(mm) {
-         this.write(["telemetry"], (Hm => {
-           Hm.objectStore("telemetry").put(mm)
-         }))
- ... (70 more removed lines; see GitHub link above)
+         })(mm, xm), dm(Qm, Km, mm.bl_count)
+       },
+       wm = (mm, xm, Qm) => {
+         let am, Xm, Om = -1,
+           nm = xm[1],
+           gm = 0,
+           Ym = 7,
+           cm = 4;
+         for (0 === nm && (Ym = 138, cm = 3), xm[2 * (Qm + 1) + 1] = 65535, am = 0; am <= Qm; am++) Xm = nm, nm = xm[2 * (am + 1) + 1], ++gm < Ym && Xm === nm || (gm < cm ? mm.bl_tree[2 * Xm] += gm : 0 !== Xm ? (Xm !== Om && mm.bl_tree[2 * Xm]++, mm.bl_tree[32]++) : gm <= 10 ? mm. … [truncated]
+       },
+       Im = (mm, xm, Qm) => {
+         let am, Xm, Om = -1,
+           nm = xm[1],
+           gm = 0,
+           Ym = 7,
+           cm = 4;
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L172-L203` → after: `L210-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L210-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L210-L349) · [Before (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L172-L203)

```diff
-       }
-       async deleteRecording(mm) {
-         const Hm = (await this.open()).transaction([...xm], "readwrite");
-         Hm.objectStore("recordings").delete(mm);
-         for (const Um of xm.slice(1)) Hm.objectStore(Um).delete(Bm(mm));
-         await Dm(Hm)
-       }
-       async forgetSent(mm, Hm) {
-         const Um = (await this.open()).transaction([...xm], "readwrite"),
-           {
-             recordingId: dm
-           } = mm;
-         Um.objectStore("recordings").put(mm);
-         for (const xm of Hm.videoSegmentIds) Um.objectStore("videoHeaders").delete([dm, xm]), Um.objectStore("videoChunks").delete(Pm(dm, xm)), Um.objectStore("videoSequences").delete([dm, xm]), Um.objectStore("videoProgress").delete([dm, xm]);
-         for (const xm of Hm.telemetrySequences) Um.objectStore("telemetry").delete([dm, xm]);
-         for (const xm of Hm.domSequences) Um.objectStore("dom").delete([dm, xm]);
- ... (16 more removed lines; see GitHub link above)
+       };
+     var Mm = (mm, xm, Qm, am) => {
+       let Xm = 65535 & mm,
+         Om = mm >>> 16 & 65535,
+         nm = 0;
+       for (; 0 !== Qm;) {
+         nm = Qm > 2e3 ? 2e3 : Qm, Qm -= nm;
+         do {
+           Xm = Xm + xm[am++] | 0, Om = Om + Xm | 0
+         } while (--nm);
+         Xm %= 65521, Om %= 65521
+       }
+       return Xm | Om << 16
+     };
+     const im = new Uint32Array((() => {
+       let mm, xm = [];
+ ... (124 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L205-L223` → after: `L351-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L351-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L351-L390) · [Before (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L205-L223)

```diff
-         };
-         null === this.db ? this.open().then(dm, (mm => {
-           this.fail(mm)
-         })) : dm(this.db)
-       }
-       fail(mm) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
-       }
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const mm = mm => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
-         };
-         try {
-           const Hm = this.db.transaction(["domTail"], "readwrite");
-           for (const mm of this.tailRecordings) Hm.objectStore("domTail").delete(Bm(mm));
- ... (3 more removed lines; see GitHub link above)
+         } while ((xm = ym[xm & Km]) > Ym && 0 !== --Xm);
+         return nm <= mm.lookahead ? nm : mm.lookahead
+       },
+       hx = mm => {
+         const xm = mm.w_size;
+         let Qm, am, Xm, Om, nm;
+         do {
+           if (Om = mm.window_size - mm.lookahead - mm.strstart, mm.strstart >= xm + (xm - Px)) {
+             mm.window.set(mm.window.subarray(xm, xm + xm), 0), mm.match_start -= xm, mm.strstart -= xm, mm.block_start -= xm, am = mm.hash_size, Qm = am;
+             do {
+               Xm = mm.head[--Qm], mm.head[Qm] = Xm >= xm ? Xm - xm : 0
+             } while (--am);
+             am = xm, Qm = am;
+             do {
+               Xm = mm.prev[--Qm], mm.prev[Qm] = Xm >= xm ? Xm - xm : 0
+             } while (--am);
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L225-L260` → after: `L392-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L392-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L392-L399) · [Before (L225-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L225-L260)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((mm, Hm) => {
-           const Um = indexedDB.open(dm.j, 5);
-           Um.onupgradeneeded = mm => {
-             const Hm = Um.result;
-             mm.oldVersion < 1 && (Hm.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), Hm.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Hm.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), Hm.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Hm.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (20 more removed lines; see GitHub link above)
+         return mm.insert = mm.strstart < 2 ? mm.strstart : 2, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (rx(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
+       },
+       Nx = (mm, xm) => {
+         let Qm, am, Xm;
+         for (;;) {
+           if (mm.lookahead < Px) {
+             if (hx(mm), mm.lookahead < Px && xm === mx) return 1;
+             if (0 === mm.lookahead) break
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L262-L307` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L401-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L401-L409) · [Before (L262-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L262-L307)

```diff
-         })), this.opening
-       }
-     }
-   },
-   43601: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Pm,
-       f: () => Am,
-       i: () => Bm
-     });
-     var dm = Um(43579);
-     const xm = new TextEncoder;
- 
-     function Am(mm, Hm) {
-       return new Blob([xm.encode(`${JSON.stringify(mm)}\n`), Hm], {
-         type: "text/plain"
- ... (30 more removed lines; see GitHub link above)
+           if (Qm = 0, mm.lookahead >= 3 && (mm.ins_h = Sx(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Qm = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), mm.prev_length = mm.match_length, mm.prev_match = mm.match_start, mm.match_length  … [truncated]
+             Xm = mm.strstart + mm.lookahead - 3, am = Rm(mm, mm.strstart - 1 - mm.prev_match, mm.prev_length - 3), mm.lookahead -= mm.prev_length - 1, mm.prev_length -= 2;
+             do {
+               ++mm.strstart <= Xm && (mm.ins_h = Sx(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Qm = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart)
+             } while (0 !== --mm.prev_length);
+             if (mm.match_available = 0, mm.match_length = 2, mm.strstart++, am && (rx(mm, !1), 0 === mm.strm.avail_out)) return 1
+           } else if (mm.match_available) {
+             if (am = Rm(mm, 0, mm.window[mm.strstart - 1]), am && rx(mm, !1), mm.strstart++, mm.lookahead--, 0 === mm.strm.avail_out) return 1
+           } else mm.match_available = 1, mm.strstart++, mm.lookahead--
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L309-L347` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L411-L412) · [Before (L309-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L309-L347)

```diff
-         return "refused" === Lm.outcome ? (console.info(`Session replay's part joiner refused to relay (${Lm.reason}); uploading straight to storage.`), this.refused = !0, null) : Lm.status
-       }
-       beacon(mm, Hm, Um, dm) {
-         if (this.goesDirect(Hm, Um)) return null;
-         const xm = Am({
-           token: this.token,
-           contentType: Um,
-           target: mm
-         }, Hm);
-         return dm.sendUploadBeacon(this.relay.url, xm, xm.size)
-       }
-       goesDirect(mm, Hm) {
-         return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === Hm
-       }
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         return mm.match_available && (am = Rm(mm, 0, mm.window[mm.strstart - 1]), mm.match_available = 0), mm.insert = mm.strstart < 2 ? mm.strstart : 2, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (rx(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
+       };
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L349-L350` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L414-L415) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L349-L350)

```diff
-     function Bm(mm) {
-       return 6e4 + Math.ceil(mm / 16384 * 1e3)
+     function wx(mm, xm, Qm, am, Xm) {
+       this.good_length = mm, this.max_lazy = xm, this.nice_length = Qm, this.max_chain = am, this.func = Xm
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L352-L361` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L417-L427) · [Before (L352-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L352-L361)

```diff
- 
-     function Pm(mm, Hm, Um) {
-       const xm = new FormData;
-       let Am = Hm.byteLength + Dm;
-       for (const [Dm, Bm] of Object.entries(mm.fields)) xm.append(Dm, Bm), Am += (0, dm.j)(Dm) + (0, dm.j)(Bm);
-       return xm.append("file", new Blob([Hm], {
-         type: Um
-       })), {
-         form: xm,
-         byteLength: Am
+     const Ix = [new wx(0, 0, 0, 0, ((mm, xm) => {
+       let Qm = 65535;
+       for (Qm > mm.pending_buf_size - 5 && (Qm = mm.pending_buf_size - 5);;) {
+         if (mm.lookahead <= 1) {
+           if (hx(mm), 0 === mm.lookahead && xm === mx) return 1;
+           if (0 === mm.lookahead) break
+         }
+         mm.strstart += mm.lookahead, mm.lookahead = 0;
+         const am = mm.block_start + Qm;
+         if ((0 === mm.strstart || mm.strstart >= am) && (mm.lookahead = mm.strstart - am, mm.strstart = am, rx(mm, !1), 0 === mm.strm.avail_out)) return 1;
+         if (mm.strstart - mm.block_start >= mm.w_size - Px && (rx(mm, !1), 0 === mm.strm.avail_out)) return 1
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L363-L371` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L429-L430) · [Before (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L363-L371)

```diff
-     }
- 
-     function Lm(mm, Hm, Um) {
-       return new Am.b(`Segment ${mm} failed with ${Hm}${null===Um?"":` (${Um})`}`, Hm, Um)
-     }
- 
-     function Fm(mm) {
-       if (mm < 200 || mm > 299) throw Lm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
+       return mm.insert = 0, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : (mm.strstart > mm.block_start && (rx(mm, !1), mm.strm.avail_out), 1)
+     })), new wx(4, 4, 8, 4, Ux), new wx(4, 5, 16, 8, Ux), new wx(4, 6, 32, 32, Ux), new wx(4, 4, 16, 16, Nx), new wx(8, 16, 32, 32, Nx), new wx(8, 16, 128, 128, Nx), new wx(8, 32, 128, 256, Nx), new wx(32, 128, 258, 1024, Nx), new wx(32, 258, 258, 4096, Nx)];
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L373-L385` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L432-L433) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L373-L385)

```diff
-     function hm(mm, Hm) {
-       if ((mm < 200 || mm > 299) && (!Hm || 412 !== mm)) throw Lm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function bm(mm) {
-       var Hm, Um;
-       if (mm.ok) return null;
-       let dm;
-       try {
-         dm = await mm.text()
-       } catch (xm) {
-         return console.warn("Session replay couldn't read storage's error answer", xm), null
-       }
-       return null !== (Hm = null === (Um = /<Code>([^<]+)<\/Code>/.exec(dm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
+     function Ex() {
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Dx, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L387-L388` → after: `L435-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L435-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L435-L442) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L387-L388)

```diff
-     class am {
-       constructor(mm) {
+     const Bx = mm => {
+         if (!mm || !mm.state) return Zx(mm, gx);
+         mm.total_in = mm.total_out = 0, mm.data_type = Vx;
+         const xm = mm.state;
+         return xm.pending = 0, xm.pending_out = 0, xm.wrap < 0 && (xm.wrap = -xm.wrap), xm.status = xm.wrap ? 42 : Jx, mm.adler = 2 === xm.wrap ? 0 : 1, xm.last_flush = mx, zm(xm), Ox
+       },
+       px = mm => {
+         const xm = Bx(mm);
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L390-L461` → after: `L444-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L444-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L444-L535) · [Before (L390-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L390-L461)

```diff
-         let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Um.deadline, this.relay = null !== (Hm = Um.relay) && void 0 !== Hm ? Hm : null
-       }
-       requestPutUrl(mm) {
-         return this.presign(mm)
-       }
-       requestPostTargets(mm) {
-         return this.presign(mm)
-       }
-       async presign(mm) {
-         const Hm = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(mm),
- ... (56 more removed lines; see GitHub link above)
+         return xm === Ox && ((Qm = mm.state).window_size = 2 * Qm.w_size, ox(Qm.head), Qm.max_lazy_match = Ix[Qm.level].max_lazy, Qm.good_match = Ix[Qm.level].good_length, Qm.nice_match = Ix[Qm.level].nice_length, Qm.max_chain_length = Ix[Qm.level].max_chain, Qm.strstart = 0, Qm. … [truncated]
+       },
+       lx = (mm, xm, Qm, am, Xm, Om) => {
+         if (!mm) return gx;
+         let nm = 1;
+         if (xm === cx && (xm = 6), am < 0 ? (nm = 0, am = -am) : am > 15 && (nm = 2, am -= 16), Xm < 1 || Xm > 9 || Qm !== Dx || am < 8 || am > 15 || xm < 0 || xm > 9 || Om < 0 || Om > Fx) return Zx(mm, gx);
+         8 === am && (am = 9);
+         const gm = new Ex;
+         return mm.state = gm, gm.strm = mm, gm.wrap = nm, gm.gzhead = null, gm.w_bits = am, gm.w_size = 1 << gm.w_bits, gm.w_mask = gm.w_size - 1, gm.hash_bits = Xm + 7, gm.hash_size = 1 << gm.hash_bits, gm.hash_mask = gm.hash_size - 1, gm.hash_shift = ~~((gm.hash_bits + 3 - 1) / … [truncated]
+       };
+     var Mx = {
+       deflateInit: (mm, xm) => lx(mm, xm, Dx, 15, 8, bx),
+       deflateInit2: lx,
+       deflateReset: px,
+       deflateResetKeep: Bx,
+       deflateSetHeader: (mm, xm) => mm && mm.state ? 2 !== mm.state.wrap ? gx : (mm.state.gzhead = xm, Ox) : gx,
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L472` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L537-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L537-L553) · [Before (L463-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L463-L472)

```diff
-       }
-       async requestPostTargets(mm) {
-         return {
-           targets: Array.from({
-             length: mm.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+         return xm !== ax ? Ox : Xm.wrap <= 0 ? nx : (2 === Xm.wrap ? (dx(Xm, 255 & mm.adler), dx(Xm, mm.adler >> 8 & 255), dx(Xm, mm.adler >> 16 & 255), dx(Xm, mm.adler >> 24 & 255), dx(Xm, 255 & mm.total_in), dx(Xm, mm.total_in >> 8 & 255), dx(Xm, mm.total_in >> 16 & 255), dx(Xm … [truncated]
+       },
+       deflateEnd: mm => {
+         if (!mm || !mm.state) return gx;
+         const xm = mm.state.status;
+         return 42 !== xm && 69 !== xm && 73 !== xm && 91 !== xm && xm !== tx && xm !== Jx && xm !== Ax ? Zx(mm, gx) : (mm.state = null, xm === Jx ? Zx(mm, Yx) : Ox)
+       },
+       deflateSetDictionary: (mm, xm) => {
+         let Qm = xm.length;
+         if (!mm || !mm.state) return gx;
+         const am = mm.state,
+           Xm = am.wrap;
+         if (2 === Xm || 1 === Xm && 42 !== am.status || am.lookahead) return gx;
+         if (1 === Xm && (mm.adler = Mm(mm.adler, xm, Qm, 0)), am.wrap = 0, Qm >= am.w_size) {
+           0 === Xm && (ox(am.head), am.strstart = 0, am.block_start = 0, am.insert = 0);
+           let mm = new Uint8Array(am.w_size);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L474-L526` → after: `L555-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L555-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L555-L564) · [Before (L474-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L474-L526)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
-     }
-   },
-   43550: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
-     var dm = Um(42325),
-       xm = Um.n(dm);
- 
- ... (37 more removed lines; see GitHub link above)
+         const Om = mm.avail_in,
+           nm = mm.next_in,
+           gm = mm.input;
+         for (mm.avail_in = Qm, mm.next_in = 0, mm.input = xm, hx(am); am.lookahead >= 3;) {
+           let mm = am.strstart,
+             xm = am.lookahead - 2;
+           do {
+             am.ins_h = Sx(am, am.ins_h, am.window[mm + 3 - 1]), am.prev[mm & am.w_mask] = am.head[am.ins_h], am.head[am.ins_h] = mm, mm++
+           } while (--xm);
+           am.strstart = mm, am.lookahead = 2, hx(am)
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L528-L561` → after: `L566-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L566-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L566-L577) · [Before (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L528-L561)

```diff
-         return this.worker.onmessage = mm => {
-           const {
-             id: Hm,
-             bytes: Um,
-             inflatedBytes: dm
-           } = mm.data, xm = this.waiting.get(Hm);
-           this.waiting.delete(Hm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === xm || void 0 === xm || xm.resolve({
-             bytes: Um,
-             inflatedBytes: dm
-           })
-         }, this.worker.onerror = mm => {
-           this.broke(mm.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return am.strstart += am.lookahead, am.block_start = am.strstart, am.insert = am.lookahead, am.lookahead = 0, am.match_length = am.prev_length = 2, am.match_available = 0, mm.next_in = nm, mm.input = gm, mm.avail_in = Om, am.wrap = Xm, Ox
+       },
+       deflateInfo: "pako deflate (from Nodeca project)"
+     };
+     const ix = (mm, xm) => Object.prototype.hasOwnProperty.call(mm, xm);
+     var Wx = function(mm) {
+         const xm = Array.prototype.slice.call(arguments, 1);
+         for (; xm.length;) {
+           const Qm = xm.shift();
+           if (Qm) {
+             if ("object" !== typeof Qm) throw new TypeError(Qm + "must be non-object");
+             for (const xm in Qm) ix(Qm, xm) && (mm[xm] = Qm[xm])
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L563-L565` → after: `L579-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L579-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L579-L596) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L563-L565)

```diff
-           of this.waiting.values()) Um(mm);
-         this.waiting.clear()
-       }
+         }
+         return mm
+       },
+       jx = mm => {
+         let xm = 0;
+         for (let am = 0, Xm = mm.length; am < Xm; am++) xm += mm[am].length;
+         const Qm = new Uint8Array(xm);
+         for (let am = 0, Xm = 0, Om = mm.length; am < Om; am++) {
+           let xm = mm[am];
+           Qm.set(xm, Xm), Xm += xm.length
+         }
+         return Qm
+       };
+     let qx = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L567-L572` → after: `L598-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L598-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L598-L654) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L567-L572)

```diff
-   },
-   43523: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     var dm = Um(43530);
+     const zx = new Uint8Array(256);
+     for (let Da = 0; Da < 256; Da++) zx[Da] = Da >= 252 ? 6 : Da >= 248 ? 5 : Da >= 240 ? 4 : Da >= 224 ? 3 : Da >= 192 ? 2 : 1;
+     zx[254] = zx[254] = 1;
+     var Lx = mm => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(mm);
+         let xm, Qm, am, Xm, Om, nm = mm.length,
+           gm = 0;
+         for (Xm = 0; Xm < nm; Xm++) Qm = mm.charCodeAt(Xm), 55296 === (64512 & Qm) && Xm + 1 < nm && (am = mm.charCodeAt(Xm + 1), 56320 === (64512 & am) && (Qm = 65536 + (Qm - 55296 << 10) + (am - 56320), Xm++)), gm += Qm < 128 ? 1 : Qm < 2048 ? 2 : Qm < 65536 ? 3 : 4;
+         for (xm = new Uint8Array(gm), Om = 0, Xm = 0; Om < gm; Xm++) Qm = mm.charCodeAt(Xm), 55296 === (64512 & Qm) && Xm + 1 < nm && (am = mm.charCodeAt(Xm + 1), 56320 === (64512 & am) && (Qm = 65536 + (Qm - 55296 << 10) + (am - 56320), Xm++)), Qm < 128 ? xm[Om++] = Qm : Qm < 20 … [truncated]
+         return xm
+       },
+       Cx = (mm, xm) => {
+         const Qm = xm || mm.length;
+         if ("function" === typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(mm.subarray(0, xm));
+         let am, Xm;
+         const Om = new Array(2 * Qm);
+ ... (41 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L575-L578` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L657-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L657-L672) · [Before (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L575-L578)

```diff
-       const Hm = (new TextEncoder).encode(mm);
-       return {
-         bytes: (0, dm.e)(Hm),
-         inflatedBytes: Hm.byteLength
+       this.options = Wx({
+         level: gQ,
+         method: vQ,
+         vy: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: YQ
+       }, mm || {});
+       let xm = this.options;
+       xm.raw && xm.windowBits > 0 ? xm.windowBits = -xm.windowBits : xm.gzip && xm.windowBits > 0 && xm.windowBits < 16 && (xm.windowBits += 16), this.err = 0, this.DK = "", this.ended = !1, this.chunks = [], this.strm = new Hx, this.strm.avail_out = 0;
+       let Qm = Mx.deflateInit2(this.strm, xm.level, xm.method, xm.windowBits, xm.memLevel, xm.strategy);
+       if (Qm !== OQ) throw new Error(jm[Qm]);
+       if (xm.header && Mx.deflateSetHeader(this.strm, xm.header), xm.dictionary) {
+         let mm;
+         if (mm = "string" === typeof xm.dictionary ? Lx(xm.dictionary) : "[object ArrayBuffer]" === mQ.call(xm.dictionary) ? new Uint8Array(xm.dictionary) : xm.dictionary, Qm = Mx.deflateSetDictionary(this.strm, mm), Qm !== OQ) throw new Error(jm[Qm]);
+         this._dict_set = !0
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L589-L592` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L676-L679) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L589-L592)

```diff
-     function Am() {
-       const mm = performance.now(),
-         Hm = Date.now();
-       return Math.abs(Hm - (mm + xm)) > dm && (xm = Hm - mm), mm + xm
+     function KQ(mm, xm) {
+       const Qm = new cQ(xm);
+       if (Qm.push(mm, !0), Qm.err) throw Qm.DK || jm[Qm.err];
+       return Qm.result
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L594-L610` → after: `L681-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L681-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L681-L844) · [Before (L594-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L594-L610)

```diff
-   },
-   43560: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
-     var dm = Um(43566),
-       xm = Um(43575),
-       Am = Um(1478);
- 
-     function Dm() {
-       return {
-         segmentUploadUrl: `${Am.clientSideServerUrls.indexUrl}${dm.r}`,
-         manifestUrl: `${Am.clientSideServerUrls.indexUrl}${dm.j}`,
-         timeline: {
-           url: `${Am.clientSideServerUrls.indexUrl}${xm.l}`,
-           maxEvents: xm.e,
- ... (1 more removed lines; see GitHub link above)
+     cQ.prototype.push = function(mm, xm) {
+       const Qm = this.strm,
+         am = this.options.vy;
+       let Xm, Om;
+       if (this.ended) return !1;
+       for (Om = xm === ~~xm ? xm : !0 === xm ? XQ : xQ, "string" === typeof mm ? Qm.input = Lx(mm) : "[object ArrayBuffer]" === mQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;)
+         if (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), (Om === QQ || Om === aQ) && Qm.avail_out <= 6) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
+         else {
+           if (Xm = Mx.deflate(Qm, Om), Xm === nQ) return Qm.next_out > 0 && this.onData(Qm.output.subarray(0, Qm.next_out)), Xm = Mx.deflateEnd(this.strm), this.onEnd(Xm), this.ended = !0, Xm === OQ;
+           if (0 !== Qm.avail_out) {
+             if (Om > 0 && Qm.next_out > 0) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
+             else if (0 === Qm.avail_in) break
+           } else this.onData(Qm.output)
+         } return !0
+     }, cQ.prototype.onData = function(mm) {
+       this.chunks.push(mm)
+ ... (148 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L613-L622` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L847-L861) · [Before (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L613-L622)

```diff
-     }
-   },
-   43579: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => xm,
-       g: () => Dm,
-       j: () => Am
-     });
-     var dm = Um(2263);
-     const xm = 32768;
+       return 0 !== om && (Xm[Fm + om] = Vm - Am << 24 | 64 << 16), gm.bits = tm, 0
+     };
+     const {
+       Z_FINISH: tQ,
+       Z_BLOCK: JQ,
+       Z_TREES: AQ,
+       Z_OK: ZQ,
+       Z_STREAM_END: kQ,
+       Z_NEED_DICT: oQ,
+       Z_STREAM_ERROR: SQ,
+       Z_DATA_ERROR: TQ,
+       Z_MEM_ERROR: rQ,
+       Z_BUF_ERROR: dQ,
+       Z_DEFLATED: sQ
+     } = qm, GQ = 12, fQ = 30, hQ = mm => (mm >>> 24 & 255) + (mm >>> 8 & 65280) + ((65280 & mm) << 8) + ((255 & mm) << 24);
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L624-L625` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L863-L864) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L624-L625)

```diff
-     function Am(mm) {
-       return (new TextEncoder).encode(mm).byteLength
+     function UQ() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L627-L636` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L866-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L866-L876) · [Before (L627-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L627-L636)

```diff
-     const Dm = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(mm, Hm, Um, xm, Am) {
-         if (this.inFlightBytes + Um > 49152) return await fetch(mm, Hm);
-         this.inFlightBytes += Um, this.countLabel(xm, 1), null === Am || void 0 === Am || Am(!0);
-         const Dm = () => {
-           this.inFlightBytes -= Um, this.countLabel(xm, -1)
-         };
+     const NQ = mm => {
+         if (!mm || !mm.state) return SQ;
+         const xm = mm.state;
+         return mm.total_in = mm.total_out = xm.total = 0, mm.DK = "", xm.wrap && (mm.adler = 1 & xm.wrap), xm.mode = 1, xm.last = 0, xm.havedict = 0, xm.dmax = 32768, xm.head = null, xm.hold = 0, xm.bits = 0, xm.lencode = xm.lendyn = new Int32Array(852), xm.distcode = xm.distdyn  … [truncated]
+       },
+       wQ = mm => {
+         if (!mm || !mm.state) return SQ;
+         const xm = mm.state;
+         return xm.wsize = 0, xm.whave = 0, xm.wnext = 0, NQ(mm)
+       },
+       IQ = (mm, xm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L638-L646` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L878-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L878-L903) · [Before (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L638-L646)

```diff
-         try {
-           Bm = await fetch(mm, {
-             ...Hm,
-             keepalive: !0
-           })
-         } catch (Lm) {
-           var Pm;
-           if (Dm(), null !== (Pm = Hm.signal) && void 0 !== Pm && Pm.aborted || (0, dm.d)()) throw Lm;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", Lm), null === Am || void 0 === Am || Am(!1), await fetch(mm, Hm)
+         if (!mm || !mm.state) return SQ;
+         const am = mm.state;
+         return xm < 0 ? (Qm = 0, xm = -xm) : (Qm = 1 + (xm >> 4), xm < 48 && (xm &= 15)), xm && (xm < 8 || xm > 15) ? SQ : (null !== am.window && am.wbits !== xm && (am.window = null), am.wrap = Qm, am.wbits = xm, wQ(mm))
+       },
+       EQ = (mm, xm) => {
+         if (!mm) return SQ;
+         const Qm = new UQ;
+         mm.state = Qm, Qm.window = null;
+         const am = IQ(mm, xm);
+         return am !== ZQ && (mm.state = null), am
+       };
+     let BQ, pQ, lQ = !0;
+     const MQ = mm => {
+         if (lQ) {
+           BQ = new Int32Array(512), pQ = new Int32Array(32);
+           let xm = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L648-L710` → after: `L905-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L905-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L905-L1324) · [Before (L648-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L648-L710)

```diff
-         return Dm(), Bm
-       }
-       isInFlight(mm) {
-         var Hm;
-         return (null !== (Hm = this.inFlightLabels.get(mm)) && void 0 !== Hm ? Hm : 0) > 0
-       }
-       sendBeacon(mm, Hm) {
-         const Um = Am(Hm);
-         return !(this.inFlightBytes + Um > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([Hm], {
-           type: "text/plain"
-         })), Um)
-       }
-       sendUploadBeacon(mm, Hm, Um) {
-         return !(this.inFlightBytes + Um > 40960) && this.beaconSent(navigator.sendBeacon(mm, Hm), Um)
-       }
-       countLabel(mm, Hm) {
- ... (47 more removed lines; see GitHub link above)
+         mm.lencode = BQ, mm.lenbits = 9, mm.distcode = pQ, mm.distbits = 5
+       },
+       iQ = (mm, xm, Qm, am) => {
+         let Xm;
+         const Om = mm.state;
+         return null === Om.window && (Om.wsize = 1 << Om.wbits, Om.wnext = 0, Om.whave = 0, Om.window = new Uint8Array(Om.wsize)), am >= Om.wsize ? (Om.window.set(xm.subarray(Qm - Om.wsize, Qm), 0), Om.wnext = 0, Om.whave = Om.wsize) : (Xm = Om.wsize - Om.wnext, Xm > am && (Xm =  … [truncated]
+       };
+     var WQ = {
+       inflateReset: wQ,
+       inflateReset2: IQ,
+       inflateResetKeep: NQ,
+       inflateInit: mm => EQ(mm, 15),
+       inflateInit2: EQ,
+       inflate: (mm, xm) => {
+         let Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om = 0;
+         const Sm = new Uint8Array(4);
+ ... (404 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L712-L745` → after: `L1326-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1326-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1326-L1336) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L712-L745)

```diff
-     function Bm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
-       const {
-         domSegments: Bm,
-         ...Pm
-       } = mm.manifest, Lm = () => ({
-         ...mm,
-         manifest: {
-           ...Pm,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), Fm = (0, dm.j)(JSON.stringify(Lm())), hm = [];
-       let bm = {
- ... (18 more removed lines; see GitHub link above)
+     function aa(mm) {
+       this.options = Wx({
+         vy: 65536,
+         windowBits: 15,
+         to: ""
+       }, mm || {});
+       const xm = this.options;
+       xm.raw && xm.windowBits >= 0 && xm.windowBits < 16 && (xm.windowBits = -xm.windowBits, 0 === xm.windowBits && (xm.windowBits = -15)), !(xm.windowBits >= 0 && xm.windowBits < 16) || mm && mm.windowBits || (xm.windowBits += 32), xm.windowBits > 15 && xm.windowBits < 48 && 0 = … [truncated]
+       let Qm = WQ.inflateInit2(this.strm, xm.windowBits);
+       if (Qm !== CQ) throw new Error(jm[Qm]);
+       if (this.header = new jQ, WQ.inflateGetHeader(this.strm, this.header), xm.dictionary && ("string" === typeof xm.dictionary ? xm.dictionary = Lx(xm.dictionary) : "[object ArrayBuffer]" === qQ.call(xm.dictionary) && (xm.dictionary = new Uint8Array(xm.dictionary)), xm.raw && ( … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L748-L773` → after: `L1339-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1339-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1339-L1342) · [Before (L748-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L748-L773)

```diff
-     function Pm(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm;
-       return Bm(mm, function(mm) {
-         var Hm;
-         return [...mm.creatorGrants.map((mm => ({
-           list: "creatorGrants",
-           value: mm
-         }))), ...mm.manifest.games.map((mm => ({
-           list: "games",
-           value: mm
-         }))), ...mm.manifest.videoSegments.map((mm => ({
-           list: "videoSegments",
-           value: mm
-         }))), ...mm.manifest.telemetrySegments.map((mm => ({
-           list: "telemetrySegments",
-           value: mm
- ... (10 more removed lines; see GitHub link above)
+     function Xa(mm, xm) {
+       const Qm = new aa(xm);
+       if (Qm.push(mm), Qm.err) throw Qm.DK || jm[Qm.err];
+       return Qm.result
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L775-L783` → after: `L1344-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1344-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1344-L1369) · [Before (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L775-L783)

```diff
-   },
-   43607: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     class dm extends Error {
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(mm), this.status = Hm, this.storageCode = Um
+     aa.prototype.push = function(mm, xm) {
+       const Qm = this.strm,
+         am = this.options.vy,
+         Xm = this.options.dictionary;
+       let Om, nm, gm;
+       if (this.ended) return !1;
+       for (nm = xm === ~~xm ? xm : !0 === xm ? LQ : zQ, "[object ArrayBuffer]" === qQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;) {
+         for (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), Om = WQ.inflate(Qm, nm), Om === HQ && Xm && (Om = WQ.inflateSetDictionary(Qm, Xm), Om === CQ ? Om = WQ.inflate(Qm, nm) : Om === xa && (Om = HQ)); Qm.avail_in > 0 && Om === RQ  … [truncated]
+         switch (Om) {
+           case ma:
+           case xa:
+           case HQ:
+           case Qa:
+             return this.onEnd(Om), this.ended = !0, !1
+         }
+         if (gm = Qm.avail_out, Qm.next_out && (0 === Qm.avail_out || Om === RQ))
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L785-L817` → after: `L1371-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1371-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1371-L1407) · [Before (L785-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/334.js#L785-L817)

```diff
-     }
-   },
-   43575: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm,
-       e: () => Am,
-       g: () => Dm,
-       j: () => Bm,
-       l: () => dm
-     });
-     const dm = "/index/replay/timeline",
-       xm = 102400,
-       Am = 100,
-       Dm = 64,
-       Bm = 32768
-   },
- ... (17 more removed lines; see GitHub link above)
+       return !0
+     }, aa.prototype.onData = function(mm) {
+       this.chunks.push(mm)
+     }, aa.prototype.onEnd = function(mm) {
+       mm === CQ && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = jx(this.chunks)), this.chunks = [], this.err = mm, this.DK = this.strm.DK
+     };
+     var Oa = {
+       Inflate: aa,
+       inflate: Xa,
+       inflateRaw: function(mm, xm) {
+         return (xm = xm || {}).raw = !0, Xa(mm, xm)
+       },
+       ungzip: Xa,
+       constants: qm
+     };
+     const {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/335.js#L4-L7)

```diff
-   44798: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       d: () => xm
+   43160: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Dm
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9-L64` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L8-L17) · [Before (L9-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/335.js#L9-L64)

```diff
-     const dm = "The world isn't loaded, so no blocks can be seen.",
-       xm = "The world isn't loaded, so nothing in it can be seen."
-   },
-   44914: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       $: () => Tm,
-       D: () => Cm,
-       F: () => Gm,
-       G: () => um,
-       K: () => Sm,
-       O: () => em,
-       Q: () => LH,
-       S: () => Jm,
-       V: () => gm,
-       W: () => rm,
-       X: () => zm,
- ... (40 more removed lines; see GitHub link above)
+     Qm(43151);
+     var am = Qm(54),
+       Xm = Qm(2045),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1460),
+       Ym = Qm(7894),
+       cm = Qm(2007),
+       Km = Qm(1523);
+     let ym;
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L71` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L26) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/335.js#L71)

```diff
-       return Km
+       ym = null
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L206` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L32-L56) · [Before (L75-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/335.js#L75-L206)

```diff
-       return tm
-     }
- 
-     function zm() {
-       return (0, Dm.A)() && !tm
-     }
- 
-     function Jm(mm) {
-       let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (mm !== tm) {
-         tm = mm;
-         for (const mm of [...Zm]) mm(tm);
-         Hm && dH()
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, Om.A)(), [xm] = (0, am.useState)(em);
+       return (0, am.useEffect)((() => Fm), []), (0, Vm.jsxs)(Ym.d, {
+         children: [(0, Vm.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, Vm.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, Vm.jsx)("h1", {
+               className: "FullyFancyText",
+               children: mm("giftCard:heading")
+             })
+           }), (0, Vm.jsx)(Km.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L209-L727` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L59) · [Before (L209-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/335.js#L209-L727)

```diff
-   43633: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Rm,
-       g: () => lm,
-       i: () => Im,
-       j: () => Fm,
-       m: () => km,
-       p: () => bm,
-       r: () => Lm,
-       s: () => am,
-       t: () => hm
-     });
-     var dm = Um(42335);
-     const xm = {
-       memoryBytes: () => 0,
-       busy: () => !1
- ... (503 more removed lines; see GitHub link above)
+   43151: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L4)

```diff
-   43648: (mm, Hm, Um) => {
+   43276: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L6-L7)

```diff
-       d: () => NL,
-       h: () => Ea
+       d: () => cm
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L8-L9) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L9-L131)

```diff
-     const dm = "0.9.4",
-       xm = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: dm
-       };
-     var Am = xm;
-     const Dm = "$early_access_features",
-       Bm = "$active_feature_flags",
-       Pm = "$feature_flag_details",
-       Lm = "$feature_flag_errors",
-       Fm = "$feature_flag_evaluated_at",
-       hm = "$feature_flag_request_id",
-       bm = "$minimal_flag_called_events",
-       am = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var am = Qm(7934);
+     const Xm = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L11-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L133-L134)

```diff
-     function aU(mm, Hm) {
-       return -1 !== mm.indexOf(Hm)
+     function Om(mm) {
+       return new Promise(((xm, Qm) => {
+         mm.onsuccess = () => {
+           xm(mm.result)
+         }, mm.onerror = () => {
+           Qm(mm.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L22-L29) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L144-L159)

```diff
-       var Hm;
-       const Um = [];
-       return null !== (Hm = JSON.stringify(mm, (function(mm, Hm) {
-         if ("bigint" == typeof Hm) return Hm.toString();
-         if ("function" != typeof Hm && "symbol" != typeof Hm) {
-           if (Hm instanceof Error) return {
-             name: Hm.name,
-             message: Hm.message,
-             stack: Hm.stack
-           };
-           if (Hm && "object" == typeof Hm) {
-             for (; Um.length > 0 && Um[Um.length - 1] !== this;) Um.pop();
-             if (Um.includes(Hm)) return "[Circular]";
-             Um.push(Hm)
-           }
-           return Hm
+       return new Promise(((xm, Qm) => {
+         mm.oncomplete = () => {
+           xm()
+         }, mm.onerror = () => {
+           Qm(mm.error)
+         }, mm.onabort = () => {
+           var xm;
+           Qm(null !== (xm = mm.error) && void 0 !== xm ? xm : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L31) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L161)

```diff
-       }))) && void 0 !== Hm ? Hm : "null"
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L35) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L191)

```diff
-       return null === mm || "object" != typeof mm
+       return IDBKeyRange.bound([mm], [mm, []])
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L39) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L195)

```diff
-       return {}.toString.call(mm) === `[object ${Hm}]`
+       return IDBKeyRange.bound([mm, xm], [mm, xm, []])
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L41-L43) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L197-L207)

```diff
- 
-     function uU(mm) {
-       switch ({}.toString.call(mm)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return eU(mm, Error)
+     class cm {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L45-L46) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L209-L219)

```diff
-     }
- 
-     function TU(mm) {
-       return "u" > typeof Event && eU(mm, Event)
-     }
- 
-     function eU(mm, Hm) {
-       try {
-         return mm instanceof Hm
-       } catch (mm) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L48-L53) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L221-L231)

```diff
-     }
-     const SU = [!0, "true", 1, "1", "yes"],
-       rU = mm => aU(SU, mm),
-       gU = [!1, "false", 0, "0", "no"];
- 
-     function yU(mm, Hm, Um, dm, xm, Am, Dm) {
-       try {
-         var Bm = mm[Am](Dm),
-           Pm = Bm.value
-       } catch (mm) {
-         return void Um(mm)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L55-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L55-L83) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L233-L248)

```diff
-       Bm.done ? Hm(Pm) : Promise.resolve(Pm).then(dm, xm)
-     }
- 
-     function EU(mm) {
-       return function() {
-         var Hm = this,
-           Um = arguments;
-         return new Promise((function(dm, xm) {
-           var Am = mm.apply(Hm, Um);
- 
-           function Dm(mm) {
-             yU(Am, dm, xm, Dm, Bm, "next", mm)
-           }
- 
-           function Bm(mm) {
-             yU(Am, dm, xm, Dm, Bm, "throw", mm)
+       putRecording(mm) {
+         this.write(["recordings"], (xm => {
+           xm.objectStore("recordings").put(mm)
+         }))
+       }
+       putVideoSequence(mm, xm, Qm) {
+         this.write(["recordings", "videoSequences"], (am => {
+           am.objectStore("recordings").put(mm), am.objectStore("videoSequences").put({
+             recordingId: mm.recordingId,
+             segmentId: xm,
+             sequence: Qm
+           })
+         }))
+       }
+       appendVideo(mm, xm) {
+         this.write(["videoHeaders", "videoChunks"], (Qm => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L253-L279` → after: `L87-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L87-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L87-L95) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L253-L279)

```diff
-     }
-     const VU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       WU = new Map,
-       OU = function(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!mm) return !1;
-         const Um = function(mm, Hm) {
-             let Um = "";
-             for (let dm = 0; Hm.length > dm; dm++) {
-               const mm = Hm[dm];
-               Um += mm.length + ":" + mm
-             }
-             return mm.length + ":" + mm + "|" + Hm.length + ":" + Um
-           }(mm, Hm),
-           dm = WU.get(Um);
-         if (void 0 !== dm) return dm;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(mm, xm) {
+         this.write(["videoChunks"], (Qm => {
+           Qm.objectStore("videoChunks").delete(Ym(mm, xm))
+         }))
+       }
+       removeVideo(mm, xm) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qm => {
+           Qm.objectStore("videoHeaders").delete([mm, xm]), Qm.objectStore("videoChunks").delete(Ym(mm, xm)), Qm.objectStore("videoSequences").delete([mm, xm]), Qm.objectStore("videoProgress").delete([mm, xm])
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L281-L283` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L97-L100) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L281-L283)

```diff
-       _applyRefill(mm, Hm) {
-         const Um = Math.floor((Hm - mm.lastAccess) / this._refillInterval);
-         Um > 0 && (mm.tokens = Math.min(mm.tokens + Um * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Um * this._refillInterval)
+       putTelemetry(mm) {
+         this.write(["telemetry"], (xm => {
+           xm.objectStore("telemetry").put(mm)
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L285-L293` → after: `L102-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L102-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L102-L124) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L285-L293)

```diff
-       consumeRateLimit(mm) {
-         var Hm;
-         const Um = Date.now(),
-           dm = String(mm);
-         let xm = this._buckets[dm];
-         return xm ? this._applyRefill(xm, Um) : (xm = {
-           tokens: this._bucketSize,
-           lastAccess: Um
-         }, this._buckets[dm] = xm), 0 === xm.tokens || (xm.tokens--, 0 === xm.tokens && (null === (Hm = this._onBucketRateLimited) || void 0 === Hm || Hm.call(this, mm)), 0 === xm.tokens)
+       removeTelemetry(mm, xm) {
+         this.write(["telemetry"], (Qm => {
+           Qm.objectStore("telemetry").delete([mm, xm])
+         }))
+       }
+       putDom(mm) {
+         this.write(["dom"], (xm => {
+           xm.objectStore("dom").put(mm)
+         }))
+       }
+       queueDom(mm, xm, Qm) {
+         this.write(["recordings", "dom", "domTail"], (am => {
+           am.objectStore("recordings").put(mm), am.objectStore("dom").put(xm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
+         }), (am => {
+           console.warn(`Session replay couldn't journal page recording chunk ${xm.sequence}; a closing tab may lose it.`, am), this.write(["recordings", "domTail"], (am => {
+             am.objectStore("recordings").put(mm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L295-L296` → after: `L126-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L126-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L126-L149) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       removeDomTail(mm, xm) {
+         this.write(["domTail"], (Qm => {
+           Qm.objectStore("domTail").delete(Ym(mm, xm))
+         }))
+       }
+       removeDom(mm, xm) {
+         this.write(["dom"], (Qm => {
+           Qm.objectStore("dom").delete([mm, xm])
+         }))
+       }
+       putTimeline(mm) {
+         this.write(["timeline"], (xm => {
+           xm.objectStore("timeline").put(mm)
+         }))
+       }
+       removeTimeline(mm, xm) {
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L151-L170) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L298-L404)

```diff
-     };
-     const wU = "Mobile",
-       YU = "Android",
-       iU = "Tablet",
-       md = "Android Tablet",
-       Hd = "iPad",
-       Ud = "Apple Watch",
-       dd = "Safari",
-       xd = "BlackBerry",
-       Ad = "Samsung Internet",
-       Dd = "Chrome",
-       Bd = "Chrome iOS",
-       Pd = "Internet Explorer",
-       Ld = "Internet Explorer Mobile",
-       Fd = "Opera",
-       hd = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(mm) {
+         const xm = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Qm = gm(mm.recordingId),
+           am = mm => Om(xm.objectStore(mm).getAll(Qm)),
+           [Xm, nm, Ym, cm, Km, ym, em, Fm] = await Promise.all([am("videoHeaders"), am("videoChunks"), am("videoSequences"), am("videoProgress"), am("telemetry"), am("dom"), am("domTail"), am("timeline")]);
+         return {
+           recording: mm,
+           telemetry: Km,
+           dom: ym,
+           domTails: em,
+           timeline: Fm,
+           video: Xm.map((mm => {
+             var xm, Qm, am;
+             return {
+               header: mm,
+               sequence: null !== (xm = null === (Qm = Ym.find((xm => xm.segmentId === mm.segmentId))) || void 0 === Qm ? void 0 : Qm.sequence) && void 0 !== xm ? xm : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L172-L203) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L406-L419)

```diff
-         return null
-       },
-       wd = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), mm => [Id, mm && mm[1] || ""]],
-         [new RegExp(Rd, "i"), [Rd, ""]],
-         [new RegExp(ld, "i"), [ld, ""]],
-         [Vd, [xd, ""]],
-         [new RegExp(pd, "i"), (mm, Hm) => {
-           if (/Phone/.test(Hm) || /WPDesktop/.test(Hm)) return [Md, ""];
-           if (new RegExp(wU).test(Hm) && !/IEMobile\b/.test(Hm)) return ["Windows Mobile", ""];
-           const Um = /Windows NT ([0-9.]+)/i.exec(Hm);
-           if (Um && Um[1]) {
-             let mm = Wd[Um[1]] || "";
-             return /arm/i.test(Hm) && (mm = "RT"), [pd, mm]
+       }
+       async deleteRecording(mm) {
+         const xm = (await this.open()).transaction([...Xm], "readwrite");
+         xm.objectStore("recordings").delete(mm);
+         for (const Qm of Xm.slice(1)) xm.objectStore(Qm).delete(gm(mm));
+         await nm(xm)
+       }
+       async forgetSent(mm, xm) {
+         const Qm = (await this.open()).transaction([...Xm], "readwrite"),
+           {
+             recordingId: am
+           } = mm;
+         Qm.objectStore("recordings").put(mm);
+         for (const Xm of xm.videoSegmentIds) Qm.objectStore("videoHeaders").delete([am, Xm]), Qm.objectStore("videoChunks").delete(Ym(am, Xm)), Qm.objectStore("videoSequences").delete([am, Xm]), Qm.objectStore("videoProgress").delete([am, Xm]);
+         for (const Xm of xm.telemetrySequences) Qm.objectStore("telemetry").delete([am, Xm]);
+         for (const Xm of xm.domSequences) Qm.objectStore("dom").delete([am, Xm]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L205-L223) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L421-L483)

```diff
-           return [pd, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, mm => mm && mm[3] ? ["iOS", [mm[3], mm[4], mm[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, mm => {
-           let Hm = "";
-           return mm && mm.length >= 3 && (Hm = qU(mm[2]) ? mm[3] : mm[2]), ["watchOS", Hm]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), mm => mm && mm[2] ? [YU, [mm[2], mm[3], mm[4] || "0"].join(".")] : [YU, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, mm => {
-           const Hm = ["Mac OS X", ""];
-           return mm && mm[1] && (Hm[1] = [mm[1], mm[2], mm[3] || "0"].join(".")), Hm
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(am, (mm => {
+           this.fail(mm)
+         })) : am(this.db)
+       }
+       fail(mm) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const mm = mm => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
+         };
+         try {
+           const xm = this.db.transaction(["domTail"], "readwrite");
+           for (const mm of this.tailRecordings) xm.objectStore("domTail").delete(gm(mm));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L226-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L226-L263) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L486)

```diff
-       return Hm
+       open() {
+         return this.opening ??= new Promise(((mm, xm) => {
+           const Qm = indexedDB.open(am.k, 5);
+           Qm.onupgradeneeded = mm => {
+             const xm = Qm.result;
+             mm.oldVersion < 1 && (xm.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), xm.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), xm.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), xm.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), xm.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), mm.oldVersion < 2 && xm.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L276-L283) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L490-L495)

```diff
-       if (!Hm) return mm;
-       let Um = [];
-       try {
-         Um = Object.keys(Hm)
-       } catch (mm) {
-         Um = []
+       return new Blob([Xm.encode(`${JSON.stringify(mm)}\n`), xm], {
+         type: "text/plain"
+       })
+     }
+     class nm {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = mm, this.relay = xm, this.nowMs = Qm, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L285-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L285-L299) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L497)

```diff
-       for (const dm of Um) {
+       async send(mm, xm, Qm, Xm, nm) {
+         if (this.goesDirect(xm, Qm)) return null;
+         const gm = Om({
+             token: this.token,
+             contentType: Qm,
+             target: mm
+           }, xm),
+           Ym = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: gm,
+             signal: Xm
+           };
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L302-L304) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L500)

```diff
-           Um = Hm[dm]
+           const mm = xm.byteLength <= am.e ? await am.g.fetch(this.relay.url, Ym, gm.size, Qm) : await fetch(this.relay.url, Ym);
+           if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
+           if (cm = await mm.json(), "refused" !== cm.outcome && ("forwarded" !== cm.outcome || !Number.isInteger(cm.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(cm)}`)
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L306-L307) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L502)

```diff
-           Um = Ax
+           if (!0 === (null === nm || void 0 === nm ? void 0 : nm.aborted)) throw Km;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Km), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L504-L530` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L309) · [Before (L504-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L504-L530)

```diff
-         Object.defineProperty(mm, dm, {
-           value: Um,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return mm
-     }
-     Date, Date;
-     const Px = 3e5;
-     var Lx = class {
-       record(mm) {
-         if ("too-large" === mm.kind) return;
-         if ("retry-later" !== mm.kind) return void this.reset();
-         if (!mm.retryAfterMs) return;
- ... (11 more removed lines; see GitHub link above)
+         return "refused" === cm.outcome ? (console.info(`Session replay's part joiner refused to relay (${cm.reason}); uploading straight to storage.`), this.refused = !0, null) : cm.status
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L532-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L311-L318) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L532-L536)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
-       }
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(mm, xm, Qm, am) {
+         if (this.goesDirect(xm, Qm)) return null;
+         const Xm = Om({
+           token: this.token,
+           contentType: Qm,
+           target: mm
+         }, xm);
+         return am.sendUploadBeacon(this.relay.url, Xm, Xm.size)
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L320-L321) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(mm, xm) {
+         return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === xm
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L326) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L563)

```diff
-       return mm ? mm.split("#")[0] : mm
+       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.relay) ? null : new nm(mm.token, mm.relay)
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L328-L334) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L565-L570)

```diff
- 
-     function kx(mm) {
-       try {
-         return mm()
-       } catch (mm) {
-         return
+     class Ym {
+       constructor() {
+         this.relays = new Map
+       }
+       for (mm) {
+         let xm = this.relays.get(mm.recordingId);
+         return void 0 === xm && (xm = gm(mm.partJoiner), this.relays.set(mm.recordingId, xm)), xm
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L337-L347) · [Before (L573-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L573-L600)

```diff
- 
-     function Rx(mm, Hm) {
-       const Um = setTimeout(mm, Hm);
-       return null != Um && Um.unref && (null == Um || Um.unref()), Um
-     }
- 
-     function lx(mm, Hm, Um) {
-       return Ix.apply(this, arguments)
-     }
- 
-     function Ix() {
-       return (Ix = EU((function*(mm, Hm, Um) {
-         let dm;
-         try {
-           return yield Promise.race([mm, new Promise(((mm, xm) => {
-             dm = Rx((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   43252: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => bm,
+       f: () => Fm,
+       g: () => Ym
+     });
+     var am = Qm(43233),
+       Xm = Qm(1493),
+       Om = Qm(43249);
+     const nm = 1024;
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L350) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L603-L607)

```diff
-       return Nx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
-         return typeof mm
-       } : function(mm) {
-         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
-       }, Nx(mm)
+       return 6e4 + Math.ceil(mm / 16384 * 1e3)
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L354-L361) · [Before (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L611-L637)

```diff
-       return (Hm = function(mm) {
-         var Hm = function(mm) {
-           if ("object" != Nx(mm) || !mm) return mm;
-           var Hm = mm[Symbol.toPrimitive];
-           if (void 0 !== Hm) {
-             var Um = Hm.call(mm, "string");
-             if ("object" != Nx(Um)) return Um;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(mm)
-         }(mm);
-         return "symbol" == Nx(Hm) ? Hm : Hm + ""
-       }(Hm)) in mm ? Object.defineProperty(mm, Hm, {
-         value: Um,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const Xm = new FormData;
+       let Om = xm.byteLength + nm;
+       for (const [nm, gm] of Object.entries(mm.fields)) Xm.append(nm, gm), Om += (0, am.i)(nm) + (0, am.i)(gm);
+       return Xm.append("file", new Blob([xm], {
+         type: Qm
+       })), {
+         form: Xm,
+         byteLength: Om
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L365-L366) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L642-L651)

```diff
-     function Mx(mm) {
-       for (var Hm = 1; arguments.length > Hm; Hm++) {
-         var Um = null != arguments[Hm] ? arguments[Hm] : {};
-         Hm % 2 ? px(Object(Um), !0).forEach((function(Hm) {
-           sx(mm, Hm, Um[Hm])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : px(Object(Um)).forEach((function(Hm) {
-           Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
-         }))
-       }
-       return mm
+     function cm(mm, xm, Qm) {
+       return new Om.b(`Segment ${mm} failed with ${xm}${null===Qm?"":` (${Qm})`}`, xm, Qm)
```

#### 34. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L370) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L656-L684)

```diff
-       var Hm;
-       const Um = globalThis._posthogChunkIds,
-         dm = globalThis._debugIds;
-       if (!Um && !dm) return;
-       const xm = Um ? Object.keys(Um) : [],
-         Am = dm ? Object.keys(dm) : [];
-       if (cx && Xx(Um, xm, Qx) && Xx(dm, Am, qx)) return cx;
-       Qx = Um ? Mx({}, Um) : void 0, qx = dm ? Mx({}, dm) : void 0, cx = {}, null !== (Hm = Kx) && void 0 !== Hm || (Kx = {});
-       const Dm = (Hm, Um) => {
-         for (const xm of Hm) {
-           const Hm = Um[xm];
-           if (!Hm) continue;
-           const Am = null == Kx ? void 0 : Kx[xm];
-           if (Am) {
-             cx[Am] = Hm;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (mm < 200 || mm > 299) throw cm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L373-L374) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L687-L688)

```diff
-     function Xx(mm, Hm, Um) {
-       return mm && Um ? Hm.length === Object.keys(Um).length && Hm.every((Hm => mm[Hm] === Um[Hm])) : mm === Um
+     function ym(mm, xm) {
+       if ((mm < 200 || mm > 299) && (!xm || 412 !== mm)) throw cm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L376-L383) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L690-L693)

```diff
-     var tx = class {
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = mm, this.stackParser = Hm, this.modifiers = Um
+     async function em(mm) {
+       var xm, Qm;
+       if (mm.ok) return null;
+       let am;
+       try {
+         am = await mm.text()
+       } catch (Xm) {
+         return console.warn("Session replay couldn't read storage's error answer", Xm), null
```

#### 37. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L385-L389) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L695)

```diff
-       buildFromUnknown(mm) {
+       return null !== (xm = null === (Qm = /<Code>([^<]+)<\/Code>/.exec(am)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
+     }
+     class Fm {
+       constructor(mm) {
+         var xm;
```

#### 38. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L391) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L697-L707)

```diff
-         const Um = Hm && Hm.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           dm = this.buildCoercingContext(Um, Hm, 0).apply(mm),
-           xm = this.buildParsingContext(Hm),
-           Am = this.parseStacktrace(dm, xm);
-         return {
-           $exception_list: this.convertToExceptionList(Am, Um),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Qm.deadline, this.relay = null !== (xm = Qm.relay) && void 0 !== xm ? xm : null
```

#### 39. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L393-L394) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L709-L714)

```diff
-       modifyFrames(mm) {
-         var Hm = this;
-         return EU((function*() {
-           for (const Um of mm) Um.stacktrace && Um.stacktrace.frames && pU(Um.stacktrace.frames) && (Um.stacktrace.frames = yield Hm.applyModifiers(Um.stacktrace.frames));
-           return mm
-         }))()
+       requestPutUrl(mm) {
+         return this.presign(mm)
```

#### 40. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L396-L397) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L716-L723)

```diff
-       coerceFallback(mm) {
-         var Hm;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Hm = mm.syntheticException) || void 0 === Hm ? void 0 : Hm.stack,
-           synthetic: !0
-         }
+       requestPostTargets(mm) {
+         return this.presign(mm)
```

#### 41. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L399-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L399-L430) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L725-L735)

```diff
-       parseStacktrace(mm, Hm) {
-         var Um;
-         let dm, xm;
-         if (null != mm.cause && (dm = this.parseStacktrace(mm.cause, Hm)), "" != mm.stack && null != mm.stack) try {
-           xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? Hm.skipFirstLines : 0), Hm.chunkIdMap)
-         } catch (mm) {}
-         return Mx(Mx({}, mm), {}, {
-           cause: dm,
-           stack: xm,
-           errors: null === (Um = mm.errors) || void 0 === Um ? void 0 : Um.map((mm => this.parseStacktrace(mm, Hm)))
-         })
+       async presign(mm) {
+         const xm = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(mm),
+           signal: this.signal(6e4)
+         });
+         if (!xm.ok) throw new Om.b(`Segment presign failed with ${xm.status}`, xm.status);
+         return await xm.json()
+       }
+       async put(mm, xm, Qm, Xm) {
+         const Om = await this.sendThroughRelay({
+           method: "PUT",
+           url: mm,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L432-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L432-L447) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L737-L738)

```diff
-       applyChunkIds(mm, Hm) {
-         return mm.map((mm => (mm.filename && Hm && (mm.chunk_id = Hm[mm.filename]), mm)))
+       async post(mm, xm, Qm) {
+         const Xm = await this.sendThroughRelay({
+           method: "POST",
+           url: mm.url,
+           fields: mm.fields
+         }, xm, Qm);
+         if (null !== Xm) return void Km(Xm);
+         const {
+           form: Om,
+           byteLength: nm
+         } = Ym(mm, xm, Qm), cm = {
+           method: "POST",
+           body: Om,
+           signal: this.signal(gm(nm))
+         }, ym = nm <= am.e ? await am.g.fetch(mm.url, cm, nm, Qm) : await fetch(mm.url, cm);
+         Km(ym.status, await em(ym))
```

#### 43. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L449-L450) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L740-L743)

```diff
-       applyCoercers(mm, Hm) {
-         for (const Um of this.coercers)
-           if (Um.match(mm)) return Um.coerce(mm, Hm);
-         return this.coerceFallback(Hm)
+       async sendThroughRelay(mm, xm, Qm) {
+         return null === this.relay ? null : await this.relay.send(mm, xm, Qm, this.signal(gm(xm.byteLength)), this.deadline)
```

#### 44. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L452-L454) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L745-L751)

```diff
-       applyModifiers(mm) {
-         var Hm = this;
-         return EU((function*() {
-           let Um = mm;
-           for (const mm of Hm.modifiers) Um = yield mm(Um);
-           return Um
-         }))()
+       signal(mm) {
+         const xm = (0, Xm.y)(mm);
+         return void 0 === this.deadline ? xm : (0, Xm.o)([this.deadline, xm])
```

#### 45. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L456-L462) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L753-L785)

```diff
-       convertToExceptionList(mm, Hm) {
-         const Um = [],
-           dm = (mm, xm, Am) => {
-             var Dm;
-             const Bm = Um.length,
-               Pm = void 0 === xm ? Mx(Mx({
-                 type: "string" == typeof Hm.type && Hm.type.length > 0 ? Hm.type : "generic"
-               }, "boolean" == typeof Hm.handled ? {
-                 handled: Hm.handled
-               } : void 0 === Hm.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Hm.synthetic ? Hm.synthetic : mm.synthetic,
-                 exception_id: Bm
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class bm {
+       async requestPutUrl(mm) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L464) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L787-L788)

```diff
-       buildParsingContext(mm) {
-         var Hm;
+       async requestPostTargets(mm) {
```

#### 47. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L466-L472) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L790-L791)

```diff
-           chunkIdMap: vx(this.stackParser),
-           skipFirstLines: null !== (Hm = mm.skipFirstLines) && void 0 !== Hm ? Hm : 1
+           targets: Array.from({
+             length: mm.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L475-L476) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L794-L808)

```diff
-       getAggregateErrors(mm) {
-         try {
-           if (uU(mm)) {
-             let Um = Object.getPrototypeOf(mm);
-             for (let dm = 0; Um && 100 > dm; dm++) {
-               var Hm;
-               const dm = null === (Hm = Object.getOwnPropertyDescriptor(Um, "constructor")) || void 0 === Hm ? void 0 : Hm.value;
-               if ("function" == typeof dm && "AggregateError" === dm.name) {
-                 const Hm = mm.errors;
-                 return pU(Hm) ? Hm : void 0
-               }
-               Um = Object.getPrototypeOf(Um)
-             }
-           }
-         } catch (mm) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L478-L479) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L810-L885)

```diff
-       buildCoercingContext(mm, Hm) {
-         var Um = this;
-         let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           xm = 0,
-           Am = 0,
-           Dm = !1;
-         const Bm = new Set,
-           Pm = [],
-           Lm = {},
-           Fm = function(mm, Hm) {
-             let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Fm = hm(Hm, dm),
-               bm = Fm.apply;
-             if (Fm.apply = Hm => {
-                 Pm.push(mm);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L490-L491) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L897-L904)

```diff
-     function nx(mm, Hm, Um, dm, xm) {
-       const Am = {
-         platform: mm,
-         filename: Hm,
-         function: "<anonymous>" === Um ? "?" : Um,
-         in_app: Cx(Hm)
-       };
-       return qU(dm) || (Am.lineno = dm), qU(xm) || (Am.colno = xm), Am
+     function Om() {
+       return Xm()('(()=>{var mm={4:(mm,xm,Qm)=>{function am(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Xm(mm){return mm instanceof Uint8Array&&(!am()||!Buffer.isBuffer(mm))}function Om(mm){return mm i … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L493-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L493-L526) · [Before (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L906-L927)

```diff
-     const ox = (mm, Hm) => {
-         const Um = -1 !== mm.indexOf("safari-extension"),
-           dm = -1 !== mm.indexOf("safari-web-extension");
-         return Um || dm ? [-1 !== mm.indexOf("@") ? mm.split("@")[0] : "?", Um ? `safari-extension:${Hm}` : `safari-web-extension:${Hm}`] : [mm, Hm]
-       },
-       zx = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       Jx = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       ux = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       Tx = (mm, Hm) => {
-         const Um = zx.exec(mm);
-         if (Um) {
-           const [, mm, dm, xm] = Um;
-           return nx(Hm, mm, "?", +dm, +xm)
-         }
-         const dm = Jx.exec(mm);
-         if (dm) {
- ... (6 more removed lines; see GitHub link above)
+     class nm {
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = mm, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(mm) {
+         return new Promise(((xm, Qm) => {
+           var am;
+           const Xm = null !== (am = this.worker) && void 0 !== am ? am : this.start();
+           if (null === Xm) return void Qm(this.failure);
+           const Om = this.nextId++;
+           this.waiting.set(Om, {
+             resolve: xm,
+             reject: Qm
+           });
+           const nm = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L528-L561) · [Before (L929-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L929-L937)

```diff
-       },
-       ex = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       Sx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       rx = (mm, Hm) => {
-         const Um = ex.exec(mm);
-         if (Um) {
-           if (Um[3] && Um[3].indexOf(" > eval") > -1) {
-             const mm = Sx.exec(Um[3]);
-             mm && (Um[1] = Um[1] || "eval", Um[3] = mm[1], Um[4] = mm[2], Um[5] = "")
+         return this.worker.onmessage = mm => {
+           const {
+             id: xm,
+             bytes: Qm,
+             inflatedBytes: am
+           } = mm.data, Xm = this.waiting.get(xm);
+           this.waiting.delete(xm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Xm || void 0 === Xm || Xm.resolve({
+             bytes: Qm,
+             inflatedBytes: am
+           })
+         }, this.worker.onerror = mm => {
+           this.broke(mm.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L563-L565) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L939-L947)

```diff
-           let mm = Um[3],
-             dm = Um[1] || "?";
-           return [dm, mm] = ox(dm, mm), nx(Hm, mm, dm, Um[4] ? +Um[4] : void 0, Um[5] ? +Um[5] : void 0)
-         }
-       },
-       gx = /\(error: (.*)\)/;
- 
-     function yx(mm, Hm) {
-       return mm.filename === Hm.filename && mm.function === Hm.function && mm.module === Hm.module && mm.lineno === Hm.lineno && mm.colno === Hm.colno
+           of this.waiting.values()) Qm(mm);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L575-L578) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L951-L965)

```diff
-       for (let Hm = 1; 10 >= Hm; Hm++) {
-         const Um = mm.length - 2 * Hm;
-         if (0 > Um) break;
-         let dm = !0;
-         for (let xm = 0; Hm > xm; xm++)
-           if (!yx(mm[Um + xm], mm[Um + Hm + xm])) {
-             dm = !1;
-             break
-           } if (dm) {
-           for (let dm = 0; Hm > dm; dm++) mm[Um + dm] = mm[Um + Hm + dm];
-           return mm.length = Um + Hm, {
-             start: Um,
-             length: Hm
-           }
-         }
+       const xm = (new TextEncoder).encode(mm);
+       return {
+         bytes: (0, am.c)(xm),
+         inflatedBytes: xm.byteLength
```

#### 55. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L969-L992` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L589-L592) · [Before (L969-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L969-L992)

```diff
-     function Vx(mm, Hm) {
-       const Um = Hm.start + Hm.length,
-         dm = Ox(mm, Hm);
-       dm && mm.splice(Um + dm === mm.length ? Um : Hm.start, dm)
-     }
- 
-     function Wx(mm, Hm) {
-       let Um = Hm.start;
-       for (; Um > 0 && yx(mm[Um - 1], mm[Um - 1 + Hm.length]);) Um--;
-       return Hm.start - Um
-     }
- 
-     function Ox(mm, Hm) {
-       const Um = Hm.start + Hm.length;
-       let dm = Um;
-       for (; mm.length > dm && yx(mm[dm], mm[dm - Hm.length]);) dm++;
- ... (8 more removed lines; see GitHub link above)
+     function Om() {
+       const mm = performance.now(),
+         xm = Date.now();
+       return Math.abs(xm - (mm + Xm)) > am && (Xm = xm - mm), mm + Xm
```

#### 56. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L995-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L603-L610) · [Before (L995-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L995-L1102)

```diff
-     function Gx(mm, Hm, Um) {
-       for (let dm = 0; mm.length > dm; dm++) {
-         const xm = mm[(Hm + dm) % mm.length],
-           Am = mm[(Um + dm) % mm.length];
-         if (xm !== Am) return Am > xm
-       }
-       return !1
-     }
-     var wx = class {
-         match(mm) {
-           return this.isDOMException(mm) || this.isDOMError(mm)
-         }
-         coerce(mm, Hm) {
-           const Um = cU(mm.stack);
-           return {
-             type: this.getType(mm),
- ... (92 more removed lines; see GitHub link above)
+     function nm() {
+       return {
+         segmentUploadUrl: `${Om.clientSideServerUrls.indexUrl}${am.n}`,
+         manifestUrl: `${Om.clientSideServerUrls.indexUrl}${am.k}`,
+         timeline: {
+           url: `${Om.clientSideServerUrls.indexUrl}${Xm.q}`,
+           maxEvents: Xm.e,
+           maxBodyBytes: Xm.d
```

#### 57. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L614-L622) · [Before (L1124-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1124-L1245)

```diff
-     var xA = class {
-         match(mm) {
-           return "object" == typeof mm && null !== mm
-         }
-         coerce(mm, Hm) {
-           var Um, dm;
-           const xm = this.getErrorPropertyFromObject(mm);
-           return xm ? Hm.apply(xm) : {
-             type: this.getType(mm),
-             value: this.getValue(mm),
-             stack: null !== (Um = this.getStack(mm)) && void 0 !== Um ? Um : null === (dm = Hm.syntheticException) || void 0 === dm ? void 0 : dm.stack,
-             level: this.isSeverityLevel(mm.level) ? mm.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(mm) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   43233: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => nm,
+       i: () => Om
+     });
+     var am = Qm(2253);
+     const Xm = 32768;
```

#### 58. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1248-L1318` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L625) · [Before (L1248-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1248-L1318)

```diff
-       var Hm;
-       return mm ? {
-         enabled: null !== (Hm = mm.enabled) && void 0 !== Hm ? Hm : hA.enabled,
-         max_bytes: kA(mm.max_bytes, hA.max_bytes)
-       } : Mx({}, hA)
-     }
-     var aA = class {
-       constructor(mm) {
-         this._entries = [], this._totalBytes = 0, this._config = bA(mm)
-       }
-       setConfig(mm) {
-         this._config = bA(mm), this._trimToMaxBytes()
-       }
-       add(mm) {
-         const Hm = function(mm) {
-           let Hm;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(mm).byteLength
```

#### 59. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1320-L1325` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L627-L629) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1320-L1325)

```diff
-     const RA = mm => {
-       if ("string" != typeof mm) return mm;
-       try {
-         return JSON.parse(mm)
-       } catch (xm) {
-         return mm
+     const nm = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1327-L1375` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L631-L637) · [Before (L1327-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1327-L1375)

```diff
-     };
- 
-     function lA(mm) {
-       return "string" == typeof mm || mm
-     }
- 
-     function IA(mm) {
-       return "string" == typeof mm ? mm : void 0
-     }
-     const NA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       sA = "NativeGzipValidationError",
-       pA = mm => mm.length >= 2 && 31 === mm[0] && 139 === mm[1],
-       MA = (mm, Hm) => mm === FU.GZipJS || Hm === FU.GZipJS || "gzip" === Hm,
-       KA = mm => !(!mm || "object" != typeof mm) && "NotReadableError" === ("name" in mm ? String(mm.name) : "");
-     let QA;
-     const qA = mm => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(mm, xm, Qm, Xm, Om) {
+         if (this.inFlightBytes + Qm > 49152) return await fetch(mm, xm);
+         this.inFlightBytes += Qm, this.countLabel(Xm, 1), null === Om || void 0 === Om || Om(!0);
+         const nm = () => {
+           this.inFlightBytes -= Qm, this.countLabel(Xm, -1)
+         };
+         let gm;
```

#### 61. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1377-L1390` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L639-L642) · [Before (L1377-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1377-L1390)

```diff
-           const Hm = (new TextEncoder).encode(mm),
-             Um = new globalThis.CompressionStream("gzip"),
-             xm = Um.writable.getWriter(),
-             Am = xm.write(Hm).then((() => xm.close())).catch((dm = EU((function*(mm) {
-               try {
-                 yield xm.abort(mm)
-               } catch (mm) {}
-               throw mm
-             })), function(mm) {
-               return dm.apply(this, arguments)
-             })),
-             Dm = new Response(Um.readable).blob(),
-             [Bm] = yield Promise.all([Dm, Am]);
-           return yield cA(Bm, Hm), Bm
+           gm = await fetch(mm, {
+             ...xm,
+             keepalive: !0
+           })
```

#### 62. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1392-L1393` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L644-L646) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1392-L1393)

```diff
-           if (null == Um ? void 0 : Um.rethrow) throw mm;
-           return Hm && console.error("Failed to gzip compress data", mm), null
+           var Ym;
+           if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", cm), null === Om || void 0 === Om || Om(!1), await fetch(mm, xm)
```

#### 63. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1395-L1470` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L648) · [Before (L1395-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1395-L1470)

```diff
-         var dm
-       })), XA.apply(this, arguments)
-     }
- 
-     function tA(mm, Hm) {
-       if (null == mm) return {};
-       var Um, dm, xm = function(mm, Hm) {
-         if (null == mm) return {};
-         var Um = {};
-         for (var dm in mm)
-           if ({}.hasOwnProperty.call(mm, dm)) {
-             if (Hm.includes(dm)) continue;
-             Um[dm] = mm[dm]
-           } return Um
-       }(mm, Hm);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return nm(), gm
```

#### 64. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1472-L1475` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L650-L652) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1472-L1475)

```diff
-       return {
-         changed: dm,
-         lastFieldSensitive: xm,
-         serialized: Um.toString()
+       isInFlight(mm) {
+         var xm;
+         return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
```

#### 65. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1477-L1487` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L654-L658) · [Before (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1477-L1487)

```diff
-     }
- 
-     function DD(mm, Hm) {
-       if (!mm.includes("=")) return {
-         value: BD(mm, Hm),
-         lastFieldSensitive: !1
-       };
-       const Um = AD(mm, Hm);
-       return {
-         value: Um.changed ? Um.serialized : mm,
-         lastFieldSensitive: Um.lastFieldSensitive
+       sendBeacon(mm, xm) {
+         const Qm = Om(xm);
+         return !(this.inFlightBytes + Qm > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([xm], {
+           type: "text/plain"
+         })), Qm)
```

#### 66. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1489-L1523` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L660-L661) · [Before (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1489-L1523)

```diff
-     }
- 
-     function BD(mm, Hm) {
-       return Hm ? FD(mm, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : SA.test(mm) ? jA : mm
-     }
- 
-     function PD(mm, Hm, Um) {
-       return "#" === mm ? !Hm.fragment && (Hm.fragment = !0) : "?" === mm && (Hm.fragment ? "=" !== Um && !Hm.fragmentQuery && (Hm.fragmentQuery = !0) : !Hm.query && (Hm.query = !0))
-     }
- 
-     function LD(mm, Hm) {
-       var Um;
-       if (mm.length > 8192 && gA.test(mm)) return jA;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(mm, xm, Qm) {
+         return !(this.inFlightBytes + Qm > 40960) && this.beaconSent(navigator.sendBeacon(mm, xm), Qm)
```

#### 67. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1525-L1598` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L663-L665) · [Before (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1525-L1598)

```diff
-       const Dm = Am.search.slice(1),
-         Bm = "" !== Am.hash,
-         Pm = function(mm) {
-           const Hm = mm.slice(1),
-             Um = Hm.indexOf("?");
-           return 0 > Um ? {
-             head: Hm,
-             tail: null
-           } : {
-             head: Hm.slice(0, Um),
-             tail: Hm.slice(Um + 1)
-           }
-         }(Am.hash);
-       if (dD(Dm) || dD(Pm.head) || dD(null !== (Um = Pm.tail) && void 0 !== Um ? Um : "")) return jA + xm;
-       let Lm = !1;
-       (Am.username || Am.password) && (Am.username = jA, Am.password = "", Lm = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(mm, xm) {
+         var Qm;
+         void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Qm = this.inFlightLabels.get(mm)) && void 0 !== Qm ? Qm : 0) + xm)
```

#### 68. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1600-L1617` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L667-L670) · [Before (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1600-L1617)

```diff
-       return Hm % 10 == 0
-     }
- 
-     function aD(mm) {
-       const Hm = [];
-       for (let Am = iA.exec(mm); null !== Am; Am = iA.exec(mm)) Hm.push({
-         digits: Am[0],
-         start: Am.index,
-         end: Am.index + Am[0].length
-       });
-       let Um = "",
-         dm = 0,
-         xm = 0;
-       for (; Hm.length > xm;) {
-         let Am = "",
-           Dm = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(mm, xm) {
+         return mm && (this.inFlightBytes += xm, setTimeout((() => {
+           this.inFlightBytes -= xm
+         }), 1e4)), mm
```

#### 69. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1621-L1623` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L673-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L673-L682) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1621-L1623)

```diff
-     const kD = {}.propertyIsEnumerable;
- 
-     function RD(mm, Hm) {
+   },
+   43237: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43233),
+       Xm = Qm(1493);
+     const Om = 6e4;
+     async function nm(mm, xm) {
+       const Qm = JSON.stringify(xm);
```

#### 70. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1625-L1628` → after: `L684-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L684-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L684-L696) · [Before (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1625-L1628)

```diff
-         return ND(mm, Hm, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
+         const xm = await am.g.fetch(mm, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: Qm,
+           signal: (0, Xm.y)(Om)
+         }, (0, am.i)(Qm));
+         return await async function(mm) {
+           if (!mm.ok) return 413 === mm.status ? "refused" : "retryLater";
+           const xm = await mm.json();
+           return "rejected" in xm ? (console.warn(`Session replay manifest refused: ${xm.reason}`), xm.retryable ? "retryLater" : "refused") : "uploaded"
+         }(xm)
```

#### 71. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1630` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L698) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1630)

```diff
-         return []
+         return console.warn("Session replay manifest upload failed.", nm), "retryLater"
```

#### 72. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1634-L1716` → after: `L712-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L712-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L712-L773) · [Before (L1634-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1634-L1716)

```diff
-     function lD(mm, Hm, Um, dm) {
-       if (0 >= Um.remainingNodes) return {
-         stringValue: xx
-       };
-       if (Um.remainingNodes--, CU(mm)) return {
-         boolValue: mm
-       };
-       if ("bigint" == typeof mm) return function(mm, Hm) {
-         const Um = mm.toString(),
-           dm = BigInt("9223372036854775808");
-         return mm >= dm || -dm > mm ? (null == Hm || Hm.debug(`Attribute ${Um} is outside the int64 range; encoding it as a string`), {
-           stringValue: Um
-         }) : {
-           intValue: Um
-         }
-       }(mm, Hm);
- ... (67 more removed lines; see GitHub link above)
+     function gm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm;
+       const {
+         domSegments: gm,
+         ...Ym
+       } = mm.manifest, cm = () => ({
+         ...mm,
+         manifest: {
+           ...Ym,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Km = (0, am.i)(JSON.stringify(cm())), ym = [];
+       let em = {
+ ... (46 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1718-L1730` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L775-L783) · [Before (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1718-L1730)

```diff
- 
-     function ID(mm, Hm, Um, dm) {
-       const xm = [],
-         Am = Math.min(mm.length, 1e3);
-       let Dm = 0;
-       for (; Am > Dm && Um.remainingNodes > 0; Dm++) try {
-         const Am = Dm in mm ? mm[Dm] : void 0;
-         if (tU(Am)) continue;
-         xm.push(lD(Am, Hm, Um, dm))
-       } catch (mm) {
-         xm.push({
-           stringValue: Ax
-         })
+   },
+   43249: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     class am extends Error {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(mm), this.status = xm, this.storageCode = Qm
```

#### 74. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1779-L1827` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L786-L812) · [Before (L1779-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1779-L1827)

```diff
-     const pD = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
- 
-     function MD(mm, Hm) {
-       const Um = Bx({}, mm),
-         dm = {};
-       for (const xm of pD)({}).hasOwnProperty.call(Um, xm) && (dm[xm] = Um[xm], delete Um[xm]);
-       return [...RD(Um, Hm), ...RD(dm, Hm)]
-     }
-     const KD = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
- ... (33 more removed lines; see GitHub link above)
+   },
+   43224: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       e: () => Om,
+       i: () => nm,
+       m: () => gm,
+       q: () => am
+     });
+     const am = "/index/replay/timeline",
+       Xm = 102400,
+       Om = 100,
+       nm = 64,
+       gm = 32768
+   },
+   43219: (mm, xm, Qm) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1833` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L815-L817) · [Before (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1830-L1833)

```diff
-       try {
-         return Dx(String(mm))
-       } catch (mm) {
-         return Ax
+       return {
+         count: Math.ceil(mm.segmentDurationMs / mm.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * mm.bitrate / 8 * (mm.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L12783` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L820-L821) · [Before (L1836-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/336.js#L1836-L12783)

```diff
- 
-     function vD(mm, Hm, Um, dm) {
-       const xm = mm.level || "info",
-         {
-           text: Am,
-           number: Dm
-         } = QD[xm] || qD,
-         Bm = function() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(mm) + "000000"
-         }(jU(dm) ? dm : void 0),
-         Pm = {};
-       Hm.distinctId && (Pm.posthogDistinctId = Hm.distinctId), Hm.sessionId && (Pm.sessionId = Hm.sessionId), Hm.windowId && (Pm["window.id"] = Hm.windowId), tU(Hm.sessionStartTimestamp) || (Pm.sessionStartTimestamp = String(Hm.sessionStartTimestamp)), tU(Hm.lastActivityTimestamp … [truncated]
-       const Lm = Mx({}, Pm),
-         Fm = mm.attributes;
-       if (Fm) {
- ... (10932 more removed lines; see GitHub link above)
+     const gm = 24576,
+       Ym = (Math.ceil(gm / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   43763: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       playDocsSound: () => Pm
+   44448: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L26` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L9-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L9-L87) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L8-L26)

```diff
-     var dm = Um(8652),
-       xm = Um(14223),
-       Am = Um(1478),
-       Dm = Um(14212);
-     const Bm = new Map;
- 
-     function Pm(mm, Hm, Um, Pm, Lm) {
-       let Fm, hm = 0;
-       if (Hm) Fm = new dm.Howl({
-         src: [`${Am.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
-         html5: !0,
-         volume: Um
-       });
-       else {
-         const Hm = (0, xm.u)(mm);
-         hm = Hm.ms / 1e3, Fm = Bm.get(mm), Fm || (Fm = new dm.Howl({
- ... (3 more removed lines; see GitHub link above)
+     const am = "The world isn't loaded, so no blocks can be seen.",
+       Xm = "The world isn't loaded, so nothing in it can be seen."
+   },
+   44548: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Gm,
+       F: () => Lm,
+       H: () => wm,
+       L: () => Bm,
+       P: () => Em,
+       R: () => vx,
+       V: () => Nm,
+       Z: () => lm,
+       _: () => pm,
+       ab: () => Um,
+       d: () => Ox,
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L28-L36` → after: `L89-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L89-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L89-L362) · [Before (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L28-L36)

```diff
-       const bm = Hm ? Fm.play() : Fm.play(Dm.e);
-       (0, Dm.i)(Fm, Um, bm), Pm > 0 && Fm.seek(Pm, bm);
-       const am = () => {
-         const mm = Fm.duration();
-         return Hm || mm > 0 ? mm : hm
-       };
-       let km = !1;
-       const Rm = mm => {
-           km || (km = !0, Fm.off("play", lm, bm), Fm.off("end", Im, bm), Fm.off("loaderror", sm), Fm.off("playerror", Nm, bm), Hm && Fm.unload(), Lm.onEnd(mm))
+     }
+ 
+     function wm(mm) {
+       return sm.add(mm), () => {
+         sm.delete(mm)
+       }
+     }
+ 
+     function Im() {
+       (0, Ym.e)(gm.t.Menu, (0, nm.H)() ? 0 : gm.t.Menu)
+     }
+ 
+     function Em() {
+       Zm = !1, km = 0, Im(), ax()
+     }
+ 
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L38-L39` → after: `L364-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L364-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L364-L424) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L38-L39)

```diff
-         lm = () => {
-           Lm.onPlay(am())
+         events: {
+           hotbarSlotRequested: {
+             watch: () => () => {}
+           },
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L41-L42` → after: `L426-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L426-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L426-L501) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L41-L42)

```diff
-         Im = () => {
-           Rm(!1)
+         commands: {
+           selectHotbarSlot: nm,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: nm,
+           setInventoryOpen: nm,
+           changeIronChestPasskey: nm,
+           dragReplayCamera: nm,
+           applyTemporaryThirdPerson: nm,
+           holdEmoteWheel: nm,
+           recordFlyingMiddleText: nm,
+           focusCrafting: nm,
+           craftRecipe: () => ({
+             YY: 0,
+ ... (60 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L44-L45` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L503-L509) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L44-L45)

```diff
-         Nm = (Hm, Um) => {
-           console.error(`Could not play docs sound ${mm}`, Um), Rm(!0)
+         queries: {
+           enchantingOffer: () => ({
+             perks: [],
+             options: []
+           }),
+           worldCodeAiChunk: () => am.c,
+           worldCodeAiGameState: () => am.f
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L47-L71` → after: `L511-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L511-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L511-L526) · [Before (L47-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/337.js#L47-L71)

```diff
-         sm = (Um, dm) => {
-           Hm || Bm.get(mm) !== Fm || (Bm.delete(mm), Fm.unload()), Nm(Um, dm)
-         };
-       return Fm.on("play", lm, bm), Fm.once("end", Im, bm), Fm.once("loaderror", sm), Fm.once("playerror", Nm, bm), {
-         pause: () => {
-           Fm.pause(bm)
-         },
-         resume: () => {
-           Fm.play(bm)
-         },
-         seek: mm => {
-           const Hm = am(),
-             Um = Math.max(mm, 0);
-           Fm.seek(Hm > 0 ? Math.min(Um, Hm) : Um, bm)
-         },
-         zN: () => {
- ... (9 more removed lines; see GitHub link above)
+         lookups: {
+           localPos: () => gm,
+           targetedBlockPos: () => null,
+           blockAtViewPoint: () => null,
+           momentumFrac: () => 0,
+           screenPos: () => ({
+             x: 0,
+             y: 0
+           }),
+           cameraZoom: () => 0,
+           freeCameraPos: () => null,
+           blocksStandingOn: () => [],
+           dropAhead: () => !1,
+           replayCamera: () => null,
+           leaveGameReloadsPage: () => !1,
+           codeBlockClickable: () => !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (529 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4)

```diff
-   44380: (mm, Hm, Um) => {
+   43304: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6-L8)

```diff
-       b: () => Bm,
-       c: () => Lm,
-       e: () => Pm
+       e: () => Pv,
+       g: () => We
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9-L159) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L10-L55)

```diff
-     var dm = Um(44191),
-       xm = Um(44114),
-       Am = Um(44303),
-       Dm = Um(44214);
-     class Bm {
-       get BUm() {
-         return this._isDisposed
-       }
-       constructor(mm, Hm, Um) {
-         let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Bm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Pm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Lm = arguments.length > 7 ? arguments[7] : void 0,
-           Fm = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Dm.c)(), mm && mm.xUm ? this._engine = mm.xUm().JR() : this._engine = mm, this._updatable = Um, this._instanced = Bm, this._divisor = Lm || 1, this._label = Fm, Hm instanceof dm.c ? (this._data = null, this._buffer = H … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const am = "0.9.4",
+       Xm = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: am
+       };
+     var Om = Xm;
+     const nm = "$early_access_features",
+       gm = "$active_feature_flags",
+       Ym = "$feature_flag_details",
+       cm = "$feature_flag_errors",
+       Km = "$feature_flag_evaluated_at",
+       ym = "$feature_flag_request_id",
+       em = "$minimal_flag_called_events",
+       Fm = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L161) · [Before (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L57-L70)

```diff
-       }
-       update(mm) {
-         this.create(mm)
-       }
-       updateDirectly(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, mm, dm ? Hm : Hm * Float32Array.BYTES_PER_ELEMENT, Um ? Um * this.byteStride : void 0), this._data = 0 === Hm && void 0 === Um ? mm : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== xm ? xm : "null"
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L163-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L163-L175) · [Before (L72-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L72-L118)

```diff
-     class Pm {
-       get BUm() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(mm) {
-         const Hm = 0 != mm;
-         this._instanceDivisor = mm, Hm !== this._instanced && (this._instanced = Hm, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const mm = this.getData();
-         return mm ? Array.isArray(mm) ? mm.length / (this.byteStride / 4) - this.byteOffset / 4 : (mm.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(mm, Hm, Um, dm, xm, Dm, hm, bm, am, km) {
- ... (31 more removed lines; see GitHub link above)
+     const DQ = Object.prototype,
+       uQ = DQ.hasOwnProperty,
+       PQ = DQ.toString,
+       tQ = Array.isArray || function(mm) {
+         return "[object Array]" === PQ.call(mm)
+       },
+       JQ = mm => "function" == typeof mm,
+       AQ = mm => mm === Object(mm) && !tQ(mm),
+       ZQ = mm => {
+         if (AQ(mm)) {
+           for (const xm in mm)
+             if (uQ.call(mm, xm)) return !1;
+           return !0
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L209-L219) · [Before (L121-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (Pm._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(mm, Hm) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function IQ(mm) {
+       return "u" > typeof Event && EQ(mm, Event)
+     }
+ 
+     function EQ(mm, xm) {
+       try {
+         return mm instanceof xm
+       } catch (mm) {
+         return !1
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L221-L231) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const BQ = [!0, "true", 1, "1", "yes"],
+       pQ = mm => eQ(BQ, mm),
+       lQ = [!1, "false", 0, "0", "no"];
+ 
+     function MQ(mm, xm, Qm, am, Xm, Om, nm) {
+       try {
+         var gm = mm[Om](nm),
+           Ym = gm.value
+       } catch (mm) {
+         return void Qm(mm)
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L233-L251) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
+     }
+ 
+     function iQ(mm) {
+       return function() {
+         var xm = this,
+           Qm = arguments;
+         return new Promise((function(am, Xm) {
+           var Om = mm.apply(xm, Qm);
+ 
+           function nm(mm) {
+             MQ(Om, am, Xm, nm, gm, "next", mm)
+           }
+ 
+           function gm(mm) {
+             MQ(Om, am, Xm, nm, gm, "throw", mm)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L253-L279) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, Am.o)(this.type)
+     }
+     const WQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       jQ = new Map,
+       qQ = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!mm) return !1;
+         const Qm = function(mm, xm) {
+             let Qm = "";
+             for (let am = 0; xm.length > am; am++) {
+               const mm = xm[am];
+               Qm += mm.length + ":" + mm
+             }
+             return mm.length + ":" + mm + "|" + xm.length + ":" + Qm
+           }(mm, xm),
+           am = jQ.get(Qm);
+         if (void 0 !== am) return am;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L281-L283) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L149-L150)

```diff
-       lUm() {
-         return this.byteOffset / (0, Am.o)(this.type)
+       _applyRefill(mm, xm) {
+         const Qm = Math.floor((xm - mm.lastAccess) / this._refillInterval);
+         Qm > 0 && (mm.tokens = Math.min(mm.tokens + Qm * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Qm * this._refillInterval)
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L285-L293) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Am.o)(this.type) : this._size
+       consumeRateLimit(mm) {
+         var xm;
+         const Qm = Date.now(),
+           am = String(mm);
+         let Xm = this._buckets[am];
+         return Xm ? this._applyRefill(Xm, Qm) : (Xm = {
+           tokens: this._bucketSize,
+           lastAccess: Qm
+         }, this._buckets[am] = Xm), 0 === Xm.tokens || (Xm.tokens--, 0 === Xm.tokens && (null === (xm = this._onBucketRateLimited) || void 0 === xm || xm.call(this, mm)), 0 === Xm.tokens)
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L295-L296) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L298-L484) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const CQ = "Mobile",
+       RQ = "Android",
+       HQ = "Tablet",
+       ma = "Android Tablet",
+       xa = "iPad",
+       Qa = "Apple Watch",
+       aa = "Safari",
+       Xa = "BlackBerry",
+       Oa = "Samsung Internet",
+       na = "Chrome",
+       ga = "Chrome iOS",
+       Ya = "Internet Explorer",
+       va = "Internet Explorer Mobile",
+       ca = "Opera",
+       Ka = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L486-L495) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L161-L162)

```diff
-       create(mm) {
-         this._buffer.create(mm), this._alignBuffer()
+       return xm
+     }
+ 
+     function OX(mm, xm) {
+       if (!xm) return mm;
+       let Qm = [];
+       try {
+         Qm = Object.keys(xm)
+       } catch (mm) {
+         Qm = []
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L497-L509) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L164-L165)

```diff
-       update(mm) {
-         this._buffer.update(mm), this._alignBuffer()
+       for (const am of Qm) {
+         let Qm;
+         try {
+           Qm = xm[am]
+         } catch (mm) {
+           Qm = aX
+         }
+         Object.defineProperty(mm, am, {
+           value: Qm,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L511-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L511-L533) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L167-L169)

```diff
-       updateDirectly(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(mm, Hm, void 0, Um), this._alignBuffer()
+       return mm
+     }
+     Date, Date;
+     const nX = 3e5;
+     var gX = class {
+       record(mm) {
+         if ("too-large" === mm.kind) return;
+         if ("retry-later" !== mm.kind) return void this.reset();
+         if (!mm.retryAfterMs) return;
+         const xm = this.isOpen(),
+           Qm = Date.now(),
+           am = Math.min(mm.retryAfterMs, nX);
+         if (!xm) return this._installedAt = Qm, void(this._until = Qm + am);
+         this._until = Math.max(this._until, Math.min(Qm + am, this._installedAt + nX))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L535-L536) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L538-L539) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L174-L177)

```diff
-       forEach(mm, Hm) {
-         (0, Am.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, mm, this.normalized, ((mm, Um) => {
-           for (let dm = 0; dm < this._size; dm++) Hm(mm[dm], Um + dm)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L541-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L541-L546) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const YX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function vX(mm, xm) {
+       return "string" == typeof(Qm = mm) && YX.test(Qm) ? mm : xm();
+       var Qm
```

#### 20. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L549-L559) · [Before (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L182-L204)

```diff
-     function Lm(mm) {
-       switch (mm) {
-         case Pm.UVKind:
-         case Pm.UV2Kind:
-         case Pm.UV3Kind:
-         case Pm.UV4Kind:
-         case Pm.UV5Kind:
-         case Pm.UV6Kind:
-           return 2;
-         case Pm.NormalKind:
-         case Pm.PositionKind:
-           return 3;
-         case Pm.ColorKind:
-         case Pm.ColorInstanceKind:
-         case Pm.MatricesIndicesKind:
-         case Pm.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function cX(mm, xm) {
+       const Qm = new Error(xm);
+       try {
+         Object.defineProperty(Qm, "name", {
+           value: mm,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (mm) {}
+       return Qm
```

#### 21. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L563) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L208)

```diff
-       return mm instanceof Int8Array ? Pm.BYTE : mm instanceof Uint8Array ? Pm.UNSIGNED_BYTE : mm instanceof Int16Array ? Pm.SHORT : mm instanceof Uint16Array ? Pm.UNSIGNED_SHORT : mm instanceof Int32Array ? Pm.INT : mm instanceof Uint32Array ? Pm.UNSIGNED_INT : Pm.FLOAT
+       return mm ? mm.split("#")[0] : mm
```

#### 22. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L566-L570) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L224-L251)

```diff
-     function Am(mm, Hm, Um, dm) {
-       switch (Hm) {
-         case 5120: {
-           let Hm = mm.getInt8(Um);
-           return dm && (Hm = Math.max(Hm / 127, -1)), Hm
-         }
-         case 5121: {
-           let Hm = mm.getUint8(Um);
-           return dm && (Hm /= 255), Hm
-         }
-         case 5122: {
-           let Hm = mm.getInt16(Um, !0);
-           return dm && (Hm = Math.max(Hm / 32767, -1)), Hm
-         }
-         case 5123: {
-           let Hm = mm.getUint16(Um, !0);
- ... (12 more removed lines; see GitHub link above)
+     function yX(mm) {
+       try {
+         return mm()
+       } catch (mm) {
+         return
```

#### 23. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L574-L576) · [Before (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L255-L283)

```diff
-     function Dm(mm, Hm, Um, dm, Am) {
-       switch (Hm) {
-         case 5120:
-           dm && (Am = Math.round(127 * Am)), mm.setInt8(Um, Am);
-           break;
-         case 5121:
-           dm && (Am = Math.round(255 * Am)), mm.setUint8(Um, Am);
-           break;
-         case 5122:
-           dm && (Am = Math.round(32767 * Am)), mm.setInt16(Um, Am, !0);
-           break;
-         case 5123:
-           dm && (Am = Math.round(65535 * Am)), mm.setUint16(Um, Am, !0);
-           break;
-         case 5131:
-           mm.setUint16(Um, (0, xm.g)(Am), !0);
- ... (13 more removed lines; see GitHub link above)
+     function eX(mm, xm) {
+       const Qm = setTimeout(mm, xm);
+       return null != Qm && Qm.unref && (null == Qm || Qm.unref()), Qm
```

#### 24. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L579-L580) · [Before (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L286-L301)

```diff
-     function Bm(mm) {
-       switch (mm) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${mm}'`)
-       }
+     function FX(mm, xm, Qm) {
+       return bX.apply(this, arguments)
```

#### 25. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L583-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L583-L597) · [Before (L304-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L304-L323)

```diff
-     function Pm(mm, Hm, Um, dm, xm, Pm, Lm, Fm) {
-       const hm = new Array(dm),
-         bm = new Array(dm);
-       if (mm instanceof Array) {
-         let xm = Hm / 4;
-         const Am = Um / 4;
-         for (let Hm = 0; Hm < Pm; Hm += dm) {
-           for (let Hm = 0; Hm < dm; Hm++) hm[Hm] = bm[Hm] = mm[xm + Hm];
-           Fm(bm, Hm);
-           for (let Hm = 0; Hm < dm; Hm++) hm[Hm] !== bm[Hm] && (mm[xm + Hm] = bm[Hm]);
-           xm += Am
-         }
-       } else {
-         const am = ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
-           km = Bm(xm);
-         for (let mm = 0; mm < Pm; mm += dm) {
- ... (4 more removed lines; see GitHub link above)
+     function bX() {
+       return (bX = iQ((function*(mm, xm, Qm) {
+         let am;
+         try {
+           return yield Promise.race([mm, new Promise(((mm, Xm) => {
+             am = eX((() => {
+               try {
+                 null == Qm || Qm(), mm()
+               } catch (mm) {
+                 Xm(mm)
+               }
+             }), xm)
+           }))])
+         } finally {
+           clearTimeout(am)
```

#### 26. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L599) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L602-L607) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L328-L348)

```diff
-     function Lm(mm, Hm, Um, xm, Am, Dm, Lm, Fm) {
-       const hm = Hm * Bm(Um),
-         bm = Lm * Hm;
-       if (5126 !== Um || Am !== hm) {
-         const dm = new Float32Array(bm);
-         return Pm(mm, xm, Am, Hm, Um, bm, Dm, ((mm, Um) => {
-           for (let xm = 0; xm < Hm; xm++) dm[Um + xm] = mm[xm]
-         })), dm
-       }
-       if (!(mm instanceof Array || mm instanceof Float32Array) || 0 !== xm || mm.length !== bm) {
-         if (mm instanceof Array) {
-           const Hm = xm / 4;
-           return mm.slice(Hm, Hm + bm)
-         }
-         if (ArrayBuffer.isView(mm)) {
-           const Hm = mm.byteOffset + xm;
- ... (5 more removed lines; see GitHub link above)
+     function VX(mm) {
+       return VX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, VX(mm)
```

#### 28. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L610-L628) · [Before (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L351-L402)

```diff
-     function Fm(mm, Hm, Um, xm, Am, Dm, Lm) {
-       const Fm = Bm(Um),
-         hm = function(mm) {
-           switch (mm) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function DX(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm) {
+           if ("object" != VX(mm) || !mm) return mm;
+           var xm = mm[Symbol.toPrimitive];
+           if (void 0 !== xm) {
+             var Qm = xm.call(mm, "string");
+             if ("object" != VX(Qm)) return Qm;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(mm)
+         }(mm);
+         return "symbol" == VX(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L631-L639) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L405-L423)

```diff
-     function hm(mm, Hm, Um, xm, Am, Dm, Lm, Fm) {
-       const hm = Hm * Bm(Um),
-         bm = Lm * Hm;
-       if (Fm.length !== bm) throw new Error("Output length is not valid");
-       if (5126 === Um && Am === hm)
-         if (mm instanceof Array) {
-           const Hm = xm / 4;
-           Fm.set(mm, Hm)
-         } else if (ArrayBuffer.isView(mm)) {
-         const Hm = mm.byteOffset + xm;
-         if (0 !== (3 & Hm)) return dm.c.Warn("Float array must be aligned to 4-bytes border"), void Fm.set(new Float32Array(mm.buffer.slice(Hm, Hm + bm * Float32Array.BYTES_PER_ELEMENT)));
-         const Um = new Float32Array(mm.buffer, Hm, bm);
-         Fm.set(Um)
-       } else {
-         const Hm = new Float32Array(mm, xm, bm);
-         Fm.set(Hm)
- ... (3 more removed lines; see GitHub link above)
+     function uX(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 30. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L643-L649) · [Before (L427-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L427-L442)

```diff
-       const Hm = mm.buffer;
-       if (Hm instanceof ArrayBuffer) return mm;
-       const Um = new ArrayBuffer(mm.byteLength);
-       return new Uint8Array(Um).set(new Uint8Array(Hm, mm.byteOffset, mm.byteLength)), Um
-     }
-   },
-   44191: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     class dm {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = dm._Counter++
+       for (var xm = 1; arguments.length > xm; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? uX(Object(Qm), !0).forEach((function(xm) {
+           DX(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : uX(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L653-L655) · [Before (L445-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L445-L463)

```diff
-     dm._Counter = 0
-   },
-   44462: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Rm
-     });
-     var dm = Um(44259),
-       xm = Um(44264),
-       Am = Um(44351),
-       Dm = Um(44085),
-       Bm = Um(44226),
-       Pm = Um(44464),
-       Lm = Um(44114),
-       Fm = Um(44136),
-       hm = Um(44466),
-       bm = Um(44440),
- ... (3 more removed lines; see GitHub link above)
+     let tX, JX, AX, ZX;
+ 
+     function kX(mm) {
```

#### 32. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L657-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L657-L680) · [Before (L465-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L465-L510)

```diff
-       let Hm, Um, Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm, Cm, nm = Pm.e,
-         om = [],
-         zm = [],
-         Jm = [],
-         um = [],
-         Tm = [],
-         em = [],
-         Sm = [],
-         rm = [],
-         gm = [],
-         ym = [],
-         Em = [],
-         Vm = [],
-         Wm = [],
-         Om = [],
-         fm = [],
- ... (30 more removed lines; see GitHub link above)
+       const Qm = globalThis._posthogChunkIds,
+         am = globalThis._debugIds;
+       if (!Qm && !am) return;
+       const Xm = Qm ? Object.keys(Qm) : [],
+         Om = am ? Object.keys(am) : [];
+       if (ZX && oX(Qm, Xm, JX) && oX(am, Om, AX)) return ZX;
+       JX = Qm ? PX({}, Qm) : void 0, AX = am ? PX({}, am) : void 0, ZX = {}, null !== (xm = tX) && void 0 !== xm || (tX = {});
+       const nm = (xm, Qm) => {
+         for (const Xm of xm) {
+           const xm = Qm[Xm];
+           if (!xm) continue;
+           const Om = null == tX ? void 0 : tX[Xm];
+           if (Om) {
+             ZX[Om] = xm;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L549-L550` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L683-L706) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L549-L550)

```diff
-         set inertia(mm) {
-           this._baseInertia = mm
+       };
+       return am && nm(Om, am), Qm && nm(Xm, Qm), ZX
+     }
+ 
+     function oX(mm, xm, Qm) {
+       return mm && Qm ? xm.length === Object.keys(Qm).length && xm.every((xm => mm[xm] === Qm[xm])) : mm === Qm
+     }
+     var SX = class {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = mm, this.stackParser = xm, this.modifiers = Qm
+       }
+       buildFromUnknown(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qm = xm && xm.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L552-L554` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L708-L722) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L552-L554)

```diff
-         set mode(mm) {
-           this._mode = mm;
-           for (const Hm of this._rigCameras) Hm.mode = mm
+       }
+       modifyFrames(mm) {
+         var xm = this;
+         return iQ((function*() {
+           for (const Qm of mm) Qm.stacktrace && Qm.stacktrace.frames && tQ(Qm.stacktrace.frames) && (Qm.stacktrace.frames = yield xm.applyModifiers(Qm.stacktrace.frames));
+           return mm
+         }))()
+       }
+       coerceFallback(mm) {
+         var xm;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (xm = mm.syntheticException) || void 0 === xm ? void 0 : xm.stack,
+           synthetic: !0
```

#### 35. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L556-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L724-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L724-L749) · [Before (L556-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L556-L584)

```diff
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(Hm, Um, xm) {
-           let Pm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, am.e)(), super(Hm, xm, !1), this.inputs = (0, dm.i)(this, om), this._position = (0, dm.i)(this, zm, Bm.m.Zero()), this._upVector = ((0, dm.i)(this, Jm), (0, dm.i)(this, um, Bm.m.Up())), this.oblique = ((0, dm.i)(this, Tm), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
-         }
-         hasStateStored() {
-           return !!this._stateStored
-         }
- ... (13 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(mm, xm) {
+         var Qm;
+         let am, Xm;
+         if (null != mm.cause && (am = this.parseStacktrace(mm.cause, xm)), "" != mm.stack && null != mm.stack) try {
+           Xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? xm.skipFirstLines : 0), xm.chunkIdMap)
+         } catch (mm) {}
+         return PX(PX({}, mm), {}, {
+           cause: am,
+           stack: Xm,
+           errors: null === (Qm = mm.errors) || void 0 === Qm ? void 0 : Qm.map((mm => this.parseStacktrace(mm, xm)))
+         })
+       }
+       applyChunkIds(mm, xm) {
+         return mm.map((mm => (mm.filename && xm && (mm.chunk_id = xm[mm.filename]), mm)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L793-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L793-L918) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const mm = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -mm.x : mm.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(mm) {
+         try {
+           if (wQ(mm)) {
+             let Qm = Object.getPrototypeOf(mm);
+             for (let am = 0; Qm && 100 > am; am++) {
+               var xm;
+               const am = null === (xm = Object.getOwnPropertyDescriptor(Qm, "constructor")) || void 0 === xm ? void 0 : xm.value;
+               if ("function" == typeof am && "AggregateError" === am.name) {
+                 const xm = mm.errors;
+                 return tQ(xm) ? xm : void 0
+               }
+               Qm = Object.getPrototypeOf(Qm)
+             }
+           }
+         } catch (mm) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L920-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L920-L927) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const am = hX.exec(mm);
+         if (am) {
+           if (am[2] && 0 === am[2].indexOf("eval")) {
+             const mm = UX.exec(am[2]);
+             mm && (am[2] = mm[1], am[3] = mm[2], am[4] = mm[3])
+           }
+           const [mm, Qm] = GX(am[1] || "?", am[2]);
+           return sX(xm, Qm, mm, am[3] ? +am[3] : void 0, am[4] ? +am[4] : void 0)
```

#### 38. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L929-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L929-L941) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L597-L598)

```diff
-         isActiveMesh(mm) {
-           return -1 !== this._activeMeshes.indexOf(mm)
+       },
+       wX = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       IX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       EX = (mm, xm) => {
+         const Qm = wX.exec(mm);
+         if (Qm) {
+           if (Qm[3] && Qm[3].indexOf(" > eval") > -1) {
+             const mm = IX.exec(Qm[3]);
+             mm && (Qm[1] = Qm[1] || "eval", Qm[3] = mm[1], Qm[4] = mm[2], Qm[5] = "")
+           }
+           let mm = Qm[3],
+             am = Qm[1] || "?";
+           return [am, mm] = GX(am, mm), sX(xm, mm, am, Qm[4] ? +Qm[4] : void 0, Qm[5] ? +Qm[5] : void 0)
```

#### 39. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L943-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L943-L964) · [Before (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L600-L605)

```diff
-         isReady() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (mm)
-             for (const Hm of this._postProcesses)
-               if (Hm && !Hm.isReady()) return !1;
-           return super.isReady(mm)
+       },
+       BX = /\(error: (.*)\)/;
+ 
+     function pX(mm, xm) {
+       return mm.filename === xm.filename && mm.function === xm.function && mm.module === xm.module && mm.lineno === xm.lineno && mm.colno === xm.colno
+     }
+ 
+     function lX(mm) {
+       for (let xm = 1; 10 >= xm; xm++) {
+         const Qm = mm.length - 2 * xm;
+         if (0 > Qm) break;
+         let am = !0;
+         for (let Xm = 0; xm > Xm; Xm++)
+           if (!pX(mm[Qm + Xm], mm[Qm + xm + Xm])) {
+             am = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L966-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L966-L1005) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new Bm.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Bm.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function MX(mm, xm) {
+       const Qm = xm.start + xm.length,
+         am = WX(mm, xm);
+       am && mm.splice(Qm + am === mm.length ? Qm : xm.start, am)
+     }
+ 
+     function iX(mm, xm) {
+       let Qm = xm.start;
+       for (; Qm > 0 && pX(mm[Qm - 1], mm[Qm - 1 + xm.length]);) Qm--;
+       return xm.start - Qm
+     }
+ 
+     function WX(mm, xm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1007-L1015) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L610-L611)

```diff
-         _updateCache(mm) {
-           mm || super._updateCache(), this._cache.position.LHm(this.position), this._cache.upVector.LHm(this.upVector)
+         coerce(mm, xm) {
+           const Qm = oQ(mm.stack);
+           return {
+             type: this.getType(mm),
+             value: this.getValue(mm),
+             stack: Qm ? mm.stack : void 0,
+             cause: mm.cause ? xm.next(mm.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1017-L1018) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(mm) {
+           return this.isDOMError(mm) ? "DOMError" : "DOMException"
```

#### 43. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1020-L1022) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(mm) {
+           const xm = mm.name || (this.isDOMError(mm) ? "DOMError" : "DOMException");
+           return mm.message ? `${xm}: ${mm.message}` : xm
```

#### 44. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1024-L1025) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const Hm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let Um = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Hm;
-           if (!Um) return !1;
-           const dm = this.JR();
-           return this.mode === mm.PERSPECTIVE_CAMERA ? Um = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === dm.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Um = this._cache.orthoLeft == … [truncated]
+         isDOMException(mm) {
+           return NQ(mm, "DOMException")
```

#### 45. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1027-L1028) · [Before (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L626-L629)

```diff
-         attachControl(mm, Hm) {}
-         detachControl(mm) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== mm.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(mm) {
+           return NQ(mm, "DOMError")
```

#### 46. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1030-L1033) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       LX = class {
+         match(mm) {
+           return wQ(mm)
```

#### 47. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1035-L1046) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(mm, xm) {
+           var Qm;
+           const am = this.getStack(mm),
+             Xm = void 0 === am ? null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack : void 0,
+             Om = !!Xm;
+           return {
+             type: this.getType(mm),
+             value: this.getMessage(mm, xm),
+             stack: null != am ? am : Xm,
+             cause: mm.cause ? xm.next(mm.cause) : void 0,
+             synthetic: Om
+           }
```

#### 48. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1048-L1049) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(mm) {
+           return mm.name || mm.constructor.name
```

#### 49. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1051-L1053) · [Before (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let mm = 0; mm < this._postProcesses.length; mm++)
-             if (null !== this._postProcesses[mm]) return this._postProcesses[mm];
-           return null
+         getMessage(mm, xm) {
+           const Qm = mm.message;
+           return String(Qm.error && "string" == typeof Qm.error.message ? Qm.error.message : Qm)
```

#### 50. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1055-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1055-L1062) · [Before (L645-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const mm = this._getFirstPostProcess();
-           mm && mm.markTextureDirty();
-           for (let Hm = 0, Um = this._rigCameras.length; Hm < Um; Hm++) {
-             const mm = this._rigCameras[Hm],
-               Um = mm._rigPostProcess;
-             if (Um) {
-               "pass" === Um.getEffectName() && (mm.isIntermediate = 0 === this._postProcesses.length), mm._postProcesses = this._postProcesses.slice(0).concat(Um), Um.markTextureDirty()
-             } else mm._postProcesses = this._postProcesses.slice(0)
+         getStack(mm) {
+           try {
+             const xm = mm.stacktrace;
+             if ("string" == typeof xm && xm.length > 0) return xm;
+             const Qm = mm.stack;
+             return "string" == typeof Qm && Qm.length > 0 ? Qm : void 0
+           } catch (mm) {
+             return
```

#### 51. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1065-L1068) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L656-L658)

```diff
-         attachPostProcess(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !mm.isReusable() && this._postProcesses.indexOf(mm) > -1 ? (Lm.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Hm || Hm < 0 ? this._postProcesses.push(mm) : null === this._postProcesses[Hm] ? this._postProcesses[Hm] = mm : … [truncated]
+       },
+       CX = class {
+         match(mm) {
+           return !!NQ(mm, "ErrorEvent") && (null != mm.error || this._hasUsableMessage(mm))
```

#### 52. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1070-L1077) · [Before (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L660-L661)

```diff
-         detachPostProcess(mm) {
-           const Hm = this._postProcesses.indexOf(mm); - 1 !== Hm && (this._postProcesses[Hm] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
+         coerce(mm, xm) {
+           var Qm;
+           if (null != mm.error) return xm.apply(mm.error);
+           const am = xm.apply(mm.message);
+           return PX(PX({}, am), {}, {
+             stack: null !== (Qm = this._buildLocationStack(mm)) && void 0 !== Qm ? Qm : am.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1079-L1080) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(mm) {
+           return oQ(mm.message) && mm.message.length > 0
```

#### 54. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1082-L1087) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return Bm.c.Identity()
+         _buildLocationStack(mm) {
+           var xm, Qm;
+           const am = mm,
+             Xm = null !== (xm = am.lineno) && void 0 !== xm ? xm : 0,
+             Om = null !== (Qm = am.colno) && void 0 !== Qm ? Qm : 0;
+           if (oQ(am.filename) && 0 !== am.filename.length && 0 !== Xm) return `Error\n    at ${am.filename}:${Xm}:${Om}`
```

#### 55. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1089-L1102) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L669-L670)

```diff
-         getViewMatrix(mm) {
-           return !mm && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.xUm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const RX = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var HX = class {
+       match(mm) {
+         return "string" == typeof mm
+       }
+       coerce(mm, xm) {
+         var Qm;
+         const [am, Xm] = this.getInfos(mm);
+         return {
+           type: null != am ? am : "Error",
+           value: null != Xm ? Xm : mm,
+           stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+           synthetic: !0
```

#### 56. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1104-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1104-L1161) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L672-L673)

```diff
-         freezeProjectionMatrix(mm) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== mm && (this._projectionMatrix = mm)
+       }
+       getInfos(mm) {
+         let xm = "Error",
+           Qm = mm;
+         const am = mm.match(RX);
+         return am && (xm = am[1], Qm = am[2]), [xm, Qm]
+       }
+     };
+     const mO = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function xO(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Qm = Object.keys(mm);
+       if (Qm.sort(), !Qm.length) return "[object has no keys]";
+       for (let am = Qm.length; am > 0; am--) {
+         const mm = Qm.slice(0, am).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1163-L1168) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(mm) {
+           for (const xm in mm)
+             if ({}.hasOwnProperty.call(mm, xm)) {
+               const Qm = mm[xm];
+               if (wQ(Qm)) return Qm
+             }
```

#### 58. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1170-L1175) · [Before (L678-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L678-L691)

```diff
-         getProjectionMatrix(Hm) {
-           if (this._doNotComputeProjectionMatrix || !Hm && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const Um = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Um, this._refreshFrustumPlanes = !0;
-           const dm = this.JR(),
-             xm = this.xUm(),
-             Am = dm.useReverseDepthBuffer;
-           if (this.mode === mm.PERSPECTIVE_CAMERA) {
-             let Hm;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = dm.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Hm = xm.useRightHandedSystem ? Bm.c.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const mm = dm.getRenderWidth() / 2,
-               Hm = dm.getRenderHeight() / 2;
-             xm.useRightHandedSystem ? this.oblique ? Bm.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -mm, this.orthoRight ?? mm, this.orthoBottom ?? -Hm, this.orthoTop ?? Hm, Am ? Um : this.minZ, Am ? this.minZ : Um, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(mm) {
+           try {
+             const xm = Object.getPrototypeOf(mm);
+             return xm ? xm.constructor.name : void 0
+           } catch (mm) {
+             return
```

#### 59. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1178-L1181) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       aO = class {
+         match(mm) {
+           return IQ(mm)
```

#### 60. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1183-L1191) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L698-L699)

```diff
-         _computeObliqueDistance(mm) {
-           return (this.radius || (this.target ? Bm.m.Distance(this.position, this.target) : this.position.length())) + mm
+         coerce(mm, xm) {
+           var Qm;
+           const am = mm.constructor.name;
+           return {
+             type: am,
+             value: `${am} captured as exception with keys: ${xO(mm)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1193-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1193-L1196) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? bm.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = bm.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       XO = class {
+         match(mm) {
+           return UQ(mm)
```

#### 62. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1198-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1198-L1204) · [Before (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L704-L709)

```diff
-         isInFrustum(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), Hm && this.rigCameras.length > 0) {
-             let Hm = !1;
-             for (const Um of this.rigCameras) Um._updateFrustumPlanes(), Hm = Hm || mm.isInFrustum(Um._frustumPlanes);
-             return Hm
+         coerce(mm, xm) {
+           var Qm;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(mm)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
```

#### 63. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1207-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1207-L1210) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L713-L714)

```diff
-         isCompletelyInFrustum(mm) {
-           return this._updateFrustumPlanes(), mm.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       OO = class {
+         match(mm) {
+           return NQ(mm, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(mm)
```

#### 64. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1212-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1212-L1219) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, Fm.j)("Ray")
+         isCustomEventWrappingRejection(mm) {
+           if (!IQ(mm)) return !1;
+           try {
+             const xm = mm.detail;
+             return null != xm && "object" == typeof xm && "reason" in xm
+           } catch (mm) {
+             return !1
+           }
```

#### 65. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1221-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1221-L1236) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L719-L720)

```diff
-         getForwardRayToRef(mm) {
-           throw (0, Fm.j)("Ray")
+         coerce(mm, xm) {
+           var Qm;
+           const am = this.getUnhandledRejectionReason(mm);
+           return UQ(am) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(am)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
+           } : xm.apply(am)
+         }
+         getUnhandledRejectionReason(mm) {
+           try {
+             if ("reason" in mm) return mm.reason;
+             if ("detail" in mm && null != mm.detail && "object" == typeof mm.detail && "reason" in mm.detail) return mm.detail.reason
+           } catch (mm) {}
+           return mm
```

#### 66. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1238-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1238-L1267) · [Before (L722-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L722-L730)

```diff
-         dispose(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.xUm().stopAnimation(this), this.xUm().removeCame … [truncated]
-             const mm = this._rigCameras.pop();
-             mm && mm.dispose()
-           }
-           if (this._parentContainer) {
-             const mm = this._parentContainer.cameras.indexOf(this);
-             mm > -1 && this._parentContainer.cameras.splice(mm, 1), this._parentContainer = null
+       };
+     const nO = "$message",
+       gO = "$timestamp",
+       YO = new Set([nO, gO]),
+       vO = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function cO(mm) {
+       var xm;
+       return mm ? {
+         enabled: null !== (xm = mm.enabled) && void 0 !== xm ? xm : vO.enabled,
+         max_bytes: yO(mm.max_bytes, vO.max_bytes)
+       } : PX({}, vO)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1269-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1269-L1279) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== mm.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let mm = this._postProcesses.length;
-             for (; --mm >= 0;) {
-               const Hm = this._postProcesses[mm];
-               Hm && Hm.dispose(this)
+           try {
+             const mm = JSON.parse(xm);
+             if (!AQ(mm)) return;
+             const Qm = mm,
+               am = Qm[nO],
+               Xm = Qm[gO];
+             if (!oQ(am) || 0 === am.trim().length) return;
+             if (!oQ(Xm) && !dQ(Xm)) return;
+             return {
+               step: Qm,
+               json: xm
```

#### 68. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1284-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1284-L1310) · [Before (L741-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L741-L761)

```diff
-           let dm = this.customRenderTargets.length;
-           for (; --dm >= 0;) this.customRenderTargets[dm].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.xUm().JR().releaseRenderPassId(this.renderPassId), super.dispose(Hm, Um)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(mm);
+         if (!xm) return;
+         const Qm = function(mm) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(mm).length;
+           const xm = encodeURIComponent(mm);
+           let Qm = 0;
+           for (let am = 0; xm.length > am; am++) "%" === xm[am] ? (Qm += 1, am += 2) : Qm += 1;
+           return Qm
+         }(xm.json);
+         Qm > this._config.max_bytes || (this._entries.push({
+           step: xm.step,
+           bytes: Qm
+         }), this._totalBytes += Qm, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((mm => mm.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1312-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1312-L1357) · [Before (L763-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L763-L773)

```diff
-         setCameraRigMode(Hm, Um) {
-           if (this.cameraRigMode !== Hm) {
-             for (; this._rigCameras.length > 0;) {
-               const mm = this._rigCameras.pop();
-               mm && mm.dispose()
-             }
-             if (this.cameraRigMode = Hm, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Um.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== mm.RI … [truncated]
-               const mm = this.createRigCamera(this.name + "_L", 0);
-               mm && (mm._isLeftCamera = !0);
-               const Hm = this.createRigCamera(this.name + "_R", 1);
-               Hm && (Hm._isRightCamera = !0), mm && Hm && (this._rigCameras.push(mm), this._rigCameras.push(Hm))
+       }
+     };
+ 
+     function yO(mm, xm) {
+       if (!dQ(mm) || 1 / 0 === mm || -1 / 0 === mm) return xm;
+       const Qm = Math.floor(mm);
+       return 0 > Qm ? xm : Qm
+     }
+     const eO = mm => {
+       if ("string" != typeof mm) return mm;
+       try {
+         return JSON.parse(mm)
+       } catch (Xm) {
+         return mm
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L775-L807` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1359-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1359-L1393) · [Before (L775-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L775-L807)

```diff
-             this._setRigMode(Um), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(mm) {}
-         _getVRProjectionMatrix() {
-           return Bm.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.JR().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(mm, Hm) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[mm] = Hm, "interaxialDistance" === mm && (this._cameraRigParams.stereoHalfAngle = Hm / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(mm, Hm) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.LHm(this.upVector);
-           this.cameraRigMode === mm.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (17 more removed lines; see GitHub link above)
+             return JO
+           })();
+           let Qm = 4294967295;
+           for (let am = 0; mm.length > am; am++) Qm = xm[255 & (Qm ^ mm[am])] ^ Qm >>> 8;
+           return (4294967295 ^ Qm) >>> 0
+         })(xm) && AO("invalid-crc");
+         const Xm = xm.length >>> 0;
+         am.getUint32(4, !0) !== Xm && AO("invalid-size")
+       })), function(mm, xm) {
+         return kO.apply(this, arguments)
+       });
+     var kO;
+ 
+     function oO() {
+       return oO = iQ((function*(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L809-L1088` → after: `L1395-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1395-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1395-L1412) · [Before (L809-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L809-L1088)

```diff
-         getDirectionToRef(mm, Hm) {
-           Bm.m.TransformNormalToRef(mm, this.getWorldMatrix(), Hm)
-         }
-         static GetConstructorFromName(Hm, Um, dm) {
-           let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             Am = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const Dm = Pm.e.Construct(Hm, Um, dm, {
-             interaxial_distance: xm,
-             isStereoscopicSideBySide: Am
-           });
-           return Dm || (() => mm._CreateDefaultParsedCamera(Um, dm))
-         }
-         computeWorldMatrix() {
-           return this.getWorldMatrix()
-         }
-         _calculateHandednessMultiplier() {
- ... (264 more removed lines; see GitHub link above)
+         var am
+       })), oO.apply(this, arguments)
+     }
+ 
+     function SO(mm, xm) {
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm = {};
+         for (var am in mm)
+           if ({}.hasOwnProperty.call(mm, am)) {
+             if (xm.includes(am)) continue;
+             Qm[am] = mm[am]
+           } return Qm
+       }(mm, xm);
+       if (Object.getOwnPropertySymbols) {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1090-L1094` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1414-L1470) · [Before (L1090-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1090-L1094)

```diff
-       getFrameIndependentDecay(mm) {
-         const Hm = this._scene.JR().getDeltaTime(),
-           Um = this._getEffectiveDeltaMs(Hm),
-           dm = 1e3 / this.referenceFrameRate;
-         return Math.pow(mm, Um / dm)
+       return Xm
+     }
+     const TO = "[redacted]",
+       rO = /^[A-Za-z0-9+/\n\r]+=*$/,
+       dO = /^[A-Za-z0-9_-]+={0,2}$/,
+       sO = /[-_]/,
+       GO = /^data:[^,\s]*;base64,/i,
+       fO = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       hO = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       UO = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       NO = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       wO = /[\s<>"]/,
+       IO = new RegExp(NO.source, "i"),
+       EO = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       BO = new RegExp(`^${EO.source}`, "i"),
+       pO = new RegExp(EO.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1096-L1099` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1472-L1475) · [Before (L1096-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1096-L1099)

```diff
-       getFrameIndependentInputScale(mm) {
-         const Hm = 1 - mm;
-         if (Hm <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(mm)) / Hm
+       return {
+         changed: am,
+         lastFieldSensitive: Xm,
+         serialized: Qm.toString()
```

#### 74. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1101-L1102` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1477-L1487) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1101-L1102)

```diff
-       _getEffectiveDeltaMs(mm) {
-         return mm > 0 ? mm : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+ 
+     function Xn(mm, xm) {
+       if (!mm.includes("=")) return {
+         value: On(mm, xm),
+         lastFieldSensitive: !1
+       };
+       const Qm = an(mm, xm);
+       return {
+         value: Qm.changed ? Qm.serialized : mm,
+         lastFieldSensitive: Qm.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1104-L1114` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1489-L1523) · [Before (L1104-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1104-L1114)

```diff
-       _calculateCurrentVelocity(mm, Hm, Um) {
-         let dm = mm;
-         const xm = this._scene.JR().getDeltaTime(),
-           Am = this._getEffectiveDeltaMs(xm);
-         if (0 === Am) return dm;
-         const Dm = this.getFrameIndependentDecay(Um);
-         if (dm *= Dm, 0 !== Hm || this.activeInput) {
-           const mm = 1 - Um;
-           dm += Hm / Am * (mm > 0 ? (1 - Dm) / mm : 1)
-         } else Math.abs(dm) < 1e-6 && (dm = 0);
-         return dm
+     }
+ 
+     function On(mm, xm) {
+       return xm ? Yn(mm, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : IO.test(mm) ? TO : mm
+     }
+ 
+     function nn(mm, xm, Qm) {
+       return "#" === mm ? !xm.fragment && (xm.fragment = !0) : "?" === mm && (xm.fragment ? "=" !== Qm && !xm.fragmentQuery && (xm.fragmentQuery = !0) : !xm.query && (xm.query = !0))
+     }
+ 
+     function gn(mm, xm) {
+       var Qm;
+       if (mm.length > 8192 && BO.test(mm)) return TO;
+ ... (19 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1117-L1119` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1554-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1554-L1598) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1117-L1119)

```diff
-     class Fm {
-       constructor(mm, Hm) {
-         this.inputMap = [], this.handlers = mm, this._createDefaultEntries = Hm, this.resetInputMap()
+ 
+     function Yn(mm, xm) {
+       return mm.replace(NO, (Qm => function(mm, xm) {
+         const Qm = function(mm) {
+           if (!mm.includes("://")) return [];
+           const xm = [...mm.matchAll(pO)].map((mm => mm.index)),
+             Qm = [],
+             am = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Xm = 0,
+             Om = !1,
+             nm = "";
+           for (let gm = 0; mm.length > gm && xm.length > Xm; gm++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1121-L1124` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1600-L1617) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1121-L1124)

```diff
-       resolveInteraction(mm, Hm) {
-         for (const Um of this.inputMap)
-           if (Um.source === mm && this._entryMatches(Um, Hm)) return Um;
-         return null
+       return xm % 10 == 0
+     }
+ 
+     function Kn(mm) {
+       const xm = [];
+       for (let Om = CO.exec(mm); null !== Om; Om = CO.exec(mm)) xm.push({
+         digits: Om[0],
+         start: Om.index,
+         end: Om.index + Om[0].length
+       });
+       let Qm = "",
+         am = 0,
+         Xm = 0;
+       for (; xm.length > Xm;) {
+         let Om = "",
+           nm = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1126-L1127` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1619-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1619-L1630) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1126-L1127)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       return Qm + mm.slice(am)
+     }
+     const yn = {}.propertyIsEnumerable;
+ 
+     function en(mm, xm) {
+       try {
+         return Vn(mm, xm, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (mm) {
+         return []
```

#### 79. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1129-L1133` → after: `L1632-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1632-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1632-L1647) · [Before (L1129-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1129-L1133)

```diff
-       getEntry(mm, Hm, Um) {
-         const dm = this.inputMap;
-         for (let xm = 0; xm < dm.length; xm++) {
-           const Am = dm[xm];
-           if (Am.source === mm && Am.interaction === Hm && this._entryConditionsMatch(Am, Um)) return Am
+     }
+ 
+     function Fn(mm, xm, Qm, am) {
+       if (0 >= Qm.remainingNodes) return {
+         stringValue: QX
+       };
+       if (Qm.remainingNodes--, GQ(mm)) return {
+         boolValue: mm
+       };
+       if ("bigint" == typeof mm) return function(mm, xm) {
+         const Qm = mm.toString(),
+           am = BigInt("9223372036854775808");
+         return mm >= am || -am > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
+           stringValue: Qm
+         }) : {
+           intValue: Qm
```

#### 80. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1135-L1141` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1649-L1666) · [Before (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1135-L1141)

```diff
-       }
-       getEntries(mm, Hm, Um) {
-         const dm = [],
-           xm = this.inputMap;
-         for (let Am = 0; Am < xm.length; Am++) {
-           const Dm = xm[Am];
-           Dm.source === mm && Dm.interaction === Hm && this._entryConditionsMatch(Dm, Um) && dm.push(Dm)
+       }(mm, xm);
+       if ("number" == typeof mm) {
+         if (!Number.isFinite(mm)) return {
+           stringValue: String(mm)
+         };
+         if (Number.isInteger(mm)) {
+           if (Number.isSafeInteger(mm)) return {
+             intValue: String(mm)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(mm)
+           };
+           const Qm = BigInt(mm).toString();
+           return mm >= 0x8000000000000000 || -0x8000000000000000 > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
+             stringValue: Qm
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1143-L1172` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1668-L1669) · [Before (L1143-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1143-L1172)

```diff
-         return dm
-       }
-       addEntry(mm) {
-         const Hm = this._entrySpecificity(mm);
-         let Um = this.inputMap.length;
-         for (let dm = 0; dm < this.inputMap.length; dm++)
-           if (this._entrySpecificity(this.inputMap[dm]) < Hm) {
-             Um = dm;
-             break
-           } this.inputMap.splice(Um, 0, mm)
-       }
-       setInteraction(mm, Hm, Um) {
-         const dm = this.resolveInteraction(mm, Hm);
-         return dm && this._entryCoversAllConditionsOf(dm, Hm) ? (dm.interaction = Um, !0) : (this.addEntry({
-           source: mm,
-           ...Hm ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return {
+           doubleValue: mm
```

#### 82. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1176-L1181` → after: `L1672-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1672-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1672-L1693) · [Before (L1176-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1176-L1181)

```diff
-       setInteractions(mm, Hm, Um) {
-         let dm = 0;
-         const xm = this.inputMap;
-         for (let Am = 0; Am < xm.length; Am++) {
-           const Dm = xm[Am];
-           Dm.source === mm && this._entryMatches(Dm, Hm) && (Dm.interaction = Um, dm++)
+       if ("string" == typeof mm) return {
+         stringValue: XX(mm)
+       };
+       if ("function" == typeof mm) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof mm) return {
+         stringValue: String(mm)
+       };
+       if ("object" == typeof mm && null !== mm) {
+         if (Qm.ancestors.has(mm)) return {
+           stringValue: "[Circular]"
+         };
+         if (am >= 20) return {
+           stringValue: QX
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1183-L1209` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1695-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1695-L1703) · [Before (L1183-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1183-L1209)

```diff
-         return dm
-       }
-       _entryMatches(mm, Hm) {
-         switch (mm.source) {
-           case "pointer":
-             return (void 0 === mm.button || mm.button === Hm?.button) && this._matchModifiers(mm.modifiers, Hm?.modifiers);
-           case "wheel":
-             return this._matchModifiers(mm.modifiers, Hm?.modifiers);
-           case "touch":
-             return void 0 === mm.touchCount || mm.touchCount === Hm?.touchCount;
-           case "keyboard":
-             return (void 0 === mm.key || (Array.isArray(mm.key) ? -1 !== mm.key.indexOf(Hm?.key ?? -1) : mm.key === Hm?.key)) && this._matchModifiers(mm.modifiers, Hm?.modifiers)
-         }
-       }
-       _entryConditionsMatch(mm, Hm) {
-         if (!Hm) return !0;
- ... (11 more removed lines; see GitHub link above)
+         Qm.ancestors.add(mm);
+         try {
+           try {
+             const Xm = mm.toJSON;
+             if ("function" == typeof Xm) return Fn(Xm.call(mm), xm, Qm, am + 1)
+           } catch (mm) {}
+           return tQ(mm) ? {
+             arrayValue: {
+               values: bn(mm, xm, Qm, am + 1)
```

#### 84. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1211` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1705-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1705-L1711) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1211)

```diff
-             return !("modifiers" in Hm) || this._entryModifiersMatch(mm.modifiers, Hm.modifiers)
+           } : {
+             kvlistValue: {
+               values: Vn(mm, xm, Qm, am + 1)
+             }
+           }
+         } finally {
+           Qm.ancestors.delete(mm)
```

#### 85. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1214-L1223` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1714-L1715) · [Before (L1214-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1214-L1223)

```diff
-       _entrySpecificity(mm) {
-         let Hm = 0;
-         return "button" in mm && void 0 !== mm.button && Hm++, "key" in mm && void 0 !== mm.key && Hm++, "touchCount" in mm && void 0 !== mm.touchCount && Hm++, "modifiers" in mm && mm.modifiers && Hm++, Hm
-       }
-       _matchModifiers(mm, Hm) {
-         return !mm || (void 0 === mm.ctrl || mm.ctrl === (Hm?.ctrl ?? !1)) && ((void 0 === mm.shift || mm.shift === (Hm?.shift ?? !1)) && (void 0 === mm.alt || mm.alt === (Hm?.alt ?? !1)))
-       }
-       _entryModifiersMatch(mm, Hm) {
-         if (!Hm) return !mm;
-         return void 0 !== Hm.ctrl || void 0 !== Hm.shift || void 0 !== Hm.alt ? (void 0 === Hm.ctrl || mm?.ctrl === Hm.ctrl) && ((void 0 === Hm.shift || mm?.shift === Hm.shift) && (void 0 === Hm.alt || mm?.alt === Hm.alt)) : !mm || void 0 === mm.ctrl && void 0 === mm.shift && voi … [truncated]
+       return {
+         stringValue: XX(String(mm))
```

#### 86. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1226-L1253` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1718-L1730) · [Before (L1226-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1226-L1253)

```diff
-     class hm extends Lm {
-       constructor(mm, Hm, Um) {
-         super(mm, Hm, Um), this.input = new Fm({
-           translate: (mm, Hm, Um) => {
-             this.panAccumulatedPixels.x += mm, this.panAccumulatedPixels.y += Hm, this.panAccumulatedPixels.z += Um
-           },
-           rotate: (mm, Hm) => {
-             this.rotationAccumulatedPixels.x += mm, this.rotationAccumulatedPixels.y += Hm
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function bn(mm, xm, Qm, am) {
+       const Xm = [],
+         Om = Math.min(mm.length, 1e3);
+       let nm = 0;
+       for (; Om > nm && Qm.remainingNodes > 0; nm++) try {
+         const Om = nm in mm ? mm[nm] : void 0;
+         if (rQ(Om)) continue;
+         Xm.push(Fn(Om, xm, Qm, am))
+       } catch (mm) {
+         Xm.push({
+           stringValue: aX
+         })
```

#### 87. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1256-L1353` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1736-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1736-L1743) · [Before (L1256-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1256-L1353)

```diff
-     const bm = Am.c.Zero(),
-       am = Am.e.Identity();
-     let km = (() => {
-       var mm;
-       let Hm, Um, Lm, Fm, km = Dm.e,
-         Rm = [],
-         lm = [],
-         Im = [],
-         Nm = [],
-         sm = [],
-         pm = [],
-         Mm = [],
-         Km = [];
-       return mm = class extends km {
-         get inertia() {
-           return this._targetInertia
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Vn(mm, xm, Qm, am) {
+       const Xm = [];
+       for (const Om in mm)
+         if (yn.call(mm, Om)) {
+           if (!Om) {
+             null == xm || xm.debug("Dropping an attribute with an empty key");
+             continue
```

#### 88. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1355-L1369` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1745-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1745-L1747) · [Before (L1355-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1355-L1369)

```diff
-           this.cameraDirection.setAll(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Am.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return Am.m.TransformNormalToRef(Am.m.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(mm, Hm, Um) {
-           if (this.xUm().useRightHandedSystem ? Am.c.LookAtRHToRef(mm, Hm, Um, this._viewMatrix) : Am.c.LookAtLHToRef(mm, Hm, Um, this._viewMatrix), this.parent) {
-             const mm = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(mm, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           if (Xm.length >= 1e3 || 0 >= Qm.remainingNodes) {
+             null == xm || xm.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
```

#### 89. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1371-L1375` → after: `L1749-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1749-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1749-L1762) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1371-L1375)

```diff
-         }
-         createRigCamera(Hm, Um) {
-           if (this.cameraRigMode !== Dm.e.RIG_MODE_NONE) {
-             const Um = new mm(Hm, this.position.clone(), this.xUm());
-             return Um.isRigCamera = !0, Um.rigParent = this, this.cameraRigMode === Dm.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Am.e), Um._cameraRigParams = {}, Um.rotationQuaternion = new Am.e), Um.mode = this.mode, Um.orthoLeft = this.orthoLef … [truncated]
+           try {
+             const nm = mm[Om];
+             if (TQ(nm) || kQ(nm)) continue;
+             Xm.push({
+               key: XX(Om),
+               value: Fn(nm, xm, Qm, am)
+             })
+           } catch (mm) {
+             Xm.push({
+               key: XX(Om),
+               value: {
+                 stringValue: aX
+               }
+             })
```

#### 90. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1377` → after: `L1764-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1764-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1764-L1824) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1377)

```diff
-           return null
+         } return Xm
+     }
+ 
+     function Dn(mm, xm, Qm) {
+       return PX(PX(PX(PX({}, OX({}, mm.resourceAttributes)), {}, {
+         "service.name": mm.serviceName || "unknown_service"
+       }, mm.environment && {
+         "deployment.environment": mm.environment
+       }), mm.serviceVersion && {
+         "service.version": mm.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": xm,
+         "telemetry.sdk.version": Qm
+       })
+     }
+     const un = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+ ... (45 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1379-L1477` → after: `L1826-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1826-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1826-L1833) · [Before (L1379-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1379-L1477)

```diff
-         _updateRigCameras() {
-           const mm = this._rigCameras[0],
-             Hm = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case Dm.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Um = this.cameraRigMode === Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 dm = this.cameraRigMode === Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Um, mm), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * dm, Hm);
-               break
-             }
-             case Dm.e.RIG_MODE_VR:
-               mm.rotationQuaternion && Hm.rotationQuaternion && this.rotationQuaternion ? (mm.rotationQuaternion.LHm(this.rotationQuaternion), Hm.rotationQuaternion.LHm(this.rotationQuaternion)) : (mm.rotation.LHm(this.rotation), Hm.rotation.LHm(this.rotation)), mm.position.LHm(t … [truncated]
- ... (83 more removed lines; see GitHub link above)
+       },
+       An = Jn.info;
+ 
+     function Zn(mm) {
+       try {
+         return XX(String(mm))
+       } catch (mm) {
+         return aX
```

#### 92. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1479-L1482` → after: `L1835-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1835-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1835-L1856) · [Before (L1479-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1479-L1482)

```diff
-       remove(mm) {
-         for (const Hm in this.attached) {
-           const Um = this.attached[Hm];
-           if (Um === mm) return Um.detachControl(), Um.camera = null, delete this.attached[Hm], void this.rebuildInputCheck()
+     }
+ 
+     function kn(mm, xm, Qm, am) {
+       const Xm = mm.level || "info",
+         {
+           text: Om,
+           number: nm
+         } = Jn[Xm] || An,
+         gm = function() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(mm) + "000000"
+         }(dQ(am) ? am : void 0),
+         Ym = {};
+       xm.distinctId && (Ym.posthogDistinctId = xm.distinctId), xm.sessionId && (Ym.sessionId = xm.sessionId), xm.windowId && (Ym["window.id"] = xm.windowId), rQ(xm.sessionStartTimestamp) || (Ym.sessionStartTimestamp = String(xm.sessionStartTimestamp)), rQ(xm.lastActivityTimestamp … [truncated]
+       const cm = PX({}, Ym),
+         Km = mm.attributes;
+ ... (6 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1484-L1488` → after: `L1858-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1858-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1858-L1870) · [Before (L1484-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1484-L1488)

```diff
-       }
-       removeByType(mm) {
-         for (const Hm in this.attached) {
-           const Um = this.attached[Hm];
-           Um.getClassName() === mm && (Um.detachControl(), Um.camera = null, delete this.attached[Hm], this.rebuildInputCheck())
+         for (const Qm of mm) {
+           let mm;
+           try {
+             mm = Km[Qm]
+           } catch (xm) {
+             mm = aX
+           }
+           Object.defineProperty(cm, Qm, {
+             value: mm,
+             enumerable: !0,
+             writable: !0,
+             configurable: !0
+           })
```

#### 94. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1491-L1495` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1873-L1903) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1491-L1495)

```diff
-       _addCheckInputs(mm) {
-         const Hm = this.checkInputs;
-         return () => {
-           Hm(), mm()
-         }
+       const ym = {
+         timeUnixNano: gm,
+         observedTimeUnixNano: gm,
+         severityNumber: nm,
+         severityText: Om,
+         body: {
+           stringValue: Zn(mm.body)
+         },
+         attributes: en(cm, Qm)
+       };
+       return mm.trace_id && (ym.traceId = mm.trace_id), mm.span_id && (ym.spanId = mm.span_id), kQ(mm.trace_flags) || (ym.flags = mm.trace_flags), ym
+     }
+ 
+     function Sn(mm, xm, Qm) {
+       return Dn(mm, xm, Qm)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1497-L1498` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1905-L1908) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1497-L1498)

```diff
-       attachInput(mm) {
-         this.attachedToElement && mm.attachControl(this.noPreventDefault)
+     }
+     var rn = class {
+       constructor(mm) {
+         this._onFire = mm, this._firesAt = 0
```

#### 96. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1500-L1505` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1910-L1911) · [Before (L1500-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1500-L1505)

```diff
-       attachElement() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           mm = !Dm.e.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
-           for (const Hm in this.attached) this.attached[Hm].attachControl(mm)
-         }
+       get pending() {
+         return !!this._timer
```

#### 97. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1507-L1510` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1913-L1916) · [Before (L1507-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1507-L1510)

```diff
-       detachElement() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Hm in this.attached) this.attached[Hm].detachControl(), mm && (this.attached[Hm].camera = null);
-         this.attachedToElement = !1
+       arm(mm) {
+         this.clear(), this._firesAt = Date.now() + mm, this._timer = eX((() => {
+           this._timer = void 0, this._onFire()
+         }), mm)
```

#### 98. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1512-L1517` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1918-L1919) · [Before (L1512-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1512-L1517)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const mm in this.attached) {
-           const Hm = this.attached[mm];
-           Hm.checkInputs && (this.checkInputs = this._addCheckInputs(Hm.checkInputs.bind(Hm)))
-         }
+       armNoEarlierThan(mm) {
+         this._timer && Date.now() + mm <= this._firesAt || this.arm(mm)
```

#### 99. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1520` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1922) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1520)

```diff
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 100. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1522-L1527` → after: `L1924-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1924-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1924-L1975) · [Before (L1522-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1522-L1527)

```diff
-       serialize(mm) {
-         const Hm = {};
-         for (const Um in this.attached) {
-           const mm = this.attached[Um],
-             dm = lm.b.Serialize(mm);
-           Hm[mm.getClassName()] = dm
+     };
+ 
+     function dn() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function sn(mm, xm, Qm, am) {
+       const Xm = Math.min(Math.max(0, xm - 1), 6),
+         Om = mm * Math.pow(2, Xm);
+       return Math.round((void 0 === am ? Om : Math.min(Om, Math.max(am, mm))) * Qm)
+     }
+     var Gn = class {
+       constructor(mm, xm, Qm, am, Xm) {
+         let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           nm = arguments.length > 6 ? arguments[6] : void 0;
+         var gm;
+ ... (36 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1529` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1977) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1529)

```diff
-         mm.inputsmgr = Hm
+         return am
```

#### 102. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1531-L1548` → after: `L1979-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1979-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1979-L2014) · [Before (L1531-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1531-L1548)

```diff
-       parse(mm) {
-         const Hm = mm.inputsmgr;
-         if (Hm) {
-           this.clear();
-           for (const mm in Hm) {
-             const Um = Im[mm];
-             if (Um) {
-               const dm = Hm[mm],
-                 xm = lm.b.Parse((() => new Um), dm, null);
-               this.add(xm)
-             }
-           }
-         } else
-           for (const Um in this.attached) {
-             const Hm = Im[this.attached[Um].getClassName()];
-             if (Hm) {
- ... (2 more removed lines; see GitHub link above)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const mm = Date.now(),
+           xm = mm - this._intervalWindowStart;
+         return this._rateCapWindowMs > xm && xm >= 0 || (this._intervalWindowStart = mm, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var mm = this;
+         return iQ((function*() {
+           if (!mm._instance.isDisabled) return mm._flushPromise || (mm._flushPromise = mm._flushInner().finally((() => {
+             mm._flushPromise = null
+           }))), mm._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var mm = this;
+ ... (20 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1553-L1781` → after: `L2079-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2079-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2079-L2098) · [Before (L1553-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1553-L1781)

```diff
-     var sm = Um(44423),
-       pm = Um(44330);
-     let Mm = (() => {
-       var mm;
-       let Hm, Um, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm = [],
-         lm = [],
-         Im = [],
-         Nm = [],
-         Mm = [],
-         Km = [],
-         Qm = [],
-         qm = [],
-         cm = [],
-         Xm = [],
-         tm = [],
-         jm = [],
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Un(mm, xm, Qm, am) {
+       let Xm = "";
+       return am && (Xm = Object.keys(am).sort().map((mm => `${JSON.stringify(mm)}:${JSON.stringify(am[mm])}`)).join(",")), `${mm}\0${xm}\0${null!=Qm?Qm:""}\0${Xm}`
+     }
+     var Nn = class {
+       constructor(mm, xm, Qm) {
+         this._instance = mm, this._config = xm, this._logger = Qm, this._series = new Map, this._flushTimer = new rn((() => this.flush().catch((mm => {
+           this._logger.error("Metrics flush failed:", mm)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new gX, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Qm = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: mm,
+ ... (4 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1783-L1903` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2100-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2100-L2107) · [Before (L1783-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1783-L1903)

```diff
-       })(), mm
-     })();
-     Im.FreeCameraKeyboardMoveInput = Mm;
-     var Km = Um(44085),
-       Qm = Um(44420);
-     let qm = (() => {
-       var mm;
-       let Hm, Um, Am = [],
-         Dm = [],
-         Bm = [],
-         Pm = [];
-       return mm = class {
-         _applyPointerRotation(mm, Hm) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const Um = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!Um || "rotate" !== Um.interaction) return;
- ... (105 more removed lines; see GitHub link above)
+       }
+       gauge(mm, xm, Qm) {
+         this._capture({
+           name: mm,
+           type: "gauge",
+           value: xm,
+           unit: null == Qm ? void 0 : Qm.unit,
+           attributes: null == Qm ? void 0 : Qm.attributes
```

#### 105. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1905-L1990` → after: `L2109-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2109-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2109-L2116) · [Before (L1905-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1905-L1990)

```diff
-       })(), mm
-     })();
-     Im.FreeCameraMouseInput = qm;
-     var cm = Um(44432);
-     let Xm = (() => {
-       var mm;
-       let Hm, Um, Am, Dm = [],
-         Bm = [],
-         Pm = [],
-         Lm = [],
-         Fm = [],
-         hm = [];
-       return mm = class {
-         constructor() {
-           this.wheelPrecisionX = (0, dm.i)(this, Dm, 3), this.wheelPrecisionY = ((0, dm.i)(this, Bm), (0, dm.i)(this, Pm, 3)), this.wheelPrecisionZ = ((0, dm.i)(this, Lm), (0, dm.i)(this, Fm, 3)), this.onChangedObservable = ((0, dm.i)(this, hm), new Km.c), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (70 more removed lines; see GitHub link above)
+       }
+       histogram(mm, xm, Qm) {
+         this._capture({
+           name: mm,
+           type: "histogram",
+           value: xm,
+           unit: null == Qm ? void 0 : Qm.unit,
+           attributes: null == Qm ? void 0 : Qm.attributes
```

#### 106. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1992-L2055` → after: `L2118-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2118-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2118-L2153) · [Before (L1992-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L1992-L2055)

```diff
-       })(), mm
-     })();
-     var tm;
-     ! function(mm) {
-       mm[mm.MoveRelative = 0] = "MoveRelative", mm[mm.RotateRelative = 1] = "RotateRelative", mm[mm.MoveScene = 2] = "MoveScene"
-     }(tm || (tm = {}));
-     let jm = (() => {
-       var mm;
-       let Hm, Um, Dm, Bm, Pm, Lm, Fm, hm, bm, am = Xm,
-         km = [];
-       return mm = class extends am {
-         constructor() {
-           super(...arguments), this.camera = (0, dm.i)(this, km), this._moveRelative = Am.m.Zero(), this._rotateRelative = Am.m.Zero(), this._moveScene = Am.m.Zero(), this._wheelXAction = tm.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = tm.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
- ... (48 more removed lines; see GitHub link above)
+       }
+       flush() {
+         var mm = this;
+         const xm = this._flushPromise,
+           Qm = function() {
+             var Qm = iQ((function*() {
+               xm && (yield xm.catch((() => {}))), yield mm._doFlush()
+             }));
+             return function() {
+               return Qm.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Qm && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Qm, Qm
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2057-L2058` → after: `L2155-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2155-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2155-L2164) · [Before (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2057-L2058)

```diff
-         set wheelZMoveScene(mm) {
-           null === mm && this._wheelZAction !== tm.MoveScene || (this._wheelZAction = tm.MoveScene, this._wheelZActionCoordinate = mm)
+         let Xm = this._series.get(am);
+         if (!Xm) {
+           if (!this._admitNewSeries()) return;
+           Xm = {
+             name: xm.name,
+             type: xm.type,
+             unit: xm.unit,
+             attributes: Qm,
+             windowStartMs: Date.now()
+           }, this._series.set(am, Xm)
```
