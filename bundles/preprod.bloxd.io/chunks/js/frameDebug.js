export const id = 44;
export const ids = [44];
export const modules = {
  36416: (II, RI, sI) => {
    function WI(II, RI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(RI * II.length))]
    }

    function QI(II) {
      return II.toFixed(1)
    }
    sI.d(RI, {
      d: () => QI,
      g: () => WI
    })
  },
  36412: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      FIRST_SUMMARIES_FOR_MS: () => tI,
      FIRST_SUMMARY_MS: () => BI,
      FrameDebugLog: () => PI,
      OUTLIER_BURST: () => YI,
      OUTLIER_MS: () => fI,
      OUTLIER_REFILL_MS: () => UI,
      SUMMARY_MS: () => DI,
      startFrameDebug: () => hI
    });
    var WI = sI(6453),
      QI = sI(6439),
      TI = sI(36416),
      eI = sI(406),
      gI = sI(30),
      MI = sI(4371),
      OI = sI(1627),
      lI = sI(35),
      AI = sI(36423);
    const cI = 9e4;

    function zI(II) {
      requestAnimationFrame((() => {
        setTimeout(II, 0)
      }))
    }

    function JI(II) {
      return performance.getEntriesByName(II, "mark").map((II => II.startTime))
    }

    function qI(II) {
      return function(II) {
        if (II.length <= 70) return II;
        const RI = Math.floor(33.5);
        return `${II.slice(0,RI)}...${II.slice(II.length-(67-RI))}`
      }(II.replace(/^https?:\/\//, ""))
    }

    function XI(II) {
      return {
        source: (0, OI.v)(II.sourceURL, 1 / 0),
        invoker: (0, OI.k)(II.invoker, II.invokerType, 1 / 0)
      }
    }

    function wI(II) {
      const {
        source: RI,
        invoker: sI
      } = XI(II), WI = [II.invokerType || "-"];
      sI !== RI && WI.push(qI(sI)), WI.push(`src ${""===RI?"-":qI(RI)}`), II.sourceCharPosition >= 0 && WI.push(`@${II.sourceCharPosition}`);
      const QI = (0, OI.i)(II.sourceFunctionName).slice(0, 70);
      return "" !== QI && WI.push(`fn ${QI}`), WI.join(" ")
    }

    function EI(II) {
      const {
        source: RI,
        invoker: sI
      } = XI(II);
      return [II.invokerType, sI, RI, II.sourceFunctionName, II.sourceCharPosition].join("\n")
    }

    function kI(II, RI) {
      const sI = RI.startTime + RI.duration;
      return sI > II.joinMs && sI <= II.untilMs && (null === II.endedAtMs || RI.startTime <= II.endedAtMs)
    }
    class bI {
      constructor(II) {
        var RI, sI;
        this.deps = II, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const II = this.window;
          if (null === II) return;
          II.endedAtMs = performance.now();
          const RI = () => {
            this.window === II && this.close()
          };
          II.timer = setTimeout(RI, 15e3), this.afterNextFrame(RI)
        }, this.marks = null !== (RI = II.marks) && void 0 !== RI ? RI : JI, this.afterNextFrame = null !== (sI = II.afterNextFrame) && void 0 !== sI ? sI : zI
      }
      onEntry(II) {
        const RI = II.startTime + II.duration,
          sI = this.window,
          WI = this.cutWindow,
          QI = this.loggedWindow;
        if (null !== WI && kI(WI, II) ? this.addToWindow(WI, II) : null !== sI && kI(sI, II) ? this.addToWindow(sI, II) : null !== QI && kI(QI, II) && QI.lateFrames < 3 && (QI.lateFrames++, this.logLateFrame(QI, II)), Math.max(II.blockingDuration, (0, OI.s)(II)) < 1e3) return;
        const TI = this.marks(AI.g)[0];
        void 0 === TI || RI <= TI || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(II)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(II) {
        var RI;
        const sI = null !== (RI = this.marks(AI.g).at(-1)) && void 0 !== RI ? RI : II;
        if (sI === this.lastOpenedJoinMs) return;
        const WI = this.window;
        this.open(sI, II, !1), null !== WI && (clearTimeout(WI.timer), WI.untilMs = sI, this.cutWindow = WI, this.deps.drain(), this.cutWindow = null, this.logWindow(WI, "cut by join"))
      }
      playable(II) {
        const RI = this.window;
        if (null === RI || null !== RI.firstView || null !== RI.endedAtMs) return;
        const sI = this.marks(AI.c).at(-1);
        this.setFirstView(RI, void 0 !== sI && sI > RI.joinMs ? {
          atMs: sI,
          anchor: "mark"
        } : {
          atMs: II,
          anchor: "playable event"
        }, II)
      }
      lateStart(II) {
        const RI = this.marks(AI.g).at(-1);
        if (void 0 === RI || RI === this.lastOpenedJoinMs || II - RI >= cI) return;
        const sI = this.open(RI, II, !0),
          WI = this.marks(AI.c).at(-1);
        void 0 !== WI && WI > RI && this.setFirstView(sI, {
          atMs: WI,
          anchor: "mark"
        }, II)
      }
      hide() {
        const II = this.window;
        null === II || II.hiddenLogged || (II.hiddenLogged = !0, this.deps.drain(), this.logWindow(II, "so far, tab hidden"))
      }
      open(II, RI, sI) {
        this.lastOpenedJoinMs = II;
        const WI = {
          joinMs: II,
          lateStart: sI,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, II + cI - RI)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = WI, WI
      }
      setFirstView(II, RI, sI) {
        II.firstView = RI, clearTimeout(II.timer);
        const WI = Math.min(RI.atMs + 2e4, II.joinMs + cI);
        II.timer = setTimeout(this.timedOut, Math.max(0, WI - sI))
      }
      addToWindow(II, RI) {
        II.frames++, II.durationMs += RI.duration, II.blockingMs += RI.blockingDuration, II.scriptMs += (0, OI.s)(RI);
        for (const sI of RI.scripts) {
          const RI = EI(sI),
            WI = II.keys.get(RI);
          void 0 !== WI ? (WI.ms += sI.duration, WI.count++) : II.keys.size < 64 ? II.keys.set(RI, {
            ms: sI.duration,
            count: 1,
            names: wI(sI)
          }) : II.otherMs += sI.duration
        }
      }
      close() {
        this.deps.drain();
        const II = this.window;
        null !== II && (this.window = null, clearTimeout(II.timer), this.logWindow(II, null), this.loggedWindow = II)
      }
      logLateFrame(II, RI) {
        this.deps.log(`join late frame (window from ${Math.round(II.joinMs)} ms): ${Math.round(RI.duration)} ms at ${Math.round(RI.startTime)} ms, blocking ${Math.round(RI.blockingDuration)}, script ${Math.round((0,OI.s)(RI))}`);
        const sI = [...RI.scripts].sort(((II, RI) => RI.duration - II.duration))[0];
        void 0 !== sI && this.deps.log(`join late s1 ${Math.round(sI.duration)} ms ${wI(sI)}`)
      }
      logWindow(II, RI) {
        var sI;
        const WI = null !== (sI = II.endedAtMs) && void 0 !== sI ? sI : performance.now(),
          QI = [null === II.firstView ? "no first view yet" : `first view +${((II.firstView.atMs-II.joinMs)/1e3).toFixed(1)} s (${II.firstView.anchor})`, `window ${((WI-II.joinMs)/1e3).toFixed(1)} s`, `${II.frames} frames ${Math.round(II.durationMs)} ms, blocking ${Math.round(II.blockingMs)}, script ${Math.round(II.scriptMs)}`, `keys ${II.keys.size} (other ${Math.round(II.otherMs)} ms)`];
        null !== RI && QI.push(RI), this.deps.log(`join loafs${II.lateStart?" (late start)":""}: ${QI.join(", ")}`);
        [...II.keys.values()].sort(((II, RI) => RI.ms - II.ms)).slice(0, 5).forEach(((II, RI) => {
          this.deps.log(`join s${RI+1} ${Math.round(II.ms)} ms x${II.count} ${II.names}`)
        }))
      }
      logLongFrame(II) {
        const RI = II.startTime + II.duration,
          sI = II.renderStart > 0 ? RI - II.renderStart : 0,
          WI = II.styleAndLayoutStart > 0 ? RI - II.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(II.duration)} ms at ${Math.round(II.startTime)} ms: blocking ${Math.round(II.blockingDuration)}, script ${Math.round((0,OI.s)(II))}, render ${Math.round(sI)}, style/layout ${Math.round(WI)}, ${II.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...II.scripts].sort(((II, RI) => RI.duration - II.duration)).slice(0, 3).forEach(((II, RI) => {
          this.deps.log(`loaf s${RI+1} ${Math.round(II.duration)} ms forced ${Math.round(II.forcedStyleAndLayoutDuration)} ${wI(II)}`)
        }))
      }
    }
    var xI = sI(1661);
    class SI {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = II => {
          var RI;
          const sI = II;
          this.add(sI.startTime, sI.duration, sI.blockingDuration, (0, OI.s)(sI)), null === (RI = this.listener) || void 0 === RI || RI.call(this, sI)
        }, this.onLongTask = II => {
          this.add(II.startTime, II.duration, 0, 0)
        }, this.loafObserver = (0, xI.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, xI.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(II) {
        this.listener = II
      }
      drain() {
        var II;
        null === (II = this.loafObserver) || void 0 === II || II.takeRecords().forEach(this.onLongFrame)
      }
      add(II, RI, sI, WI) {
        this.entries.set([II, RI, sI, WI], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(II, RI) {
        if (null === this.kind) return "long tasks n/a";
        let sI = 0,
          WI = 0,
          QI = 0,
          TI = 0;
        for (let gI = 0; gI < this.size; gI++) {
          const eI = 4 * gI,
            MI = this.entries[eI] + this.entries[eI + 1];
          MI > II && MI <= RI + 2 && (sI++, WI += this.entries[eI + 1], QI += this.entries[eI + 2], TI += this.entries[eI + 3])
        }
        const eI = "loaf" === this.kind && sI > 0 ? ` (blocking ${QI.toFixed(0)}, script ${TI.toFixed(0)})` : "";
        return `${sI} ${this.kind} ${WI.toFixed(0)} ms${eI}`
      }
    }
    var HI = sI(36429);
    const pI = 1e4;

    function vI(II) {
      return Math.round(II).toString()
    }

    function KI(II, RI) {
      return II < 0 ? "not yet" : II < RI ? "before the join" : `+${((II-RI)/1e3).toFixed(1)} s`
    }
    let rI = !1,
      dI = null;

    function jI(II, RI, sI) {
      (0, MI.o)("frame", function(II, RI, sI, WI, QI) {
        const TI = sI.textureMs - RI.textureMs,
          eI = sI.rasterMs - RI.rasterMs,
          gI = sI.encodeMs - RI.encodeMs,
          MI = sI.modelMs - RI.modelMs,
          OI = sI.pageDraws - RI.pageDraws,
          lI = sI.modelPageDraws - RI.modelPageDraws;
        return `icons ${II} (${KI(QI,WI)}): page ${OI+lI} drawn (models ${lI}), ${vI(TI+eI+gI+MI)} ms main thread (textures ${vI(TI)}, raster ${vI(eI)}, encode ${vI(gI)}, models ${vI(MI)}), longest piece ${vI(sI.maxMs)} ms; worker ${sI.workerDraws-RI.workerDraws} drawn, asked ${KI(sI.workerAskedMs,WI)}, started ${KI(sI.workerStartedMs,WI)}`
      }(II, RI, (0, HI.d)(), sI, performance.now()))
    }
    const nI = 40;
    let ZI = !1,
      LI = 0;

    function CI() {
      let II = 0;
      return RI => {
        II >= nI || (II++, (0, MI.o)("frame", `${RI} at ${(0,TI.d)(performance.now())} ms${II===nI?" (last of these lines)":""}`))
      }
    }
    var FI = sI(36436);

    function iI(II, RI) {
      return RI < 0 || II < RI ? II : II - RI
    }
    class mI {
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
        }, this.lastMs = 0, this.hidden = new FI.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(II) {
        this.source = II
      }
      start(II) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = II
      }
      take(II) {
        var RI;
        const sI = [];
        if (!0 === (null === (RI = this.source) || void 0 === RI ? void 0 : RI.call(this, this.now)) && (WI = this.now, QI = this.before, WI.chunksReceived !== QI.chunksReceived || WI.chunksCancelled !== QI.chunksCancelled || WI.chunksStored !== QI.chunksStored || WI.jobsSent !== QI.jobsSent || WI.jobsDone !== QI.jobsDone || WI.jobsInFlight !== QI.jobsInFlight || WI.workersLive !== QI.workersLive || WI.workersRetired !== QI.workersRetired)) {
          sI.push(function(II, RI) {
            const sI = [`chunks +${iI(II.chunksReceived,RI.chunksReceived)} got`, `+${iI(II.chunksCancelled,RI.chunksCancelled)} cancelled`];
            II.chunksStored >= 0 && sI.push(`${II.chunksStored} stored`);
            const WI = `jobs +${iI(II.jobsSent,RI.jobsSent)} sent, +${iI(II.jobsDone,RI.jobsDone)} done, ${II.jobsInFlight} in flight`;
            return `${sI.join(", ")}; ${WI}; workers ${II.workersLive} live, ${II.workersRetired} retired`
          }(this.now, this.before));
          const II = this.before;
          this.before = this.now, this.now = II
        }
        var WI, QI;
        const TI = this.hidden.totals(II),
          eI = TI.changes - this.hiddenBefore.changes,
          gI = TI.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((eI > 0 || gI > 0) && (sI.push((0, FI.d)({
            changes: eI,
            hiddenMs: gI
          })), this.hiddenBefore = TI), 0 === sI.length) return null;
        const MI = `load ${Math.round((II-this.lastMs)/1e3)}s: ${sI.join("; ")}`;
        return this.lastMs = II, MI
      }
    }
    class VI {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(II, RI, sI) {
        this.count++, "paced" === II ? this.paced++ : "skipped" === II && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = RI, this.longestAhead = sI)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const II = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${II} other, longest ${this.longest} in ${(0,TI.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const DI = 2e4,
      BI = 5e3,
      tI = 6e4,
      fI = 250,
      YI = 10,
      UI = 6e4,
      GI = 8192;

    function uI(II) {
      return II.mainMs = 0, II.renderMs = 0, II.ticks = 0, II.tickMs = 0, II.rafs = 0, II.pendingBefore = -1, II.pendingMax = -1, II.pendingAfter = -1, II
    }

    function NI() {
      return uI({})
    }
    class aI {
      constructor() {
        this.intervals = new Float64Array(GI), this.totals = NI(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new VI, this.shown = 0, this.dropped = 0
      }
      reset() {
        uI(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function oI() {
      const II = gI.b.get("openEverythingMenuName");
      return [null === II ? null : eI.p[II].toLowerCase(), gI.b.get("openInGameMenuName")].filter((II => null !== II)).join("+") || "none"
    }
    class PI {
      constructor() {
        this.longTasks = new SI, this.loafScripts = function(II, RI) {
          const sI = new bI({
            openMenus: RI,
            log: II => {
              (0, MI.o)("frame", II)
            },
            drain: () => {
              II.drain()
            }
          });
          return "loaf" !== II.kind || (II.listen((II => {
            sI.onEntry(II)
          })), lI.m.subscribe("gameJoined", (() => {
            sI.joined(performance.now())
          })), lI.m.subscribe("gamePlayable", (() => {
            sI.playable(performance.now())
          })), (0, MI.J)((() => {
            sI.hide()
          })), sI.lateStart(performance.now())), sI
        }(this.longTasks, oI), this.summary = new aI, this.current = NI(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = YI, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new mI, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (II, RI, sI, QI, TI, eI) => {
          this.ahead = II.headerWord(WI.I.Pacing) & WI._.AheadMask, this.frame(RI, sI, QI, TI, II.headerWord(WI.I.RenderUs) / 1e3, II.headerWord(WI.I.TicksRun), eI, II.headerWord(WI.I.RenderPending))
        }, this.wasmPeekPaced = II => {
          const RI = performance.now();
          this.frame(RI, RI, "paced", II, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (II, RI, sI) => {
          this.frame(II, RI, "drawn", sI, RI - II, 0, 0, -1)
        }, this.jsTick = II => {
          this.current.mainMs += II, this.current.ticks++, this.current.tickMs += II
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const II = performance.now();
          let RI = 0;
          for (const sI of this.waiting) {
            if (sI.dueMs > II) {
              this.waiting[RI++] = sI;
              continue
            }
            const WI = [`long frame ${(0,TI.d)(sI.intervalMs)} ms ending at ${(0,TI.d)(sI.endMs)} ms: main ${(0,TI.d)(sI.mainMs)} (render ${(0,TI.d)(sI.renderMs)}, ${sI.ticks} ticks ${(0,TI.d)(sI.tickMs)}), outside ${(0,TI.d)(sI.intervalMs-sI.mainMs)}`, `${sI.rafs} rafs`];
            sI.pendingBefore >= 0 && WI.push(`pending ${sI.pendingBefore} -> ${sI.pendingAfter} (max ${sI.pendingMax})`), WI.push(this.longTasks.describe(sI.endMs - sI.intervalMs, sI.endMs)), (0, MI.o)("frame", WI.join("; "))
          }
          this.waiting.length = RI, RI > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - II))
        }, this.flush = () => {
          this.flushTimer = null;
          const II = performance.now(),
            RI = Math.round((II - this.lastFlushMs) / 1e3);
          this.lastFlushMs = II, this.scheduleFlush();
          if (this.logSummary(RI) || this.inGameSinceFlush) {
            const RI = this.loadLine.take(II);
            null !== RI && (0, MI.o)("frame", RI)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(II, RI) {
        var sI;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, MI.o)("frame", `start: ${II} client, ${RI}, dpr ${window.devicePixelRatio}, long tasks ${null!==(sI=this.longTasks.kind)&&void 0!==sI?sI:"n/a"}; a summary each ${DI/1e3} s in game (${BI/1e3} s for the first ${tI/1e3} s), outliers over ${fI} ms`)
      }
      setLoadCounts(II) {
        this.loadLine.setSource(II)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const II = performance.now() - this.startedMs < tI;
        this.flushTimer = setTimeout(this.flush, II ? BI : DI)
      }
      frame(II, RI, sI, WI, TI, eI, gI, MI) {
        if (!WI) return this.restart(), void(this.lastPending = MI);
        const OI = this.current;
        (0, QI.e)(sI) ? (this.lastDrawnStartMs >= 0 && (OI.pendingAfter = this.lastPending, this.closeInterval(II - this.lastDrawnStartMs, II)), this.lastDrawnStartMs = II, uI(OI).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(sI, RI - this.lastDrawnStartMs, this.ahead), OI.mainMs += RI - II, OI.renderMs += TI, OI.ticks += eI, OI.tickMs += gI, OI.pendingMax = Math.max(OI.pendingMax, MI), this.lastPending = MI, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, MI)
      }
      closeInterval(II, RI) {
        const sI = this.summary,
          WI = this.current;
        sI.frames < GI && (sI.intervals[sI.frames] = II), sI.frames++, sI.maxMs = Math.max(sI.maxMs, II);
        const QI = sI.totals;
        QI.mainMs += WI.mainMs, QI.renderMs += WI.renderMs, QI.ticks += WI.ticks, QI.tickMs += WI.tickMs, QI.rafs += WI.rafs, II > 50 && sI.slow++, II > fI && this.outlier(II, RI)
      }
      outlier(II, RI) {
        const sI = Math.floor((RI - this.lastRefillMs) / UI);
        sI > 0 && (this.tokens = Math.min(YI, this.tokens + sI), this.lastRefillMs += sI * UI), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: RI,
          intervalMs: II,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(II) {
        const RI = this.summary,
          sI = RI.totals;
        if (0 === RI.frames) return RI.undrawn.count > 0 && (0, MI.o)("frame", `${II}s: no frames drawn, ${RI.undrawn.describe()}; pending max ${sI.pendingMax}`), RI.undrawn.count > 0;
        const WI = RI.intervals.subarray(0, Math.min(RI.frames, GI)).sort(),
          QI = [`${RI.frames} frames, median ${(0,TI.d)((0,TI.g)(WI,.5))} p95 ${(0,TI.d)((0,TI.g)(WI,.95))} max ${(0,TI.d)(RI.maxMs)} ms, ${RI.slow} over 50, ${RI.shown+RI.dropped} over ${fI}`, `${sI.rafs} rafs, ${RI.undrawn.describe()}`, `main ${(0,TI.d)(sI.mainMs)} ms (render ${(0,TI.d)(sI.renderMs)}, ${sI.ticks} ticks ${(0,TI.d)(sI.tickMs)})`];
        return sI.pendingMax >= 0 && QI.push(`pending max ${sI.pendingMax}`), this.ahead >= 0 && QI.push(`${this.ahead} frames ahead`), QI.push(`outliers ${RI.shown} logged, ${RI.dropped} dropped`), this.loafScripts.dropped > 0 && QI.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, MI.o)("frame", `${II}s: ${QI.join("; ")}`), !0
      }
    }
    let yI = null;

    function hI(II, RI) {
      return yI ??= new PI, rI || (rI = !0, lI.m.subscribe("gameJoined", (() => {
          null !== dI && (clearTimeout(dI), dI = null)
        })), lI.m.subscribe("gamePlayable", (() => {
          const II = (0, HI.f)();
          null !== II ? (jI("at playable", II.atJoin, II.joinedMs), dI = setTimeout((() => {
            dI = null, jI(pI / 1e3 + " s after playable", II.atJoin, II.joinedMs)
          }), pI)) : (0, MI.o)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (LI = 0, ZI) return;
          ZI = !0;
          const II = CI();
          lI.m.subscribe("cameraZoomSet", (RI => {
            0 === LI && RI > 0 ? II(`zoom left first person (to ${RI.toFixed(1)})`) : LI > 0 && 0 === RI && II("zoom back to first person"), LI = RI
          }));
          const RI = CI(),
            sI = {
              requestEmoteWheelHoldOpen: "held key",
              requestToggleEmoteWheel: "toggle",
              requestEmoteWheelPadOpen: "pad",
              requestEmoteRepeatLast: "pad tap, or the last emote"
            };
          for (const [WI, QI] of Object.entries(sI)) lI.m.subscribe(WI, (() => {
            RI(`emote wheel asked for (${QI})`)
          }))
        }(), yI.start(II, RI), yI
    }
  },
  36436: (II, RI, sI) => {
    function WI(II) {
      return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
    }
    sI.d(RI, {
      b: () => QI,
      d: () => WI
    });
    class QI {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(II) {
        this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(II) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? II - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36429: (II, RI, sI) => {
    sI.d(RI, {
      d: () => JI,
      f: () => zI,
      g: () => lI,
      h: () => AI,
      i: () => MI,
      j: () => OI,
      l: () => gI
    });
    var WI = sI(4371),
      QI = sI(35);
    const TI = {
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

    function eI() {
      return (0, WI.w)("frame")
    }

    function gI(II, RI) {
      if (!eI()) return RI();
      const sI = performance.now();
      try {
        return RI()
      } finally {
        const RI = performance.now() - sI;
        TI[II] += RI, TI.maxMs = Math.max(TI.maxMs, RI)
      }
    }

    function MI(II) {
      eI() && (II ? TI.modelPageDraws++ : TI.pageDraws++)
    }

    function OI() {
      eI() && TI.workerDraws++
    }

    function lI() {
      eI() && TI.workerAskedMs < 0 && (TI.workerAskedMs = performance.now())
    }

    function AI() {
      eI() && TI.workerStartedMs < 0 && (TI.workerStartedMs = performance.now())
    }
    let cI = null;

    function zI() {
      return cI
    }

    function JI() {
      return {
        ...TI
      }
    }
    QI.m.subscribe("gameJoined", (() => {
      eI() && (TI.maxMs = 0, cI = {
        atJoin: JI(),
        joinedMs: performance.now()
      })
    }))
  },
  36423: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      g: () => WI
    });
    const WI = "bloxd-wasm-joined",
      QI = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);