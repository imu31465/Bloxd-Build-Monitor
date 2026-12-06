export const id = 44;
export const ids = [44];
export const modules = {
  36330: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(Cs * ss.length))]
    }

    function os(ss) {
      return ss.toFixed(1)
    }
    ts.d(Cs, {
      d: () => os,
      e: () => ks
    })
  },
  36323: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      FIRST_SUMMARIES_FOR_MS: () => is,
      FIRST_SUMMARY_MS: () => Ws,
      FrameDebugLog: () => ms,
      OUTLIER_BURST: () => Zs,
      OUTLIER_MS: () => rs,
      OUTLIER_REFILL_MS: () => Qs,
      SUMMARY_MS: () => ys,
      startFrameDebug: () => CC
    });
    var ks = ts(6665),
      os = ts(6651),
      Es = ts(36330),
      Ps = ts(392),
      Os = ts(12),
      zs = ts(4391),
      hs = ts(1560),
      ps = ts(14),
      xs = ts(36338);
    const Ds = 9e4;

    function qs(ss) {
      requestAnimationFrame((() => {
        setTimeout(ss, 0)
      }))
    }

    function fs(ss) {
      return performance.getEntriesByName(ss, "mark").map((ss => ss.startTime))
    }

    function Hs(ss) {
      return function(ss) {
        if (ss.length <= 70) return ss;
        const Cs = Math.floor(33.5);
        return `${ss.slice(0,Cs)}...${ss.slice(ss.length-(67-Cs))}`
      }(ss.replace(/^https?:\/\//, ""))
    }

    function Ts(ss) {
      return {
        source: (0, hs.p)(ss.sourceURL, 1 / 0),
        invoker: (0, hs.h)(ss.invoker, ss.invokerType, 1 / 0)
      }
    }

    function Ms(ss) {
      const {
        source: Cs,
        invoker: ts
      } = Ts(ss), ks = [ss.invokerType || "-"];
      ts !== Cs && ks.push(Hs(ts)), ks.push(`src ${""===Cs?"-":Hs(Cs)}`), ss.sourceCharPosition >= 0 && ks.push(`@${ss.sourceCharPosition}`);
      const os = (0, hs.f)(ss.sourceFunctionName).slice(0, 70);
      return "" !== os && ks.push(`fn ${os}`), ks.join(" ")
    }

    function ws(ss) {
      const {
        source: Cs,
        invoker: ts
      } = Ts(ss);
      return [ss.invokerType, ts, Cs, ss.sourceFunctionName, ss.sourceCharPosition].join("\n")
    }

    function Xs(ss, Cs) {
      const ts = Cs.startTime + Cs.duration;
      return ts > ss.joinMs && ts <= ss.untilMs && (null === ss.endedAtMs || Cs.startTime <= ss.endedAtMs)
    }
    class As {
      constructor(ss) {
        var Cs, ts;
        this.deps = ss, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ss = this.window;
          if (null === ss) return;
          ss.endedAtMs = performance.now();
          const Cs = () => {
            this.window === ss && this.close()
          };
          ss.timer = setTimeout(Cs, 15e3), this.afterNextFrame(Cs)
        }, this.marks = null !== (Cs = ss.marks) && void 0 !== Cs ? Cs : fs, this.afterNextFrame = null !== (ts = ss.afterNextFrame) && void 0 !== ts ? ts : qs
      }
      onEntry(ss) {
        const Cs = ss.startTime + ss.duration,
          ts = this.window,
          ks = this.cutWindow,
          os = this.loggedWindow;
        if (null !== ks && Xs(ks, ss) ? this.addToWindow(ks, ss) : null !== ts && Xs(ts, ss) ? this.addToWindow(ts, ss) : null !== os && Xs(os, ss) && os.lateFrames < 3 && (os.lateFrames++, this.logLateFrame(os, ss)), Math.max(ss.blockingDuration, (0, hs.n)(ss)) < 1e3) return;
        const Es = this.marks(xs.i)[0];
        void 0 === Es || Cs <= Es || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ss)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ss) {
        var Cs;
        const ts = null !== (Cs = this.marks(xs.i).at(-1)) && void 0 !== Cs ? Cs : ss;
        if (ts === this.lastOpenedJoinMs) return;
        const ks = this.window;
        this.open(ts, ss, !1), null !== ks && (clearTimeout(ks.timer), ks.untilMs = ts, this.cutWindow = ks, this.deps.drain(), this.cutWindow = null, this.logWindow(ks, "cut by join"))
      }
      playable(ss) {
        const Cs = this.window;
        if (null === Cs || null !== Cs.firstView || null !== Cs.endedAtMs) return;
        const ts = this.marks(xs.e).at(-1);
        this.setFirstView(Cs, void 0 !== ts && ts > Cs.joinMs ? {
          atMs: ts,
          anchor: "mark"
        } : {
          atMs: ss,
          anchor: "playable event"
        }, ss)
      }
      lateStart(ss) {
        const Cs = this.marks(xs.i).at(-1);
        if (void 0 === Cs || Cs === this.lastOpenedJoinMs || ss - Cs >= Ds) return;
        const ts = this.open(Cs, ss, !0),
          ks = this.marks(xs.e).at(-1);
        void 0 !== ks && ks > Cs && this.setFirstView(ts, {
          atMs: ks,
          anchor: "mark"
        }, ss)
      }
      hide() {
        const ss = this.window;
        null === ss || ss.hiddenLogged || (ss.hiddenLogged = !0, this.deps.drain(), this.logWindow(ss, "so far, tab hidden"))
      }
      open(ss, Cs, ts) {
        this.lastOpenedJoinMs = ss;
        const ks = {
          joinMs: ss,
          lateStart: ts,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ss + Ds - Cs)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = ks, ks
      }
      setFirstView(ss, Cs, ts) {
        ss.firstView = Cs, clearTimeout(ss.timer);
        const ks = Math.min(Cs.atMs + 2e4, ss.joinMs + Ds);
        ss.timer = setTimeout(this.timedOut, Math.max(0, ks - ts))
      }
      addToWindow(ss, Cs) {
        ss.frames++, ss.durationMs += Cs.duration, ss.blockingMs += Cs.blockingDuration, ss.scriptMs += (0, hs.n)(Cs);
        for (const ts of Cs.scripts) {
          const Cs = ws(ts),
            ks = ss.keys.get(Cs);
          void 0 !== ks ? (ks.ms += ts.duration, ks.count++) : ss.keys.size < 64 ? ss.keys.set(Cs, {
            ms: ts.duration,
            count: 1,
            names: Ms(ts)
          }) : ss.otherMs += ts.duration
        }
      }
      close() {
        this.deps.drain();
        const ss = this.window;
        null !== ss && (this.window = null, clearTimeout(ss.timer), this.logWindow(ss, null), this.loggedWindow = ss)
      }
      logLateFrame(ss, Cs) {
        this.deps.log(`join late frame (window from ${Math.round(ss.joinMs)} ms): ${Math.round(Cs.duration)} ms at ${Math.round(Cs.startTime)} ms, blocking ${Math.round(Cs.blockingDuration)}, script ${Math.round((0,hs.n)(Cs))}`);
        const ts = [...Cs.scripts].sort(((ss, Cs) => Cs.duration - ss.duration))[0];
        void 0 !== ts && this.deps.log(`join late s1 ${Math.round(ts.duration)} ms ${Ms(ts)}`)
      }
      logWindow(ss, Cs) {
        var ts;
        const ks = null !== (ts = ss.endedAtMs) && void 0 !== ts ? ts : performance.now(),
          os = [null === ss.firstView ? "no first view yet" : `first view +${((ss.firstView.atMs-ss.joinMs)/1e3).toFixed(1)} s (${ss.firstView.anchor})`, `window ${((ks-ss.joinMs)/1e3).toFixed(1)} s`, `${ss.frames} frames ${Math.round(ss.durationMs)} ms, blocking ${Math.round(ss.blockingMs)}, script ${Math.round(ss.scriptMs)}`, `keys ${ss.keys.size} (other ${Math.round(ss.otherMs)} ms)`];
        null !== Cs && os.push(Cs), this.deps.log(`join loafs${ss.lateStart?" (late start)":""}: ${os.join(", ")}`);
        [...ss.keys.values()].sort(((ss, Cs) => Cs.ms - ss.ms)).slice(0, 5).forEach(((ss, Cs) => {
          this.deps.log(`join s${Cs+1} ${Math.round(ss.ms)} ms x${ss.count} ${ss.names}`)
        }))
      }
      logLongFrame(ss) {
        const Cs = ss.startTime + ss.duration,
          ts = ss.renderStart > 0 ? Cs - ss.renderStart : 0,
          ks = ss.styleAndLayoutStart > 0 ? Cs - ss.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ss.duration)} ms at ${Math.round(ss.startTime)} ms: blocking ${Math.round(ss.blockingDuration)}, script ${Math.round((0,hs.n)(ss))}, render ${Math.round(ts)}, style/layout ${Math.round(ks)}, ${ss.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ss.scripts].sort(((ss, Cs) => Cs.duration - ss.duration)).slice(0, 3).forEach(((ss, Cs) => {
          this.deps.log(`loaf s${Cs+1} ${Math.round(ss.duration)} ms forced ${Math.round(ss.forcedStyleAndLayoutDuration)} ${Ms(ss)}`)
        }))
      }
    }
    var Ss = ts(1594);
    class us {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ss => {
          var Cs;
          const ts = ss;
          this.add(ts.startTime, ts.duration, ts.blockingDuration, (0, hs.n)(ts)), null === (Cs = this.listener) || void 0 === Cs || Cs.call(this, ts)
        }, this.onLongTask = ss => {
          this.add(ss.startTime, ss.duration, 0, 0)
        }, this.loafObserver = (0, Ss.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Ss.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ss) {
        this.listener = ss
      }
      drain() {
        var ss;
        null === (ss = this.loafObserver) || void 0 === ss || ss.takeRecords().forEach(this.onLongFrame)
      }
      add(ss, Cs, ts, ks) {
        this.entries.set([ss, Cs, ts, ks], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ss, Cs) {
        if (null === this.kind) return "long tasks n/a";
        let ts = 0,
          ks = 0,
          os = 0,
          Es = 0;
        for (let Os = 0; Os < this.size; Os++) {
          const Ps = 4 * Os,
            zs = this.entries[Ps] + this.entries[Ps + 1];
          zs > ss && zs <= Cs + 2 && (ts++, ks += this.entries[Ps + 1], os += this.entries[Ps + 2], Es += this.entries[Ps + 3])
        }
        const Ps = "loaf" === this.kind && ts > 0 ? ` (blocking ${os.toFixed(0)}, script ${Es.toFixed(0)})` : "";
        return `${ts} ${this.kind} ${ks.toFixed(0)} ms${Ps}`
      }
    }
    var ns = ts(36343);
    const vs = 1e4;

    function ls(ss) {
      return Math.round(ss).toString()
    }

    function Vs(ss, Cs) {
      return ss < 0 ? "not yet" : ss < Cs ? "before the join" : `+${((ss-Cs)/1e3).toFixed(1)} s`
    }
    let Gs = !1,
      as = null;

    function Fs(ss, Cs, ts) {
      (0, zs.k)("frame", function(ss, Cs, ts, ks, os) {
        const Es = ts.textureMs - Cs.textureMs,
          Ps = ts.rasterMs - Cs.rasterMs,
          Os = ts.encodeMs - Cs.encodeMs,
          zs = ts.modelMs - Cs.modelMs,
          hs = ts.pageDraws - Cs.pageDraws,
          ps = ts.modelPageDraws - Cs.modelPageDraws;
        return `icons ${ss} (${Vs(os,ks)}): page ${hs+ps} drawn (models ${ps}), ${ls(Es+Ps+Os+zs)} ms main thread (textures ${ls(Es)}, raster ${ls(Ps)}, encode ${ls(Os)}, models ${ls(zs)}), longest piece ${ls(ts.maxMs)} ms; worker ${ts.workerDraws-Cs.workerDraws} drawn, asked ${Vs(ts.workerAskedMs,ks)}, started ${Vs(ts.workerStartedMs,ks)}`
      }(ss, Cs, (0, ns.b)(), ts, performance.now()))
    }
    const Bs = 40;
    let bs = !1,
      cs = 0;

    function Ks() {
      let ss = 0;
      return Cs => {
        ss >= Bs || (ss++, (0, zs.k)("frame", `${Cs} at ${(0,Es.d)(performance.now())} ms${ss===Bs?" (last of these lines)":""}`))
      }
    }
    var Rs = ts(36352);

    function Ls(ss, Cs) {
      return Cs < 0 || ss < Cs ? ss : ss - Cs
    }
    class gs {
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
        }, this.lastMs = 0, this.hidden = new Rs.d, this.hiddenBefore = {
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
        var Cs;
        const ts = [];
        if (!0 === (null === (Cs = this.source) || void 0 === Cs ? void 0 : Cs.call(this, this.now)) && (ks = this.now, os = this.before, ks.chunksReceived !== os.chunksReceived || ks.chunksCancelled !== os.chunksCancelled || ks.chunksStored !== os.chunksStored || ks.jobsSent !== os.jobsSent || ks.jobsDone !== os.jobsDone || ks.jobsInFlight !== os.jobsInFlight || ks.workersLive !== os.workersLive || ks.workersRetired !== os.workersRetired)) {
          ts.push(function(ss, Cs) {
            const ts = [`chunks +${Ls(ss.chunksReceived,Cs.chunksReceived)} got`, `+${Ls(ss.chunksCancelled,Cs.chunksCancelled)} cancelled`];
            ss.chunksStored >= 0 && ts.push(`${ss.chunksStored} stored`);
            const ks = `jobs +${Ls(ss.jobsSent,Cs.jobsSent)} sent, +${Ls(ss.jobsDone,Cs.jobsDone)} done, ${ss.jobsInFlight} in flight`;
            return `${ts.join(", ")}; ${ks}; workers ${ss.workersLive} live, ${ss.workersRetired} retired`
          }(this.now, this.before));
          const ss = this.before;
          this.before = this.now, this.now = ss
        }
        var ks, os;
        const Es = this.hidden.totals(ss),
          Ps = Es.changes - this.hiddenBefore.changes,
          Os = Es.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Ps > 0 || Os > 0) && (ts.push((0, Rs.h)({
            changes: Ps,
            hiddenMs: Os
          })), this.hiddenBefore = Es), 0 === ts.length) return null;
        const zs = `load ${Math.round((ss-this.lastMs)/1e3)}s: ${ts.join("; ")}`;
        return this.lastMs = ss, zs
      }
    }
    class Us {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ss, Cs, ts) {
        this.count++, "paced" === ss ? this.paced++ : "skipped" === ss && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Cs, this.longestAhead = ts)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ss = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ss} other, longest ${this.longest} in ${(0,Es.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const ys = 2e4,
      Ws = 5e3,
      is = 6e4,
      rs = 250,
      Zs = 10,
      Qs = 6e4,
      Is = 8192;

    function Ys(ss) {
      return ss.mainMs = 0, ss.renderMs = 0, ss.ticks = 0, ss.tickMs = 0, ss.rafs = 0, ss.pendingBefore = -1, ss.pendingMax = -1, ss.pendingAfter = -1, ss
    }

    function ds() {
      return Ys({})
    }
    class es {
      constructor() {
        this.intervals = new Float64Array(Is), this.totals = ds(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Us, this.shown = 0, this.dropped = 0
      }
      reset() {
        Ys(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Ns() {
      const ss = Os.c.get("openEverythingMenuName");
      return [null === ss ? null : Ps.l[ss].toLowerCase(), Os.c.get("openInGameMenuName")].filter((ss => null !== ss)).join("+") || "none"
    }
    class ms {
      constructor() {
        this.longTasks = new us, this.loafScripts = function(ss, Cs) {
          const ts = new As({
            openMenus: Cs,
            log: ss => {
              (0, zs.k)("frame", ss)
            },
            drain: () => {
              ss.drain()
            }
          });
          return "loaf" !== ss.kind || (ss.listen((ss => {
            ts.onEntry(ss)
          })), ps.j.subscribe("gameJoined", (() => {
            ts.joined(performance.now())
          })), ps.j.subscribe("gamePlayable", (() => {
            ts.playable(performance.now())
          })), (0, zs.B)((() => {
            ts.hide()
          })), ts.lateStart(performance.now())), ts
        }(this.longTasks, Ns), this.summary = new es, this.current = ds(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Zs, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new gs, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ss, Cs, ts, os, Es, Ps) => {
          this.ahead = ss.headerWord(ks.F.Pacing) & ks.Y.AheadMask, this.frame(Cs, ts, os, Es, ss.headerWord(ks.F.RenderUs) / 1e3, ss.headerWord(ks.F.TicksRun), Ps, ss.headerWord(ks.F.RenderPending))
        }, this.wasmPeekPaced = ss => {
          const Cs = performance.now();
          this.frame(Cs, Cs, "paced", ss, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ss, Cs, ts) => {
          this.frame(ss, Cs, "drawn", ts, Cs - ss, 0, 0, -1)
        }, this.jsTick = ss => {
          this.current.mainMs += ss, this.current.ticks++, this.current.tickMs += ss
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ss = performance.now();
          let Cs = 0;
          for (const ts of this.waiting) {
            if (ts.dueMs > ss) {
              this.waiting[Cs++] = ts;
              continue
            }
            const ks = [`long frame ${(0,Es.d)(ts.intervalMs)} ms ending at ${(0,Es.d)(ts.endMs)} ms: main ${(0,Es.d)(ts.mainMs)} (render ${(0,Es.d)(ts.renderMs)}, ${ts.ticks} ticks ${(0,Es.d)(ts.tickMs)}), outside ${(0,Es.d)(ts.intervalMs-ts.mainMs)}`, `${ts.rafs} rafs`];
            ts.pendingBefore >= 0 && ks.push(`pending ${ts.pendingBefore} -> ${ts.pendingAfter} (max ${ts.pendingMax})`), ks.push(this.longTasks.describe(ts.endMs - ts.intervalMs, ts.endMs)), (0, zs.k)("frame", ks.join("; "))
          }
          this.waiting.length = Cs, Cs > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ss))
        }, this.flush = () => {
          this.flushTimer = null;
          const ss = performance.now(),
            Cs = Math.round((ss - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ss, this.scheduleFlush();
          if (this.logSummary(Cs) || this.inGameSinceFlush) {
            const Cs = this.loadLine.take(ss);
            null !== Cs && (0, zs.k)("frame", Cs)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ss, Cs) {
        var ts;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, zs.k)("frame", `start: ${ss} client, ${Cs}, dpr ${window.devicePixelRatio}, long tasks ${null!==(ts=this.longTasks.kind)&&void 0!==ts?ts:"n/a"}; a summary each ${ys/1e3} s in game (${Ws/1e3} s for the first ${is/1e3} s), outliers over ${rs} ms`)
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
        const ss = performance.now() - this.startedMs < is;
        this.flushTimer = setTimeout(this.flush, ss ? Ws : ys)
      }
      frame(ss, Cs, ts, ks, Es, Ps, Os, zs) {
        if (!ks) return this.restart(), void(this.lastPending = zs);
        const hs = this.current;
        (0, os.b)(ts) ? (this.lastDrawnStartMs >= 0 && (hs.pendingAfter = this.lastPending, this.closeInterval(ss - this.lastDrawnStartMs, ss)), this.lastDrawnStartMs = ss, Ys(hs).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(ts, Cs - this.lastDrawnStartMs, this.ahead), hs.mainMs += Cs - ss, hs.renderMs += Es, hs.ticks += Ps, hs.tickMs += Os, hs.pendingMax = Math.max(hs.pendingMax, zs), this.lastPending = zs, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, zs)
      }
      closeInterval(ss, Cs) {
        const ts = this.summary,
          ks = this.current;
        ts.frames < Is && (ts.intervals[ts.frames] = ss), ts.frames++, ts.maxMs = Math.max(ts.maxMs, ss);
        const os = ts.totals;
        os.mainMs += ks.mainMs, os.renderMs += ks.renderMs, os.ticks += ks.ticks, os.tickMs += ks.tickMs, os.rafs += ks.rafs, ss > 50 && ts.slow++, ss > rs && this.outlier(ss, Cs)
      }
      outlier(ss, Cs) {
        const ts = Math.floor((Cs - this.lastRefillMs) / Qs);
        ts > 0 && (this.tokens = Math.min(Zs, this.tokens + ts), this.lastRefillMs += ts * Qs), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Cs,
          intervalMs: ss,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ss) {
        const Cs = this.summary,
          ts = Cs.totals;
        if (0 === Cs.frames) return Cs.undrawn.count > 0 && (0, zs.k)("frame", `${ss}s: no frames drawn, ${Cs.undrawn.describe()}; pending max ${ts.pendingMax}`), Cs.undrawn.count > 0;
        const ks = Cs.intervals.subarray(0, Math.min(Cs.frames, Is)).sort(),
          os = [`${Cs.frames} frames, median ${(0,Es.d)((0,Es.e)(ks,.5))} p95 ${(0,Es.d)((0,Es.e)(ks,.95))} max ${(0,Es.d)(Cs.maxMs)} ms, ${Cs.slow} over 50, ${Cs.shown+Cs.dropped} over ${rs}`, `${ts.rafs} rafs, ${Cs.undrawn.describe()}`, `main ${(0,Es.d)(ts.mainMs)} ms (render ${(0,Es.d)(ts.renderMs)}, ${ts.ticks} ticks ${(0,Es.d)(ts.tickMs)})`];
        return ts.pendingMax >= 0 && os.push(`pending max ${ts.pendingMax}`), this.ahead >= 0 && os.push(`${this.ahead} frames ahead`), os.push(`outliers ${Cs.shown} logged, ${Cs.dropped} dropped`), this.loafScripts.dropped > 0 && os.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, zs.k)("frame", `${ss}s: ${os.join("; ")}`), !0
      }
    }
    let sC = null;

    function CC(ss, Cs) {
      return sC ??= new ms, Gs || (Gs = !0, ps.j.subscribe("gameJoined", (() => {
          null !== as && (clearTimeout(as), as = null)
        })), ps.j.subscribe("gamePlayable", (() => {
          const ss = (0, ns.d)();
          null !== ss ? (Fs("at playable", ss.atJoin, ss.joinedMs), as = setTimeout((() => {
            as = null, Fs(vs / 1e3 + " s after playable", ss.atJoin, ss.joinedMs)
          }), vs)) : (0, zs.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (cs = 0, bs) return;
          bs = !0;
          const ss = Ks();
          ps.j.subscribe("cameraZoomSet", (Cs => {
            0 === cs && Cs > 0 ? ss(`zoom left first person (to ${Cs.toFixed(1)})`) : cs > 0 && 0 === Cs && ss("zoom back to first person"), cs = Cs
          }));
          const Cs = Ks(),
            ts = {
              requestEmoteWheelHoldOpen: "held key",
              requestToggleEmoteWheel: "toggle",
              requestEmoteWheelPadOpen: "pad",
              requestEmoteRepeatLast: "pad tap, or the last emote"
            };
          for (const [ks, os] of Object.entries(ts)) ps.j.subscribe(ks, (() => {
            Cs(`emote wheel asked for (${os})`)
          }))
        }(), sC.start(ss, Cs), sC
    }
  },
  36352: (ss, Cs, ts) => {
    function ks(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    ts.d(Cs, {
      d: () => os,
      h: () => ks
    });
    class os {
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
  36343: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      d: () => qs,
      h: () => ps,
      j: () => xs,
      l: () => zs,
      m: () => hs,
      n: () => Os
    });
    var ks = ts(4391),
      os = ts(14);
    const Es = {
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

    function Ps() {
      return (0, ks.p)("frame")
    }

    function Os(ss, Cs) {
      if (!Ps()) return Cs();
      const ts = performance.now();
      try {
        return Cs()
      } finally {
        const Cs = performance.now() - ts;
        Es[ss] += Cs, Es.maxMs = Math.max(Es.maxMs, Cs)
      }
    }

    function zs(ss) {
      Ps() && (ss ? Es.modelPageDraws++ : Es.pageDraws++)
    }

    function hs() {
      Ps() && Es.workerDraws++
    }

    function ps() {
      Ps() && Es.workerAskedMs < 0 && (Es.workerAskedMs = performance.now())
    }

    function xs() {
      Ps() && Es.workerStartedMs < 0 && (Es.workerStartedMs = performance.now())
    }
    let Ds = null;

    function qs() {
      return Ds
    }

    function fs() {
      return {
        ...Es
      }
    }
    os.j.subscribe("gameJoined", (() => {
      Ps() && (Es.maxMs = 0, Ds = {
        atJoin: fs(),
        joinedMs: performance.now()
      })
    }))
  },
  36338: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      i: () => ks
    });
    const ks = "bloxd-wasm-joined",
      os = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);