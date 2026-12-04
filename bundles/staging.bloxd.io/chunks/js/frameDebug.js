export const id = 44;
export const ids = [44];
export const modules = {
  36259: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(Ms * ss.length))]
    }

    function as(ss) {
      return ss.toFixed(1)
    }
    qs.d(Ms, {
      d: () => as,
      f: () => Ps
    })
  },
  36256: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      FIRST_SUMMARIES_FOR_MS: () => ys,
      FIRST_SUMMARY_MS: () => Rs,
      FrameDebugLog: () => ms,
      OUTLIER_BURST: () => es,
      OUTLIER_MS: () => Cs,
      OUTLIER_REFILL_MS: () => hs,
      SUMMARY_MS: () => fs,
      startFrameDebug: () => MM
    });
    var Ps = qs(6512),
      as = qs(6504),
      Ys = qs(36259),
      bs = qs(436),
      gs = qs(25),
      vs = qs(4321),
      Fs = qs(1591),
      zs = qs(28),
      Xs = qs(36265);
    const ds = 9e4;

    function os(ss) {
      requestAnimationFrame((() => {
        setTimeout(ss, 0)
      }))
    }

    function Bs(ss) {
      return performance.getEntriesByName(ss, "mark").map((ss => ss.startTime))
    }

    function Os(ss) {
      return function(ss) {
        if (ss.length <= 70) return ss;
        const Ms = Math.floor(33.5);
        return `${ss.slice(0,Ms)}...${ss.slice(ss.length-(67-Ms))}`
      }(ss.replace(/^https?:\/\//, ""))
    }

    function is(ss) {
      return {
        source: (0, Fs.m)(ss.sourceURL, 1 / 0),
        invoker: (0, Fs.h)(ss.invoker, ss.invokerType, 1 / 0)
      }
    }

    function Ds(ss) {
      const {
        source: Ms,
        invoker: qs
      } = is(ss), Ps = [ss.invokerType || "-"];
      qs !== Ms && Ps.push(Os(qs)), Ps.push(`src ${""===Ms?"-":Os(Ms)}`), ss.sourceCharPosition >= 0 && Ps.push(`@${ss.sourceCharPosition}`);
      const as = (0, Fs.f)(ss.sourceFunctionName).slice(0, 70);
      return "" !== as && Ps.push(`fn ${as}`), Ps.join(" ")
    }

    function ts(ss) {
      const {
        source: Ms,
        invoker: qs
      } = is(ss);
      return [ss.invokerType, qs, Ms, ss.sourceFunctionName, ss.sourceCharPosition].join("\n")
    }

    function Gs(ss, Ms) {
      const qs = Ms.startTime + Ms.duration;
      return qs > ss.joinMs && qs <= ss.untilMs && (null === ss.endedAtMs || Ms.startTime <= ss.endedAtMs)
    }
    class Zs {
      constructor(ss) {
        var Ms, qs;
        this.deps = ss, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ss = this.window;
          if (null === ss) return;
          ss.endedAtMs = performance.now();
          const Ms = () => {
            this.window === ss && this.close()
          };
          ss.timer = setTimeout(Ms, 15e3), this.afterNextFrame(Ms)
        }, this.marks = null !== (Ms = ss.marks) && void 0 !== Ms ? Ms : Bs, this.afterNextFrame = null !== (qs = ss.afterNextFrame) && void 0 !== qs ? qs : os
      }
      onEntry(ss) {
        const Ms = ss.startTime + ss.duration,
          qs = this.window,
          Ps = this.cutWindow,
          as = this.loggedWindow;
        if (null !== Ps && Gs(Ps, ss) ? this.addToWindow(Ps, ss) : null !== qs && Gs(qs, ss) ? this.addToWindow(qs, ss) : null !== as && Gs(as, ss) && as.lateFrames < 3 && (as.lateFrames++, this.logLateFrame(as, ss)), Math.max(ss.blockingDuration, (0, Fs.l)(ss)) < 1e3) return;
        const Ys = this.marks(Xs.e)[0];
        void 0 === Ys || Ms <= Ys || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ss)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ss) {
        var Ms;
        const qs = null !== (Ms = this.marks(Xs.e).at(-1)) && void 0 !== Ms ? Ms : ss;
        if (qs === this.lastOpenedJoinMs) return;
        const Ps = this.window;
        this.open(qs, ss, !1), null !== Ps && (clearTimeout(Ps.timer), Ps.untilMs = qs, this.cutWindow = Ps, this.deps.drain(), this.cutWindow = null, this.logWindow(Ps, "cut by join"))
      }
      playable(ss) {
        const Ms = this.window;
        if (null === Ms || null !== Ms.firstView || null !== Ms.endedAtMs) return;
        const qs = this.marks(Xs.c).at(-1);
        this.setFirstView(Ms, void 0 !== qs && qs > Ms.joinMs ? {
          atMs: qs,
          anchor: "mark"
        } : {
          atMs: ss,
          anchor: "playable event"
        }, ss)
      }
      lateStart(ss) {
        const Ms = this.marks(Xs.e).at(-1);
        if (void 0 === Ms || Ms === this.lastOpenedJoinMs || ss - Ms >= ds) return;
        const qs = this.open(Ms, ss, !0),
          Ps = this.marks(Xs.c).at(-1);
        void 0 !== Ps && Ps > Ms && this.setFirstView(qs, {
          atMs: Ps,
          anchor: "mark"
        }, ss)
      }
      hide() {
        const ss = this.window;
        null === ss || ss.hiddenLogged || (ss.hiddenLogged = !0, this.deps.drain(), this.logWindow(ss, "so far, tab hidden"))
      }
      open(ss, Ms, qs) {
        this.lastOpenedJoinMs = ss;
        const Ps = {
          joinMs: ss,
          lateStart: qs,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ss + ds - Ms)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Ps, Ps
      }
      setFirstView(ss, Ms, qs) {
        ss.firstView = Ms, clearTimeout(ss.timer);
        const Ps = Math.min(Ms.atMs + 2e4, ss.joinMs + ds);
        ss.timer = setTimeout(this.timedOut, Math.max(0, Ps - qs))
      }
      addToWindow(ss, Ms) {
        ss.frames++, ss.durationMs += Ms.duration, ss.blockingMs += Ms.blockingDuration, ss.scriptMs += (0, Fs.l)(Ms);
        for (const qs of Ms.scripts) {
          const Ms = ts(qs),
            Ps = ss.keys.get(Ms);
          void 0 !== Ps ? (Ps.ms += qs.duration, Ps.count++) : ss.keys.size < 64 ? ss.keys.set(Ms, {
            ms: qs.duration,
            count: 1,
            names: Ds(qs)
          }) : ss.otherMs += qs.duration
        }
      }
      close() {
        this.deps.drain();
        const ss = this.window;
        null !== ss && (this.window = null, clearTimeout(ss.timer), this.logWindow(ss, null), this.loggedWindow = ss)
      }
      logLateFrame(ss, Ms) {
        this.deps.log(`join late frame (window from ${Math.round(ss.joinMs)} ms): ${Math.round(Ms.duration)} ms at ${Math.round(Ms.startTime)} ms, blocking ${Math.round(Ms.blockingDuration)}, script ${Math.round((0,Fs.l)(Ms))}`);
        const qs = [...Ms.scripts].sort(((ss, Ms) => Ms.duration - ss.duration))[0];
        void 0 !== qs && this.deps.log(`join late s1 ${Math.round(qs.duration)} ms ${Ds(qs)}`)
      }
      logWindow(ss, Ms) {
        var qs;
        const Ps = null !== (qs = ss.endedAtMs) && void 0 !== qs ? qs : performance.now(),
          as = [null === ss.firstView ? "no first view yet" : `first view +${((ss.firstView.atMs-ss.joinMs)/1e3).toFixed(1)} s (${ss.firstView.anchor})`, `window ${((Ps-ss.joinMs)/1e3).toFixed(1)} s`, `${ss.frames} frames ${Math.round(ss.durationMs)} ms, blocking ${Math.round(ss.blockingMs)}, script ${Math.round(ss.scriptMs)}`, `keys ${ss.keys.size} (other ${Math.round(ss.otherMs)} ms)`];
        null !== Ms && as.push(Ms), this.deps.log(`join loafs${ss.lateStart?" (late start)":""}: ${as.join(", ")}`);
        [...ss.keys.values()].sort(((ss, Ms) => Ms.ms - ss.ms)).slice(0, 5).forEach(((ss, Ms) => {
          this.deps.log(`join s${Ms+1} ${Math.round(ss.ms)} ms x${ss.count} ${ss.names}`)
        }))
      }
      logLongFrame(ss) {
        const Ms = ss.startTime + ss.duration,
          qs = ss.renderStart > 0 ? Ms - ss.renderStart : 0,
          Ps = ss.styleAndLayoutStart > 0 ? Ms - ss.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ss.duration)} ms at ${Math.round(ss.startTime)} ms: blocking ${Math.round(ss.blockingDuration)}, script ${Math.round((0,Fs.l)(ss))}, render ${Math.round(qs)}, style/layout ${Math.round(Ps)}, ${ss.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ss.scripts].sort(((ss, Ms) => Ms.duration - ss.duration)).slice(0, 3).forEach(((ss, Ms) => {
          this.deps.log(`loaf s${Ms+1} ${Math.round(ss.duration)} ms forced ${Math.round(ss.forcedStyleAndLayoutDuration)} ${Ds(ss)}`)
        }))
      }
    }
    var Us = qs(1632);
    class Qs {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ss => {
          var Ms;
          const qs = ss;
          this.add(qs.startTime, qs.duration, qs.blockingDuration, (0, Fs.l)(qs)), null === (Ms = this.listener) || void 0 === Ms || Ms.call(this, qs)
        }, this.onLongTask = ss => {
          this.add(ss.startTime, ss.duration, 0, 0)
        }, this.loafObserver = (0, Us.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Us.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ss) {
        this.listener = ss
      }
      drain() {
        var ss;
        null === (ss = this.loafObserver) || void 0 === ss || ss.takeRecords().forEach(this.onLongFrame)
      }
      add(ss, Ms, qs, Ps) {
        this.entries.set([ss, Ms, qs, Ps], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ss, Ms) {
        if (null === this.kind) return "long tasks n/a";
        let qs = 0,
          Ps = 0,
          as = 0,
          Ys = 0;
        for (let gs = 0; gs < this.size; gs++) {
          const bs = 4 * gs,
            vs = this.entries[bs] + this.entries[bs + 1];
          vs > ss && vs <= Ms + 2 && (qs++, Ps += this.entries[bs + 1], as += this.entries[bs + 2], Ys += this.entries[bs + 3])
        }
        const bs = "loaf" === this.kind && qs > 0 ? ` (blocking ${as.toFixed(0)}, script ${Ys.toFixed(0)})` : "";
        return `${qs} ${this.kind} ${Ps.toFixed(0)} ms${bs}`
      }
    }
    var Ws = qs(36273);
    const Es = 1e4;

    function cs(ss) {
      return Math.round(ss).toString()
    }

    function Ss(ss, Ms) {
      return ss < 0 ? "not yet" : ss < Ms ? "before the join" : `+${((ss-Ms)/1e3).toFixed(1)} s`
    }
    let ps = !1,
      Hs = null;

    function Ks(ss, Ms, qs) {
      (0, vs.k)("frame", function(ss, Ms, qs, Ps, as) {
        const Ys = qs.textureMs - Ms.textureMs,
          bs = qs.rasterMs - Ms.rasterMs,
          gs = qs.encodeMs - Ms.encodeMs,
          vs = qs.modelMs - Ms.modelMs,
          Fs = qs.pageDraws - Ms.pageDraws,
          zs = qs.modelPageDraws - Ms.modelPageDraws;
        return `icons ${ss} (${Ss(as,Ps)}): page ${Fs+zs} drawn (models ${zs}), ${cs(Ys+bs+gs+vs)} ms main thread (textures ${cs(Ys)}, raster ${cs(bs)}, encode ${cs(gs)}, models ${cs(vs)}), longest piece ${cs(qs.maxMs)} ms; worker ${qs.workerDraws-Ms.workerDraws} drawn, asked ${Ss(qs.workerAskedMs,Ps)}, started ${Ss(qs.workerStartedMs,Ps)}`
      }(ss, Ms, (0, Ws.e)(), qs, performance.now()))
    }
    const ns = 40;
    let Is = !1,
      ks = 0;

    function xs() {
      let ss = 0;
      return Ms => {
        ss >= ns || (ss++, (0, vs.k)("frame", `${Ms} at ${(0,Ys.d)(performance.now())} ms${ss===ns?" (last of these lines)":""}`))
      }
    }
    var Ls = qs(36278);

    function Ts(ss, Ms) {
      return Ms < 0 || ss < Ms ? ss : ss - Ms
    }
    class ls {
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
        }, this.lastMs = 0, this.hidden = new Ls.d, this.hiddenBefore = {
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
        var Ms;
        const qs = [];
        if (!0 === (null === (Ms = this.source) || void 0 === Ms ? void 0 : Ms.call(this, this.now)) && (Ps = this.now, as = this.before, Ps.chunksReceived !== as.chunksReceived || Ps.chunksCancelled !== as.chunksCancelled || Ps.chunksStored !== as.chunksStored || Ps.jobsSent !== as.jobsSent || Ps.jobsDone !== as.jobsDone || Ps.jobsInFlight !== as.jobsInFlight || Ps.workersLive !== as.workersLive || Ps.workersRetired !== as.workersRetired)) {
          qs.push(function(ss, Ms) {
            const qs = [`chunks +${Ts(ss.chunksReceived,Ms.chunksReceived)} got`, `+${Ts(ss.chunksCancelled,Ms.chunksCancelled)} cancelled`];
            ss.chunksStored >= 0 && qs.push(`${ss.chunksStored} stored`);
            const Ps = `jobs +${Ts(ss.jobsSent,Ms.jobsSent)} sent, +${Ts(ss.jobsDone,Ms.jobsDone)} done, ${ss.jobsInFlight} in flight`;
            return `${qs.join(", ")}; ${Ps}; workers ${ss.workersLive} live, ${ss.workersRetired} retired`
          }(this.now, this.before));
          const ss = this.before;
          this.before = this.now, this.now = ss
        }
        var Ps, as;
        const Ys = this.hidden.totals(ss),
          bs = Ys.changes - this.hiddenBefore.changes,
          gs = Ys.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((bs > 0 || gs > 0) && (qs.push((0, Ls.f)({
            changes: bs,
            hiddenMs: gs
          })), this.hiddenBefore = Ys), 0 === qs.length) return null;
        const vs = `load ${Math.round((ss-this.lastMs)/1e3)}s: ${qs.join("; ")}`;
        return this.lastMs = ss, vs
      }
    }
    class As {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ss, Ms, qs) {
        this.count++, "paced" === ss ? this.paced++ : "skipped" === ss && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Ms, this.longestAhead = qs)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ss = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ss} other, longest ${this.longest} in ${(0,Ys.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const fs = 2e4,
      Rs = 5e3,
      ys = 6e4,
      Cs = 250,
      es = 10,
      hs = 6e4,
      Ns = 8192;

    function us(ss) {
      return ss.mainMs = 0, ss.renderMs = 0, ss.ticks = 0, ss.tickMs = 0, ss.rafs = 0, ss.pendingBefore = -1, ss.pendingMax = -1, ss.pendingAfter = -1, ss
    }

    function Vs() {
      return us({})
    }
    class ws {
      constructor() {
        this.intervals = new Float64Array(Ns), this.totals = Vs(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new As, this.shown = 0, this.dropped = 0
      }
      reset() {
        us(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function rs() {
      const ss = gs.d.get("openEverythingMenuName");
      return [null === ss ? null : bs.q[ss].toLowerCase(), gs.d.get("openInGameMenuName")].filter((ss => null !== ss)).join("+") || "none"
    }
    class ms {
      constructor() {
        this.longTasks = new Qs, this.loafScripts = function(ss, Ms) {
          const qs = new Zs({
            openMenus: Ms,
            log: ss => {
              (0, vs.k)("frame", ss)
            },
            drain: () => {
              ss.drain()
            }
          });
          return "loaf" !== ss.kind || (ss.listen((ss => {
            qs.onEntry(ss)
          })), zs.l.subscribe("gameJoined", (() => {
            qs.joined(performance.now())
          })), zs.l.subscribe("gamePlayable", (() => {
            qs.playable(performance.now())
          })), (0, vs.D)((() => {
            qs.hide()
          })), qs.lateStart(performance.now())), qs
        }(this.longTasks, rs), this.summary = new ws, this.current = Vs(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = es, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new ls, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ss, Ms, qs, as, Ys, bs) => {
          this.ahead = ss.headerWord(Ps.E.Pacing) & Ps.db.AheadMask, this.frame(Ms, qs, as, Ys, ss.headerWord(Ps.E.RenderUs) / 1e3, ss.headerWord(Ps.E.TicksRun), bs, ss.headerWord(Ps.E.RenderPending))
        }, this.wasmPeekPaced = ss => {
          const Ms = performance.now();
          this.frame(Ms, Ms, "paced", ss, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ss, Ms, qs) => {
          this.frame(ss, Ms, "drawn", qs, Ms - ss, 0, 0, -1)
        }, this.jsTick = ss => {
          this.current.mainMs += ss, this.current.ticks++, this.current.tickMs += ss
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ss = performance.now();
          let Ms = 0;
          for (const qs of this.waiting) {
            if (qs.dueMs > ss) {
              this.waiting[Ms++] = qs;
              continue
            }
            const Ps = [`long frame ${(0,Ys.d)(qs.intervalMs)} ms ending at ${(0,Ys.d)(qs.endMs)} ms: main ${(0,Ys.d)(qs.mainMs)} (render ${(0,Ys.d)(qs.renderMs)}, ${qs.ticks} ticks ${(0,Ys.d)(qs.tickMs)}), outside ${(0,Ys.d)(qs.intervalMs-qs.mainMs)}`, `${qs.rafs} rafs`];
            qs.pendingBefore >= 0 && Ps.push(`pending ${qs.pendingBefore} -> ${qs.pendingAfter} (max ${qs.pendingMax})`), Ps.push(this.longTasks.describe(qs.endMs - qs.intervalMs, qs.endMs)), (0, vs.k)("frame", Ps.join("; "))
          }
          this.waiting.length = Ms, Ms > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ss))
        }, this.flush = () => {
          this.flushTimer = null;
          const ss = performance.now(),
            Ms = Math.round((ss - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ss, this.scheduleFlush();
          if (this.logSummary(Ms) || this.inGameSinceFlush) {
            const Ms = this.loadLine.take(ss);
            null !== Ms && (0, vs.k)("frame", Ms)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ss, Ms) {
        var qs;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, vs.k)("frame", `start: ${ss} client, ${Ms}, dpr ${window.devicePixelRatio}, long tasks ${null!==(qs=this.longTasks.kind)&&void 0!==qs?qs:"n/a"}; a summary each ${fs/1e3} s in game (${Rs/1e3} s for the first ${ys/1e3} s), outliers over ${Cs} ms`)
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
        const ss = performance.now() - this.startedMs < ys;
        this.flushTimer = setTimeout(this.flush, ss ? Rs : fs)
      }
      frame(ss, Ms, qs, Ps, Ys, bs, gs, vs) {
        if (!Ps) return this.restart(), void(this.lastPending = vs);
        const Fs = this.current;
        (0, as.e)(qs) ? (this.lastDrawnStartMs >= 0 && (Fs.pendingAfter = this.lastPending, this.closeInterval(ss - this.lastDrawnStartMs, ss)), this.lastDrawnStartMs = ss, us(Fs).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(qs, Ms - this.lastDrawnStartMs, this.ahead), Fs.mainMs += Ms - ss, Fs.renderMs += Ys, Fs.ticks += bs, Fs.tickMs += gs, Fs.pendingMax = Math.max(Fs.pendingMax, vs), this.lastPending = vs, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, vs)
      }
      closeInterval(ss, Ms) {
        const qs = this.summary,
          Ps = this.current;
        qs.frames < Ns && (qs.intervals[qs.frames] = ss), qs.frames++, qs.maxMs = Math.max(qs.maxMs, ss);
        const as = qs.totals;
        as.mainMs += Ps.mainMs, as.renderMs += Ps.renderMs, as.ticks += Ps.ticks, as.tickMs += Ps.tickMs, as.rafs += Ps.rafs, ss > 50 && qs.slow++, ss > Cs && this.outlier(ss, Ms)
      }
      outlier(ss, Ms) {
        const qs = Math.floor((Ms - this.lastRefillMs) / hs);
        qs > 0 && (this.tokens = Math.min(es, this.tokens + qs), this.lastRefillMs += qs * hs), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Ms,
          intervalMs: ss,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ss) {
        const Ms = this.summary,
          qs = Ms.totals;
        if (0 === Ms.frames) return Ms.undrawn.count > 0 && (0, vs.k)("frame", `${ss}s: no frames drawn, ${Ms.undrawn.describe()}; pending max ${qs.pendingMax}`), Ms.undrawn.count > 0;
        const Ps = Ms.intervals.subarray(0, Math.min(Ms.frames, Ns)).sort(),
          as = [`${Ms.frames} frames, median ${(0,Ys.d)((0,Ys.f)(Ps,.5))} p95 ${(0,Ys.d)((0,Ys.f)(Ps,.95))} max ${(0,Ys.d)(Ms.maxMs)} ms, ${Ms.slow} over 50, ${Ms.shown+Ms.dropped} over ${Cs}`, `${qs.rafs} rafs, ${Ms.undrawn.describe()}`, `main ${(0,Ys.d)(qs.mainMs)} ms (render ${(0,Ys.d)(qs.renderMs)}, ${qs.ticks} ticks ${(0,Ys.d)(qs.tickMs)})`];
        return qs.pendingMax >= 0 && as.push(`pending max ${qs.pendingMax}`), this.ahead >= 0 && as.push(`${this.ahead} frames ahead`), as.push(`outliers ${Ms.shown} logged, ${Ms.dropped} dropped`), this.loafScripts.dropped > 0 && as.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, vs.k)("frame", `${ss}s: ${as.join("; ")}`), !0
      }
    }
    let sM = null;

    function MM(ss, Ms) {
      return sM ??= new ms, ps || (ps = !0, zs.l.subscribe("gameJoined", (() => {
          null !== Hs && (clearTimeout(Hs), Hs = null)
        })), zs.l.subscribe("gamePlayable", (() => {
          const ss = (0, Ws.i)();
          null !== ss ? (Ks("at playable", ss.atJoin, ss.joinedMs), Hs = setTimeout((() => {
            Hs = null, Ks(Es / 1e3 + " s after playable", ss.atJoin, ss.joinedMs)
          }), Es)) : (0, vs.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
        }))),
        function() {
          if (ks = 0, Is) return;
          Is = !0;
          const ss = xs();
          zs.l.subscribe("cameraZoomSet", (Ms => {
            0 === ks && Ms > 0 ? ss(`zoom left first person (to ${Ms.toFixed(1)})`) : ks > 0 && 0 === Ms && ss("zoom back to first person"), ks = Ms
          }));
          const Ms = xs(),
            qs = {
              requestEmoteWheelHoldOpen: "held key",
              requestToggleEmoteWheel: "toggle",
              requestEmoteWheelPadOpen: "pad",
              requestEmoteRepeatLast: "pad tap, or the last emote"
            };
          for (const [Ps, as] of Object.entries(qs)) zs.l.subscribe(Ps, (() => {
            Ms(`emote wheel asked for (${as})`)
          }))
        }(), sM.start(ss, Ms), sM
    }
  },
  36278: (ss, Ms, qs) => {
    function Ps(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    qs.d(Ms, {
      d: () => as,
      f: () => Ps
    });
    class as {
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
  36273: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      i: () => os,
      k: () => zs,
      m: () => Xs,
      q: () => vs,
      r: () => Fs,
      u: () => gs
    });
    var Ps = qs(4321),
      as = qs(28);
    const Ys = {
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

    function bs() {
      return (0, Ps.r)("frame")
    }

    function gs(ss, Ms) {
      if (!bs()) return Ms();
      const qs = performance.now();
      try {
        return Ms()
      } finally {
        const Ms = performance.now() - qs;
        Ys[ss] += Ms, Ys.maxMs = Math.max(Ys.maxMs, Ms)
      }
    }

    function vs(ss) {
      bs() && (ss ? Ys.modelPageDraws++ : Ys.pageDraws++)
    }

    function Fs() {
      bs() && Ys.workerDraws++
    }

    function zs() {
      bs() && Ys.workerAskedMs < 0 && (Ys.workerAskedMs = performance.now())
    }

    function Xs() {
      bs() && Ys.workerStartedMs < 0 && (Ys.workerStartedMs = performance.now())
    }
    let ds = null;

    function os() {
      return ds
    }

    function Bs() {
      return {
        ...Ys
      }
    }
    as.l.subscribe("gameJoined", (() => {
      bs() && (Ys.maxMs = 0, ds = {
        atJoin: Bs(),
        joinedMs: performance.now()
      })
    }))
  },
  36265: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ps
    });
    const Ps = "bloxd-wasm-joined",
      as = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);