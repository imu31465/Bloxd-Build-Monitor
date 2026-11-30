export const id = 41;
export const ids = [41];
export const modules = {
  35558: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(Qs * ss.length))]
    }

    function ws(ss) {
      return ss.toFixed(1)
    }
    fs.d(Qs, {
      d: () => ws,
      h: () => Ts
    })
  },
  35549: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      FIRST_SUMMARIES_FOR_MS: () => ms,
      FIRST_SUMMARY_MS: () => qs,
      FrameDebugLog: () => Xs,
      OUTLIER_BURST: () => Vs,
      OUTLIER_MS: () => is,
      OUTLIER_REFILL_MS: () => Es,
      SUMMARY_MS: () => xs,
      startFrameDebug: () => Ps
    });
    var Ts = fs(5932),
      ws = fs(5918),
      Ds = fs(35558),
      Ks = fs(340),
      ls = fs(20),
      Fs = fs(4071),
      vs = fs(1405),
      Us = fs(28),
      Hs = fs(35562);
    const as = 9e4;

    function Bs(ss) {
      requestAnimationFrame((() => {
        setTimeout(ss, 0)
      }))
    }

    function Os(ss) {
      return performance.getEntriesByName(ss, "mark").map((ss => ss.startTime))
    }

    function As(ss) {
      return function(ss) {
        if (ss.length <= 70) return ss;
        const Qs = Math.floor(33.5);
        return `${ss.slice(0,Qs)}...${ss.slice(ss.length-(67-Qs))}`
      }(ss.replace(/^https?:\/\//, ""))
    }

    function Ms(ss) {
      return {
        source: (0, vs.p)(ss.sourceURL, 1 / 0),
        invoker: (0, vs.h)(ss.invoker, ss.invokerType, 1 / 0)
      }
    }

    function ys(ss) {
      const {
        source: Qs,
        invoker: fs
      } = Ms(ss), Ts = [ss.invokerType || "-"];
      fs !== Qs && Ts.push(As(fs)), Ts.push(`src ${""===Qs?"-":As(Qs)}`), ss.sourceCharPosition >= 0 && Ts.push(`@${ss.sourceCharPosition}`);
      const ws = (0, vs.g)(ss.sourceFunctionName).slice(0, 70);
      return "" !== ws && Ts.push(`fn ${ws}`), Ts.join(" ")
    }

    function es(ss) {
      const {
        source: Qs,
        invoker: fs
      } = Ms(ss);
      return [ss.invokerType, fs, Qs, ss.sourceFunctionName, ss.sourceCharPosition].join("\n")
    }

    function ns(ss, Qs) {
      const fs = Qs.startTime + Qs.duration;
      return fs > ss.joinMs && fs <= ss.untilMs && (null === ss.endedAtMs || Qs.startTime <= ss.endedAtMs)
    }
    class Ns {
      constructor(ss) {
        var Qs, fs;
        this.deps = ss, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ss = this.window;
          if (null === ss) return;
          ss.endedAtMs = performance.now();
          const Qs = () => {
            this.window === ss && this.close()
          };
          ss.timer = setTimeout(Qs, 15e3), this.afterNextFrame(Qs)
        }, this.marks = null !== (Qs = ss.marks) && void 0 !== Qs ? Qs : Os, this.afterNextFrame = null !== (fs = ss.afterNextFrame) && void 0 !== fs ? fs : Bs
      }
      onEntry(ss) {
        const Qs = ss.startTime + ss.duration,
          fs = this.window,
          Ts = this.cutWindow,
          ws = this.loggedWindow;
        if (null !== Ts && ns(Ts, ss) ? this.addToWindow(Ts, ss) : null !== fs && ns(fs, ss) ? this.addToWindow(fs, ss) : null !== ws && ns(ws, ss) && ws.lateFrames < 3 && (ws.lateFrames++, this.logLateFrame(ws, ss)), Math.max(ss.blockingDuration, (0, vs.m)(ss)) < 1e3) return;
        const Ds = this.marks(Hs.i)[0];
        void 0 === Ds || Qs <= Ds || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ss)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ss) {
        var Qs;
        const fs = null !== (Qs = this.marks(Hs.i).at(-1)) && void 0 !== Qs ? Qs : ss;
        if (fs === this.lastOpenedJoinMs) return;
        const Ts = this.window;
        this.open(fs, ss, !1), null !== Ts && (clearTimeout(Ts.timer), Ts.untilMs = fs, this.cutWindow = Ts, this.deps.drain(), this.cutWindow = null, this.logWindow(Ts, "cut by join"))
      }
      playable(ss) {
        const Qs = this.window;
        if (null === Qs || null !== Qs.firstView || null !== Qs.endedAtMs) return;
        const fs = this.marks(Hs.e).at(-1);
        this.setFirstView(Qs, void 0 !== fs && fs > Qs.joinMs ? {
          atMs: fs,
          anchor: "mark"
        } : {
          atMs: ss,
          anchor: "playable event"
        }, ss)
      }
      lateStart(ss) {
        const Qs = this.marks(Hs.i).at(-1);
        if (void 0 === Qs || Qs === this.lastOpenedJoinMs || ss - Qs >= as) return;
        const fs = this.open(Qs, ss, !0),
          Ts = this.marks(Hs.e).at(-1);
        void 0 !== Ts && Ts > Qs && this.setFirstView(fs, {
          atMs: Ts,
          anchor: "mark"
        }, ss)
      }
      hide() {
        const ss = this.window;
        null === ss || ss.hiddenLogged || (ss.hiddenLogged = !0, this.deps.drain(), this.logWindow(ss, "so far, tab hidden"))
      }
      open(ss, Qs, fs) {
        this.lastOpenedJoinMs = ss;
        const Ts = {
          joinMs: ss,
          lateStart: fs,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ss + as - Qs)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Ts, Ts
      }
      setFirstView(ss, Qs, fs) {
        ss.firstView = Qs, clearTimeout(ss.timer);
        const Ts = Math.min(Qs.atMs + 2e4, ss.joinMs + as);
        ss.timer = setTimeout(this.timedOut, Math.max(0, Ts - fs))
      }
      addToWindow(ss, Qs) {
        ss.frames++, ss.durationMs += Qs.duration, ss.blockingMs += Qs.blockingDuration, ss.scriptMs += (0, vs.m)(Qs);
        for (const fs of Qs.scripts) {
          const Qs = es(fs),
            Ts = ss.keys.get(Qs);
          void 0 !== Ts ? (Ts.ms += fs.duration, Ts.count++) : ss.keys.size < 64 ? ss.keys.set(Qs, {
            ms: fs.duration,
            count: 1,
            names: ys(fs)
          }) : ss.otherMs += fs.duration
        }
      }
      close() {
        this.deps.drain();
        const ss = this.window;
        null !== ss && (this.window = null, clearTimeout(ss.timer), this.logWindow(ss, null), this.loggedWindow = ss)
      }
      logLateFrame(ss, Qs) {
        this.deps.log(`join late frame (window from ${Math.round(ss.joinMs)} ms): ${Math.round(Qs.duration)} ms at ${Math.round(Qs.startTime)} ms, blocking ${Math.round(Qs.blockingDuration)}, script ${Math.round((0,vs.m)(Qs))}`);
        const fs = [...Qs.scripts].sort(((ss, Qs) => Qs.duration - ss.duration))[0];
        void 0 !== fs && this.deps.log(`join late s1 ${Math.round(fs.duration)} ms ${ys(fs)}`)
      }
      logWindow(ss, Qs) {
        var fs;
        const Ts = null !== (fs = ss.endedAtMs) && void 0 !== fs ? fs : performance.now(),
          ws = [null === ss.firstView ? "no first view yet" : `first view +${((ss.firstView.atMs-ss.joinMs)/1e3).toFixed(1)} s (${ss.firstView.anchor})`, `window ${((Ts-ss.joinMs)/1e3).toFixed(1)} s`, `${ss.frames} frames ${Math.round(ss.durationMs)} ms, blocking ${Math.round(ss.blockingMs)}, script ${Math.round(ss.scriptMs)}`, `keys ${ss.keys.size} (other ${Math.round(ss.otherMs)} ms)`];
        null !== Qs && ws.push(Qs), this.deps.log(`join loafs${ss.lateStart?" (late start)":""}: ${ws.join(", ")}`);
        [...ss.keys.values()].sort(((ss, Qs) => Qs.ms - ss.ms)).slice(0, 5).forEach(((ss, Qs) => {
          this.deps.log(`join s${Qs+1} ${Math.round(ss.ms)} ms x${ss.count} ${ss.names}`)
        }))
      }
      logLongFrame(ss) {
        const Qs = ss.startTime + ss.duration,
          fs = ss.renderStart > 0 ? Qs - ss.renderStart : 0,
          Ts = ss.styleAndLayoutStart > 0 ? Qs - ss.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ss.duration)} ms at ${Math.round(ss.startTime)} ms: blocking ${Math.round(ss.blockingDuration)}, script ${Math.round((0,vs.m)(ss))}, render ${Math.round(fs)}, style/layout ${Math.round(Ts)}, ${ss.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ss.scripts].sort(((ss, Qs) => Qs.duration - ss.duration)).slice(0, 3).forEach(((ss, Qs) => {
          this.deps.log(`loaf s${Qs+1} ${Math.round(ss.duration)} ms forced ${Math.round(ss.forcedStyleAndLayoutDuration)} ${ys(ss)}`)
        }))
      }
    }
    var cs = fs(1437);
    class Gs {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ss => {
          var Qs;
          const fs = ss;
          this.add(fs.startTime, fs.duration, fs.blockingDuration, (0, vs.m)(fs)), null === (Qs = this.listener) || void 0 === Qs || Qs.call(this, fs)
        }, this.onLongTask = ss => {
          this.add(ss.startTime, ss.duration, 0, 0)
        }, this.loafObserver = (0, cs.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, cs.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ss) {
        this.listener = ss
      }
      drain() {
        var ss;
        null === (ss = this.loafObserver) || void 0 === ss || ss.takeRecords().forEach(this.onLongFrame)
      }
      add(ss, Qs, fs, Ts) {
        this.entries.set([ss, Qs, fs, Ts], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ss, Qs) {
        if (null === this.kind) return "long tasks n/a";
        let fs = 0,
          Ts = 0,
          ws = 0,
          Ds = 0;
        for (let ls = 0; ls < this.size; ls++) {
          const Ks = 4 * ls,
            Fs = this.entries[Ks] + this.entries[Ks + 1];
          Fs > ss && Fs <= Qs + 2 && (fs++, Ts += this.entries[Ks + 1], ws += this.entries[Ks + 2], Ds += this.entries[Ks + 3])
        }
        const Ks = "loaf" === this.kind && fs > 0 ? ` (blocking ${ws.toFixed(0)}, script ${Ds.toFixed(0)})` : "";
        return `${fs} ${this.kind} ${Ts.toFixed(0)} ms${Ks}`
      }
    }
    var Cs = fs(35571);
    const ks = 1e4;

    function hs(ss) {
      return Math.round(ss).toString()
    }

    function Zs(ss, Qs) {
      return ss < 0 ? "not yet" : ss < Qs ? "before the join" : `+${((ss-Qs)/1e3).toFixed(1)} s`
    }
    let Ls = !1,
      ds = null;

    function ts(ss, Qs, fs) {
      (0, Fs.j)("frame", function(ss, Qs, fs, Ts, ws) {
        const Ds = fs.textureMs - Qs.textureMs,
          Ks = fs.rasterMs - Qs.rasterMs,
          ls = fs.encodeMs - Qs.encodeMs,
          Fs = fs.modelMs - Qs.modelMs,
          vs = fs.pageDraws - Qs.pageDraws,
          Us = fs.modelPageDraws - Qs.modelPageDraws;
        return `icons ${ss} (${Zs(ws,Ts)}): page ${vs+Us} drawn (models ${Us}), ${hs(Ds+Ks+ls+Fs)} ms main thread (textures ${hs(Ds)}, raster ${hs(Ks)}, encode ${hs(ls)}, models ${hs(Fs)}), longest piece ${hs(fs.maxMs)} ms; worker ${fs.workerDraws-Qs.workerDraws} drawn, asked ${Zs(fs.workerAskedMs,Ts)}, started ${Zs(fs.workerStartedMs,Ts)}`
      }(ss, Qs, (0, Cs.e)(), fs, performance.now()))
    }
    var rs = fs(35575);

    function us(ss, Qs) {
      return Qs < 0 || ss < Qs ? ss : ss - Qs
    }
    class Is {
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
        }, this.lastMs = 0, this.hidden = new rs.d, this.hiddenBefore = {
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
        var Qs;
        const fs = [];
        if (!0 === (null === (Qs = this.source) || void 0 === Qs ? void 0 : Qs.call(this, this.now)) && (Ts = this.now, ws = this.before, Ts.chunksReceived !== ws.chunksReceived || Ts.chunksCancelled !== ws.chunksCancelled || Ts.chunksStored !== ws.chunksStored || Ts.jobsSent !== ws.jobsSent || Ts.jobsDone !== ws.jobsDone || Ts.jobsInFlight !== ws.jobsInFlight || Ts.workersLive !== ws.workersLive || Ts.workersRetired !== ws.workersRetired)) {
          fs.push(function(ss, Qs) {
            const fs = [`chunks +${us(ss.chunksReceived,Qs.chunksReceived)} got`, `+${us(ss.chunksCancelled,Qs.chunksCancelled)} cancelled`];
            ss.chunksStored >= 0 && fs.push(`${ss.chunksStored} stored`);
            const Ts = `jobs +${us(ss.jobsSent,Qs.jobsSent)} sent, +${us(ss.jobsDone,Qs.jobsDone)} done, ${ss.jobsInFlight} in flight`;
            return `${fs.join(", ")}; ${Ts}; workers ${ss.workersLive} live, ${ss.workersRetired} retired`
          }(this.now, this.before));
          const ss = this.before;
          this.before = this.now, this.now = ss
        }
        var Ts, ws;
        const Ds = this.hidden.totals(ss),
          Ks = Ds.changes - this.hiddenBefore.changes,
          ls = Ds.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Ks > 0 || ls > 0) && (fs.push((0, rs.e)({
            changes: Ks,
            hiddenMs: ls
          })), this.hiddenBefore = Ds), 0 === fs.length) return null;
        const Fs = `load ${Math.round((ss-this.lastMs)/1e3)}s: ${fs.join("; ")}`;
        return this.lastMs = ss, Fs
      }
    }
    class ps {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ss, Qs, fs) {
        this.count++, "paced" === ss ? this.paced++ : "skipped" === ss && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Qs, this.longestAhead = fs)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ss = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ss} other, longest ${this.longest} in ${(0,Ds.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const xs = 2e4,
      qs = 5e3,
      ms = 6e4,
      is = 250,
      Vs = 10,
      Es = 6e4,
      zs = 8192;

    function Ys(ss) {
      return ss.mainMs = 0, ss.renderMs = 0, ss.ticks = 0, ss.tickMs = 0, ss.rafs = 0, ss.pendingBefore = -1, ss.pendingMax = -1, ss.pendingAfter = -1, ss
    }

    function gs() {
      return Ys({})
    }
    class bs {
      constructor() {
        this.intervals = new Float64Array(zs), this.totals = gs(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new ps, this.shown = 0, this.dropped = 0
      }
      reset() {
        Ys(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Ws() {
      const ss = ls.d.get("openEverythingMenuName");
      return [null === ss ? null : Ks.p[ss].toLowerCase(), ls.d.get("openInGameMenuName")].filter((ss => null !== ss)).join("+") || "none"
    }
    class Xs {
      constructor() {
        this.longTasks = new Gs, this.loafScripts = function(ss, Qs) {
          const fs = new Ns({
            openMenus: Qs,
            log: ss => {
              (0, Fs.j)("frame", ss)
            },
            drain: () => {
              ss.drain()
            }
          });
          return "loaf" !== ss.kind || (ss.listen((ss => {
            fs.onEntry(ss)
          })), Us.k.subscribe("gameJoined", (() => {
            fs.joined(performance.now())
          })), Us.k.subscribe("gamePlayable", (() => {
            fs.playable(performance.now())
          })), (0, Fs.w)((() => {
            fs.hide()
          })), fs.lateStart(performance.now())), fs
        }(this.longTasks, Ws), this.summary = new bs, this.current = gs(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Vs, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Is, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ss, Qs, fs, ws, Ds, Ks) => {
          this.ahead = ss.headerWord(Ts.N.Pacing) & Ts.hb.AheadMask, this.frame(Qs, fs, ws, Ds, ss.headerWord(Ts.N.RenderUs) / 1e3, ss.headerWord(Ts.N.TicksRun), Ks, ss.headerWord(Ts.N.RenderPending))
        }, this.wasmPeekPaced = ss => {
          const Qs = performance.now();
          this.frame(Qs, Qs, "paced", ss, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ss, Qs, fs) => {
          this.frame(ss, Qs, "drawn", fs, Qs - ss, 0, 0, -1)
        }, this.jsTick = ss => {
          this.current.mainMs += ss, this.current.ticks++, this.current.tickMs += ss
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ss = performance.now();
          let Qs = 0;
          for (const fs of this.waiting) {
            if (fs.dueMs > ss) {
              this.waiting[Qs++] = fs;
              continue
            }
            const Ts = [`long frame ${(0,Ds.d)(fs.intervalMs)} ms ending at ${(0,Ds.d)(fs.endMs)} ms: main ${(0,Ds.d)(fs.mainMs)} (render ${(0,Ds.d)(fs.renderMs)}, ${fs.ticks} ticks ${(0,Ds.d)(fs.tickMs)}), outside ${(0,Ds.d)(fs.intervalMs-fs.mainMs)}`, `${fs.rafs} rafs`];
            fs.pendingBefore >= 0 && Ts.push(`pending ${fs.pendingBefore} -> ${fs.pendingAfter} (max ${fs.pendingMax})`), Ts.push(this.longTasks.describe(fs.endMs - fs.intervalMs, fs.endMs)), (0, Fs.j)("frame", Ts.join("; "))
          }
          this.waiting.length = Qs, Qs > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ss))
        }, this.flush = () => {
          this.flushTimer = null;
          const ss = performance.now(),
            Qs = Math.round((ss - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ss, this.scheduleFlush();
          if (this.logSummary(Qs) || this.inGameSinceFlush) {
            const Qs = this.loadLine.take(ss);
            null !== Qs && (0, Fs.j)("frame", Qs)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ss, Qs) {
        var fs;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Fs.j)("frame", `start: ${ss} client, ${Qs}, dpr ${window.devicePixelRatio}, long tasks ${null!==(fs=this.longTasks.kind)&&void 0!==fs?fs:"n/a"}; a summary each ${xs/1e3} s in game (${qs/1e3} s for the first ${ms/1e3} s), outliers over ${is} ms`)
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
        this.flushTimer = setTimeout(this.flush, ss ? qs : xs)
      }
      frame(ss, Qs, fs, Ts, Ds, Ks, ls, Fs) {
        if (!Ts) return this.restart(), void(this.lastPending = Fs);
        const vs = this.current;
        (0, ws.b)(fs) ? (this.lastDrawnStartMs >= 0 && (vs.pendingAfter = this.lastPending, this.closeInterval(ss - this.lastDrawnStartMs, ss)), this.lastDrawnStartMs = ss, Ys(vs).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(fs, Qs - this.lastDrawnStartMs, this.ahead), vs.mainMs += Qs - ss, vs.renderMs += Ds, vs.ticks += Ks, vs.tickMs += ls, vs.pendingMax = Math.max(vs.pendingMax, Fs), this.lastPending = Fs, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Fs)
      }
      closeInterval(ss, Qs) {
        const fs = this.summary,
          Ts = this.current;
        fs.frames < zs && (fs.intervals[fs.frames] = ss), fs.frames++, fs.maxMs = Math.max(fs.maxMs, ss);
        const ws = fs.totals;
        ws.mainMs += Ts.mainMs, ws.renderMs += Ts.renderMs, ws.ticks += Ts.ticks, ws.tickMs += Ts.tickMs, ws.rafs += Ts.rafs, ss > 50 && fs.slow++, ss > is && this.outlier(ss, Qs)
      }
      outlier(ss, Qs) {
        const fs = Math.floor((Qs - this.lastRefillMs) / Es);
        fs > 0 && (this.tokens = Math.min(Vs, this.tokens + fs), this.lastRefillMs += fs * Es), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Qs,
          intervalMs: ss,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ss) {
        const Qs = this.summary,
          fs = Qs.totals;
        if (0 === Qs.frames) return Qs.undrawn.count > 0 && (0, Fs.j)("frame", `${ss}s: no frames drawn, ${Qs.undrawn.describe()}; pending max ${fs.pendingMax}`), Qs.undrawn.count > 0;
        const Ts = Qs.intervals.subarray(0, Math.min(Qs.frames, zs)).sort(),
          ws = [`${Qs.frames} frames, median ${(0,Ds.d)((0,Ds.h)(Ts,.5))} p95 ${(0,Ds.d)((0,Ds.h)(Ts,.95))} max ${(0,Ds.d)(Qs.maxMs)} ms, ${Qs.slow} over 50, ${Qs.shown+Qs.dropped} over ${is}`, `${fs.rafs} rafs, ${Qs.undrawn.describe()}`, `main ${(0,Ds.d)(fs.mainMs)} ms (render ${(0,Ds.d)(fs.renderMs)}, ${fs.ticks} ticks ${(0,Ds.d)(fs.tickMs)})`];
        return fs.pendingMax >= 0 && ws.push(`pending max ${fs.pendingMax}`), this.ahead >= 0 && ws.push(`${this.ahead} frames ahead`), ws.push(`outliers ${Qs.shown} logged, ${Qs.dropped} dropped`), this.loafScripts.dropped > 0 && ws.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Fs.j)("frame", `${ss}s: ${ws.join("; ")}`), !0
      }
    }
    let Rs = null;

    function Ps(ss, Qs) {
      return Rs ??= new Xs, Ls || (Ls = !0, Us.k.subscribe("gameJoined", (() => {
        null !== ds && (clearTimeout(ds), ds = null)
      })), Us.k.subscribe("gamePlayable", (() => {
        const ss = (0, Cs.h)();
        null !== ss ? (ts("at playable", ss.atJoin, ss.joinedMs), ds = setTimeout((() => {
          ds = null, ts(ks / 1e3 + " s after playable", ss.atJoin, ss.joinedMs)
        }), ks)) : (0, Fs.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), Rs.start(ss, Qs), Rs
    }
  },
  35575: (ss, Qs, fs) => {
    function Ts(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    fs.d(Qs, {
      d: () => ws,
      e: () => Ts
    });
    class ws {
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
  35571: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      h: () => Bs,
      j: () => Us,
      k: () => Hs,
      m: () => Fs,
      o: () => vs,
      r: () => ls
    });
    var Ts = fs(4071),
      ws = fs(28);
    const Ds = {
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

    function Ks() {
      return (0, Ts.o)("frame")
    }

    function ls(ss, Qs) {
      if (!Ks()) return Qs();
      const fs = performance.now();
      try {
        return Qs()
      } finally {
        const Qs = performance.now() - fs;
        Ds[ss] += Qs, Ds.maxMs = Math.max(Ds.maxMs, Qs)
      }
    }

    function Fs(ss) {
      Ks() && (ss ? Ds.modelPageDraws++ : Ds.pageDraws++)
    }

    function vs() {
      Ks() && Ds.workerDraws++
    }

    function Us() {
      Ks() && Ds.workerAskedMs < 0 && (Ds.workerAskedMs = performance.now())
    }

    function Hs() {
      Ks() && Ds.workerStartedMs < 0 && (Ds.workerStartedMs = performance.now())
    }
    let as = null;

    function Bs() {
      return as
    }

    function Os() {
      return {
        ...Ds
      }
    }
    ws.k.subscribe("gameJoined", (() => {
      Ks() && (Ds.maxMs = 0, as = {
        atJoin: Os(),
        joinedMs: performance.now()
      })
    }))
  },
  35562: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      i: () => Ts
    });
    const Ts = "bloxd-wasm-joined",
      ws = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);