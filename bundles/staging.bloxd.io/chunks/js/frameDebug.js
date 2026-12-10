export const id = 44;
export const ids = [44];
export const modules = {
  37129: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      f: () => Ps,
      i: () => Zs,
      k: () => Ks,
      m: () => Us,
      p: () => Es
    });
    var us = Gs(2090);
    let ns = !1;
    const cs = [];

    function Es(ss) {
      if (ss !== ns) {
        ns = ss;
        for (const ss of cs) ss()
      }
    }

    function Ks(ss) {
      cs.push(ss)
    }

    function bs() {
      return ns
    }
    const os = [];

    function Zs() {
      for (const ss of os) ss()
    }

    function Us(ss) {
      os.push(ss)
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return ns || (0, us.isTextEntry)(ss)
    }
  },
  11369: (ss, ws, Gs) => {
    function us(ss, ws) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ws * ss.length))]
    }

    function ns(ss) {
      return ss.toFixed(1)
    }
    Gs.d(ws, {
      c: () => ns,
      d: () => us
    })
  },
  37114: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      FIRST_SUMMARIES_FOR_MS: () => Ns,
      FIRST_SUMMARY_MS: () => fs,
      FrameDebugLog: () => nw,
      OUTLIER_BURST: () => As,
      OUTLIER_MS: () => Xs,
      OUTLIER_REFILL_MS: () => ds,
      SUMMARY_MS: () => as,
      startFrameDebug: () => Jw
    });
    var us = Gs(7080),
      ns = Gs(7064),
      cs = Gs(11369),
      Es = Gs(405),
      Ks = Gs(22),
      bs = Gs(2745),
      os = Gs(1525),
      Zs = Gs(25),
      Us = Gs(37117);
    const Ps = 9e4;

    function xs(ss) {
      requestAnimationFrame((() => {
        setTimeout(ss, 0)
      }))
    }

    function qs(ss) {
      return performance.getEntriesByName(ss, "mark").map((ss => ss.startTime))
    }

    function ks(ss) {
      return function(ss) {
        if (ss.length <= 70) return ss;
        const ws = Math.floor(33.5);
        return `${ss.slice(0,ws)}...${ss.slice(ss.length-(67-ws))}`
      }(ss.replace(/^https?:\/\//, ""))
    }

    function Qs(ss) {
      return {
        source: (0, os.n)(ss.sourceURL, 1 / 0),
        invoker: (0, os.g)(ss.invoker, ss.invokerType, 1 / 0)
      }
    }

    function Ms(ss) {
      const {
        source: ws,
        invoker: Gs
      } = Qs(ss), us = [ss.invokerType || "-"];
      Gs !== ws && us.push(ks(Gs)), us.push(`src ${""===ws?"-":ks(ws)}`), ss.sourceCharPosition >= 0 && us.push(`@${ss.sourceCharPosition}`);
      const ns = (0, os.e)(ss.sourceFunctionName).slice(0, 70);
      return "" !== ns && us.push(`fn ${ns}`), us.join(" ")
    }

    function ls(ss) {
      const {
        source: ws,
        invoker: Gs
      } = Qs(ss);
      return [ss.invokerType, Gs, ws, ss.sourceFunctionName, ss.sourceCharPosition].join("\n")
    }

    function Cs(ss, ws) {
      const Gs = ws.startTime + ws.duration;
      return Gs > ss.joinMs && Gs <= ss.untilMs && (null === ss.endedAtMs || ws.startTime <= ss.endedAtMs)
    }
    class ms {
      constructor(ss) {
        var ws, Gs;
        this.deps = ss, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ss = this.window;
          if (null === ss) return;
          ss.endedAtMs = performance.now();
          const ws = () => {
            this.window === ss && this.close()
          };
          ss.timer = setTimeout(ws, 15e3), this.afterNextFrame(ws)
        }, this.marks = null !== (ws = ss.marks) && void 0 !== ws ? ws : qs, this.afterNextFrame = null !== (Gs = ss.afterNextFrame) && void 0 !== Gs ? Gs : xs
      }
      onEntry(ss) {
        const ws = ss.startTime + ss.duration,
          Gs = this.window,
          us = this.cutWindow,
          ns = this.loggedWindow;
        if (null !== us && Cs(us, ss) ? this.addToWindow(us, ss) : null !== Gs && Cs(Gs, ss) ? this.addToWindow(Gs, ss) : null !== ns && Cs(ns, ss) && ns.lateFrames < 3 && (ns.lateFrames++, this.logLateFrame(ns, ss)), Math.max(ss.blockingDuration, (0, os.m)(ss)) < 1e3) return;
        const cs = this.marks(Us.e)[0];
        void 0 === cs || ws <= cs || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ss)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ss) {
        var ws;
        const Gs = null !== (ws = this.marks(Us.e).at(-1)) && void 0 !== ws ? ws : ss;
        if (Gs === this.lastOpenedJoinMs) return;
        const us = this.window;
        this.open(Gs, ss, !1), null !== us && (clearTimeout(us.timer), us.untilMs = Gs, this.cutWindow = us, this.deps.drain(), this.cutWindow = null, this.logWindow(us, "cut by join"))
      }
      playable(ss) {
        const ws = this.window;
        if (null === ws || null !== ws.firstView || null !== ws.endedAtMs) return;
        const Gs = this.marks(Us.d).at(-1);
        this.setFirstView(ws, void 0 !== Gs && Gs > ws.joinMs ? {
          atMs: Gs,
          anchor: "mark"
        } : {
          atMs: ss,
          anchor: "playable event"
        }, ss)
      }
      lateStart(ss) {
        const ws = this.marks(Us.e).at(-1);
        if (void 0 === ws || ws === this.lastOpenedJoinMs || ss - ws >= Ps) return;
        const Gs = this.open(ws, ss, !0),
          us = this.marks(Us.d).at(-1);
        void 0 !== us && us > ws && this.setFirstView(Gs, {
          atMs: us,
          anchor: "mark"
        }, ss)
      }
      hide() {
        const ss = this.window;
        null === ss || ss.hiddenLogged || (ss.hiddenLogged = !0, this.deps.drain(), this.logWindow(ss, "so far, tab hidden"))
      }
      open(ss, ws, Gs) {
        this.lastOpenedJoinMs = ss;
        const us = {
          joinMs: ss,
          lateStart: Gs,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ss + Ps - ws)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = us, us
      }
      setFirstView(ss, ws, Gs) {
        ss.firstView = ws, clearTimeout(ss.timer);
        const us = Math.min(ws.atMs + 2e4, ss.joinMs + Ps);
        ss.timer = setTimeout(this.timedOut, Math.max(0, us - Gs))
      }
      addToWindow(ss, ws) {
        ss.frames++, ss.durationMs += ws.duration, ss.blockingMs += ws.blockingDuration, ss.scriptMs += (0, os.m)(ws);
        for (const Gs of ws.scripts) {
          const ws = ls(Gs),
            us = ss.keys.get(ws);
          void 0 !== us ? (us.ms += Gs.duration, us.count++) : ss.keys.size < 64 ? ss.keys.set(ws, {
            ms: Gs.duration,
            count: 1,
            names: Ms(Gs)
          }) : ss.otherMs += Gs.duration
        }
      }
      close() {
        this.deps.drain();
        const ss = this.window;
        null !== ss && (this.window = null, clearTimeout(ss.timer), this.logWindow(ss, null), this.loggedWindow = ss)
      }
      logLateFrame(ss, ws) {
        this.deps.log(`join late frame (window from ${Math.round(ss.joinMs)} ms): ${Math.round(ws.duration)} ms at ${Math.round(ws.startTime)} ms, blocking ${Math.round(ws.blockingDuration)}, script ${Math.round((0,os.m)(ws))}`);
        const Gs = [...ws.scripts].sort(((ss, ws) => ws.duration - ss.duration))[0];
        void 0 !== Gs && this.deps.log(`join late s1 ${Math.round(Gs.duration)} ms ${Ms(Gs)}`)
      }
      logWindow(ss, ws) {
        var Gs;
        const us = null !== (Gs = ss.endedAtMs) && void 0 !== Gs ? Gs : performance.now(),
          ns = [null === ss.firstView ? "no first view yet" : `first view +${((ss.firstView.atMs-ss.joinMs)/1e3).toFixed(1)} s (${ss.firstView.anchor})`, `window ${((us-ss.joinMs)/1e3).toFixed(1)} s`, `${ss.frames} frames ${Math.round(ss.durationMs)} ms, blocking ${Math.round(ss.blockingMs)}, script ${Math.round(ss.scriptMs)}`, `keys ${ss.keys.size} (other ${Math.round(ss.otherMs)} ms)`];
        null !== ws && ns.push(ws), this.deps.log(`join loafs${ss.lateStart?" (late start)":""}: ${ns.join(", ")}`);
        [...ss.keys.values()].sort(((ss, ws) => ws.ms - ss.ms)).slice(0, 5).forEach(((ss, ws) => {
          this.deps.log(`join s${ws+1} ${Math.round(ss.ms)} ms x${ss.count} ${ss.names}`)
        }))
      }
      logLongFrame(ss) {
        const ws = ss.startTime + ss.duration,
          Gs = ss.renderStart > 0 ? ws - ss.renderStart : 0,
          us = ss.styleAndLayoutStart > 0 ? ws - ss.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ss.duration)} ms at ${Math.round(ss.startTime)} ms: blocking ${Math.round(ss.blockingDuration)}, script ${Math.round((0,os.m)(ss))}, render ${Math.round(Gs)}, style/layout ${Math.round(us)}, ${ss.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ss.scripts].sort(((ss, ws) => ws.duration - ss.duration)).slice(0, 3).forEach(((ss, ws) => {
          this.deps.log(`loaf s${ws+1} ${Math.round(ss.duration)} ms forced ${Math.round(ss.forcedStyleAndLayoutDuration)} ${Ms(ss)}`)
        }))
      }
    }
    var gs = Gs(1568);
    class rs {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ss => {
          var ws;
          const Gs = ss;
          this.add(Gs.startTime, Gs.duration, Gs.blockingDuration, (0, os.m)(Gs)), null === (ws = this.listener) || void 0 === ws || ws.call(this, Gs)
        }, this.onLongTask = ss => {
          this.add(ss.startTime, ss.duration, 0, 0)
        }, this.loafObserver = (0, gs.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, gs.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ss) {
        this.listener = ss
      }
      drain() {
        var ss;
        null === (ss = this.loafObserver) || void 0 === ss || ss.takeRecords().forEach(this.onLongFrame)
      }
      add(ss, ws, Gs, us) {
        this.entries.set([ss, ws, Gs, us], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ss, ws) {
        if (null === this.kind) return "long tasks n/a";
        let Gs = 0,
          us = 0,
          ns = 0,
          cs = 0;
        for (let Ks = 0; Ks < this.size; Ks++) {
          const Es = 4 * Ks,
            bs = this.entries[Es] + this.entries[Es + 1];
          bs > ss && bs <= ws + 2 && (Gs++, us += this.entries[Es + 1], ns += this.entries[Es + 2], cs += this.entries[Es + 3])
        }
        const Es = "loaf" === this.kind && Gs > 0 ? ` (blocking ${ns.toFixed(0)}, script ${cs.toFixed(0)})` : "";
        return `${Gs} ${this.kind} ${us.toFixed(0)} ms${Es}`
      }
    }
    var Ds = Gs(37123);
    const ys = 1e4;

    function Fs(ss) {
      return Math.round(ss).toString()
    }

    function zs(ss, ws) {
      return ss < 0 ? "not yet" : ss < ws ? "before the join" : `+${((ss-ws)/1e3).toFixed(1)} s`
    }
    let Os = !1,
      Is = null;

    function es(ss, ws, Gs) {
      (0, bs.l)("frame", function(ss, ws, Gs, us, ns) {
        const cs = Gs.textureMs - ws.textureMs,
          Es = Gs.rasterMs - ws.rasterMs,
          Ks = Gs.encodeMs - ws.encodeMs,
          bs = Gs.modelMs - ws.modelMs,
          os = Gs.pageDraws - ws.pageDraws,
          Zs = Gs.modelPageDraws - ws.modelPageDraws;
        return `icons ${ss} (${zs(ns,us)}): page ${os+Zs} drawn (models ${Zs}), ${Fs(cs+Es+Ks+bs)} ms main thread (textures ${Fs(cs)}, raster ${Fs(Es)}, encode ${Fs(Ks)}, models ${Fs(bs)}), longest piece ${Fs(Gs.maxMs)} ms; worker ${Gs.workerDraws-ws.workerDraws} drawn, asked ${zs(Gs.workerAskedMs,us)}, started ${zs(Gs.workerStartedMs,us)}`
      }(ss, ws, (0, Ds.c)(), Gs, performance.now()))
    }
    var Bs = Gs(11365),
      Hs = Gs(37129);
    const Ts = 250,
      hs = 40,
      Ss = 240,
      ts = "ChatInput";
    let Rs = !1;

    function Ws(ss) {
      let ws = 0;
      return Gs => {
        ws >= ss || (ws++, (0, bs.l)("frame", `${Gs}${ws===ss?" (last of these lines)":""}`))
      }
    }

    function Vs() {
      if (Rs) return;
      Rs = !0;
      const ss = Ws(hs),
        ws = Ws(hs),
        Gs = Ws(Ss);
      let us = 0,
        ns = !1,
        Es = 0,
        Ks = 0,
        bs = 0,
        os = 0,
        Zs = null;

      function Us() {
        null !== Zs && (clearTimeout(Zs), Zs = null), 0 !== bs && (Gs(`chat keys ${bs} in ${(0,cs.c)(performance.now()-os)} ms from ${(0,cs.c)(os)} ms`), bs = 0, Ks++)
      }

      function Ps() {
        let ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        us = performance.now(), ns = !1, Es = 0, Ks = 0, ss(`chat ${ws?"already open":"opened"} at ${(0,cs.c)(us)} ms`)
      }(0, Hs.k)((() => {
        (0, Hs.c)() ? Ps(): function() {
          Us();
          const ss = performance.now();
          ws(`chat closed (${ns?"sent":"not sent"}) at ${(0,cs.c)(ss)} ms: open ${(0,cs.c)(ss-us)} ms, ${Es} keys in ${Ks} batches`)
        }()
      })), (0, Hs.m)((() => {
        (0, Hs.c)() && (ns = !0)
      })), document.addEventListener("input", (ss => {
        (0, Hs.c)() && ss.target instanceof HTMLElement && ss.target.classList.contains(ts) && (Es++, 0 === bs && (os = performance.now(), Zs = setTimeout(Us, Ts)), bs++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Hs.c)() && Ps(!0)
    }
    var Ls = Gs(37136);

    function ps(ss, ws) {
      return ws < 0 || ss < ws ? ss : ss - ws
    }
    class vs {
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
        }, this.lastMs = 0, this.hidden = new Ls.c, this.hiddenBefore = {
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
        var ws;
        const Gs = [];
        if (!0 === (null === (ws = this.source) || void 0 === ws ? void 0 : ws.call(this, this.now)) && (us = this.now, ns = this.before, us.chunksReceived !== ns.chunksReceived || us.chunksCancelled !== ns.chunksCancelled || us.chunksStored !== ns.chunksStored || us.jobsSent !== ns.jobsSent || us.jobsDone !== ns.jobsDone || us.jobsInFlight !== ns.jobsInFlight || us.workersLive !== ns.workersLive || us.workersRetired !== ns.workersRetired)) {
          Gs.push(function(ss, ws) {
            const Gs = [`chunks +${ps(ss.chunksReceived,ws.chunksReceived)} got`, `+${ps(ss.chunksCancelled,ws.chunksCancelled)} cancelled`];
            ss.chunksStored >= 0 && Gs.push(`${ss.chunksStored} stored`);
            const us = `jobs +${ps(ss.jobsSent,ws.jobsSent)} sent, +${ps(ss.jobsDone,ws.jobsDone)} done, ${ss.jobsInFlight} in flight`;
            return `${Gs.join(", ")}; ${us}; workers ${ss.workersLive} live, ${ss.workersRetired} retired`
          }(this.now, this.before));
          const ss = this.before;
          this.before = this.now, this.now = ss
        }
        var us, ns;
        const cs = this.hidden.totals(ss),
          Es = cs.changes - this.hiddenBefore.changes,
          Ks = cs.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Es > 0 || Ks > 0) && (Gs.push((0, Ls.g)({
            changes: Es,
            hiddenMs: Ks
          })), this.hiddenBefore = cs), 0 === Gs.length) return null;
        const bs = `load ${Math.round((ss-this.lastMs)/1e3)}s: ${Gs.join("; ")}`;
        return this.lastMs = ss, bs
      }
    }
    class Ys {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ss, ws, Gs) {
        this.count++, "paced" === ss ? this.paced++ : "skipped" === ss && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = ws, this.longestAhead = Gs)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ss = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ss} other, longest ${this.longest} in ${(0,cs.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const as = 2e4,
      fs = 5e3,
      Ns = 6e4,
      Xs = 250,
      As = 10,
      ds = 6e4,
      is = 8192;

    function sw(ss) {
      return ss.mainMs = 0, ss.renderMs = 0, ss.ticks = 0, ss.tickMs = 0, ss.rafs = 0, ss.pendingBefore = -1, ss.pendingMax = -1, ss.pendingAfter = -1, ss
    }

    function ww() {
      return sw({})
    }
    class Gw {
      constructor() {
        this.intervals = new Float64Array(is), this.totals = ww(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Ys, this.shown = 0, this.dropped = 0
      }
      reset() {
        sw(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function uw() {
      const ss = Ks.e.get("openEverythingMenuName");
      return [null === ss ? null : Es.u[ss].toLowerCase(), Ks.e.get("openInGameMenuName")].filter((ss => null !== ss)).join("+") || "none"
    }
    class nw {
      constructor() {
        this.longTasks = new rs, this.loafScripts = function(ss, ws) {
          const Gs = new ms({
            openMenus: ws,
            log: ss => {
              (0, bs.l)("frame", ss)
            },
            drain: () => {
              ss.drain()
            }
          });
          return "loaf" !== ss.kind || (ss.listen((ss => {
            Gs.onEntry(ss)
          })), Zs.j.subscribe("gameJoined", (() => {
            Gs.joined(performance.now())
          })), Zs.j.subscribe("gamePlayable", (() => {
            Gs.playable(performance.now())
          })), (0, bs.w)((() => {
            Gs.hide()
          })), Gs.lateStart(performance.now())), Gs
        }(this.longTasks, uw), this.summary = new Gw, this.current = ww(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = As, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new vs, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ss, ws, Gs, ns, cs, Es) => {
          this.ahead = ss.headerWord(us.L.Pacing) & us.eb.AheadMask, this.frame(ws, Gs, ns, cs, ss.headerWord(us.L.RenderUs) / 1e3, ss.headerWord(us.L.TicksRun), Es, ss.headerWord(us.L.RenderPending))
        }, this.wasmPeekPaced = ss => {
          const ws = performance.now();
          this.frame(ws, ws, "paced", ss, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ss, ws, Gs) => {
          this.frame(ss, ws, "drawn", Gs, ws - ss, 0, 0, -1)
        }, this.jsTick = ss => {
          this.current.mainMs += ss, this.current.ticks++, this.current.tickMs += ss
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ss = performance.now();
          let ws = 0;
          for (const Gs of this.waiting) {
            if (Gs.dueMs > ss) {
              this.waiting[ws++] = Gs;
              continue
            }
            const us = [`long frame ${(0,cs.c)(Gs.intervalMs)} ms ending at ${(0,cs.c)(Gs.endMs)} ms: main ${(0,cs.c)(Gs.mainMs)} (render ${(0,cs.c)(Gs.renderMs)}, ${Gs.ticks} ticks ${(0,cs.c)(Gs.tickMs)}), outside ${(0,cs.c)(Gs.intervalMs-Gs.mainMs)}`, `${Gs.rafs} rafs`];
            Gs.pendingBefore >= 0 && us.push(`pending ${Gs.pendingBefore} -> ${Gs.pendingAfter} (max ${Gs.pendingMax})`), us.push(this.longTasks.describe(Gs.endMs - Gs.intervalMs, Gs.endMs)), (0, bs.l)("frame", us.join("; "))
          }
          this.waiting.length = ws, ws > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ss))
        }, this.flush = () => {
          this.flushTimer = null;
          const ss = performance.now(),
            ws = Math.round((ss - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ss, this.scheduleFlush();
          if (this.logSummary(ws) || this.inGameSinceFlush) {
            const ws = this.loadLine.take(ss);
            null !== ws && (0, bs.l)("frame", ws)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ss, ws) {
        var Gs;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, bs.l)("frame", `start: ${ss} client, ${ws}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Gs=this.longTasks.kind)&&void 0!==Gs?Gs:"n/a"}; a summary each ${as/1e3} s in game (${fs/1e3} s for the first ${Ns/1e3} s), outliers over ${Xs} ms`)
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
        const ss = performance.now() - this.startedMs < Ns;
        this.flushTimer = setTimeout(this.flush, ss ? fs : as)
      }
      frame(ss, ws, Gs, us, cs, Es, Ks, bs) {
        if (!us) return this.restart(), void(this.lastPending = bs);
        const os = this.current;
        (0, ns.d)(Gs) ? (this.lastDrawnStartMs >= 0 && (os.pendingAfter = this.lastPending, this.closeInterval(ss - this.lastDrawnStartMs, ss)), this.lastDrawnStartMs = ss, sw(os).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Gs, ws - this.lastDrawnStartMs, this.ahead), os.mainMs += ws - ss, os.renderMs += cs, os.ticks += Es, os.tickMs += Ks, os.pendingMax = Math.max(os.pendingMax, bs), this.lastPending = bs, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, bs)
      }
      closeInterval(ss, ws) {
        const Gs = this.summary,
          us = this.current;
        Gs.frames < is && (Gs.intervals[Gs.frames] = ss), Gs.frames++, Gs.maxMs = Math.max(Gs.maxMs, ss);
        const ns = Gs.totals;
        ns.mainMs += us.mainMs, ns.renderMs += us.renderMs, ns.ticks += us.ticks, ns.tickMs += us.tickMs, ns.rafs += us.rafs, ss > 50 && Gs.slow++, ss > Xs && this.outlier(ss, ws)
      }
      outlier(ss, ws) {
        const Gs = Math.floor((ws - this.lastRefillMs) / ds);
        Gs > 0 && (this.tokens = Math.min(As, this.tokens + Gs), this.lastRefillMs += Gs * ds), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: ws,
          intervalMs: ss,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ss) {
        const ws = this.summary,
          Gs = ws.totals;
        if (0 === ws.frames) return ws.undrawn.count > 0 && (0, bs.l)("frame", `${ss}s: no frames drawn, ${ws.undrawn.describe()}; pending max ${Gs.pendingMax}`), ws.undrawn.count > 0;
        const us = ws.intervals.subarray(0, Math.min(ws.frames, is)).sort(),
          ns = [`${ws.frames} frames, median ${(0,cs.c)((0,cs.d)(us,.5))} p95 ${(0,cs.c)((0,cs.d)(us,.95))} max ${(0,cs.c)(ws.maxMs)} ms, ${ws.slow} over 50, ${ws.shown+ws.dropped} over ${Xs}`, `${Gs.rafs} rafs, ${ws.undrawn.describe()}`, `main ${(0,cs.c)(Gs.mainMs)} ms (render ${(0,cs.c)(Gs.renderMs)}, ${Gs.ticks} ticks ${(0,cs.c)(Gs.tickMs)})`];
        return Gs.pendingMax >= 0 && ns.push(`pending max ${Gs.pendingMax}`), this.ahead >= 0 && ns.push(`${this.ahead} frames ahead`), ns.push(`outliers ${ws.shown} logged, ${ws.dropped} dropped`), this.loafScripts.dropped > 0 && ns.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, bs.l)("frame", `${ss}s: ${ns.join("; ")}`), !0
      }
    }
    let Ew = null;

    function Jw(ss, ws) {
      return Ew ??= new nw, Os || (Os = !0, Zs.j.subscribe("gameJoined", (() => {
        null !== Is && (clearTimeout(Is), Is = null)
      })), Zs.j.subscribe("gamePlayable", (() => {
        const ss = (0, Ds.g)();
        null !== ss ? (es("at playable", ss.atJoin, ss.joinedMs), Is = setTimeout((() => {
          Is = null, es(ys / 1e3 + " s after playable", ss.atJoin, ss.joinedMs)
        }), ys)) : (0, bs.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Bs.q)(), Vs(), Ew.start(ss, ws), Ew
    }
  },
  11365: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs,
      i: () => Ps,
      m: () => Us,
      q: () => Zs
    });
    var us = Gs(25),
      ns = Gs(11369),
      cs = Gs(2745);
    const Es = 40;
    let Ks = !1,
      bs = 0;

    function os() {
      let ss = 0;
      return ws => {
        ss >= Es || (ss++, (0, cs.l)("frame", `${ws} at ${(0,ns.c)(performance.now())} ms${ss===Es?" (last of these lines)":""}`))
      }
    }

    function Zs() {
      if (bs = 0, Ks) return;
      Ks = !0;
      const ss = os();
      us.j.subscribe("cameraZoomSet", (ws => {
        0 === bs && ws > 0 ? ss(`zoom left first person (to ${ws.toFixed(1)})`) : bs > 0 && 0 === ws && ss("zoom back to first person"), bs = ws
      }));
      const ws = os(),
        Gs = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [ns, cs] of Object.entries(Gs)) us.j.subscribe(ns, (() => {
        ws(`emote wheel asked for (${cs})`)
      }))
    }

    function Us(ss, ws, Gs) {
      (0, cs.p)("frame") && (0, cs.l)("frame", `${ss} prewarm ${ws} after ${Math.round(Gs)} ms, at ${(0,ns.c)(performance.now())} ms`)
    }

    function Ps(ss, ws, Gs) {
      (0, cs.p)("frame") && (0, cs.l)("frame", `emote wheel drawn closed (opacity ${Gs}) ${ss} after ${Math.round(ws)} ms, at ${(0,ns.c)(performance.now())} ms`)
    }

    function xs() {
      (0, cs.p)("frame") && (0, cs.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ns.c)(performance.now())} ms`)
    }
  },
  37136: (ss, ws, Gs) => {
    function us(ss) {
      return `hidden ${ss.changes} changes, ${Math.round(ss.hiddenMs)} ms`
    }
    Gs.d(ws, {
      c: () => ns,
      g: () => us
    });
    class ns {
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
  37123: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => qs,
      g: () => xs,
      j: () => Zs,
      k: () => Us,
      m: () => bs,
      o: () => os,
      p: () => Ks
    });
    var us = Gs(2745),
      ns = Gs(25);
    const cs = {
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

    function Es() {
      return (0, us.p)("frame")
    }

    function Ks(ss, ws) {
      if (!Es()) return ws();
      const Gs = performance.now();
      try {
        return ws()
      } finally {
        const ws = performance.now() - Gs;
        cs[ss] += ws, cs.maxMs = Math.max(cs.maxMs, ws)
      }
    }

    function bs(ss) {
      Es() && (ss ? cs.modelPageDraws++ : cs.pageDraws++)
    }

    function os() {
      Es() && cs.workerDraws++
    }

    function Zs() {
      Es() && cs.workerAskedMs < 0 && (cs.workerAskedMs = performance.now())
    }

    function Us() {
      Es() && cs.workerStartedMs < 0 && (cs.workerStartedMs = performance.now())
    }
    let Ps = null;

    function xs() {
      return Ps
    }

    function qs() {
      return {
        ...cs
      }
    }
    ns.j.subscribe("gameJoined", (() => {
      Es() && (cs.maxMs = 0, Ps = {
        atJoin: qs(),
        joinedMs: performance.now()
      })
    }))
  },
  37117: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      e: () => us
    });
    const us = "bloxd-wasm-joined",
      ns = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);