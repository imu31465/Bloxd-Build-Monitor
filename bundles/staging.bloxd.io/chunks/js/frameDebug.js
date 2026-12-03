export const id = 44;
export const ids = [44];
export const modules = {
  36568: (UU, uU, FU) => {
    function tU(UU, uU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(uU * UU.length))]
    }

    function aU(UU) {
      return UU.toFixed(1)
    }
    FU.d(uU, {
      d: () => aU,
      h: () => tU
    })
  },
  36561: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      FIRST_SUMMARIES_FOR_MS: () => XU,
      FIRST_SUMMARY_MS: () => MU,
      FrameDebugLog: () => YU,
      OUTLIER_BURST: () => fU,
      OUTLIER_MS: () => RU,
      OUTLIER_REFILL_MS: () => lU,
      SUMMARY_MS: () => BU,
      startFrameDebug: () => DU
    });
    var tU = FU(6434),
      aU = FU(6425),
      gU = FU(36568),
      pU = FU(371),
      nU = FU(22),
      NU = FU(4437),
      dU = FU(1595),
      AU = FU(25),
      oU = FU(36576);
    const WU = 9e4;

    function KU(UU) {
      requestAnimationFrame((() => {
        setTimeout(UU, 0)
      }))
    }

    function xU(UU) {
      return performance.getEntriesByName(UU, "mark").map((UU => UU.startTime))
    }

    function LU(UU) {
      return function(UU) {
        if (UU.length <= 70) return UU;
        const uU = Math.floor(33.5);
        return `${UU.slice(0,uU)}...${UU.slice(UU.length-(67-uU))}`
      }(UU.replace(/^https?:\/\//, ""))
    }

    function eU(UU) {
      return {
        source: (0, dU.w)(UU.sourceURL, 1 / 0),
        invoker: (0, dU.p)(UU.invoker, UU.invokerType, 1 / 0)
      }
    }

    function bU(UU) {
      const {
        source: uU,
        invoker: FU
      } = eU(UU), tU = [UU.invokerType || "-"];
      FU !== uU && tU.push(LU(FU)), tU.push(`src ${""===uU?"-":LU(uU)}`), UU.sourceCharPosition >= 0 && tU.push(`@${UU.sourceCharPosition}`);
      const aU = (0, dU.m)(UU.sourceFunctionName).slice(0, 70);
      return "" !== aU && tU.push(`fn ${aU}`), tU.join(" ")
    }

    function qU(UU) {
      const {
        source: uU,
        invoker: FU
      } = eU(UU);
      return [UU.invokerType, FU, uU, UU.sourceFunctionName, UU.sourceCharPosition].join("\n")
    }

    function CU(UU, uU) {
      const FU = uU.startTime + uU.duration;
      return FU > UU.joinMs && FU <= UU.untilMs && (null === UU.endedAtMs || uU.startTime <= UU.endedAtMs)
    }
    class vU {
      constructor(UU) {
        var uU, FU;
        this.deps = UU, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const UU = this.window;
          if (null === UU) return;
          UU.endedAtMs = performance.now();
          const uU = () => {
            this.window === UU && this.close()
          };
          UU.timer = setTimeout(uU, 15e3), this.afterNextFrame(uU)
        }, this.marks = null !== (uU = UU.marks) && void 0 !== uU ? uU : xU, this.afterNextFrame = null !== (FU = UU.afterNextFrame) && void 0 !== FU ? FU : KU
      }
      onEntry(UU) {
        const uU = UU.startTime + UU.duration,
          FU = this.window,
          tU = this.cutWindow,
          aU = this.loggedWindow;
        if (null !== tU && CU(tU, UU) ? this.addToWindow(tU, UU) : null !== FU && CU(FU, UU) ? this.addToWindow(FU, UU) : null !== aU && CU(aU, UU) && aU.lateFrames < 3 && (aU.lateFrames++, this.logLateFrame(aU, UU)), Math.max(UU.blockingDuration, (0, dU.u)(UU)) < 1e3) return;
        const gU = this.marks(oU.f)[0];
        void 0 === gU || uU <= gU || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(UU)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(UU) {
        var uU;
        const FU = null !== (uU = this.marks(oU.f).at(-1)) && void 0 !== uU ? uU : UU;
        if (FU === this.lastOpenedJoinMs) return;
        const tU = this.window;
        this.open(FU, UU, !1), null !== tU && (clearTimeout(tU.timer), tU.untilMs = FU, this.cutWindow = tU, this.deps.drain(), this.cutWindow = null, this.logWindow(tU, "cut by join"))
      }
      playable(UU) {
        const uU = this.window;
        if (null === uU || null !== uU.firstView || null !== uU.endedAtMs) return;
        const FU = this.marks(oU.d).at(-1);
        this.setFirstView(uU, void 0 !== FU && FU > uU.joinMs ? {
          atMs: FU,
          anchor: "mark"
        } : {
          atMs: UU,
          anchor: "playable event"
        }, UU)
      }
      lateStart(UU) {
        const uU = this.marks(oU.f).at(-1);
        if (void 0 === uU || uU === this.lastOpenedJoinMs || UU - uU >= WU) return;
        const FU = this.open(uU, UU, !0),
          tU = this.marks(oU.d).at(-1);
        void 0 !== tU && tU > uU && this.setFirstView(FU, {
          atMs: tU,
          anchor: "mark"
        }, UU)
      }
      hide() {
        const UU = this.window;
        null === UU || UU.hiddenLogged || (UU.hiddenLogged = !0, this.deps.drain(), this.logWindow(UU, "so far, tab hidden"))
      }
      open(UU, uU, FU) {
        this.lastOpenedJoinMs = UU;
        const tU = {
          joinMs: UU,
          lateStart: FU,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, UU + WU - uU)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = tU, tU
      }
      setFirstView(UU, uU, FU) {
        UU.firstView = uU, clearTimeout(UU.timer);
        const tU = Math.min(uU.atMs + 2e4, UU.joinMs + WU);
        UU.timer = setTimeout(this.timedOut, Math.max(0, tU - FU))
      }
      addToWindow(UU, uU) {
        UU.frames++, UU.durationMs += uU.duration, UU.blockingMs += uU.blockingDuration, UU.scriptMs += (0, dU.u)(uU);
        for (const FU of uU.scripts) {
          const uU = qU(FU),
            tU = UU.keys.get(uU);
          void 0 !== tU ? (tU.ms += FU.duration, tU.count++) : UU.keys.size < 64 ? UU.keys.set(uU, {
            ms: FU.duration,
            count: 1,
            names: bU(FU)
          }) : UU.otherMs += FU.duration
        }
      }
      close() {
        this.deps.drain();
        const UU = this.window;
        null !== UU && (this.window = null, clearTimeout(UU.timer), this.logWindow(UU, null), this.loggedWindow = UU)
      }
      logLateFrame(UU, uU) {
        this.deps.log(`join late frame (window from ${Math.round(UU.joinMs)} ms): ${Math.round(uU.duration)} ms at ${Math.round(uU.startTime)} ms, blocking ${Math.round(uU.blockingDuration)}, script ${Math.round((0,dU.u)(uU))}`);
        const FU = [...uU.scripts].sort(((UU, uU) => uU.duration - UU.duration))[0];
        void 0 !== FU && this.deps.log(`join late s1 ${Math.round(FU.duration)} ms ${bU(FU)}`)
      }
      logWindow(UU, uU) {
        var FU;
        const tU = null !== (FU = UU.endedAtMs) && void 0 !== FU ? FU : performance.now(),
          aU = [null === UU.firstView ? "no first view yet" : `first view +${((UU.firstView.atMs-UU.joinMs)/1e3).toFixed(1)} s (${UU.firstView.anchor})`, `window ${((tU-UU.joinMs)/1e3).toFixed(1)} s`, `${UU.frames} frames ${Math.round(UU.durationMs)} ms, blocking ${Math.round(UU.blockingMs)}, script ${Math.round(UU.scriptMs)}`, `keys ${UU.keys.size} (other ${Math.round(UU.otherMs)} ms)`];
        null !== uU && aU.push(uU), this.deps.log(`join loafs${UU.lateStart?" (late start)":""}: ${aU.join(", ")}`);
        [...UU.keys.values()].sort(((UU, uU) => uU.ms - UU.ms)).slice(0, 5).forEach(((UU, uU) => {
          this.deps.log(`join s${uU+1} ${Math.round(UU.ms)} ms x${UU.count} ${UU.names}`)
        }))
      }
      logLongFrame(UU) {
        const uU = UU.startTime + UU.duration,
          FU = UU.renderStart > 0 ? uU - UU.renderStart : 0,
          tU = UU.styleAndLayoutStart > 0 ? uU - UU.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(UU.duration)} ms at ${Math.round(UU.startTime)} ms: blocking ${Math.round(UU.blockingDuration)}, script ${Math.round((0,dU.u)(UU))}, render ${Math.round(FU)}, style/layout ${Math.round(tU)}, ${UU.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...UU.scripts].sort(((UU, uU) => uU.duration - UU.duration)).slice(0, 3).forEach(((UU, uU) => {
          this.deps.log(`loaf s${uU+1} ${Math.round(UU.duration)} ms forced ${Math.round(UU.forcedStyleAndLayoutDuration)} ${bU(UU)}`)
        }))
      }
    }
    var iU = FU(1629);
    class sU {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = UU => {
          var uU;
          const FU = UU;
          this.add(FU.startTime, FU.duration, FU.blockingDuration, (0, dU.u)(FU)), null === (uU = this.listener) || void 0 === uU || uU.call(this, FU)
        }, this.onLongTask = UU => {
          this.add(UU.startTime, UU.duration, 0, 0)
        }, this.loafObserver = (0, iU.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, iU.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(UU) {
        this.listener = UU
      }
      drain() {
        var UU;
        null === (UU = this.loafObserver) || void 0 === UU || UU.takeRecords().forEach(this.onLongFrame)
      }
      add(UU, uU, FU, tU) {
        this.entries.set([UU, uU, FU, tU], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(UU, uU) {
        if (null === this.kind) return "long tasks n/a";
        let FU = 0,
          tU = 0,
          aU = 0,
          gU = 0;
        for (let nU = 0; nU < this.size; nU++) {
          const pU = 4 * nU,
            NU = this.entries[pU] + this.entries[pU + 1];
          NU > UU && NU <= uU + 2 && (FU++, tU += this.entries[pU + 1], aU += this.entries[pU + 2], gU += this.entries[pU + 3])
        }
        const pU = "loaf" === this.kind && FU > 0 ? ` (blocking ${aU.toFixed(0)}, script ${gU.toFixed(0)})` : "";
        return `${FU} ${this.kind} ${tU.toFixed(0)} ms${pU}`
      }
    }
    var GU = FU(36579);
    const PU = 1e4;

    function hU(UU) {
      return Math.round(UU).toString()
    }

    function EU(UU, uU) {
      return UU < 0 ? "not yet" : UU < uU ? "before the join" : `+${((UU-uU)/1e3).toFixed(1)} s`
    }
    let yU = !1,
      cU = null;

    function zU(UU, uU, FU) {
      (0, NU.l)("frame", function(UU, uU, FU, tU, aU) {
        const gU = FU.textureMs - uU.textureMs,
          pU = FU.rasterMs - uU.rasterMs,
          nU = FU.encodeMs - uU.encodeMs,
          NU = FU.modelMs - uU.modelMs,
          dU = FU.pageDraws - uU.pageDraws,
          AU = FU.modelPageDraws - uU.modelPageDraws;
        return `icons ${UU} (${EU(aU,tU)}): page ${dU+AU} drawn (models ${AU}), ${hU(gU+pU+nU+NU)} ms main thread (textures ${hU(gU)}, raster ${hU(pU)}, encode ${hU(nU)}, models ${hU(NU)}), longest piece ${hU(FU.maxMs)} ms; worker ${FU.workerDraws-uU.workerDraws} drawn, asked ${EU(FU.workerAskedMs,tU)}, started ${EU(FU.workerStartedMs,tU)}`
      }(UU, uU, (0, GU.e)(), FU, performance.now()))
    }
    const JU = 40;
    let SU = !1,
      ZU = 0;

    function jU() {
      let UU = 0;
      return uU => {
        UU >= JU || (UU++, (0, NU.l)("frame", `${uU} at ${(0,gU.d)(performance.now())} ms${UU===JU?" (last of these lines)":""}`))
      }
    }
    var QU = FU(36585);

    function rU(UU, uU) {
      return uU < 0 || UU < uU ? UU : UU - uU
    }
    class IU {
      constructor() {
        this.source = null, this.now = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = 0, this.hidden = new QU.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(UU) {
        this.source = UU
      }
      start(UU) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = UU
      }
      take(UU) {
        var uU;
        const FU = [];
        if (!0 === (null === (uU = this.source) || void 0 === uU ? void 0 : uU.call(this, this.now)) && (tU = this.now, aU = this.before, tU.chunksReceived !== aU.chunksReceived || tU.chunksCancelled !== aU.chunksCancelled || tU.chunksStored !== aU.chunksStored || tU.jobsSent !== aU.jobsSent || tU.jobsDone !== aU.jobsDone || tU.jobsInFlight !== aU.jobsInFlight || tU.workersLive !== aU.workersLive || tU.workersRetired !== aU.workersRetired)) {
          FU.push(function(UU, uU) {
            const FU = [`chunks +${rU(UU.chunksReceived,uU.chunksReceived)} got`, `+${rU(UU.chunksCancelled,uU.chunksCancelled)} cancelled`];
            UU.chunksStored >= 0 && FU.push(`${UU.chunksStored} stored`);
            const tU = `jobs +${rU(UU.jobsSent,uU.jobsSent)} sent, +${rU(UU.jobsDone,uU.jobsDone)} done, ${UU.jobsInFlight} in flight`;
            return `${FU.join(", ")}; ${tU}; workers ${UU.workersLive} live, ${UU.workersRetired} retired`
          }(this.now, this.before));
          const UU = this.before;
          this.before = this.now, this.now = UU
        }
        var tU, aU;
        const gU = this.hidden.totals(UU),
          pU = gU.changes - this.hiddenBefore.changes,
          nU = gU.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((pU > 0 || nU > 0) && (FU.push((0, QU.f)({
            changes: pU,
            hiddenMs: nU
          })), this.hiddenBefore = gU), 0 === FU.length) return null;
        const NU = `load ${Math.round((UU-this.lastMs)/1e3)}s: ${FU.join("; ")}`;
        return this.lastMs = UU, NU
      }
    }
    class kU {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(UU, uU, FU) {
        this.count++, "paced" === UU ? this.paced++ : "skipped" === UU && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = uU, this.longestAhead = FU)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const UU = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${UU} other, longest ${this.longest} in ${(0,gU.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const BU = 2e4,
      MU = 5e3,
      XU = 6e4,
      RU = 250,
      fU = 10,
      lU = 6e4,
      OU = 8192;

    function TU(UU) {
      return UU.mainMs = 0, UU.renderMs = 0, UU.ticks = 0, UU.tickMs = 0, UU.rafs = 0, UU.pendingBefore = -1, UU.pendingMax = -1, UU.pendingAfter = -1, UU
    }

    function HU() {
      return TU({})
    }
    class mU {
      constructor() {
        this.intervals = new Float64Array(OU), this.totals = HU(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new kU, this.shown = 0, this.dropped = 0
      }
      reset() {
        TU(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function wU() {
      const UU = nU.d.get("openEverythingMenuName");
      return [null === UU ? null : pU.q[UU].toLowerCase(), nU.d.get("openInGameMenuName")].filter((UU => null !== UU)).join("+") || "none"
    }
    class YU {
      constructor() {
        this.longTasks = new sU, this.loafScripts = function(UU, uU) {
          const FU = new vU({
            openMenus: uU,
            log: UU => {
              (0, NU.l)("frame", UU)
            },
            drain: () => {
              UU.drain()
            }
          });
          return "loaf" !== UU.kind || (UU.listen((UU => {
            FU.onEntry(UU)
          })), AU.h.subscribe("gameJoined", (() => {
            FU.joined(performance.now())
          })), AU.h.subscribe("gamePlayable", (() => {
            FU.playable(performance.now())
          })), (0, NU.C)((() => {
            FU.hide()
          })), FU.lateStart(performance.now())), FU
        }(this.longTasks, wU), this.summary = new mU, this.current = HU(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = fU, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new IU, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (UU, uU, FU, aU, gU, pU) => {
          this.ahead = UU.headerWord(tU.K.Pacing) & tU.eb.AheadMask, this.frame(uU, FU, aU, gU, UU.headerWord(tU.K.RenderUs) / 1e3, UU.headerWord(tU.K.TicksRun), pU, UU.headerWord(tU.K.RenderPending))
        }, this.wasmPeekPaced = UU => {
          const uU = performance.now();
          this.frame(uU, uU, "paced", UU, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (UU, uU, FU) => {
          this.frame(UU, uU, "drawn", FU, uU - UU, 0, 0, -1)
        }, this.jsTick = UU => {
          this.current.mainMs += UU, this.current.ticks++, this.current.tickMs += UU
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const UU = performance.now();
          let uU = 0;
          for (const FU of this.waiting) {
            if (FU.dueMs > UU) {
              this.waiting[uU++] = FU;
              continue
            }
            const tU = [`long frame ${(0,gU.d)(FU.intervalMs)} ms ending at ${(0,gU.d)(FU.endMs)} ms: main ${(0,gU.d)(FU.mainMs)} (render ${(0,gU.d)(FU.renderMs)}, ${FU.ticks} ticks ${(0,gU.d)(FU.tickMs)}), outside ${(0,gU.d)(FU.intervalMs-FU.mainMs)}`, `${FU.rafs} rafs`];
            FU.pendingBefore >= 0 && tU.push(`pending ${FU.pendingBefore} -> ${FU.pendingAfter} (max ${FU.pendingMax})`), tU.push(this.longTasks.describe(FU.endMs - FU.intervalMs, FU.endMs)), (0, NU.l)("frame", tU.join("; "))
          }
          this.waiting.length = uU, uU > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - UU))
        }, this.flush = () => {
          this.flushTimer = null;
          const UU = performance.now(),
            uU = Math.round((UU - this.lastFlushMs) / 1e3);
          this.lastFlushMs = UU, this.scheduleFlush();
          if (this.logSummary(uU) || this.inGameSinceFlush) {
            const uU = this.loadLine.take(UU);
            null !== uU && (0, NU.l)("frame", uU)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(UU, uU) {
        var FU;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, NU.l)("frame", `start: ${UU} client, ${uU}, dpr ${window.devicePixelRatio}, long tasks ${null!==(FU=this.longTasks.kind)&&void 0!==FU?FU:"n/a"}; a summary each ${BU/1e3} s in game (${MU/1e3} s for the first ${XU/1e3} s), outliers over ${RU} ms`)
      }
      setLoadCounts(UU) {
        this.loadLine.setSource(UU)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const UU = performance.now() - this.startedMs < XU;
        this.flushTimer = setTimeout(this.flush, UU ? MU : BU)
      }
      frame(UU, uU, FU, tU, gU, pU, nU, NU) {
        if (!tU) return this.restart(), void(this.lastPending = NU);
        const dU = this.current;
        (0, aU.c)(FU) ? (this.lastDrawnStartMs >= 0 && (dU.pendingAfter = this.lastPending, this.closeInterval(UU - this.lastDrawnStartMs, UU)), this.lastDrawnStartMs = UU, TU(dU).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(FU, uU - this.lastDrawnStartMs, this.ahead), dU.mainMs += uU - UU, dU.renderMs += gU, dU.ticks += pU, dU.tickMs += nU, dU.pendingMax = Math.max(dU.pendingMax, NU), this.lastPending = NU, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, NU)
      }
      closeInterval(UU, uU) {
        const FU = this.summary,
          tU = this.current;
        FU.frames < OU && (FU.intervals[FU.frames] = UU), FU.frames++, FU.maxMs = Math.max(FU.maxMs, UU);
        const aU = FU.totals;
        aU.mainMs += tU.mainMs, aU.renderMs += tU.renderMs, aU.ticks += tU.ticks, aU.tickMs += tU.tickMs, aU.rafs += tU.rafs, UU > 50 && FU.slow++, UU > RU && this.outlier(UU, uU)
      }
      outlier(UU, uU) {
        const FU = Math.floor((uU - this.lastRefillMs) / lU);
        FU > 0 && (this.tokens = Math.min(fU, this.tokens + FU), this.lastRefillMs += FU * lU), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: uU,
          intervalMs: UU,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(UU) {
        const uU = this.summary,
          FU = uU.totals;
        if (0 === uU.frames) return uU.undrawn.count > 0 && (0, NU.l)("frame", `${UU}s: no frames drawn, ${uU.undrawn.describe()}; pending max ${FU.pendingMax}`), uU.undrawn.count > 0;
        const tU = uU.intervals.subarray(0, Math.min(uU.frames, OU)).sort(),
          aU = [`${uU.frames} frames, median ${(0,gU.d)((0,gU.h)(tU,.5))} p95 ${(0,gU.d)((0,gU.h)(tU,.95))} max ${(0,gU.d)(uU.maxMs)} ms, ${uU.slow} over 50, ${uU.shown+uU.dropped} over ${RU}`, `${FU.rafs} rafs, ${uU.undrawn.describe()}`, `main ${(0,gU.d)(FU.mainMs)} ms (render ${(0,gU.d)(FU.renderMs)}, ${FU.ticks} ticks ${(0,gU.d)(FU.tickMs)})`];
        return FU.pendingMax >= 0 && aU.push(`pending max ${FU.pendingMax}`), this.ahead >= 0 && aU.push(`${this.ahead} frames ahead`), aU.push(`outliers ${uU.shown} logged, ${uU.dropped} dropped`), this.loafScripts.dropped > 0 && aU.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, NU.l)("frame", `${UU}s: ${aU.join("; ")}`), !0
      }
    }
    let VU = null;

    function DU(UU, uU) {
      return VU ??= new YU, yU || (yU = !0, AU.h.subscribe("gameJoined", (() => {
          null !== cU && (clearTimeout(cU), cU = null)
        })), AU.h.subscribe("gamePlayable", (() => {
          const UU = (0, GU.i)();
          null !== UU ? (zU("at playable", UU.atJoin, UU.joinedMs), cU = setTimeout((() => {
            cU = null, zU(PU / 1e3 + " s after playable", UU.atJoin, UU.joinedMs)
          }), PU)) : (0, NU.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (ZU = 0, SU) return;
          SU = !0;
          const UU = jU();
          AU.h.subscribe("cameraZoomSet", (uU => {
            0 === ZU && uU > 0 ? UU(`zoom left first person (to ${uU.toFixed(1)})`) : ZU > 0 && 0 === uU && UU("zoom back to first person"), ZU = uU
          }));
          const uU = jU(),
            FU = {
              requestEmoteWheelHoldOpen: "held key",
              requestToggleEmoteWheel: "toggle",
              requestEmoteWheelPadOpen: "pad",
              requestEmoteRepeatLast: "pad tap, or the last emote"
            };
          for (const [tU, aU] of Object.entries(FU)) AU.h.subscribe(tU, (() => {
            uU(`emote wheel asked for (${aU})`)
          }))
        }(), VU.start(UU, uU), VU
    }
  },
  36585: (UU, uU, FU) => {
    function tU(UU) {
      return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
    }
    FU.d(uU, {
      b: () => aU,
      f: () => tU
    });
    class aU {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(UU) {
        this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(UU) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36579: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU,
      i: () => KU,
      k: () => AU,
      l: () => oU,
      m: () => NU,
      n: () => dU,
      q: () => nU
    });
    var tU = FU(4437),
      aU = FU(25);
    const gU = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function pU() {
      return (0, tU.q)("frame")
    }

    function nU(UU, uU) {
      if (!pU()) return uU();
      const FU = performance.now();
      try {
        return uU()
      } finally {
        const uU = performance.now() - FU;
        gU[UU] += uU, gU.maxMs = Math.max(gU.maxMs, uU)
      }
    }

    function NU(UU) {
      pU() && (UU ? gU.modelPageDraws++ : gU.pageDraws++)
    }

    function dU() {
      pU() && gU.workerDraws++
    }

    function AU() {
      pU() && gU.workerAskedMs < 0 && (gU.workerAskedMs = performance.now())
    }

    function oU() {
      pU() && gU.workerStartedMs < 0 && (gU.workerStartedMs = performance.now())
    }
    let WU = null;

    function KU() {
      return WU
    }

    function xU() {
      return {
        ...gU
      }
    }
    aU.h.subscribe("gameJoined", (() => {
      pU() && (gU.maxMs = 0, WU = {
        atJoin: xU(),
        joinedMs: performance.now()
      })
    }))
  },
  36576: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      f: () => tU
    });
    const tU = "bloxd-wasm-joined",
      aU = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);