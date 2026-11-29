export const id = 40;
export const ids = [40];
export const modules = {
  35349: (XX, RX, CX) => {
    function fX(XX, RX) {
      return 0 === XX.length ? 0 : XX[Math.min(XX.length - 1, Math.floor(RX * XX.length))]
    }

    function aX(XX) {
      return XX.toFixed(1)
    }
    CX.d(RX, {
      d: () => aX,
      g: () => fX
    })
  },
  35347: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      FIRST_SUMMARIES_FOR_MS: () => eX,
      FIRST_SUMMARY_MS: () => NX,
      FrameDebugLog: () => WX,
      OUTLIER_BURST: () => QX,
      OUTLIER_MS: () => bX,
      OUTLIER_REFILL_MS: () => TX,
      SUMMARY_MS: () => GX,
      startFrameDebug: () => JX
    });
    var fX = CX(5538),
      aX = CX(5532),
      nX = CX(35349),
      AX = CX(3947),
      oX = CX(1417),
      iX = CX(4105);
    class LX {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.onLongFrame = XX => {
          const RX = XX;
          this.add(RX.startTime, RX.duration, RX.blockingDuration, (0, oX.p)(RX))
        }, this.onLongTask = XX => {
          this.add(XX.startTime, XX.duration, 0, 0)
        }, null !== (0, iX.b)("long-animation-frame", this.onLongFrame) ? this.kind = "loaf" : this.kind = null !== (0, iX.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      add(XX, RX, CX, fX) {
        this.entries.set([XX, RX, CX, fX], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(XX, RX) {
        if (null === this.kind) return "long tasks n/a";
        let CX = 0,
          fX = 0,
          aX = 0,
          nX = 0;
        for (let oX = 0; oX < this.size; oX++) {
          const AX = 4 * oX,
            iX = this.entries[AX] + this.entries[AX + 1];
          iX > XX && iX <= RX + 2 && (CX++, fX += this.entries[AX + 1], aX += this.entries[AX + 2], nX += this.entries[AX + 3])
        }
        const AX = "loaf" === this.kind && CX > 0 ? ` (blocking ${aX.toFixed(0)}, script ${nX.toFixed(0)})` : "";
        return `${CX} ${this.kind} ${fX.toFixed(0)} ms${AX}`
      }
    }
    var cX = CX(35351);

    function dX(XX, RX) {
      return RX < 0 || XX < RX ? XX : XX - RX
    }
    class hX {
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
        }, this.lastMs = 0, this.hidden = new cX.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(XX) {
        this.source = XX
      }
      start(XX) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = XX
      }
      take(XX) {
        var RX;
        const CX = [];
        if (!0 === (null === (RX = this.source) || void 0 === RX ? void 0 : RX.call(this, this.now)) && (fX = this.now, aX = this.before, fX.chunksReceived !== aX.chunksReceived || fX.chunksCancelled !== aX.chunksCancelled || fX.chunksStored !== aX.chunksStored || fX.jobsSent !== aX.jobsSent || fX.jobsDone !== aX.jobsDone || fX.jobsInFlight !== aX.jobsInFlight || fX.workersLive !== aX.workersLive || fX.workersRetired !== aX.workersRetired)) {
          CX.push(function(XX, RX) {
            const CX = [`chunks +${dX(XX.chunksReceived,RX.chunksReceived)} got`, `+${dX(XX.chunksCancelled,RX.chunksCancelled)} cancelled`];
            XX.chunksStored >= 0 && CX.push(`${XX.chunksStored} stored`);
            const fX = `jobs +${dX(XX.jobsSent,RX.jobsSent)} sent, +${dX(XX.jobsDone,RX.jobsDone)} done, ${XX.jobsInFlight} in flight`;
            return `${CX.join(", ")}; ${fX}; workers ${XX.workersLive} live, ${XX.workersRetired} retired`
          }(this.now, this.before));
          const XX = this.before;
          this.before = this.now, this.now = XX
        }
        var fX, aX;
        const nX = this.hidden.totals(XX),
          AX = nX.changes - this.hiddenBefore.changes,
          oX = nX.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((AX > 0 || oX > 0) && (CX.push((0, cX.i)({
            changes: AX,
            hiddenMs: oX
          })), this.hiddenBefore = nX), 0 === CX.length) return null;
        const iX = `load ${Math.round((XX-this.lastMs)/1e3)}s: ${CX.join("; ")}`;
        return this.lastMs = XX, iX
      }
    }
    class PX {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(XX, RX, CX) {
        this.count++, "paced" === XX ? this.paced++ : "skipped" === XX && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = RX, this.longestAhead = CX)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const XX = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${XX} other, longest ${this.longest} in ${(0,nX.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const GX = 2e4,
      NX = 5e3,
      eX = 6e4,
      bX = 250,
      QX = 10,
      TX = 6e4,
      uX = 8192;

    function jX(XX) {
      return XX.mainMs = 0, XX.renderMs = 0, XX.ticks = 0, XX.tickMs = 0, XX.rafs = 0, XX.pendingBefore = -1, XX.pendingMax = -1, XX.pendingAfter = -1, XX
    }

    function SX() {
      return jX({})
    }
    class zX {
      constructor() {
        this.intervals = new Float64Array(uX), this.totals = SX(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new PX, this.shown = 0, this.dropped = 0
      }
      reset() {
        jX(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }
    class WX {
      constructor() {
        this.longTasks = new LX, this.summary = new zX, this.current = SX(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = QX, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new hX, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (XX, RX, CX, aX, nX, AX) => {
          this.ahead = XX.headerWord(fX.M.Pacing) & fX.gb.AheadMask, this.frame(RX, CX, aX, nX, XX.headerWord(fX.M.RenderUs) / 1e3, XX.headerWord(fX.M.TicksRun), AX, XX.headerWord(fX.M.RenderPending))
        }, this.wasmPeekPaced = XX => {
          const RX = performance.now();
          this.frame(RX, RX, "paced", XX, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (XX, RX, CX) => {
          this.frame(XX, RX, "drawn", CX, RX - XX, 0, 0, -1)
        }, this.jsTick = XX => {
          this.current.mainMs += XX, this.current.ticks++, this.current.tickMs += XX
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const XX = performance.now();
          let RX = 0;
          for (const CX of this.waiting) {
            if (CX.dueMs > XX) {
              this.waiting[RX++] = CX;
              continue
            }
            const fX = [`long frame ${(0,nX.d)(CX.intervalMs)} ms ending at ${(0,nX.d)(CX.endMs)} ms: main ${(0,nX.d)(CX.mainMs)} (render ${(0,nX.d)(CX.renderMs)}, ${CX.ticks} ticks ${(0,nX.d)(CX.tickMs)}), outside ${(0,nX.d)(CX.intervalMs-CX.mainMs)}`, `${CX.rafs} rafs`];
            CX.pendingBefore >= 0 && fX.push(`pending ${CX.pendingBefore} -> ${CX.pendingAfter} (max ${CX.pendingMax})`), fX.push(this.longTasks.describe(CX.endMs - CX.intervalMs, CX.endMs)), (0, AX.n)("frame", fX.join("; "))
          }
          this.waiting.length = RX, RX > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - XX))
        }, this.flush = () => {
          this.flushTimer = null;
          const XX = performance.now(),
            RX = Math.round((XX - this.lastFlushMs) / 1e3);
          this.lastFlushMs = XX, this.scheduleFlush();
          if (this.logSummary(RX) || this.inGameSinceFlush) {
            const RX = this.loadLine.take(XX);
            null !== RX && (0, AX.n)("frame", RX)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(XX, RX) {
        var CX;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, AX.n)("frame", `start: ${XX} client, ${RX}, dpr ${window.devicePixelRatio}, long tasks ${null!==(CX=this.longTasks.kind)&&void 0!==CX?CX:"n/a"}; a summary each ${GX/1e3} s in game (${NX/1e3} s for the first ${eX/1e3} s), outliers over ${bX} ms`)
      }
      setLoadCounts(XX) {
        this.loadLine.setSource(XX)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const XX = performance.now() - this.startedMs < eX;
        this.flushTimer = setTimeout(this.flush, XX ? NX : GX)
      }
      frame(XX, RX, CX, fX, nX, AX, oX, iX) {
        if (!fX) return this.restart(), void(this.lastPending = iX);
        const LX = this.current;
        (0, aX.e)(CX) ? (this.lastDrawnStartMs >= 0 && (LX.pendingAfter = this.lastPending, this.closeInterval(XX - this.lastDrawnStartMs, XX)), this.lastDrawnStartMs = XX, jX(LX).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(CX, RX - this.lastDrawnStartMs, this.ahead), LX.mainMs += RX - XX, LX.renderMs += nX, LX.ticks += AX, LX.tickMs += oX, LX.pendingMax = Math.max(LX.pendingMax, iX), this.lastPending = iX, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, iX)
      }
      closeInterval(XX, RX) {
        const CX = this.summary,
          fX = this.current;
        CX.frames < uX && (CX.intervals[CX.frames] = XX), CX.frames++, CX.maxMs = Math.max(CX.maxMs, XX);
        const aX = CX.totals;
        aX.mainMs += fX.mainMs, aX.renderMs += fX.renderMs, aX.ticks += fX.ticks, aX.tickMs += fX.tickMs, aX.rafs += fX.rafs, XX > 50 && CX.slow++, XX > bX && this.outlier(XX, RX)
      }
      outlier(XX, RX) {
        const CX = Math.floor((RX - this.lastRefillMs) / TX);
        CX > 0 && (this.tokens = Math.min(QX, this.tokens + CX), this.lastRefillMs += CX * TX), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: RX,
          intervalMs: XX,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(XX) {
        const RX = this.summary,
          CX = RX.totals;
        if (0 === RX.frames) return RX.undrawn.count > 0 && (0, AX.n)("frame", `${XX}s: no frames drawn, ${RX.undrawn.describe()}; pending max ${CX.pendingMax}`), RX.undrawn.count > 0;
        const fX = RX.intervals.subarray(0, Math.min(RX.frames, uX)).sort(),
          aX = [`${RX.frames} frames, median ${(0,nX.d)((0,nX.g)(fX,.5))} p95 ${(0,nX.d)((0,nX.g)(fX,.95))} max ${(0,nX.d)(RX.maxMs)} ms, ${RX.slow} over 50, ${RX.shown+RX.dropped} over ${bX}`, `${CX.rafs} rafs, ${RX.undrawn.describe()}`, `main ${(0,nX.d)(CX.mainMs)} ms (render ${(0,nX.d)(CX.renderMs)}, ${CX.ticks} ticks ${(0,nX.d)(CX.tickMs)})`];
        return CX.pendingMax >= 0 && aX.push(`pending max ${CX.pendingMax}`), this.ahead >= 0 && aX.push(`${this.ahead} frames ahead`), aX.push(`outliers ${RX.shown} logged, ${RX.dropped} dropped`), (0, AX.n)("frame", `${XX}s: ${aX.join("; ")}`), !0
      }
    }
    let ZX = null;

    function JX(XX, RX) {
      return ZX ??= new WX, ZX.start(XX, RX), ZX
    }
  },
  35351: (XX, RX, CX) => {
    function fX(XX) {
      return `hidden ${XX.changes} changes, ${Math.round(XX.hiddenMs)} ms`
    }
    CX.d(RX, {
      e: () => aX,
      i: () => fX
    });
    class aX {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(XX) {
        this.changes++, document.hidden ? this.hiddenSinceMs = XX : this.hiddenSinceMs >= 0 && (this.hiddenMs += XX - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(XX) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? XX - this.hiddenSinceMs : 0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);