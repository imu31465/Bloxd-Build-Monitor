export const id = 40;
export const ids = [40];
export const modules = {
  35302: (tt, jt, bt) => {
    function dt(tt, jt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(jt * tt.length))]
    }

    function qt(tt) {
      return tt.toFixed(1)
    }
    bt.d(jt, {
      e: () => qt,
      f: () => dt
    })
  },
  35300: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      FIRST_SUMMARIES_FOR_MS: () => ot,
      FIRST_SUMMARY_MS: () => nt,
      FrameDebugLog: () => Nt,
      OUTLIER_BURST: () => it,
      OUTLIER_MS: () => rt,
      OUTLIER_REFILL_MS: () => Rt,
      SUMMARY_MS: () => Tt,
      startFrameDebug: () => Ot
    });
    var dt = bt(5593),
      qt = bt(5584),
      Kt = bt(35302),
      Wt = bt(3942),
      Dt = bt(1366),
      Qt = bt(4090);
    class Ct {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.onLongFrame = tt => {
          const jt = tt;
          this.add(jt.startTime, jt.duration, jt.blockingDuration, (0, Dt.r)(jt))
        }, this.onLongTask = tt => {
          this.add(tt.startTime, tt.duration, 0, 0)
        }, null !== (0, Qt.e)("long-animation-frame", this.onLongFrame) ? this.kind = "loaf" : this.kind = null !== (0, Qt.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      add(tt, jt, bt, dt) {
        this.entries.set([tt, jt, bt, dt], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(tt, jt) {
        if (null === this.kind) return "long tasks n/a";
        let bt = 0,
          dt = 0,
          qt = 0,
          Kt = 0;
        for (let Dt = 0; Dt < this.size; Dt++) {
          const Wt = 4 * Dt,
            Qt = this.entries[Wt] + this.entries[Wt + 1];
          Qt > tt && Qt <= jt + 2 && (bt++, dt += this.entries[Wt + 1], qt += this.entries[Wt + 2], Kt += this.entries[Wt + 3])
        }
        const Wt = "loaf" === this.kind && bt > 0 ? ` (blocking ${qt.toFixed(0)}, script ${Kt.toFixed(0)})` : "";
        return `${bt} ${this.kind} ${dt.toFixed(0)} ms${Wt}`
      }
    }
    var Jt = bt(35307);

    function Vt(tt, jt) {
      return jt < 0 || tt < jt ? tt : tt - jt
    }
    class pt {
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
        }, this.lastMs = 0, this.hidden = new Jt.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(tt) {
        this.source = tt
      }
      start(tt) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = tt
      }
      take(tt) {
        var jt;
        const bt = [];
        if (!0 === (null === (jt = this.source) || void 0 === jt ? void 0 : jt.call(this, this.now)) && (dt = this.now, qt = this.before, dt.chunksReceived !== qt.chunksReceived || dt.chunksCancelled !== qt.chunksCancelled || dt.chunksStored !== qt.chunksStored || dt.jobsSent !== qt.jobsSent || dt.jobsDone !== qt.jobsDone || dt.jobsInFlight !== qt.jobsInFlight || dt.workersLive !== qt.workersLive || dt.workersRetired !== qt.workersRetired)) {
          bt.push(function(tt, jt) {
            const bt = [`chunks +${Vt(tt.chunksReceived,jt.chunksReceived)} got`, `+${Vt(tt.chunksCancelled,jt.chunksCancelled)} cancelled`];
            tt.chunksStored >= 0 && bt.push(`${tt.chunksStored} stored`);
            const dt = `jobs +${Vt(tt.jobsSent,jt.jobsSent)} sent, +${Vt(tt.jobsDone,jt.jobsDone)} done, ${tt.jobsInFlight} in flight`;
            return `${bt.join(", ")}; ${dt}; workers ${tt.workersLive} live, ${tt.workersRetired} retired`
          }(this.now, this.before));
          const tt = this.before;
          this.before = this.now, this.now = tt
        }
        var dt, qt;
        const Kt = this.hidden.totals(tt),
          Wt = Kt.changes - this.hiddenBefore.changes,
          Dt = Kt.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Wt > 0 || Dt > 0) && (bt.push((0, Jt.g)({
            changes: Wt,
            hiddenMs: Dt
          })), this.hiddenBefore = Kt), 0 === bt.length) return null;
        const Qt = `load ${Math.round((tt-this.lastMs)/1e3)}s: ${bt.join("; ")}`;
        return this.lastMs = tt, Qt
      }
    }
    class It {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(tt, jt, bt) {
        this.count++, "paced" === tt ? this.paced++ : "skipped" === tt && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = jt, this.longestAhead = bt)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const tt = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${tt} other, longest ${this.longest} in ${(0,Kt.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Tt = 2e4,
      nt = 5e3,
      ot = 6e4,
      rt = 250,
      it = 10,
      Rt = 6e4,
      zt = 8192;

    function lt(tt) {
      return tt.mainMs = 0, tt.renderMs = 0, tt.ticks = 0, tt.tickMs = 0, tt.rafs = 0, tt.pendingBefore = -1, tt.pendingMax = -1, tt.pendingAfter = -1, tt
    }

    function Bt() {
      return lt({})
    }
    class Yt {
      constructor() {
        this.intervals = new Float64Array(zt), this.totals = Bt(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new It, this.shown = 0, this.dropped = 0
      }
      reset() {
        lt(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }
    class Nt {
      constructor() {
        this.longTasks = new Ct, this.summary = new Yt, this.current = Bt(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = it, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new pt, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (tt, jt, bt, qt, Kt, Wt) => {
          this.ahead = tt.headerWord(dt.I.Pacing) & dt.W.AheadMask, this.frame(jt, bt, qt, Kt, tt.headerWord(dt.I.RenderUs) / 1e3, tt.headerWord(dt.I.TicksRun), Wt, tt.headerWord(dt.I.RenderPending))
        }, this.wasmPeekPaced = tt => {
          const jt = performance.now();
          this.frame(jt, jt, "paced", tt, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (tt, jt, bt) => {
          this.frame(tt, jt, "drawn", bt, jt - tt, 0, 0, -1)
        }, this.jsTick = tt => {
          this.current.mainMs += tt, this.current.ticks++, this.current.tickMs += tt
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const tt = performance.now();
          let jt = 0;
          for (const bt of this.waiting) {
            if (bt.dueMs > tt) {
              this.waiting[jt++] = bt;
              continue
            }
            const dt = [`long frame ${(0,Kt.e)(bt.intervalMs)} ms ending at ${(0,Kt.e)(bt.endMs)} ms: main ${(0,Kt.e)(bt.mainMs)} (render ${(0,Kt.e)(bt.renderMs)}, ${bt.ticks} ticks ${(0,Kt.e)(bt.tickMs)}), outside ${(0,Kt.e)(bt.intervalMs-bt.mainMs)}`, `${bt.rafs} rafs`];
            bt.pendingBefore >= 0 && dt.push(`pending ${bt.pendingBefore} -> ${bt.pendingAfter} (max ${bt.pendingMax})`), dt.push(this.longTasks.describe(bt.endMs - bt.intervalMs, bt.endMs)), (0, Wt.k)("frame", dt.join("; "))
          }
          this.waiting.length = jt, jt > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - tt))
        }, this.flush = () => {
          this.flushTimer = null;
          const tt = performance.now(),
            jt = Math.round((tt - this.lastFlushMs) / 1e3);
          this.lastFlushMs = tt, this.scheduleFlush();
          if (this.logSummary(jt) || this.inGameSinceFlush) {
            const jt = this.loadLine.take(tt);
            null !== jt && (0, Wt.k)("frame", jt)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(tt, jt) {
        var bt;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Wt.k)("frame", `start: ${tt} client, ${jt}, dpr ${window.devicePixelRatio}, long tasks ${null!==(bt=this.longTasks.kind)&&void 0!==bt?bt:"n/a"}; a summary each ${Tt/1e3} s in game (${nt/1e3} s for the first ${ot/1e3} s), outliers over ${rt} ms`)
      }
      setLoadCounts(tt) {
        this.loadLine.setSource(tt)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const tt = performance.now() - this.startedMs < ot;
        this.flushTimer = setTimeout(this.flush, tt ? nt : Tt)
      }
      frame(tt, jt, bt, dt, Kt, Wt, Dt, Qt) {
        if (!dt) return this.restart(), void(this.lastPending = Qt);
        const Ct = this.current;
        (0, qt.d)(bt) ? (this.lastDrawnStartMs >= 0 && (Ct.pendingAfter = this.lastPending, this.closeInterval(tt - this.lastDrawnStartMs, tt)), this.lastDrawnStartMs = tt, lt(Ct).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(bt, jt - this.lastDrawnStartMs, this.ahead), Ct.mainMs += jt - tt, Ct.renderMs += Kt, Ct.ticks += Wt, Ct.tickMs += Dt, Ct.pendingMax = Math.max(Ct.pendingMax, Qt), this.lastPending = Qt, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Qt)
      }
      closeInterval(tt, jt) {
        const bt = this.summary,
          dt = this.current;
        bt.frames < zt && (bt.intervals[bt.frames] = tt), bt.frames++, bt.maxMs = Math.max(bt.maxMs, tt);
        const qt = bt.totals;
        qt.mainMs += dt.mainMs, qt.renderMs += dt.renderMs, qt.ticks += dt.ticks, qt.tickMs += dt.tickMs, qt.rafs += dt.rafs, tt > 50 && bt.slow++, tt > rt && this.outlier(tt, jt)
      }
      outlier(tt, jt) {
        const bt = Math.floor((jt - this.lastRefillMs) / Rt);
        bt > 0 && (this.tokens = Math.min(it, this.tokens + bt), this.lastRefillMs += bt * Rt), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: jt,
          intervalMs: tt,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(tt) {
        const jt = this.summary,
          bt = jt.totals;
        if (0 === jt.frames) return jt.undrawn.count > 0 && (0, Wt.k)("frame", `${tt}s: no frames drawn, ${jt.undrawn.describe()}; pending max ${bt.pendingMax}`), jt.undrawn.count > 0;
        const dt = jt.intervals.subarray(0, Math.min(jt.frames, zt)).sort(),
          qt = [`${jt.frames} frames, median ${(0,Kt.e)((0,Kt.f)(dt,.5))} p95 ${(0,Kt.e)((0,Kt.f)(dt,.95))} max ${(0,Kt.e)(jt.maxMs)} ms, ${jt.slow} over 50, ${jt.shown+jt.dropped} over ${rt}`, `${bt.rafs} rafs, ${jt.undrawn.describe()}`, `main ${(0,Kt.e)(bt.mainMs)} ms (render ${(0,Kt.e)(bt.renderMs)}, ${bt.ticks} ticks ${(0,Kt.e)(bt.tickMs)})`];
        return bt.pendingMax >= 0 && qt.push(`pending max ${bt.pendingMax}`), this.ahead >= 0 && qt.push(`${this.ahead} frames ahead`), qt.push(`outliers ${jt.shown} logged, ${jt.dropped} dropped`), (0, Wt.k)("frame", `${tt}s: ${qt.join("; ")}`), !0
      }
    }
    let vt = null;

    function Ot(tt, jt) {
      return vt ??= new Nt, vt.start(tt, jt), vt
    }
  },
  35307: (tt, jt, bt) => {
    function dt(tt) {
      return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
    }
    bt.d(jt, {
      e: () => qt,
      g: () => dt
    });
    class qt {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(tt) {
        this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(tt) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? tt - this.hiddenSinceMs : 0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);