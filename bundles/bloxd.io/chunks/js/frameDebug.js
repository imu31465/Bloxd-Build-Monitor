export const id = 44;
export const ids = [44];
export const modules = {
  36487: (ss, ds, xs) => {
    function fs(ss, ds) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ds * ss.length))]
    }

    function Bs(ss) {
      return ss.toFixed(1)
    }
    xs.d(ds, {
      c: () => Bs,
      f: () => fs
    })
  },
  36478: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      FIRST_SUMMARIES_FOR_MS: () => ms,
      FIRST_SUMMARY_MS: () => os,
      FrameDebugLog: () => Ds,
      OUTLIER_BURST: () => Qs,
      OUTLIER_MS: () => Is,
      OUTLIER_REFILL_MS: () => ks,
      SUMMARY_MS: () => ls,
      startFrameDebug: () => jj
    });
    var fs = xs(6612),
      Bs = xs(6595),
      Gs = xs(36487),
      Ys = xs(447),
      Xs = xs(16),
      rs = xs(4348),
      Es = xs(1552),
      qs = xs(19),
      Ns = xs(36491);
    const Ks = 9e4;

    function ws(ss) {
      requestAnimationFrame((() => {
        setTimeout(ss, 0)
      }))
    }

    function Ls(ss) {
      return performance.getEntriesByName(ss, "mark").map((ss => ss.startTime))
    }

    function Vs(ss) {
      return function(ss) {
        if (ss.length <= 70) return ss;
        const ds = Math.floor(33.5);
        return `${ss.slice(0,ds)}...${ss.slice(ss.length-(67-ds))}`
      }(ss.replace(/^https?:\/\//, ""))
    }

    function Fs(ss) {
      return {
        source: (0, Es.n)(ss.sourceURL, 1 / 0),
        invoker: (0, Es.h)(ss.invoker, ss.invokerType, 1 / 0)
      }
    }

    function is(ss) {
      const {
        source: ds,
        invoker: xs
      } = Fs(ss), fs = [ss.invokerType || "-"];
      xs !== ds && fs.push(Vs(xs)), fs.push(`src ${""===ds?"-":Vs(ds)}`), ss.sourceCharPosition >= 0 && fs.push(`@${ss.sourceCharPosition}`);
      const Bs = (0, Es.g)(ss.sourceFunctionName).slice(0, 70);
      return "" !== Bs && fs.push(`fn ${Bs}`), fs.join(" ")
    }

    function Os(ss) {
      const {
        source: ds,
        invoker: xs
      } = Fs(ss);
      return [ss.invokerType, xs, ds, ss.sourceFunctionName, ss.sourceCharPosition].join("\n")
    }

    function ps(ss, ds) {
      const xs = ds.startTime + ds.duration;
      return xs > ss.joinMs && xs <= ss.untilMs && (null === ss.endedAtMs || ds.startTime <= ss.endedAtMs)
    }
    class us {
      constructor(ss) {
        var ds, xs;
        this.deps = ss, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ss = this.window;
          if (null === ss) return;
          ss.endedAtMs = performance.now();
          const ds = () => {
            this.window === ss && this.close()
          };
          ss.timer = setTimeout(ds, 15e3), this.afterNextFrame(ds)
        }, this.marks = null !== (ds = ss.marks) && void 0 !== ds ? ds : Ls, this.afterNextFrame = null !== (xs = ss.afterNextFrame) && void 0 !== xs ? xs : ws
      }
      onEntry(ss) {
        const ds = ss.startTime + ss.duration,
          xs = this.window,
          fs = this.cutWindow,
          Bs = this.loggedWindow;
        if (null !== fs && ps(fs, ss) ? this.addToWindow(fs, ss) : null !== xs && ps(xs, ss) ? this.addToWindow(xs, ss) : null !== Bs && ps(Bs, ss) && Bs.lateFrames < 3 && (Bs.lateFrames++, this.logLateFrame(Bs, ss)), Math.max(ss.blockingDuration, (0, Es.l)(ss)) < 1e3) return;
        const Gs = this.marks(Ns.e)[0];
        void 0 === Gs || ds <= Gs || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ss)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ss) {
        var ds;
        const xs = null !== (ds = this.marks(Ns.e).at(-1)) && void 0 !== ds ? ds : ss;
        if (xs === this.lastOpenedJoinMs) return;
        const fs = this.window;
        this.open(xs, ss, !1), null !== fs && (clearTimeout(fs.timer), fs.untilMs = xs, this.cutWindow = fs, this.deps.drain(), this.cutWindow = null, this.logWindow(fs, "cut by join"))
      }
      playable(ss) {
        const ds = this.window;
        if (null === ds || null !== ds.firstView || null !== ds.endedAtMs) return;
        const xs = this.marks(Ns.b).at(-1);
        this.setFirstView(ds, void 0 !== xs && xs > ds.joinMs ? {
          atMs: xs,
          anchor: "mark"
        } : {
          atMs: ss,
          anchor: "playable event"
        }, ss)
      }
      lateStart(ss) {
        const ds = this.marks(Ns.e).at(-1);
        if (void 0 === ds || ds === this.lastOpenedJoinMs || ss - ds >= Ks) return;
        const xs = this.open(ds, ss, !0),
          fs = this.marks(Ns.b).at(-1);
        void 0 !== fs && fs > ds && this.setFirstView(xs, {
          atMs: fs,
          anchor: "mark"
        }, ss)
      }
      hide() {
        const ss = this.window;
        null === ss || ss.hiddenLogged || (ss.hiddenLogged = !0, this.deps.drain(), this.logWindow(ss, "so far, tab hidden"))
      }
      open(ss, ds, xs) {
        this.lastOpenedJoinMs = ss;
        const fs = {
          joinMs: ss,
          lateStart: xs,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ss + Ks - ds)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = fs, fs
      }
      setFirstView(ss, ds, xs) {
        ss.firstView = ds, clearTimeout(ss.timer);
        const fs = Math.min(ds.atMs + 2e4, ss.joinMs + Ks);
        ss.timer = setTimeout(this.timedOut, Math.max(0, fs - xs))
      }
      addToWindow(ss, ds) {
        ss.frames++, ss.durationMs += ds.duration, ss.blockingMs += ds.blockingDuration, ss.scriptMs += (0, Es.l)(ds);
        for (const xs of ds.scripts) {
          const ds = Os(xs),
            fs = ss.keys.get(ds);
          void 0 !== fs ? (fs.ms += xs.duration, fs.count++) : ss.keys.size < 64 ? ss.keys.set(ds, {
            ms: xs.duration,
            count: 1,
            names: is(xs)
          }) : ss.otherMs += xs.duration
        }
      }
      close() {
        this.deps.drain();
        const ss = this.window;
        null !== ss && (this.window = null, clearTimeout(ss.timer), this.logWindow(ss, null), this.loggedWindow = ss)
      }
      logLateFrame(ss, ds) {
        this.deps.log(`join late frame (window from ${Math.round(ss.joinMs)} ms): ${Math.round(ds.duration)} ms at ${Math.round(ds.startTime)} ms, blocking ${Math.round(ds.blockingDuration)}, script ${Math.round((0,Es.l)(ds))}`);
        const xs = [...ds.scripts].sort(((ss, ds) => ds.duration - ss.duration))[0];
        void 0 !== xs && this.deps.log(`join late s1 ${Math.round(xs.duration)} ms ${is(xs)}`)
      }
      logWindow(ss, ds) {
        var xs;
        const fs = null !== (xs = ss.endedAtMs) && void 0 !== xs ? xs : performance.now(),
          Bs = [null === ss.firstView ? "no first view yet" : `first view +${((ss.firstView.atMs-ss.joinMs)/1e3).toFixed(1)} s (${ss.firstView.anchor})`, `window ${((fs-ss.joinMs)/1e3).toFixed(1)} s`, `${ss.frames} frames ${Math.round(ss.durationMs)} ms, blocking ${Math.round(ss.blockingMs)}, script ${Math.round(ss.scriptMs)}`, `keys ${ss.keys.size} (other ${Math.round(ss.otherMs)} ms)`];
        null !== ds && Bs.push(ds), this.deps.log(`join loafs${ss.lateStart?" (late start)":""}: ${Bs.join(", ")}`);
        [...ss.keys.values()].sort(((ss, ds) => ds.ms - ss.ms)).slice(0, 5).forEach(((ss, ds) => {
          this.deps.log(`join s${ds+1} ${Math.round(ss.ms)} ms x${ss.count} ${ss.names}`)
        }))
      }
      logLongFrame(ss) {
        const ds = ss.startTime + ss.duration,
          xs = ss.renderStart > 0 ? ds - ss.renderStart : 0,
          fs = ss.styleAndLayoutStart > 0 ? ds - ss.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ss.duration)} ms at ${Math.round(ss.startTime)} ms: blocking ${Math.round(ss.blockingDuration)}, script ${Math.round((0,Es.l)(ss))}, render ${Math.round(xs)}, style/layout ${Math.round(fs)}, ${ss.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ss.scripts].sort(((ss, ds) => ds.duration - ss.duration)).slice(0, 3).forEach(((ss, ds) => {
          this.deps.log(`loaf s${ds+1} ${Math.round(ss.duration)} ms forced ${Math.round(ss.forcedStyleAndLayoutDuration)} ${is(ss)}`)
        }))
      }
    }
    var gs = xs(1591);
    class es {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ss => {
          var ds;
          const xs = ss;
          this.add(xs.startTime, xs.duration, xs.blockingDuration, (0, Es.l)(xs)), null === (ds = this.listener) || void 0 === ds || ds.call(this, xs)
        }, this.onLongTask = ss => {
          this.add(ss.startTime, ss.duration, 0, 0)
        }, this.loafObserver = (0, gs.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, gs.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ss) {
        this.listener = ss
      }
      drain() {
        var ss;
        null === (ss = this.loafObserver) || void 0 === ss || ss.takeRecords().forEach(this.onLongFrame)
      }
      add(ss, ds, xs, fs) {
        this.entries.set([ss, ds, xs, fs], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ss, ds) {
        if (null === this.kind) return "long tasks n/a";
        let xs = 0,
          fs = 0,
          Bs = 0,
          Gs = 0;
        for (let Xs = 0; Xs < this.size; Xs++) {
          const Ys = 4 * Xs,
            rs = this.entries[Ys] + this.entries[Ys + 1];
          rs > ss && rs <= ds + 2 && (xs++, fs += this.entries[Ys + 1], Bs += this.entries[Ys + 2], Gs += this.entries[Ys + 3])
        }
        const Ys = "loaf" === this.kind && xs > 0 ? ` (blocking ${Bs.toFixed(0)}, script ${Gs.toFixed(0)})` : "";
        return `${xs} ${this.kind} ${fs.toFixed(0)} ms${Ys}`
      }
    }
    var Rs = xs(36494);
    const Ss = 1e4;

    function bs(ss) {
      return Math.round(ss).toString()
    }

    function Ws(ss, ds) {
      return ss < 0 ? "not yet" : ss < ds ? "before the join" : `+${((ss-ds)/1e3).toFixed(1)} s`
    }
    let cs = !1,
      Hs = null;

    function vs(ss, ds, xs) {
      (0, rs.k)("frame", function(ss, ds, xs, fs, Bs) {
        const Gs = xs.textureMs - ds.textureMs,
          Ys = xs.rasterMs - ds.rasterMs,
          Xs = xs.encodeMs - ds.encodeMs,
          rs = xs.modelMs - ds.modelMs,
          Es = xs.pageDraws - ds.pageDraws,
          qs = xs.modelPageDraws - ds.modelPageDraws;
        return `icons ${ss} (${Ws(Bs,fs)}): page ${Es+qs} drawn (models ${qs}), ${bs(Gs+Ys+Xs+rs)} ms main thread (textures ${bs(Gs)}, raster ${bs(Ys)}, encode ${bs(Xs)}, models ${bs(rs)}), longest piece ${bs(xs.maxMs)} ms; worker ${xs.workerDraws-ds.workerDraws} drawn, asked ${Ws(xs.workerAskedMs,fs)}, started ${Ws(xs.workerStartedMs,fs)}`
      }(ss, ds, (0, Rs.c)(), xs, performance.now()))
    }
    const Us = 40;
    let Ts = !1,
      ys = 0;

    function Zs() {
      let ss = 0;
      return ds => {
        ss >= Us || (ss++, (0, rs.k)("frame", `${ds} at ${(0,Gs.c)(performance.now())} ms${ss===Us?" (last of these lines)":""}`))
      }
    }
    var Cs = xs(36499);

    function As(ss, ds) {
      return ds < 0 || ss < ds ? ss : ss - ds
    }
    class zs {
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
        }, this.lastMs = 0, this.hidden = new Cs.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ss) {
        this.source = ss
      }
      start(ss) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ss
      }
      take(ss) {
        var ds;
        const xs = [];
        if (!0 === (null === (ds = this.source) || void 0 === ds ? void 0 : ds.call(this, this.now)) && (fs = this.now, Bs = this.before, fs.chunksReceived !== Bs.chunksReceived || fs.chunksCancelled !== Bs.chunksCancelled || fs.chunksStored !== Bs.chunksStored || fs.jobsSent !== Bs.jobsSent || fs.jobsDone !== Bs.jobsDone || fs.jobsInFlight !== Bs.jobsInFlight || fs.workersLive !== Bs.workersLive || fs.workersRetired !== Bs.workersRetired)) {
          xs.push(function(ss, ds) {
            const xs = [`chunks +${As(ss.chunksReceived,ds.chunksReceived)} got`, `+${As(ss.chunksCancelled,ds.chunksCancelled)} cancelled`];
            ss.chunksStored >= 0 && xs.push(`${ss.chunksStored} stored`);
            const fs = `jobs +${As(ss.jobsSent,ds.jobsSent)} sent, +${As(ss.jobsDone,ds.jobsDone)} done, ${ss.jobsInFlight} in flight`;
            return `${xs.join(", ")}; ${fs}; workers ${ss.workersLive} live, ${ss.workersRetired} retired`
          }(this.now, this.before));
          const ss = this.before;
          this.before = this.now, this.now = ss
        }
        var fs, Bs;
        const Gs = this.hidden.totals(ss),
          Ys = Gs.changes - this.hiddenBefore.changes,
          Xs = Gs.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Ys > 0 || Xs > 0) && (xs.push((0, Cs.c)({
            changes: Ys,
            hiddenMs: Xs
          })), this.hiddenBefore = Gs), 0 === xs.length) return null;
        const rs = `load ${Math.round((ss-this.lastMs)/1e3)}s: ${xs.join("; ")}`;
        return this.lastMs = ss, rs
      }
    }
    class as {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ss, ds, xs) {
        this.count++, "paced" === ss ? this.paced++ : "skipped" === ss && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = ds, this.longestAhead = xs)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ss = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ss} other, longest ${this.longest} in ${(0,Gs.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const ls = 2e4,
      os = 5e3,
      ms = 6e4,
      Is = 250,
      Qs = 10,
      ks = 6e4,
      Ps = 8192;

    function ns(ss) {
      return ss.mainMs = 0, ss.renderMs = 0, ss.ticks = 0, ss.tickMs = 0, ss.rafs = 0, ss.pendingBefore = -1, ss.pendingMax = -1, ss.pendingAfter = -1, ss
    }

    function Ms() {
      return ns({})
    }
    class ts {
      constructor() {
        this.intervals = new Float64Array(Ps), this.totals = Ms(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new as, this.shown = 0, this.dropped = 0
      }
      reset() {
        ns(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function hs() {
      const ss = Xs.c.get("openEverythingMenuName");
      return [null === ss ? null : Ys.u[ss].toLowerCase(), Xs.c.get("openInGameMenuName")].filter((ss => null !== ss)).join("+") || "none"
    }
    class Ds {
      constructor() {
        this.longTasks = new es, this.loafScripts = function(ss, ds) {
          const xs = new us({
            openMenus: ds,
            log: ss => {
              (0, rs.k)("frame", ss)
            },
            drain: () => {
              ss.drain()
            }
          });
          return "loaf" !== ss.kind || (ss.listen((ss => {
            xs.onEntry(ss)
          })), qs.k.subscribe("gameJoined", (() => {
            xs.joined(performance.now())
          })), qs.k.subscribe("gamePlayable", (() => {
            xs.playable(performance.now())
          })), (0, rs.w)((() => {
            xs.hide()
          })), xs.lateStart(performance.now())), xs
        }(this.longTasks, hs), this.summary = new ts, this.current = Ms(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Qs, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new zs, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ss, ds, xs, Bs, Gs, Ys) => {
          this.ahead = ss.headerWord(fs.O.Pacing) & fs.kb.AheadMask, this.frame(ds, xs, Bs, Gs, ss.headerWord(fs.O.RenderUs) / 1e3, ss.headerWord(fs.O.TicksRun), Ys, ss.headerWord(fs.O.RenderPending))
        }, this.wasmPeekPaced = ss => {
          const ds = performance.now();
          this.frame(ds, ds, "paced", ss, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ss, ds, xs) => {
          this.frame(ss, ds, "drawn", xs, ds - ss, 0, 0, -1)
        }, this.jsTick = ss => {
          this.current.mainMs += ss, this.current.ticks++, this.current.tickMs += ss
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ss = performance.now();
          let ds = 0;
          for (const xs of this.waiting) {
            if (xs.dueMs > ss) {
              this.waiting[ds++] = xs;
              continue
            }
            const fs = [`long frame ${(0,Gs.c)(xs.intervalMs)} ms ending at ${(0,Gs.c)(xs.endMs)} ms: main ${(0,Gs.c)(xs.mainMs)} (render ${(0,Gs.c)(xs.renderMs)}, ${xs.ticks} ticks ${(0,Gs.c)(xs.tickMs)}), outside ${(0,Gs.c)(xs.intervalMs-xs.mainMs)}`, `${xs.rafs} rafs`];
            xs.pendingBefore >= 0 && fs.push(`pending ${xs.pendingBefore} -> ${xs.pendingAfter} (max ${xs.pendingMax})`), fs.push(this.longTasks.describe(xs.endMs - xs.intervalMs, xs.endMs)), (0, rs.k)("frame", fs.join("; "))
          }
          this.waiting.length = ds, ds > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ss))
        }, this.flush = () => {
          this.flushTimer = null;
          const ss = performance.now(),
            ds = Math.round((ss - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ss, this.scheduleFlush();
          if (this.logSummary(ds) || this.inGameSinceFlush) {
            const ds = this.loadLine.take(ss);
            null !== ds && (0, rs.k)("frame", ds)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ss, ds) {
        var xs;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, rs.k)("frame", `start: ${ss} client, ${ds}, dpr ${window.devicePixelRatio}, long tasks ${null!==(xs=this.longTasks.kind)&&void 0!==xs?xs:"n/a"}; a summary each ${ls/1e3} s in game (${os/1e3} s for the first ${ms/1e3} s), outliers over ${Is} ms`)
      }
      setLoadCounts(ss) {
        this.loadLine.setSource(ss)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ss = performance.now() - this.startedMs < ms;
        this.flushTimer = setTimeout(this.flush, ss ? os : ls)
      }
      frame(ss, ds, xs, fs, Gs, Ys, Xs, rs) {
        if (!fs) return this.restart(), void(this.lastPending = rs);
        const Es = this.current;
        (0, Bs.d)(xs) ? (this.lastDrawnStartMs >= 0 && (Es.pendingAfter = this.lastPending, this.closeInterval(ss - this.lastDrawnStartMs, ss)), this.lastDrawnStartMs = ss, ns(Es).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(xs, ds - this.lastDrawnStartMs, this.ahead), Es.mainMs += ds - ss, Es.renderMs += Gs, Es.ticks += Ys, Es.tickMs += Xs, Es.pendingMax = Math.max(Es.pendingMax, rs), this.lastPending = rs, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, rs)
      }
      closeInterval(ss, ds) {
        const xs = this.summary,
          fs = this.current;
        xs.frames < Ps && (xs.intervals[xs.frames] = ss), xs.frames++, xs.maxMs = Math.max(xs.maxMs, ss);
        const Bs = xs.totals;
        Bs.mainMs += fs.mainMs, Bs.renderMs += fs.renderMs, Bs.ticks += fs.ticks, Bs.tickMs += fs.tickMs, Bs.rafs += fs.rafs, ss > 50 && xs.slow++, ss > Is && this.outlier(ss, ds)
      }
      outlier(ss, ds) {
        const xs = Math.floor((ds - this.lastRefillMs) / ks);
        xs > 0 && (this.tokens = Math.min(Qs, this.tokens + xs), this.lastRefillMs += xs * ks), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: ds,
          intervalMs: ss,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ss) {
        const ds = this.summary,
          xs = ds.totals;
        if (0 === ds.frames) return ds.undrawn.count > 0 && (0, rs.k)("frame", `${ss}s: no frames drawn, ${ds.undrawn.describe()}; pending max ${xs.pendingMax}`), ds.undrawn.count > 0;
        const fs = ds.intervals.subarray(0, Math.min(ds.frames, Ps)).sort(),
          Bs = [`${ds.frames} frames, median ${(0,Gs.c)((0,Gs.f)(fs,.5))} p95 ${(0,Gs.c)((0,Gs.f)(fs,.95))} max ${(0,Gs.c)(ds.maxMs)} ms, ${ds.slow} over 50, ${ds.shown+ds.dropped} over ${Is}`, `${xs.rafs} rafs, ${ds.undrawn.describe()}`, `main ${(0,Gs.c)(xs.mainMs)} ms (render ${(0,Gs.c)(xs.renderMs)}, ${xs.ticks} ticks ${(0,Gs.c)(xs.tickMs)})`];
        return xs.pendingMax >= 0 && Bs.push(`pending max ${xs.pendingMax}`), this.ahead >= 0 && Bs.push(`${this.ahead} frames ahead`), Bs.push(`outliers ${ds.shown} logged, ${ds.dropped} dropped`), this.loafScripts.dropped > 0 && Bs.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, rs.k)("frame", `${ss}s: ${Bs.join("; ")}`), !0
      }
    }
    let sj = null;

    function jj(ss, ds) {
      return sj ??= new Ds, cs || (cs = !0, qs.k.subscribe("gameJoined", (() => {
          null !== Hs && (clearTimeout(Hs), Hs = null)
        })), qs.k.subscribe("gamePlayable", (() => {
          const ss = (0, Rs.g)();
          null !== ss ? (vs("at playable", ss.atJoin, ss.joinedMs), Hs = setTimeout((() => {
            Hs = null, vs(Ss / 1e3 + " s after playable", ss.atJoin, ss.joinedMs)
          }), Ss)) : (0, rs.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (ys = 0, Ts) return;
          Ts = !0;
          const ss = Zs();
          qs.k.subscribe("cameraZoomSet", (ds => {
            0 === ys && ds > 0 ? ss(`zoom left first person (to ${ds.toFixed(1)})`) : ys > 0 && 0 === ds && ss("zoom back to first person"), ys = ds
          }));
          const ds = Zs(),
            xs = {
              requestEmoteWheelHoldOpen: "held key",
              requestToggleEmoteWheel: "toggle",
              requestEmoteWheelPadOpen: "pad",
              requestEmoteRepeatLast: "pad tap, or the last emote"
            };
          for (const [fs, Bs] of Object.entries(xs)) qs.k.subscribe(fs, (() => {
            ds(`emote wheel asked for (${Bs})`)
          }))
        }(), sj.start(ss, ds), sj
    }
  },
  36499: (ss, ds, xs) => {
    function fs(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    xs.d(ds, {
      b: () => Bs,
      c: () => fs
    });
    class Bs {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ss) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ss : this.hiddenSinceMs >= 0 && (this.hiddenMs += ss - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ss) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ss - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36494: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      g: () => ws,
      i: () => qs,
      j: () => Ns,
      l: () => rs,
      o: () => Es,
      s: () => Xs
    });
    var fs = xs(4348),
      Bs = xs(19);
    const Gs = {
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

    function Ys() {
      return (0, fs.p)("frame")
    }

    function Xs(ss, ds) {
      if (!Ys()) return ds();
      const xs = performance.now();
      try {
        return ds()
      } finally {
        const ds = performance.now() - xs;
        Gs[ss] += ds, Gs.maxMs = Math.max(Gs.maxMs, ds)
      }
    }

    function rs(ss) {
      Ys() && (ss ? Gs.modelPageDraws++ : Gs.pageDraws++)
    }

    function Es() {
      Ys() && Gs.workerDraws++
    }

    function qs() {
      Ys() && Gs.workerAskedMs < 0 && (Gs.workerAskedMs = performance.now())
    }

    function Ns() {
      Ys() && Gs.workerStartedMs < 0 && (Gs.workerStartedMs = performance.now())
    }
    let Ks = null;

    function ws() {
      return Ks
    }

    function Ls() {
      return {
        ...Gs
      }
    }
    Bs.k.subscribe("gameJoined", (() => {
      Ys() && (Gs.maxMs = 0, Ks = {
        atJoin: Ls(),
        joinedMs: performance.now()
      })
    }))
  },
  36491: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => fs
    });
    const fs = "bloxd-wasm-joined",
      Bs = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);