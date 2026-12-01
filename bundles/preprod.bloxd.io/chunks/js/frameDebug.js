export const id = 43;
export const ids = [43];
export const modules = {
  35872: (FF, jF, pF) => {
    function HF(FF, jF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(jF * FF.length))]
    }

    function oF(FF) {
      return FF.toFixed(1)
    }
    pF.d(jF, {
      c: () => oF,
      d: () => HF
    })
  },
  35866: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      FIRST_SUMMARIES_FOR_MS: () => EF,
      FIRST_SUMMARY_MS: () => VF,
      FrameDebugLog: () => wF,
      OUTLIER_BURST: () => nF,
      OUTLIER_MS: () => dF,
      OUTLIER_REFILL_MS: () => BF,
      SUMMARY_MS: () => aF,
      startFrameDebug: () => uF
    });
    var HF = pF(6070),
      oF = pF(6062),
      vF = pF(35872),
      WF = pF(344),
      tF = pF(20),
      KF = pF(4155),
      zF = pF(1466),
      CF = pF(23),
      qF = pF(35881);
    const gF = 9e4;

    function iF(FF) {
      requestAnimationFrame((() => {
        setTimeout(FF, 0)
      }))
    }

    function lF(FF) {
      return performance.getEntriesByName(FF, "mark").map((FF => FF.startTime))
    }

    function sF(FF) {
      return function(FF) {
        if (FF.length <= 70) return FF;
        const jF = Math.floor(33.5);
        return `${FF.slice(0,jF)}...${FF.slice(FF.length-(67-jF))}`
      }(FF.replace(/^https?:\/\//, ""))
    }

    function ZF(FF) {
      return {
        source: (0, zF.t)(FF.sourceURL, 1 / 0),
        invoker: (0, zF.l)(FF.invoker, FF.invokerType, 1 / 0)
      }
    }

    function yF(FF) {
      const {
        source: jF,
        invoker: pF
      } = ZF(FF), HF = [FF.invokerType || "-"];
      pF !== jF && HF.push(sF(pF)), HF.push(`src ${""===jF?"-":sF(jF)}`), FF.sourceCharPosition >= 0 && HF.push(`@${FF.sourceCharPosition}`);
      const oF = (0, zF.j)(FF.sourceFunctionName).slice(0, 70);
      return "" !== oF && HF.push(`fn ${oF}`), HF.join(" ")
    }

    function JF(FF) {
      const {
        source: jF,
        invoker: pF
      } = ZF(FF);
      return [FF.invokerType, pF, jF, FF.sourceFunctionName, FF.sourceCharPosition].join("\n")
    }

    function RF(FF, jF) {
      const pF = jF.startTime + jF.duration;
      return pF > FF.joinMs && pF <= FF.untilMs && (null === FF.endedAtMs || jF.startTime <= FF.endedAtMs)
    }
    class DF {
      constructor(FF) {
        var jF, pF;
        this.deps = FF, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const FF = this.window;
          if (null === FF) return;
          FF.endedAtMs = performance.now();
          const jF = () => {
            this.window === FF && this.close()
          };
          FF.timer = setTimeout(jF, 15e3), this.afterNextFrame(jF)
        }, this.marks = null !== (jF = FF.marks) && void 0 !== jF ? jF : lF, this.afterNextFrame = null !== (pF = FF.afterNextFrame) && void 0 !== pF ? pF : iF
      }
      onEntry(FF) {
        const jF = FF.startTime + FF.duration,
          pF = this.window,
          HF = this.cutWindow,
          oF = this.loggedWindow;
        if (null !== HF && RF(HF, FF) ? this.addToWindow(HF, FF) : null !== pF && RF(pF, FF) ? this.addToWindow(pF, FF) : null !== oF && RF(oF, FF) && oF.lateFrames < 3 && (oF.lateFrames++, this.logLateFrame(oF, FF)), Math.max(FF.blockingDuration, (0, zF.r)(FF)) < 1e3) return;
        const vF = this.marks(qF.c)[0];
        void 0 === vF || jF <= vF || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(FF)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(FF) {
        var jF;
        const pF = null !== (jF = this.marks(qF.c).at(-1)) && void 0 !== jF ? jF : FF;
        if (pF === this.lastOpenedJoinMs) return;
        const HF = this.window;
        this.open(pF, FF, !1), null !== HF && (clearTimeout(HF.timer), HF.untilMs = pF, this.cutWindow = HF, this.deps.drain(), this.cutWindow = null, this.logWindow(HF, "cut by join"))
      }
      playable(FF) {
        const jF = this.window;
        if (null === jF || null !== jF.firstView || null !== jF.endedAtMs) return;
        const pF = this.marks(qF.b).at(-1);
        this.setFirstView(jF, void 0 !== pF && pF > jF.joinMs ? {
          atMs: pF,
          anchor: "mark"
        } : {
          atMs: FF,
          anchor: "playable event"
        }, FF)
      }
      lateStart(FF) {
        const jF = this.marks(qF.c).at(-1);
        if (void 0 === jF || jF === this.lastOpenedJoinMs || FF - jF >= gF) return;
        const pF = this.open(jF, FF, !0),
          HF = this.marks(qF.b).at(-1);
        void 0 !== HF && HF > jF && this.setFirstView(pF, {
          atMs: HF,
          anchor: "mark"
        }, FF)
      }
      hide() {
        const FF = this.window;
        null === FF || FF.hiddenLogged || (FF.hiddenLogged = !0, this.deps.drain(), this.logWindow(FF, "so far, tab hidden"))
      }
      open(FF, jF, pF) {
        this.lastOpenedJoinMs = FF;
        const HF = {
          joinMs: FF,
          lateStart: pF,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, FF + gF - jF)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = HF, HF
      }
      setFirstView(FF, jF, pF) {
        FF.firstView = jF, clearTimeout(FF.timer);
        const HF = Math.min(jF.atMs + 2e4, FF.joinMs + gF);
        FF.timer = setTimeout(this.timedOut, Math.max(0, HF - pF))
      }
      addToWindow(FF, jF) {
        FF.frames++, FF.durationMs += jF.duration, FF.blockingMs += jF.blockingDuration, FF.scriptMs += (0, zF.r)(jF);
        for (const pF of jF.scripts) {
          const jF = JF(pF),
            HF = FF.keys.get(jF);
          void 0 !== HF ? (HF.ms += pF.duration, HF.count++) : FF.keys.size < 64 ? FF.keys.set(jF, {
            ms: pF.duration,
            count: 1,
            names: yF(pF)
          }) : FF.otherMs += pF.duration
        }
      }
      close() {
        this.deps.drain();
        const FF = this.window;
        null !== FF && (this.window = null, clearTimeout(FF.timer), this.logWindow(FF, null), this.loggedWindow = FF)
      }
      logLateFrame(FF, jF) {
        this.deps.log(`join late frame (window from ${Math.round(FF.joinMs)} ms): ${Math.round(jF.duration)} ms at ${Math.round(jF.startTime)} ms, blocking ${Math.round(jF.blockingDuration)}, script ${Math.round((0,zF.r)(jF))}`);
        const pF = [...jF.scripts].sort(((FF, jF) => jF.duration - FF.duration))[0];
        void 0 !== pF && this.deps.log(`join late s1 ${Math.round(pF.duration)} ms ${yF(pF)}`)
      }
      logWindow(FF, jF) {
        var pF;
        const HF = null !== (pF = FF.endedAtMs) && void 0 !== pF ? pF : performance.now(),
          oF = [null === FF.firstView ? "no first view yet" : `first view +${((FF.firstView.atMs-FF.joinMs)/1e3).toFixed(1)} s (${FF.firstView.anchor})`, `window ${((HF-FF.joinMs)/1e3).toFixed(1)} s`, `${FF.frames} frames ${Math.round(FF.durationMs)} ms, blocking ${Math.round(FF.blockingMs)}, script ${Math.round(FF.scriptMs)}`, `keys ${FF.keys.size} (other ${Math.round(FF.otherMs)} ms)`];
        null !== jF && oF.push(jF), this.deps.log(`join loafs${FF.lateStart?" (late start)":""}: ${oF.join(", ")}`);
        [...FF.keys.values()].sort(((FF, jF) => jF.ms - FF.ms)).slice(0, 5).forEach(((FF, jF) => {
          this.deps.log(`join s${jF+1} ${Math.round(FF.ms)} ms x${FF.count} ${FF.names}`)
        }))
      }
      logLongFrame(FF) {
        const jF = FF.startTime + FF.duration,
          pF = FF.renderStart > 0 ? jF - FF.renderStart : 0,
          HF = FF.styleAndLayoutStart > 0 ? jF - FF.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(FF.duration)} ms at ${Math.round(FF.startTime)} ms: blocking ${Math.round(FF.blockingDuration)}, script ${Math.round((0,zF.r)(FF))}, render ${Math.round(pF)}, style/layout ${Math.round(HF)}, ${FF.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...FF.scripts].sort(((FF, jF) => jF.duration - FF.duration)).slice(0, 3).forEach(((FF, jF) => {
          this.deps.log(`loaf s${jF+1} ${Math.round(FF.duration)} ms forced ${Math.round(FF.forcedStyleAndLayoutDuration)} ${yF(FF)}`)
        }))
      }
    }
    var hF = pF(1494);
    class bF {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = FF => {
          var jF;
          const pF = FF;
          this.add(pF.startTime, pF.duration, pF.blockingDuration, (0, zF.r)(pF)), null === (jF = this.listener) || void 0 === jF || jF.call(this, pF)
        }, this.onLongTask = FF => {
          this.add(FF.startTime, FF.duration, 0, 0)
        }, this.loafObserver = (0, hF.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, hF.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(FF) {
        this.listener = FF
      }
      drain() {
        var FF;
        null === (FF = this.loafObserver) || void 0 === FF || FF.takeRecords().forEach(this.onLongFrame)
      }
      add(FF, jF, pF, HF) {
        this.entries.set([FF, jF, pF, HF], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(FF, jF) {
        if (null === this.kind) return "long tasks n/a";
        let pF = 0,
          HF = 0,
          oF = 0,
          vF = 0;
        for (let tF = 0; tF < this.size; tF++) {
          const WF = 4 * tF,
            KF = this.entries[WF] + this.entries[WF + 1];
          KF > FF && KF <= jF + 2 && (pF++, HF += this.entries[WF + 1], oF += this.entries[WF + 2], vF += this.entries[WF + 3])
        }
        const WF = "loaf" === this.kind && pF > 0 ? ` (blocking ${oF.toFixed(0)}, script ${vF.toFixed(0)})` : "";
        return `${pF} ${this.kind} ${HF.toFixed(0)} ms${WF}`
      }
    }
    var OF = pF(35888);
    const YF = 1e4;

    function XF(FF) {
      return Math.round(FF).toString()
    }

    function QF(FF, jF) {
      return FF < 0 ? "not yet" : FF < jF ? "before the join" : `+${((FF-jF)/1e3).toFixed(1)} s`
    }
    let mF = !1,
      IF = null;

    function MF(FF, jF, pF) {
      (0, KF.m)("frame", function(FF, jF, pF, HF, oF) {
        const vF = pF.textureMs - jF.textureMs,
          WF = pF.rasterMs - jF.rasterMs,
          tF = pF.encodeMs - jF.encodeMs,
          KF = pF.modelMs - jF.modelMs,
          zF = pF.pageDraws - jF.pageDraws,
          CF = pF.modelPageDraws - jF.modelPageDraws;
        return `icons ${FF} (${QF(oF,HF)}): page ${zF+CF} drawn (models ${CF}), ${XF(vF+WF+tF+KF)} ms main thread (textures ${XF(vF)}, raster ${XF(WF)}, encode ${XF(tF)}, models ${XF(KF)}), longest piece ${XF(pF.maxMs)} ms; worker ${pF.workerDraws-jF.workerDraws} drawn, asked ${QF(pF.workerAskedMs,HF)}, started ${QF(pF.workerStartedMs,HF)}`
      }(FF, jF, (0, OF.b)(), pF, performance.now()))
    }
    var TF = pF(35892);

    function LF(FF, jF) {
      return jF < 0 || FF < jF ? FF : FF - jF
    }
    class xF {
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
        }, this.lastMs = 0, this.hidden = new TF.b, this.hiddenBefore = {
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
        var jF;
        const pF = [];
        if (!0 === (null === (jF = this.source) || void 0 === jF ? void 0 : jF.call(this, this.now)) && (HF = this.now, oF = this.before, HF.chunksReceived !== oF.chunksReceived || HF.chunksCancelled !== oF.chunksCancelled || HF.chunksStored !== oF.chunksStored || HF.jobsSent !== oF.jobsSent || HF.jobsDone !== oF.jobsDone || HF.jobsInFlight !== oF.jobsInFlight || HF.workersLive !== oF.workersLive || HF.workersRetired !== oF.workersRetired)) {
          pF.push(function(FF, jF) {
            const pF = [`chunks +${LF(FF.chunksReceived,jF.chunksReceived)} got`, `+${LF(FF.chunksCancelled,jF.chunksCancelled)} cancelled`];
            FF.chunksStored >= 0 && pF.push(`${FF.chunksStored} stored`);
            const HF = `jobs +${LF(FF.jobsSent,jF.jobsSent)} sent, +${LF(FF.jobsDone,jF.jobsDone)} done, ${FF.jobsInFlight} in flight`;
            return `${pF.join(", ")}; ${HF}; workers ${FF.workersLive} live, ${FF.workersRetired} retired`
          }(this.now, this.before));
          const FF = this.before;
          this.before = this.now, this.now = FF
        }
        var HF, oF;
        const vF = this.hidden.totals(FF),
          WF = vF.changes - this.hiddenBefore.changes,
          tF = vF.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((WF > 0 || tF > 0) && (pF.push((0, TF.f)({
            changes: WF,
            hiddenMs: tF
          })), this.hiddenBefore = vF), 0 === pF.length) return null;
        const KF = `load ${Math.round((FF-this.lastMs)/1e3)}s: ${pF.join("; ")}`;
        return this.lastMs = FF, KF
      }
    }
    class fF {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(FF, jF, pF) {
        this.count++, "paced" === FF ? this.paced++ : "skipped" === FF && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = jF, this.longestAhead = pF)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const FF = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${FF} other, longest ${this.longest} in ${(0,vF.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const aF = 2e4,
      VF = 5e3,
      EF = 6e4,
      dF = 250,
      nF = 10,
      BF = 6e4,
      AF = 8192;

    function UF(FF) {
      return FF.mainMs = 0, FF.renderMs = 0, FF.ticks = 0, FF.tickMs = 0, FF.rafs = 0, FF.pendingBefore = -1, FF.pendingMax = -1, FF.pendingAfter = -1, FF
    }

    function eF() {
      return UF({})
    }
    class GF {
      constructor() {
        this.intervals = new Float64Array(AF), this.totals = eF(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new fF, this.shown = 0, this.dropped = 0
      }
      reset() {
        UF(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function SF() {
      const FF = tF.e.get("openEverythingMenuName");
      return [null === FF ? null : WF.q[FF].toLowerCase(), tF.e.get("openInGameMenuName")].filter((FF => null !== FF)).join("+") || "none"
    }
    class wF {
      constructor() {
        this.longTasks = new bF, this.loafScripts = function(FF, jF) {
          const pF = new DF({
            openMenus: jF,
            log: FF => {
              (0, KF.m)("frame", FF)
            },
            drain: () => {
              FF.drain()
            }
          });
          return "loaf" !== FF.kind || (FF.listen((FF => {
            pF.onEntry(FF)
          })), CF.l.subscribe("gameJoined", (() => {
            pF.joined(performance.now())
          })), CF.l.subscribe("gamePlayable", (() => {
            pF.playable(performance.now())
          })), (0, KF.C)((() => {
            pF.hide()
          })), pF.lateStart(performance.now())), pF
        }(this.longTasks, SF), this.summary = new GF, this.current = eF(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = nF, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new xF, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (FF, jF, pF, oF, vF, WF) => {
          this.ahead = FF.headerWord(HF.K.Pacing) & HF.ab.AheadMask, this.frame(jF, pF, oF, vF, FF.headerWord(HF.K.RenderUs) / 1e3, FF.headerWord(HF.K.TicksRun), WF, FF.headerWord(HF.K.RenderPending))
        }, this.wasmPeekPaced = FF => {
          const jF = performance.now();
          this.frame(jF, jF, "paced", FF, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (FF, jF, pF) => {
          this.frame(FF, jF, "drawn", pF, jF - FF, 0, 0, -1)
        }, this.jsTick = FF => {
          this.current.mainMs += FF, this.current.ticks++, this.current.tickMs += FF
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const FF = performance.now();
          let jF = 0;
          for (const pF of this.waiting) {
            if (pF.dueMs > FF) {
              this.waiting[jF++] = pF;
              continue
            }
            const HF = [`long frame ${(0,vF.c)(pF.intervalMs)} ms ending at ${(0,vF.c)(pF.endMs)} ms: main ${(0,vF.c)(pF.mainMs)} (render ${(0,vF.c)(pF.renderMs)}, ${pF.ticks} ticks ${(0,vF.c)(pF.tickMs)}), outside ${(0,vF.c)(pF.intervalMs-pF.mainMs)}`, `${pF.rafs} rafs`];
            pF.pendingBefore >= 0 && HF.push(`pending ${pF.pendingBefore} -> ${pF.pendingAfter} (max ${pF.pendingMax})`), HF.push(this.longTasks.describe(pF.endMs - pF.intervalMs, pF.endMs)), (0, KF.m)("frame", HF.join("; "))
          }
          this.waiting.length = jF, jF > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - FF))
        }, this.flush = () => {
          this.flushTimer = null;
          const FF = performance.now(),
            jF = Math.round((FF - this.lastFlushMs) / 1e3);
          this.lastFlushMs = FF, this.scheduleFlush();
          if (this.logSummary(jF) || this.inGameSinceFlush) {
            const jF = this.loadLine.take(FF);
            null !== jF && (0, KF.m)("frame", jF)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(FF, jF) {
        var pF;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, KF.m)("frame", `start: ${FF} client, ${jF}, dpr ${window.devicePixelRatio}, long tasks ${null!==(pF=this.longTasks.kind)&&void 0!==pF?pF:"n/a"}; a summary each ${aF/1e3} s in game (${VF/1e3} s for the first ${EF/1e3} s), outliers over ${dF} ms`)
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
        const FF = performance.now() - this.startedMs < EF;
        this.flushTimer = setTimeout(this.flush, FF ? VF : aF)
      }
      frame(FF, jF, pF, HF, vF, WF, tF, KF) {
        if (!HF) return this.restart(), void(this.lastPending = KF);
        const zF = this.current;
        (0, oF.c)(pF) ? (this.lastDrawnStartMs >= 0 && (zF.pendingAfter = this.lastPending, this.closeInterval(FF - this.lastDrawnStartMs, FF)), this.lastDrawnStartMs = FF, UF(zF).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(pF, jF - this.lastDrawnStartMs, this.ahead), zF.mainMs += jF - FF, zF.renderMs += vF, zF.ticks += WF, zF.tickMs += tF, zF.pendingMax = Math.max(zF.pendingMax, KF), this.lastPending = KF, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, KF)
      }
      closeInterval(FF, jF) {
        const pF = this.summary,
          HF = this.current;
        pF.frames < AF && (pF.intervals[pF.frames] = FF), pF.frames++, pF.maxMs = Math.max(pF.maxMs, FF);
        const oF = pF.totals;
        oF.mainMs += HF.mainMs, oF.renderMs += HF.renderMs, oF.ticks += HF.ticks, oF.tickMs += HF.tickMs, oF.rafs += HF.rafs, FF > 50 && pF.slow++, FF > dF && this.outlier(FF, jF)
      }
      outlier(FF, jF) {
        const pF = Math.floor((jF - this.lastRefillMs) / BF);
        pF > 0 && (this.tokens = Math.min(nF, this.tokens + pF), this.lastRefillMs += pF * BF), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: jF,
          intervalMs: FF,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(FF) {
        const jF = this.summary,
          pF = jF.totals;
        if (0 === jF.frames) return jF.undrawn.count > 0 && (0, KF.m)("frame", `${FF}s: no frames drawn, ${jF.undrawn.describe()}; pending max ${pF.pendingMax}`), jF.undrawn.count > 0;
        const HF = jF.intervals.subarray(0, Math.min(jF.frames, AF)).sort(),
          oF = [`${jF.frames} frames, median ${(0,vF.c)((0,vF.d)(HF,.5))} p95 ${(0,vF.c)((0,vF.d)(HF,.95))} max ${(0,vF.c)(jF.maxMs)} ms, ${jF.slow} over 50, ${jF.shown+jF.dropped} over ${dF}`, `${pF.rafs} rafs, ${jF.undrawn.describe()}`, `main ${(0,vF.c)(pF.mainMs)} ms (render ${(0,vF.c)(pF.renderMs)}, ${pF.ticks} ticks ${(0,vF.c)(pF.tickMs)})`];
        return pF.pendingMax >= 0 && oF.push(`pending max ${pF.pendingMax}`), this.ahead >= 0 && oF.push(`${this.ahead} frames ahead`), oF.push(`outliers ${jF.shown} logged, ${jF.dropped} dropped`), this.loafScripts.dropped > 0 && oF.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, KF.m)("frame", `${FF}s: ${oF.join("; ")}`), !0
      }
    }
    let cF = null;

    function uF(FF, jF) {
      return cF ??= new wF, mF || (mF = !0, CF.l.subscribe("gameJoined", (() => {
        null !== IF && (clearTimeout(IF), IF = null)
      })), CF.l.subscribe("gamePlayable", (() => {
        const FF = (0, OF.d)();
        null !== FF ? (MF("at playable", FF.atJoin, FF.joinedMs), IF = setTimeout((() => {
          IF = null, MF(YF / 1e3 + " s after playable", FF.atJoin, FF.joinedMs)
        }), YF)) : (0, KF.m)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), cF.start(FF, jF), cF
    }
  },
  35892: (FF, jF, pF) => {
    function HF(FF) {
      return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
    }
    pF.d(jF, {
      b: () => oF,
      f: () => HF
    });
    class oF {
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
  35888: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF,
      d: () => iF,
      g: () => CF,
      k: () => qF,
      o: () => KF,
      q: () => zF,
      t: () => tF
    });
    var HF = pF(4155),
      oF = pF(23);
    const vF = {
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

    function WF() {
      return (0, HF.r)("frame")
    }

    function tF(FF, jF) {
      if (!WF()) return jF();
      const pF = performance.now();
      try {
        return jF()
      } finally {
        const jF = performance.now() - pF;
        vF[FF] += jF, vF.maxMs = Math.max(vF.maxMs, jF)
      }
    }

    function KF(FF) {
      WF() && (FF ? vF.modelPageDraws++ : vF.pageDraws++)
    }

    function zF() {
      WF() && vF.workerDraws++
    }

    function CF() {
      WF() && vF.workerAskedMs < 0 && (vF.workerAskedMs = performance.now())
    }

    function qF() {
      WF() && vF.workerStartedMs < 0 && (vF.workerStartedMs = performance.now())
    }
    let gF = null;

    function iF() {
      return gF
    }

    function lF() {
      return {
        ...vF
      }
    }
    oF.l.subscribe("gameJoined", (() => {
      WF() && (vF.maxMs = 0, gF = {
        atJoin: lF(),
        joinedMs: performance.now()
      })
    }))
  },
  35881: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      c: () => HF
    });
    const HF = "bloxd-wasm-joined",
      oF = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);