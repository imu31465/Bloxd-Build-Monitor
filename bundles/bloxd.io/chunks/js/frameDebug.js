export const id = 44;
export const ids = [44];
export const modules = {
  36263: (FF, cF, IF) => {
    function KF(FF, cF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(cF * FF.length))]
    }

    function sF(FF) {
      return FF.toFixed(1)
    }
    IF.d(cF, {
      e: () => sF,
      i: () => KF
    })
  },
  36258: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      FIRST_SUMMARIES_FOR_MS: () => UF,
      FIRST_SUMMARY_MS: () => OF,
      FrameDebugLog: () => gF,
      OUTLIER_BURST: () => mF,
      OUTLIER_MS: () => hF,
      OUTLIER_REFILL_MS: () => nF,
      SUMMARY_MS: () => HF,
      startFrameDebug: () => vF
    });
    var KF = IF(6512),
      sF = IF(6499),
      AF = IF(36263),
      uF = IF(440),
      iF = IF(26),
      bF = IF(4290),
      oF = IF(1530),
      rF = IF(34),
      GF = IF(36267);
    const kF = 9e4;

    function QF(FF) {
      requestAnimationFrame((() => {
        setTimeout(FF, 0)
      }))
    }

    function YF(FF) {
      return performance.getEntriesByName(FF, "mark").map((FF => FF.startTime))
    }

    function zF(FF) {
      return function(FF) {
        if (FF.length <= 70) return FF;
        const cF = Math.floor(33.5);
        return `${FF.slice(0,cF)}...${FF.slice(FF.length-(67-cF))}`
      }(FF.replace(/^https?:\/\//, ""))
    }

    function BF(FF) {
      return {
        source: (0, oF.u)(FF.sourceURL, 1 / 0),
        invoker: (0, oF.m)(FF.invoker, FF.invokerType, 1 / 0)
      }
    }

    function JF(FF) {
      const {
        source: cF,
        invoker: IF
      } = BF(FF), KF = [FF.invokerType || "-"];
      IF !== cF && KF.push(zF(IF)), KF.push(`src ${""===cF?"-":zF(cF)}`), FF.sourceCharPosition >= 0 && KF.push(`@${FF.sourceCharPosition}`);
      const sF = (0, oF.k)(FF.sourceFunctionName).slice(0, 70);
      return "" !== sF && KF.push(`fn ${sF}`), KF.join(" ")
    }

    function SF(FF) {
      const {
        source: cF,
        invoker: IF
      } = BF(FF);
      return [FF.invokerType, IF, cF, FF.sourceFunctionName, FF.sourceCharPosition].join("\n")
    }

    function VF(FF, cF) {
      const IF = cF.startTime + cF.duration;
      return IF > FF.joinMs && IF <= FF.untilMs && (null === FF.endedAtMs || cF.startTime <= FF.endedAtMs)
    }
    class tF {
      constructor(FF) {
        var cF, IF;
        this.deps = FF, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const FF = this.window;
          if (null === FF) return;
          FF.endedAtMs = performance.now();
          const cF = () => {
            this.window === FF && this.close()
          };
          FF.timer = setTimeout(cF, 15e3), this.afterNextFrame(cF)
        }, this.marks = null !== (cF = FF.marks) && void 0 !== cF ? cF : YF, this.afterNextFrame = null !== (IF = FF.afterNextFrame) && void 0 !== IF ? IF : QF
      }
      onEntry(FF) {
        const cF = FF.startTime + FF.duration,
          IF = this.window,
          KF = this.cutWindow,
          sF = this.loggedWindow;
        if (null !== KF && VF(KF, FF) ? this.addToWindow(KF, FF) : null !== IF && VF(IF, FF) ? this.addToWindow(IF, FF) : null !== sF && VF(sF, FF) && sF.lateFrames < 3 && (sF.lateFrames++, this.logLateFrame(sF, FF)), Math.max(FF.blockingDuration, (0, oF.s)(FF)) < 1e3) return;
        const AF = this.marks(GF.f)[0];
        void 0 === AF || cF <= AF || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(FF)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(FF) {
        var cF;
        const IF = null !== (cF = this.marks(GF.f).at(-1)) && void 0 !== cF ? cF : FF;
        if (IF === this.lastOpenedJoinMs) return;
        const KF = this.window;
        this.open(IF, FF, !1), null !== KF && (clearTimeout(KF.timer), KF.untilMs = IF, this.cutWindow = KF, this.deps.drain(), this.cutWindow = null, this.logWindow(KF, "cut by join"))
      }
      playable(FF) {
        const cF = this.window;
        if (null === cF || null !== cF.firstView || null !== cF.endedAtMs) return;
        const IF = this.marks(GF.b).at(-1);
        this.setFirstView(cF, void 0 !== IF && IF > cF.joinMs ? {
          atMs: IF,
          anchor: "mark"
        } : {
          atMs: FF,
          anchor: "playable event"
        }, FF)
      }
      lateStart(FF) {
        const cF = this.marks(GF.f).at(-1);
        if (void 0 === cF || cF === this.lastOpenedJoinMs || FF - cF >= kF) return;
        const IF = this.open(cF, FF, !0),
          KF = this.marks(GF.b).at(-1);
        void 0 !== KF && KF > cF && this.setFirstView(IF, {
          atMs: KF,
          anchor: "mark"
        }, FF)
      }
      hide() {
        const FF = this.window;
        null === FF || FF.hiddenLogged || (FF.hiddenLogged = !0, this.deps.drain(), this.logWindow(FF, "so far, tab hidden"))
      }
      open(FF, cF, IF) {
        this.lastOpenedJoinMs = FF;
        const KF = {
          joinMs: FF,
          lateStart: IF,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, FF + kF - cF)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = KF, KF
      }
      setFirstView(FF, cF, IF) {
        FF.firstView = cF, clearTimeout(FF.timer);
        const KF = Math.min(cF.atMs + 2e4, FF.joinMs + kF);
        FF.timer = setTimeout(this.timedOut, Math.max(0, KF - IF))
      }
      addToWindow(FF, cF) {
        FF.frames++, FF.durationMs += cF.duration, FF.blockingMs += cF.blockingDuration, FF.scriptMs += (0, oF.s)(cF);
        for (const IF of cF.scripts) {
          const cF = SF(IF),
            KF = FF.keys.get(cF);
          void 0 !== KF ? (KF.ms += IF.duration, KF.count++) : FF.keys.size < 64 ? FF.keys.set(cF, {
            ms: IF.duration,
            count: 1,
            names: JF(IF)
          }) : FF.otherMs += IF.duration
        }
      }
      close() {
        this.deps.drain();
        const FF = this.window;
        null !== FF && (this.window = null, clearTimeout(FF.timer), this.logWindow(FF, null), this.loggedWindow = FF)
      }
      logLateFrame(FF, cF) {
        this.deps.log(`join late frame (window from ${Math.round(FF.joinMs)} ms): ${Math.round(cF.duration)} ms at ${Math.round(cF.startTime)} ms, blocking ${Math.round(cF.blockingDuration)}, script ${Math.round((0,oF.s)(cF))}`);
        const IF = [...cF.scripts].sort(((FF, cF) => cF.duration - FF.duration))[0];
        void 0 !== IF && this.deps.log(`join late s1 ${Math.round(IF.duration)} ms ${JF(IF)}`)
      }
      logWindow(FF, cF) {
        var IF;
        const KF = null !== (IF = FF.endedAtMs) && void 0 !== IF ? IF : performance.now(),
          sF = [null === FF.firstView ? "no first view yet" : `first view +${((FF.firstView.atMs-FF.joinMs)/1e3).toFixed(1)} s (${FF.firstView.anchor})`, `window ${((KF-FF.joinMs)/1e3).toFixed(1)} s`, `${FF.frames} frames ${Math.round(FF.durationMs)} ms, blocking ${Math.round(FF.blockingMs)}, script ${Math.round(FF.scriptMs)}`, `keys ${FF.keys.size} (other ${Math.round(FF.otherMs)} ms)`];
        null !== cF && sF.push(cF), this.deps.log(`join loafs${FF.lateStart?" (late start)":""}: ${sF.join(", ")}`);
        [...FF.keys.values()].sort(((FF, cF) => cF.ms - FF.ms)).slice(0, 5).forEach(((FF, cF) => {
          this.deps.log(`join s${cF+1} ${Math.round(FF.ms)} ms x${FF.count} ${FF.names}`)
        }))
      }
      logLongFrame(FF) {
        const cF = FF.startTime + FF.duration,
          IF = FF.renderStart > 0 ? cF - FF.renderStart : 0,
          KF = FF.styleAndLayoutStart > 0 ? cF - FF.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(FF.duration)} ms at ${Math.round(FF.startTime)} ms: blocking ${Math.round(FF.blockingDuration)}, script ${Math.round((0,oF.s)(FF))}, render ${Math.round(IF)}, style/layout ${Math.round(KF)}, ${FF.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...FF.scripts].sort(((FF, cF) => cF.duration - FF.duration)).slice(0, 3).forEach(((FF, cF) => {
          this.deps.log(`loaf s${cF+1} ${Math.round(FF.duration)} ms forced ${Math.round(FF.forcedStyleAndLayoutDuration)} ${JF(FF)}`)
        }))
      }
    }
    var RF = IF(1560);
    class pF {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = FF => {
          var cF;
          const IF = FF;
          this.add(IF.startTime, IF.duration, IF.blockingDuration, (0, oF.s)(IF)), null === (cF = this.listener) || void 0 === cF || cF.call(this, IF)
        }, this.onLongTask = FF => {
          this.add(FF.startTime, FF.duration, 0, 0)
        }, this.loafObserver = (0, RF.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, RF.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(FF) {
        this.listener = FF
      }
      drain() {
        var FF;
        null === (FF = this.loafObserver) || void 0 === FF || FF.takeRecords().forEach(this.onLongFrame)
      }
      add(FF, cF, IF, KF) {
        this.entries.set([FF, cF, IF, KF], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(FF, cF) {
        if (null === this.kind) return "long tasks n/a";
        let IF = 0,
          KF = 0,
          sF = 0,
          AF = 0;
        for (let iF = 0; iF < this.size; iF++) {
          const uF = 4 * iF,
            bF = this.entries[uF] + this.entries[uF + 1];
          bF > FF && bF <= cF + 2 && (IF++, KF += this.entries[uF + 1], sF += this.entries[uF + 2], AF += this.entries[uF + 3])
        }
        const uF = "loaf" === this.kind && IF > 0 ? ` (blocking ${sF.toFixed(0)}, script ${AF.toFixed(0)})` : "";
        return `${IF} ${this.kind} ${KF.toFixed(0)} ms${uF}`
      }
    }
    var fF = IF(36269);
    const MF = 1e4;

    function eF(FF) {
      return Math.round(FF).toString()
    }

    function DF(FF, cF) {
      return FF < 0 ? "not yet" : FF < cF ? "before the join" : `+${((FF-cF)/1e3).toFixed(1)} s`
    }
    let LF = !1,
      CF = null;

    function xF(FF, cF, IF) {
      (0, bF.i)("frame", function(FF, cF, IF, KF, sF) {
        const AF = IF.textureMs - cF.textureMs,
          uF = IF.rasterMs - cF.rasterMs,
          iF = IF.encodeMs - cF.encodeMs,
          bF = IF.modelMs - cF.modelMs,
          oF = IF.pageDraws - cF.pageDraws,
          rF = IF.modelPageDraws - cF.modelPageDraws;
        return `icons ${FF} (${DF(sF,KF)}): page ${oF+rF} drawn (models ${rF}), ${eF(AF+uF+iF+bF)} ms main thread (textures ${eF(AF)}, raster ${eF(uF)}, encode ${eF(iF)}, models ${eF(bF)}), longest piece ${eF(IF.maxMs)} ms; worker ${IF.workerDraws-cF.workerDraws} drawn, asked ${DF(IF.workerAskedMs,KF)}, started ${DF(IF.workerStartedMs,KF)}`
      }(FF, cF, (0, fF.e)(), IF, performance.now()))
    }
    const aF = 40;
    let qF = !1,
      PF = 0;

    function TF() {
      let FF = 0;
      return cF => {
        FF >= aF || (FF++, (0, bF.i)("frame", `${cF} at ${(0,AF.e)(performance.now())} ms${FF===aF?" (last of these lines)":""}`))
      }
    }
    var dF = IF(36275);

    function XF(FF, cF) {
      return cF < 0 || FF < cF ? FF : FF - cF
    }
    class yF {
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
        }, this.lastMs = 0, this.hidden = new dF.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(FF) {
        this.source = FF
      }
      start(FF) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = FF
      }
      take(FF) {
        var cF;
        const IF = [];
        if (!0 === (null === (cF = this.source) || void 0 === cF ? void 0 : cF.call(this, this.now)) && (KF = this.now, sF = this.before, KF.chunksReceived !== sF.chunksReceived || KF.chunksCancelled !== sF.chunksCancelled || KF.chunksStored !== sF.chunksStored || KF.jobsSent !== sF.jobsSent || KF.jobsDone !== sF.jobsDone || KF.jobsInFlight !== sF.jobsInFlight || KF.workersLive !== sF.workersLive || KF.workersRetired !== sF.workersRetired)) {
          IF.push(function(FF, cF) {
            const IF = [`chunks +${XF(FF.chunksReceived,cF.chunksReceived)} got`, `+${XF(FF.chunksCancelled,cF.chunksCancelled)} cancelled`];
            FF.chunksStored >= 0 && IF.push(`${FF.chunksStored} stored`);
            const KF = `jobs +${XF(FF.jobsSent,cF.jobsSent)} sent, +${XF(FF.jobsDone,cF.jobsDone)} done, ${FF.jobsInFlight} in flight`;
            return `${IF.join(", ")}; ${KF}; workers ${FF.workersLive} live, ${FF.workersRetired} retired`
          }(this.now, this.before));
          const FF = this.before;
          this.before = this.now, this.now = FF
        }
        var KF, sF;
        const AF = this.hidden.totals(FF),
          uF = AF.changes - this.hiddenBefore.changes,
          iF = AF.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((uF > 0 || iF > 0) && (IF.push((0, dF.d)({
            changes: uF,
            hiddenMs: iF
          })), this.hiddenBefore = AF), 0 === IF.length) return null;
        const bF = `load ${Math.round((FF-this.lastMs)/1e3)}s: ${IF.join("; ")}`;
        return this.lastMs = FF, bF
      }
    }
    class lF {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(FF, cF, IF) {
        this.count++, "paced" === FF ? this.paced++ : "skipped" === FF && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = cF, this.longestAhead = IF)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const FF = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${FF} other, longest ${this.longest} in ${(0,AF.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const HF = 2e4,
      OF = 5e3,
      UF = 6e4,
      hF = 250,
      mF = 10,
      nF = 6e4,
      ZF = 8192;

    function jF(FF) {
      return FF.mainMs = 0, FF.renderMs = 0, FF.ticks = 0, FF.tickMs = 0, FF.rafs = 0, FF.pendingBefore = -1, FF.pendingMax = -1, FF.pendingAfter = -1, FF
    }

    function NF() {
      return jF({})
    }
    class wF {
      constructor() {
        this.intervals = new Float64Array(ZF), this.totals = NF(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new lF, this.shown = 0, this.dropped = 0
      }
      reset() {
        jF(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function EF() {
      const FF = iF.c.get("openEverythingMenuName");
      return [null === FF ? null : uF.q[FF].toLowerCase(), iF.c.get("openInGameMenuName")].filter((FF => null !== FF)).join("+") || "none"
    }
    class gF {
      constructor() {
        this.longTasks = new pF, this.loafScripts = function(FF, cF) {
          const IF = new tF({
            openMenus: cF,
            log: FF => {
              (0, bF.i)("frame", FF)
            },
            drain: () => {
              FF.drain()
            }
          });
          return "loaf" !== FF.kind || (FF.listen((FF => {
            IF.onEntry(FF)
          })), rF.k.subscribe("gameJoined", (() => {
            IF.joined(performance.now())
          })), rF.k.subscribe("gamePlayable", (() => {
            IF.playable(performance.now())
          })), (0, bF.z)((() => {
            IF.hide()
          })), IF.lateStart(performance.now())), IF
        }(this.longTasks, EF), this.summary = new wF, this.current = NF(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = mF, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new yF, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (FF, cF, IF, sF, AF, uF) => {
          this.ahead = FF.headerWord(KF.N.Pacing) & KF.jb.AheadMask, this.frame(cF, IF, sF, AF, FF.headerWord(KF.N.RenderUs) / 1e3, FF.headerWord(KF.N.TicksRun), uF, FF.headerWord(KF.N.RenderPending))
        }, this.wasmPeekPaced = FF => {
          const cF = performance.now();
          this.frame(cF, cF, "paced", FF, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (FF, cF, IF) => {
          this.frame(FF, cF, "drawn", IF, cF - FF, 0, 0, -1)
        }, this.jsTick = FF => {
          this.current.mainMs += FF, this.current.ticks++, this.current.tickMs += FF
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const FF = performance.now();
          let cF = 0;
          for (const IF of this.waiting) {
            if (IF.dueMs > FF) {
              this.waiting[cF++] = IF;
              continue
            }
            const KF = [`long frame ${(0,AF.e)(IF.intervalMs)} ms ending at ${(0,AF.e)(IF.endMs)} ms: main ${(0,AF.e)(IF.mainMs)} (render ${(0,AF.e)(IF.renderMs)}, ${IF.ticks} ticks ${(0,AF.e)(IF.tickMs)}), outside ${(0,AF.e)(IF.intervalMs-IF.mainMs)}`, `${IF.rafs} rafs`];
            IF.pendingBefore >= 0 && KF.push(`pending ${IF.pendingBefore} -> ${IF.pendingAfter} (max ${IF.pendingMax})`), KF.push(this.longTasks.describe(IF.endMs - IF.intervalMs, IF.endMs)), (0, bF.i)("frame", KF.join("; "))
          }
          this.waiting.length = cF, cF > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - FF))
        }, this.flush = () => {
          this.flushTimer = null;
          const FF = performance.now(),
            cF = Math.round((FF - this.lastFlushMs) / 1e3);
          this.lastFlushMs = FF, this.scheduleFlush();
          if (this.logSummary(cF) || this.inGameSinceFlush) {
            const cF = this.loadLine.take(FF);
            null !== cF && (0, bF.i)("frame", cF)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(FF, cF) {
        var IF;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, bF.i)("frame", `start: ${FF} client, ${cF}, dpr ${window.devicePixelRatio}, long tasks ${null!==(IF=this.longTasks.kind)&&void 0!==IF?IF:"n/a"}; a summary each ${HF/1e3} s in game (${OF/1e3} s for the first ${UF/1e3} s), outliers over ${hF} ms`)
      }
      setLoadCounts(FF) {
        this.loadLine.setSource(FF)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const FF = performance.now() - this.startedMs < UF;
        this.flushTimer = setTimeout(this.flush, FF ? OF : HF)
      }
      frame(FF, cF, IF, KF, AF, uF, iF, bF) {
        if (!KF) return this.restart(), void(this.lastPending = bF);
        const oF = this.current;
        (0, sF.b)(IF) ? (this.lastDrawnStartMs >= 0 && (oF.pendingAfter = this.lastPending, this.closeInterval(FF - this.lastDrawnStartMs, FF)), this.lastDrawnStartMs = FF, jF(oF).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(IF, cF - this.lastDrawnStartMs, this.ahead), oF.mainMs += cF - FF, oF.renderMs += AF, oF.ticks += uF, oF.tickMs += iF, oF.pendingMax = Math.max(oF.pendingMax, bF), this.lastPending = bF, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, bF)
      }
      closeInterval(FF, cF) {
        const IF = this.summary,
          KF = this.current;
        IF.frames < ZF && (IF.intervals[IF.frames] = FF), IF.frames++, IF.maxMs = Math.max(IF.maxMs, FF);
        const sF = IF.totals;
        sF.mainMs += KF.mainMs, sF.renderMs += KF.renderMs, sF.ticks += KF.ticks, sF.tickMs += KF.tickMs, sF.rafs += KF.rafs, FF > 50 && IF.slow++, FF > hF && this.outlier(FF, cF)
      }
      outlier(FF, cF) {
        const IF = Math.floor((cF - this.lastRefillMs) / nF);
        IF > 0 && (this.tokens = Math.min(mF, this.tokens + IF), this.lastRefillMs += IF * nF), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: cF,
          intervalMs: FF,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(FF) {
        const cF = this.summary,
          IF = cF.totals;
        if (0 === cF.frames) return cF.undrawn.count > 0 && (0, bF.i)("frame", `${FF}s: no frames drawn, ${cF.undrawn.describe()}; pending max ${IF.pendingMax}`), cF.undrawn.count > 0;
        const KF = cF.intervals.subarray(0, Math.min(cF.frames, ZF)).sort(),
          sF = [`${cF.frames} frames, median ${(0,AF.e)((0,AF.i)(KF,.5))} p95 ${(0,AF.e)((0,AF.i)(KF,.95))} max ${(0,AF.e)(cF.maxMs)} ms, ${cF.slow} over 50, ${cF.shown+cF.dropped} over ${hF}`, `${IF.rafs} rafs, ${cF.undrawn.describe()}`, `main ${(0,AF.e)(IF.mainMs)} ms (render ${(0,AF.e)(IF.renderMs)}, ${IF.ticks} ticks ${(0,AF.e)(IF.tickMs)})`];
        return IF.pendingMax >= 0 && sF.push(`pending max ${IF.pendingMax}`), this.ahead >= 0 && sF.push(`${this.ahead} frames ahead`), sF.push(`outliers ${cF.shown} logged, ${cF.dropped} dropped`), this.loafScripts.dropped > 0 && sF.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, bF.i)("frame", `${FF}s: ${sF.join("; ")}`), !0
      }
    }
    let WF = null;

    function vF(FF, cF) {
      return WF ??= new gF, LF || (LF = !0, rF.k.subscribe("gameJoined", (() => {
          null !== CF && (clearTimeout(CF), CF = null)
        })), rF.k.subscribe("gamePlayable", (() => {
          const FF = (0, fF.g)();
          null !== FF ? (xF("at playable", FF.atJoin, FF.joinedMs), CF = setTimeout((() => {
            CF = null, xF(MF / 1e3 + " s after playable", FF.atJoin, FF.joinedMs)
          }), MF)) : (0, bF.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (PF = 0, qF) return;
          qF = !0;
          const FF = TF();
          rF.k.subscribe("cameraZoomSet", (cF => {
            0 === PF && cF > 0 ? FF(`zoom left first person (to ${cF.toFixed(1)})`) : PF > 0 && 0 === cF && FF("zoom back to first person"), PF = cF
          }));
          const cF = TF(),
            IF = {
              requestEmoteWheelHoldOpen: "held key",
              requestToggleEmoteWheel: "toggle",
              requestEmoteWheelPadOpen: "pad",
              requestEmoteRepeatLast: "pad tap, or the last emote"
            };
          for (const [KF, sF] of Object.entries(IF)) rF.k.subscribe(KF, (() => {
            cF(`emote wheel asked for (${sF})`)
          }))
        }(), WF.start(FF, cF), WF
    }
  },
  36275: (FF, cF, IF) => {
    function KF(FF) {
      return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
    }
    IF.d(cF, {
      b: () => sF,
      d: () => KF
    });
    class sF {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(FF) {
        this.changes++, document.hidden ? this.hiddenSinceMs = FF : this.hiddenSinceMs >= 0 && (this.hiddenMs += FF - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(FF) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? FF - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36269: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => YF,
      g: () => QF,
      j: () => rF,
      m: () => GF,
      o: () => bF,
      r: () => oF,
      v: () => iF
    });
    var KF = IF(4290),
      sF = IF(34);
    const AF = {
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

    function uF() {
      return (0, KF.o)("frame")
    }

    function iF(FF, cF) {
      if (!uF()) return cF();
      const IF = performance.now();
      try {
        return cF()
      } finally {
        const cF = performance.now() - IF;
        AF[FF] += cF, AF.maxMs = Math.max(AF.maxMs, cF)
      }
    }

    function bF(FF) {
      uF() && (FF ? AF.modelPageDraws++ : AF.pageDraws++)
    }

    function oF() {
      uF() && AF.workerDraws++
    }

    function rF() {
      uF() && AF.workerAskedMs < 0 && (AF.workerAskedMs = performance.now())
    }

    function GF() {
      uF() && AF.workerStartedMs < 0 && (AF.workerStartedMs = performance.now())
    }
    let kF = null;

    function QF() {
      return kF
    }

    function YF() {
      return {
        ...AF
      }
    }
    sF.k.subscribe("gameJoined", (() => {
      uF() && (AF.maxMs = 0, kF = {
        atJoin: YF(),
        joinedMs: performance.now()
      })
    }))
  },
  36267: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF
    });
    const KF = "bloxd-wasm-joined",
      sF = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);