export const id = 40;
export const ids = [40];
export const modules = {
  35317: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return 0 === JJ.length ? 0 : JJ[Math.min(JJ.length - 1, Math.floor(ZJ * JJ.length))]
    }

    function sJ(JJ) {
      return JJ.toFixed(1)
    }
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => eJ
    })
  },
  35314: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      FIRST_SUMMARIES_FOR_MS: () => gJ,
      FIRST_SUMMARY_MS: () => tJ,
      FrameDebugLog: () => bJ,
      OUTLIER_BURST: () => qJ,
      OUTLIER_MS: () => pJ,
      OUTLIER_REFILL_MS: () => jJ,
      SUMMARY_MS: () => CJ,
      startFrameDebug: () => HJ
    });
    var eJ = cJ(5685),
      sJ = cJ(5674),
      nJ = cJ(35317),
      WJ = cJ(4010),
      PJ = cJ(1353),
      xJ = cJ(4179);
    class FJ {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.onLongFrame = JJ => {
          const ZJ = JJ;
          this.add(ZJ.startTime, ZJ.duration, ZJ.blockingDuration, (0, PJ.p)(ZJ))
        }, this.onLongTask = JJ => {
          this.add(JJ.startTime, JJ.duration, 0, 0)
        }, null !== (0, xJ.e)("long-animation-frame", this.onLongFrame) ? this.kind = "loaf" : this.kind = null !== (0, xJ.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      add(JJ, ZJ, cJ, eJ) {
        this.entries.set([JJ, ZJ, cJ, eJ], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(JJ, ZJ) {
        if (null === this.kind) return "long tasks n/a";
        let cJ = 0,
          eJ = 0,
          sJ = 0,
          nJ = 0;
        for (let PJ = 0; PJ < this.size; PJ++) {
          const WJ = 4 * PJ,
            xJ = this.entries[WJ] + this.entries[WJ + 1];
          xJ > JJ && xJ <= ZJ + 2 && (cJ++, eJ += this.entries[WJ + 1], sJ += this.entries[WJ + 2], nJ += this.entries[WJ + 3])
        }
        const WJ = "loaf" === this.kind && cJ > 0 ? ` (blocking ${sJ.toFixed(0)}, script ${nJ.toFixed(0)})` : "";
        return `${cJ} ${this.kind} ${eJ.toFixed(0)} ms${WJ}`
      }
    }
    var iJ = cJ(35322);

    function hJ(JJ, ZJ) {
      return ZJ < 0 || JJ < ZJ ? JJ : JJ - ZJ
    }
    class SJ {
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
        }, this.lastMs = 0, this.hidden = new iJ.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(JJ) {
        this.source = JJ
      }
      start(JJ) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = JJ
      }
      take(JJ) {
        var ZJ;
        const cJ = [];
        if (!0 === (null === (ZJ = this.source) || void 0 === ZJ ? void 0 : ZJ.call(this, this.now)) && (eJ = this.now, sJ = this.before, eJ.chunksReceived !== sJ.chunksReceived || eJ.chunksCancelled !== sJ.chunksCancelled || eJ.chunksStored !== sJ.chunksStored || eJ.jobsSent !== sJ.jobsSent || eJ.jobsDone !== sJ.jobsDone || eJ.jobsInFlight !== sJ.jobsInFlight || eJ.workersLive !== sJ.workersLive || eJ.workersRetired !== sJ.workersRetired)) {
          cJ.push(function(JJ, ZJ) {
            const cJ = [`chunks +${hJ(JJ.chunksReceived,ZJ.chunksReceived)} got`, `+${hJ(JJ.chunksCancelled,ZJ.chunksCancelled)} cancelled`];
            JJ.chunksStored >= 0 && cJ.push(`${JJ.chunksStored} stored`);
            const eJ = `jobs +${hJ(JJ.jobsSent,ZJ.jobsSent)} sent, +${hJ(JJ.jobsDone,ZJ.jobsDone)} done, ${JJ.jobsInFlight} in flight`;
            return `${cJ.join(", ")}; ${eJ}; workers ${JJ.workersLive} live, ${JJ.workersRetired} retired`
          }(this.now, this.before));
          const JJ = this.before;
          this.before = this.now, this.now = JJ
        }
        var eJ, sJ;
        const nJ = this.hidden.totals(JJ),
          WJ = nJ.changes - this.hiddenBefore.changes,
          PJ = nJ.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((WJ > 0 || PJ > 0) && (cJ.push((0, iJ.f)({
            changes: WJ,
            hiddenMs: PJ
          })), this.hiddenBefore = nJ), 0 === cJ.length) return null;
        const xJ = `load ${Math.round((JJ-this.lastMs)/1e3)}s: ${cJ.join("; ")}`;
        return this.lastMs = JJ, xJ
      }
    }
    class RJ {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(JJ, ZJ, cJ) {
        this.count++, "paced" === JJ ? this.paced++ : "skipped" === JJ && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = ZJ, this.longestAhead = cJ)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const JJ = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${JJ} other, longest ${this.longest} in ${(0,nJ.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const CJ = 2e4,
      tJ = 5e3,
      gJ = 6e4,
      pJ = 250,
      qJ = 10,
      jJ = 6e4,
      IJ = 8192;

    function wJ(JJ) {
      return JJ.mainMs = 0, JJ.renderMs = 0, JJ.ticks = 0, JJ.tickMs = 0, JJ.rafs = 0, JJ.pendingBefore = -1, JJ.pendingMax = -1, JJ.pendingAfter = -1, JJ
    }

    function LJ() {
      return wJ({})
    }
    class AJ {
      constructor() {
        this.intervals = new Float64Array(IJ), this.totals = LJ(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new RJ, this.shown = 0, this.dropped = 0
      }
      reset() {
        wJ(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }
    class bJ {
      constructor() {
        this.longTasks = new FJ, this.summary = new AJ, this.current = LJ(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = qJ, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new SJ, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (JJ, ZJ, cJ, sJ, nJ, WJ) => {
          this.ahead = JJ.headerWord(eJ.H.Pacing) & eJ.$.AheadMask, this.frame(ZJ, cJ, sJ, nJ, JJ.headerWord(eJ.H.RenderUs) / 1e3, JJ.headerWord(eJ.H.TicksRun), WJ, JJ.headerWord(eJ.H.RenderPending))
        }, this.wasmPeekPaced = JJ => {
          const ZJ = performance.now();
          this.frame(ZJ, ZJ, "paced", JJ, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (JJ, ZJ, cJ) => {
          this.frame(JJ, ZJ, "drawn", cJ, ZJ - JJ, 0, 0, -1)
        }, this.jsTick = JJ => {
          this.current.mainMs += JJ, this.current.ticks++, this.current.tickMs += JJ
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const JJ = performance.now();
          let ZJ = 0;
          for (const cJ of this.waiting) {
            if (cJ.dueMs > JJ) {
              this.waiting[ZJ++] = cJ;
              continue
            }
            const eJ = [`long frame ${(0,nJ.d)(cJ.intervalMs)} ms ending at ${(0,nJ.d)(cJ.endMs)} ms: main ${(0,nJ.d)(cJ.mainMs)} (render ${(0,nJ.d)(cJ.renderMs)}, ${cJ.ticks} ticks ${(0,nJ.d)(cJ.tickMs)}), outside ${(0,nJ.d)(cJ.intervalMs-cJ.mainMs)}`, `${cJ.rafs} rafs`];
            cJ.pendingBefore >= 0 && eJ.push(`pending ${cJ.pendingBefore} -> ${cJ.pendingAfter} (max ${cJ.pendingMax})`), eJ.push(this.longTasks.describe(cJ.endMs - cJ.intervalMs, cJ.endMs)), (0, WJ.l)("frame", eJ.join("; "))
          }
          this.waiting.length = ZJ, ZJ > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - JJ))
        }, this.flush = () => {
          this.flushTimer = null;
          const JJ = performance.now(),
            ZJ = Math.round((JJ - this.lastFlushMs) / 1e3);
          this.lastFlushMs = JJ, this.scheduleFlush();
          if (this.logSummary(ZJ) || this.inGameSinceFlush) {
            const ZJ = this.loadLine.take(JJ);
            null !== ZJ && (0, WJ.l)("frame", ZJ)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(JJ, ZJ) {
        var cJ;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, WJ.l)("frame", `start: ${JJ} client, ${ZJ}, dpr ${window.devicePixelRatio}, long tasks ${null!==(cJ=this.longTasks.kind)&&void 0!==cJ?cJ:"n/a"}; a summary each ${CJ/1e3} s in game (${tJ/1e3} s for the first ${gJ/1e3} s), outliers over ${pJ} ms`)
      }
      setLoadCounts(JJ) {
        this.loadLine.setSource(JJ)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const JJ = performance.now() - this.startedMs < gJ;
        this.flushTimer = setTimeout(this.flush, JJ ? tJ : CJ)
      }
      frame(JJ, ZJ, cJ, eJ, nJ, WJ, PJ, xJ) {
        if (!eJ) return this.restart(), void(this.lastPending = xJ);
        const FJ = this.current;
        (0, sJ.d)(cJ) ? (this.lastDrawnStartMs >= 0 && (FJ.pendingAfter = this.lastPending, this.closeInterval(JJ - this.lastDrawnStartMs, JJ)), this.lastDrawnStartMs = JJ, wJ(FJ).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(cJ, ZJ - this.lastDrawnStartMs, this.ahead), FJ.mainMs += ZJ - JJ, FJ.renderMs += nJ, FJ.ticks += WJ, FJ.tickMs += PJ, FJ.pendingMax = Math.max(FJ.pendingMax, xJ), this.lastPending = xJ, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, xJ)
      }
      closeInterval(JJ, ZJ) {
        const cJ = this.summary,
          eJ = this.current;
        cJ.frames < IJ && (cJ.intervals[cJ.frames] = JJ), cJ.frames++, cJ.maxMs = Math.max(cJ.maxMs, JJ);
        const sJ = cJ.totals;
        sJ.mainMs += eJ.mainMs, sJ.renderMs += eJ.renderMs, sJ.ticks += eJ.ticks, sJ.tickMs += eJ.tickMs, sJ.rafs += eJ.rafs, JJ > 50 && cJ.slow++, JJ > pJ && this.outlier(JJ, ZJ)
      }
      outlier(JJ, ZJ) {
        const cJ = Math.floor((ZJ - this.lastRefillMs) / jJ);
        cJ > 0 && (this.tokens = Math.min(qJ, this.tokens + cJ), this.lastRefillMs += cJ * jJ), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: ZJ,
          intervalMs: JJ,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(JJ) {
        const ZJ = this.summary,
          cJ = ZJ.totals;
        if (0 === ZJ.frames) return ZJ.undrawn.count > 0 && (0, WJ.l)("frame", `${JJ}s: no frames drawn, ${ZJ.undrawn.describe()}; pending max ${cJ.pendingMax}`), ZJ.undrawn.count > 0;
        const eJ = ZJ.intervals.subarray(0, Math.min(ZJ.frames, IJ)).sort(),
          sJ = [`${ZJ.frames} frames, median ${(0,nJ.d)((0,nJ.g)(eJ,.5))} p95 ${(0,nJ.d)((0,nJ.g)(eJ,.95))} max ${(0,nJ.d)(ZJ.maxMs)} ms, ${ZJ.slow} over 50, ${ZJ.shown+ZJ.dropped} over ${pJ}`, `${cJ.rafs} rafs, ${ZJ.undrawn.describe()}`, `main ${(0,nJ.d)(cJ.mainMs)} ms (render ${(0,nJ.d)(cJ.renderMs)}, ${cJ.ticks} ticks ${(0,nJ.d)(cJ.tickMs)})`];
        return cJ.pendingMax >= 0 && sJ.push(`pending max ${cJ.pendingMax}`), this.ahead >= 0 && sJ.push(`${this.ahead} frames ahead`), sJ.push(`outliers ${ZJ.shown} logged, ${ZJ.dropped} dropped`), (0, WJ.l)("frame", `${JJ}s: ${sJ.join("; ")}`), !0
      }
    }
    let EJ = null;

    function HJ(JJ, ZJ) {
      return EJ ??= new bJ, EJ.start(JJ, ZJ), EJ
    }
  },
  35322: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return `hidden ${JJ.changes} changes, ${Math.round(JJ.hiddenMs)} ms`
    }
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => eJ
    });
    class sJ {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(JJ) {
        this.changes++, document.hidden ? this.hiddenSinceMs = JJ : this.hiddenSinceMs >= 0 && (this.hiddenMs += JJ - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(JJ) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? JJ - this.hiddenSinceMs : 0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);