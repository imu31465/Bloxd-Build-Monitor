export const id = 45;
export const ids = [45];
export const modules = {
  37297: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      h: () => hx,
      i: () => Tx,
      j: () => ox,
      m: () => px,
      q: () => Bx
    });
    var Kx = Hx(2185);
    let rx = !1;
    const vx = [];

    function Bx(xx) {
      if (xx !== rx) {
        rx = xx;
        for (const xx of vx) xx()
      }
    }

    function ox(xx) {
      vx.push(xx)
    }

    function fx() {
      return rx
    }
    const cx = [];

    function Tx() {
      for (const xx of cx) xx()
    }

    function px(xx) {
      cx.push(xx)
    }

    function hx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return rx || (0, Kx.isTextEntry)(xx)
    }
  },
  11533: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Ex * xx.length))]
    }

    function rx(xx) {
      return xx.toFixed(1)
    }
    Hx.d(Ex, {
      c: () => rx,
      f: () => Kx
    })
  },
  37272: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      FIRST_SUMMARIES_FOR_MS: () => Ox,
      FIRST_SUMMARY_MS: () => Lx,
      FrameDebugLog: () => HE,
      OUTLIER_BURST: () => ix,
      OUTLIER_MS: () => Wx,
      OUTLIER_REFILL_MS: () => zx,
      SUMMARY_MS: () => mx,
      startFrameDebug: () => rE
    });
    var Kx = Hx(7158),
      rx = Hx(7146),
      vx = Hx(11533),
      Bx = Hx(452),
      ox = Hx(25),
      fx = Hx(2888),
      cx = Hx(1569),
      Tx = Hx(30),
      px = Hx(37281);
    const hx = 9e4;

    function Px(xx) {
      requestAnimationFrame((() => {
        setTimeout(xx, 0)
      }))
    }

    function Zx(xx) {
      return performance.getEntriesByName(xx, "mark").map((xx => xx.startTime))
    }

    function jx(xx) {
      return function(xx) {
        if (xx.length <= 70) return xx;
        const Ex = Math.floor(33.5);
        return `${xx.slice(0,Ex)}...${xx.slice(xx.length-(67-Ex))}`
      }(xx.replace(/^https?:\/\//, ""))
    }

    function Yx(xx) {
      return {
        source: (0, cx.v)(xx.sourceURL, 1 / 0),
        invoker: (0, cx.l)(xx.invoker, xx.invokerType, 1 / 0)
      }
    }

    function Sx(xx) {
      const {
        source: Ex,
        invoker: Hx
      } = Yx(xx), Kx = [xx.invokerType || "-"];
      Hx !== Ex && Kx.push(jx(Hx)), Kx.push(`src ${""===Ex?"-":jx(Ex)}`), xx.sourceCharPosition >= 0 && Kx.push(`@${xx.sourceCharPosition}`);
      const rx = (0, cx.j)(xx.sourceFunctionName).slice(0, 70);
      return "" !== rx && Kx.push(`fn ${rx}`), Kx.join(" ")
    }

    function dx(xx) {
      const {
        source: Ex,
        invoker: Hx
      } = Yx(xx);
      return [xx.invokerType, Hx, Ex, xx.sourceFunctionName, xx.sourceCharPosition].join("\n")
    }

    function Gx(xx, Ex) {
      const Hx = Ex.startTime + Ex.duration;
      return Hx > xx.joinMs && Hx <= xx.untilMs && (null === xx.endedAtMs || Ex.startTime <= xx.endedAtMs)
    }
    class ux {
      constructor(xx) {
        var Ex, Hx;
        this.deps = xx, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const xx = this.window;
          if (null === xx) return;
          xx.endedAtMs = performance.now();
          const Ex = () => {
            this.window === xx && this.close()
          };
          xx.timer = setTimeout(Ex, 15e3), this.afterNextFrame(Ex)
        }, this.marks = null !== (Ex = xx.marks) && void 0 !== Ex ? Ex : Zx, this.afterNextFrame = null !== (Hx = xx.afterNextFrame) && void 0 !== Hx ? Hx : Px
      }
      onEntry(xx) {
        const Ex = xx.startTime + xx.duration,
          Hx = this.window,
          Kx = this.cutWindow,
          rx = this.loggedWindow;
        if (null !== Kx && Gx(Kx, xx) ? this.addToWindow(Kx, xx) : null !== Hx && Gx(Hx, xx) ? this.addToWindow(Hx, xx) : null !== rx && Gx(rx, xx) && rx.lateFrames < 3 && (rx.lateFrames++, this.logLateFrame(rx, xx)), Math.max(xx.blockingDuration, (0, cx.r)(xx)) < 1e3) return;
        const vx = this.marks(px.g)[0];
        void 0 === vx || Ex <= vx || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(xx)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(xx) {
        var Ex;
        const Hx = null !== (Ex = this.marks(px.g).at(-1)) && void 0 !== Ex ? Ex : xx;
        if (Hx === this.lastOpenedJoinMs) return;
        const Kx = this.window;
        this.open(Hx, xx, !1), null !== Kx && (clearTimeout(Kx.timer), Kx.untilMs = Hx, this.cutWindow = Kx, this.deps.drain(), this.cutWindow = null, this.logWindow(Kx, "cut by join"))
      }
      playable(xx) {
        const Ex = this.window;
        if (null === Ex || null !== Ex.firstView || null !== Ex.endedAtMs) return;
        const Hx = this.marks(px.c).at(-1);
        this.setFirstView(Ex, void 0 !== Hx && Hx > Ex.joinMs ? {
          atMs: Hx,
          anchor: "mark"
        } : {
          atMs: xx,
          anchor: "playable event"
        }, xx)
      }
      lateStart(xx) {
        const Ex = this.marks(px.g).at(-1);
        if (void 0 === Ex || Ex === this.lastOpenedJoinMs || xx - Ex >= hx) return;
        const Hx = this.open(Ex, xx, !0),
          Kx = this.marks(px.c).at(-1);
        void 0 !== Kx && Kx > Ex && this.setFirstView(Hx, {
          atMs: Kx,
          anchor: "mark"
        }, xx)
      }
      hide() {
        const xx = this.window;
        null === xx || xx.hiddenLogged || (xx.hiddenLogged = !0, this.deps.drain(), this.logWindow(xx, "so far, tab hidden"))
      }
      open(xx, Ex, Hx) {
        this.lastOpenedJoinMs = xx;
        const Kx = {
          joinMs: xx,
          lateStart: Hx,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, xx + hx - Ex)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Kx, Kx
      }
      setFirstView(xx, Ex, Hx) {
        xx.firstView = Ex, clearTimeout(xx.timer);
        const Kx = Math.min(Ex.atMs + 2e4, xx.joinMs + hx);
        xx.timer = setTimeout(this.timedOut, Math.max(0, Kx - Hx))
      }
      addToWindow(xx, Ex) {
        xx.frames++, xx.durationMs += Ex.duration, xx.blockingMs += Ex.blockingDuration, xx.scriptMs += (0, cx.r)(Ex);
        for (const Hx of Ex.scripts) {
          const Ex = dx(Hx),
            Kx = xx.keys.get(Ex);
          void 0 !== Kx ? (Kx.ms += Hx.duration, Kx.count++) : xx.keys.size < 64 ? xx.keys.set(Ex, {
            ms: Hx.duration,
            count: 1,
            names: Sx(Hx)
          }) : xx.otherMs += Hx.duration
        }
      }
      close() {
        this.deps.drain();
        const xx = this.window;
        null !== xx && (this.window = null, clearTimeout(xx.timer), this.logWindow(xx, null), this.loggedWindow = xx)
      }
      logLateFrame(xx, Ex) {
        this.deps.log(`join late frame (window from ${Math.round(xx.joinMs)} ms): ${Math.round(Ex.duration)} ms at ${Math.round(Ex.startTime)} ms, blocking ${Math.round(Ex.blockingDuration)}, script ${Math.round((0,cx.r)(Ex))}`);
        const Hx = [...Ex.scripts].sort(((xx, Ex) => Ex.duration - xx.duration))[0];
        void 0 !== Hx && this.deps.log(`join late s1 ${Math.round(Hx.duration)} ms ${Sx(Hx)}`)
      }
      logWindow(xx, Ex) {
        var Hx;
        const Kx = null !== (Hx = xx.endedAtMs) && void 0 !== Hx ? Hx : performance.now(),
          rx = [null === xx.firstView ? "no first view yet" : `first view +${((xx.firstView.atMs-xx.joinMs)/1e3).toFixed(1)} s (${xx.firstView.anchor})`, `window ${((Kx-xx.joinMs)/1e3).toFixed(1)} s`, `${xx.frames} frames ${Math.round(xx.durationMs)} ms, blocking ${Math.round(xx.blockingMs)}, script ${Math.round(xx.scriptMs)}`, `keys ${xx.keys.size} (other ${Math.round(xx.otherMs)} ms)`];
        null !== Ex && rx.push(Ex), this.deps.log(`join loafs${xx.lateStart?" (late start)":""}: ${rx.join(", ")}`);
        [...xx.keys.values()].sort(((xx, Ex) => Ex.ms - xx.ms)).slice(0, 5).forEach(((xx, Ex) => {
          this.deps.log(`join s${Ex+1} ${Math.round(xx.ms)} ms x${xx.count} ${xx.names}`)
        }))
      }
      logLongFrame(xx) {
        const Ex = xx.startTime + xx.duration,
          Hx = xx.renderStart > 0 ? Ex - xx.renderStart : 0,
          Kx = xx.styleAndLayoutStart > 0 ? Ex - xx.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(xx.duration)} ms at ${Math.round(xx.startTime)} ms: blocking ${Math.round(xx.blockingDuration)}, script ${Math.round((0,cx.r)(xx))}, render ${Math.round(Hx)}, style/layout ${Math.round(Kx)}, ${xx.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...xx.scripts].sort(((xx, Ex) => Ex.duration - xx.duration)).slice(0, 3).forEach(((xx, Ex) => {
          this.deps.log(`loaf s${Ex+1} ${Math.round(xx.duration)} ms forced ${Math.round(xx.forcedStyleAndLayoutDuration)} ${Sx(xx)}`)
        }))
      }
    }
    var ax = Hx(1612);
    class Rx {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = xx => {
          var Ex;
          const Hx = xx;
          this.add(Hx.startTime, Hx.duration, Hx.blockingDuration, (0, cx.r)(Hx)), null === (Ex = this.listener) || void 0 === Ex || Ex.call(this, Hx)
        }, this.onLongTask = xx => {
          this.add(xx.startTime, xx.duration, 0, 0)
        }, this.loafObserver = (0, ax.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, ax.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(xx) {
        this.listener = xx
      }
      drain() {
        var xx;
        null === (xx = this.loafObserver) || void 0 === xx || xx.takeRecords().forEach(this.onLongFrame)
      }
      add(xx, Ex, Hx, Kx) {
        this.entries.set([xx, Ex, Hx, Kx], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(xx, Ex) {
        if (null === this.kind) return "long tasks n/a";
        let Hx = 0,
          Kx = 0,
          rx = 0,
          vx = 0;
        for (let ox = 0; ox < this.size; ox++) {
          const Bx = 4 * ox,
            fx = this.entries[Bx] + this.entries[Bx + 1];
          fx > xx && fx <= Ex + 2 && (Hx++, Kx += this.entries[Bx + 1], rx += this.entries[Bx + 2], vx += this.entries[Bx + 3])
        }
        const Bx = "loaf" === this.kind && Hx > 0 ? ` (blocking ${rx.toFixed(0)}, script ${vx.toFixed(0)})` : "";
        return `${Hx} ${this.kind} ${Kx.toFixed(0)} ms${Bx}`
      }
    }
    var tx = Hx(37288);
    const Ax = 1e4;

    function bx(xx) {
      return Math.round(xx).toString()
    }

    function Qx(xx, Ex) {
      return xx < 0 ? "not yet" : xx < Ex ? "before the join" : `+${((xx-Ex)/1e3).toFixed(1)} s`
    }
    let nx = !1,
      wx = null;

    function Dx(xx, Ex, Hx) {
      (0, fx.m)("frame", function(xx, Ex, Hx, Kx, rx) {
        const vx = Hx.textureMs - Ex.textureMs,
          Bx = Hx.rasterMs - Ex.rasterMs,
          ox = Hx.encodeMs - Ex.encodeMs,
          fx = Hx.modelMs - Ex.modelMs,
          cx = Hx.pageDraws - Ex.pageDraws,
          Tx = Hx.modelPageDraws - Ex.modelPageDraws;
        return `icons ${xx} (${Qx(rx,Kx)}): page ${cx+Tx} drawn (models ${Tx}), ${bx(vx+Bx+ox+fx)} ms main thread (textures ${bx(vx)}, raster ${bx(Bx)}, encode ${bx(ox)}, models ${bx(fx)}), longest piece ${bx(Hx.maxMs)} ms; worker ${Hx.workerDraws-Ex.workerDraws} drawn, asked ${Qx(Hx.workerAskedMs,Kx)}, started ${Qx(Hx.workerStartedMs,Kx)}`
      }(xx, Ex, (0, tx.d)(), Hx, performance.now()))
    }
    var Fx = Hx(11524),
      Xx = Hx(37297);
    const qx = 250,
      gx = 40,
      Vx = 240,
      Ix = "ChatInput";
    let lx = !1;

    function yx(xx) {
      let Ex = 0;
      return Hx => {
        Ex >= xx || (Ex++, (0, fx.m)("frame", `${Hx}${Ex===xx?" (last of these lines)":""}`))
      }
    }

    function Ux() {
      if (lx) return;
      lx = !0;
      const xx = yx(gx),
        Ex = yx(gx),
        Hx = yx(Vx);
      let Kx = 0,
        rx = !1,
        Bx = 0,
        ox = 0,
        fx = 0,
        cx = 0,
        Tx = null;

      function px() {
        null !== Tx && (clearTimeout(Tx), Tx = null), 0 !== fx && (Hx(`chat keys ${fx} in ${(0,vx.c)(performance.now()-cx)} ms from ${(0,vx.c)(cx)} ms`), fx = 0, ox++)
      }

      function hx() {
        let Ex = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Kx = performance.now(), rx = !1, Bx = 0, ox = 0, xx(`chat ${Ex?"already open":"opened"} at ${(0,vx.c)(Kx)} ms`)
      }(0, Xx.j)((() => {
        (0, Xx.e)() ? hx(): function() {
          px();
          const xx = performance.now();
          Ex(`chat closed (${rx?"sent":"not sent"}) at ${(0,vx.c)(xx)} ms: open ${(0,vx.c)(xx-Kx)} ms, ${Bx} keys in ${ox} batches`)
        }()
      })), (0, Xx.m)((() => {
        (0, Xx.e)() && (rx = !0)
      })), document.addEventListener("input", (xx => {
        (0, Xx.e)() && xx.target instanceof HTMLElement && xx.target.classList.contains(Ix) && (Bx++, 0 === fx && (cx = performance.now(), Tx = setTimeout(px, qx)), fx++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Xx.e)() && hx(!0)
    }
    var kx = Hx(37299);

    function Mx(xx, Ex) {
      return Ex < 0 || xx < Ex ? xx : xx - Ex
    }
    class Jx {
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
        }, this.lastMs = 0, this.hidden = new kx.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(xx) {
        this.source = xx
      }
      start(xx) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = xx
      }
      take(xx) {
        var Ex;
        const Hx = [];
        if (!0 === (null === (Ex = this.source) || void 0 === Ex ? void 0 : Ex.call(this, this.now)) && (Kx = this.now, rx = this.before, Kx.chunksReceived !== rx.chunksReceived || Kx.chunksCancelled !== rx.chunksCancelled || Kx.chunksStored !== rx.chunksStored || Kx.jobsSent !== rx.jobsSent || Kx.jobsDone !== rx.jobsDone || Kx.jobsInFlight !== rx.jobsInFlight || Kx.workersLive !== rx.workersLive || Kx.workersRetired !== rx.workersRetired)) {
          Hx.push(function(xx, Ex) {
            const Hx = [`chunks +${Mx(xx.chunksReceived,Ex.chunksReceived)} got`, `+${Mx(xx.chunksCancelled,Ex.chunksCancelled)} cancelled`];
            xx.chunksStored >= 0 && Hx.push(`${xx.chunksStored} stored`);
            const Kx = `jobs +${Mx(xx.jobsSent,Ex.jobsSent)} sent, +${Mx(xx.jobsDone,Ex.jobsDone)} done, ${xx.jobsInFlight} in flight`;
            return `${Hx.join(", ")}; ${Kx}; workers ${xx.workersLive} live, ${xx.workersRetired} retired`
          }(this.now, this.before));
          const xx = this.before;
          this.before = this.now, this.now = xx
        }
        var Kx, rx;
        const vx = this.hidden.totals(xx),
          Bx = vx.changes - this.hiddenBefore.changes,
          ox = vx.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Bx > 0 || ox > 0) && (Hx.push((0, kx.h)({
            changes: Bx,
            hiddenMs: ox
          })), this.hiddenBefore = vx), 0 === Hx.length) return null;
        const fx = `load ${Math.round((xx-this.lastMs)/1e3)}s: ${Hx.join("; ")}`;
        return this.lastMs = xx, fx
      }
    }
    class ex {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(xx, Ex, Hx) {
        this.count++, "paced" === xx ? this.paced++ : "skipped" === xx && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Ex, this.longestAhead = Hx)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const xx = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${xx} other, longest ${this.longest} in ${(0,vx.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const mx = 2e4,
      Lx = 5e3,
      Ox = 6e4,
      Wx = 250,
      ix = 10,
      zx = 6e4,
      Nx = 8192;

    function Cx(xx) {
      return xx.mainMs = 0, xx.renderMs = 0, xx.ticks = 0, xx.tickMs = 0, xx.rafs = 0, xx.pendingBefore = -1, xx.pendingMax = -1, xx.pendingAfter = -1, xx
    }

    function sx() {
      return Cx({})
    }
    class xE {
      constructor() {
        this.intervals = new Float64Array(Nx), this.totals = sx(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new ex, this.shown = 0, this.dropped = 0
      }
      reset() {
        Cx(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function EE() {
      const xx = ox.d.get("openEverythingMenuName");
      return [null === xx ? null : Bx.l[xx].toLowerCase(), ox.d.get("openInGameMenuName")].filter((xx => null !== xx)).join("+") || "none"
    }
    class HE {
      constructor() {
        this.longTasks = new Rx, this.loafScripts = function(xx, Ex) {
          const Hx = new ux({
            openMenus: Ex,
            log: xx => {
              (0, fx.m)("frame", xx)
            },
            drain: () => {
              xx.drain()
            }
          });
          return "loaf" !== xx.kind || (xx.listen((xx => {
            Hx.onEntry(xx)
          })), Tx.l.subscribe("gameJoined", (() => {
            Hx.joined(performance.now())
          })), Tx.l.subscribe("gamePlayable", (() => {
            Hx.playable(performance.now())
          })), (0, fx.A)((() => {
            Hx.hide()
          })), Hx.lateStart(performance.now())), Hx
        }(this.longTasks, EE), this.summary = new xE, this.current = sx(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = ix, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Jx, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (xx, Ex, Hx, rx, vx, Bx) => {
          this.ahead = xx.headerWord(Kx.I.Pacing) & Kx.fb.AheadMask, this.frame(Ex, Hx, rx, vx, xx.headerWord(Kx.I.RenderUs) / 1e3, xx.headerWord(Kx.I.TicksRun), Bx, xx.headerWord(Kx.I.RenderPending))
        }, this.wasmPeekPaced = xx => {
          const Ex = performance.now();
          this.frame(Ex, Ex, "paced", xx, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (xx, Ex, Hx) => {
          this.frame(xx, Ex, "drawn", Hx, Ex - xx, 0, 0, -1)
        }, this.jsTick = xx => {
          this.current.mainMs += xx, this.current.ticks++, this.current.tickMs += xx
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const xx = performance.now();
          let Ex = 0;
          for (const Hx of this.waiting) {
            if (Hx.dueMs > xx) {
              this.waiting[Ex++] = Hx;
              continue
            }
            const Kx = [`long frame ${(0,vx.c)(Hx.intervalMs)} ms ending at ${(0,vx.c)(Hx.endMs)} ms: main ${(0,vx.c)(Hx.mainMs)} (render ${(0,vx.c)(Hx.renderMs)}, ${Hx.ticks} ticks ${(0,vx.c)(Hx.tickMs)}), outside ${(0,vx.c)(Hx.intervalMs-Hx.mainMs)}`, `${Hx.rafs} rafs`];
            Hx.pendingBefore >= 0 && Kx.push(`pending ${Hx.pendingBefore} -> ${Hx.pendingAfter} (max ${Hx.pendingMax})`), Kx.push(this.longTasks.describe(Hx.endMs - Hx.intervalMs, Hx.endMs)), (0, fx.m)("frame", Kx.join("; "))
          }
          this.waiting.length = Ex, Ex > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - xx))
        }, this.flush = () => {
          this.flushTimer = null;
          const xx = performance.now(),
            Ex = Math.round((xx - this.lastFlushMs) / 1e3);
          this.lastFlushMs = xx, this.scheduleFlush();
          if (this.logSummary(Ex) || this.inGameSinceFlush) {
            const Ex = this.loadLine.take(xx);
            null !== Ex && (0, fx.m)("frame", Ex)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(xx, Ex) {
        var Hx;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, fx.m)("frame", `start: ${xx} client, ${Ex}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Hx=this.longTasks.kind)&&void 0!==Hx?Hx:"n/a"}; a summary each ${mx/1e3} s in game (${Lx/1e3} s for the first ${Ox/1e3} s), outliers over ${Wx} ms`)
      }
      setLoadCounts(xx) {
        this.loadLine.setSource(xx)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const xx = performance.now() - this.startedMs < Ox;
        this.flushTimer = setTimeout(this.flush, xx ? Lx : mx)
      }
      frame(xx, Ex, Hx, Kx, vx, Bx, ox, fx) {
        if (!Kx) return this.restart(), void(this.lastPending = fx);
        const cx = this.current;
        (0, rx.c)(Hx) ? (this.lastDrawnStartMs >= 0 && (cx.pendingAfter = this.lastPending, this.closeInterval(xx - this.lastDrawnStartMs, xx)), this.lastDrawnStartMs = xx, Cx(cx).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Hx, Ex - this.lastDrawnStartMs, this.ahead), cx.mainMs += Ex - xx, cx.renderMs += vx, cx.ticks += Bx, cx.tickMs += ox, cx.pendingMax = Math.max(cx.pendingMax, fx), this.lastPending = fx, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, fx)
      }
      closeInterval(xx, Ex) {
        const Hx = this.summary,
          Kx = this.current;
        Hx.frames < Nx && (Hx.intervals[Hx.frames] = xx), Hx.frames++, Hx.maxMs = Math.max(Hx.maxMs, xx);
        const rx = Hx.totals;
        rx.mainMs += Kx.mainMs, rx.renderMs += Kx.renderMs, rx.ticks += Kx.ticks, rx.tickMs += Kx.tickMs, rx.rafs += Kx.rafs, xx > 50 && Hx.slow++, xx > Wx && this.outlier(xx, Ex)
      }
      outlier(xx, Ex) {
        const Hx = Math.floor((Ex - this.lastRefillMs) / zx);
        Hx > 0 && (this.tokens = Math.min(ix, this.tokens + Hx), this.lastRefillMs += Hx * zx), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Ex,
          intervalMs: xx,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(xx) {
        const Ex = this.summary,
          Hx = Ex.totals;
        if (0 === Ex.frames) return Ex.undrawn.count > 0 && (0, fx.m)("frame", `${xx}s: no frames drawn, ${Ex.undrawn.describe()}; pending max ${Hx.pendingMax}`), Ex.undrawn.count > 0;
        const Kx = Ex.intervals.subarray(0, Math.min(Ex.frames, Nx)).sort(),
          rx = [`${Ex.frames} frames, median ${(0,vx.c)((0,vx.f)(Kx,.5))} p95 ${(0,vx.c)((0,vx.f)(Kx,.95))} max ${(0,vx.c)(Ex.maxMs)} ms, ${Ex.slow} over 50, ${Ex.shown+Ex.dropped} over ${Wx}`, `${Hx.rafs} rafs, ${Ex.undrawn.describe()}`, `main ${(0,vx.c)(Hx.mainMs)} ms (render ${(0,vx.c)(Hx.renderMs)}, ${Hx.ticks} ticks ${(0,vx.c)(Hx.tickMs)})`];
        return Hx.pendingMax >= 0 && rx.push(`pending max ${Hx.pendingMax}`), this.ahead >= 0 && rx.push(`${this.ahead} frames ahead`), rx.push(`outliers ${Ex.shown} logged, ${Ex.dropped} dropped`), this.loafScripts.dropped > 0 && rx.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, fx.m)("frame", `${xx}s: ${rx.join("; ")}`), !0
      }
    }
    let KE = null;

    function rE(xx, Ex) {
      return KE ??= new HE, nx || (nx = !0, Tx.l.subscribe("gameJoined", (() => {
        null !== wx && (clearTimeout(wx), wx = null)
      })), Tx.l.subscribe("gamePlayable", (() => {
        const xx = (0, tx.e)();
        null !== xx ? (Dx("at playable", xx.atJoin, xx.joinedMs), wx = setTimeout((() => {
          wx = null, Dx(Ax / 1e3 + " s after playable", xx.atJoin, xx.joinedMs)
        }), Ax)) : (0, fx.m)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Fx.u)(), Ux(), KE.start(xx, Ex), KE
    }
  },
  11524: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      h: () => hx,
      l: () => Px,
      o: () => Zx,
      s: () => px,
      u: () => Tx
    });
    var Kx = Hx(30),
      rx = Hx(11533),
      vx = Hx(2888);
    const Bx = 40;
    let ox = !1,
      fx = 0;

    function cx() {
      let xx = 0;
      return Ex => {
        xx >= Bx || (xx++, (0, vx.m)("frame", `${Ex} at ${(0,rx.c)(performance.now())} ms${xx===Bx?" (last of these lines)":""}`))
      }
    }

    function Tx() {
      if (fx = 0, ox) return;
      ox = !0;
      const xx = cx();
      Kx.l.subscribe("cameraZoomSet", (Ex => {
        0 === fx && Ex > 0 ? xx(`zoom left first person (to ${Ex.toFixed(1)})`) : fx > 0 && 0 === Ex && xx("zoom back to first person"), fx = Ex
      }));
      const Ex = cx(),
        Hx = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [rx, vx] of Object.entries(Hx)) Kx.l.subscribe(rx, (() => {
        Ex(`emote wheel asked for (${vx})`)
      }))
    }

    function px(xx, Ex, Hx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `${xx} prewarm ${Ex} after ${Math.round(Hx)} ms, at ${(0,rx.c)(performance.now())} ms`)
    }

    function hx(xx, Ex, Hx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel drawn closed (opacity ${Hx}) ${xx} after ${Math.round(Ex)} ms, at ${(0,rx.c)(performance.now())} ms`)
    }

    function Px(xx, Ex, Hx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm ${xx} ${Ex} after ${Math.round(Hx)} ms, at ${(0,rx.c)(performance.now())} ms`)
    }

    function Zx(xx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm off (${xx}), at ${(0,rx.c)(performance.now())} ms`)
    }

    function jx() {
      (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,rx.c)(performance.now())} ms`)
    }
  },
  37299: (xx, Ex, Hx) => {
    function Kx(xx) {
      return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
    }
    Hx.d(Ex, {
      e: () => rx,
      h: () => Kx
    });
    class rx {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(xx) {
        this.changes++, document.hidden ? this.hiddenSinceMs = xx : this.hiddenSinceMs >= 0 && (this.hiddenMs += xx - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(xx) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? xx - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37288: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Zx,
      e: () => Px,
      g: () => Tx,
      h: () => px,
      i: () => fx,
      j: () => cx,
      m: () => ox
    });
    var Kx = Hx(2888),
      rx = Hx(30);
    const vx = {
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

    function Bx() {
      return (0, Kx.q)("frame")
    }

    function ox(xx, Ex) {
      if (!Bx()) return Ex();
      const Hx = performance.now();
      try {
        return Ex()
      } finally {
        const Ex = performance.now() - Hx;
        vx[xx] += Ex, vx.maxMs = Math.max(vx.maxMs, Ex)
      }
    }

    function fx(xx) {
      Bx() && (xx ? vx.modelPageDraws++ : vx.pageDraws++)
    }

    function cx() {
      Bx() && vx.workerDraws++
    }

    function Tx() {
      Bx() && vx.workerAskedMs < 0 && (vx.workerAskedMs = performance.now())
    }

    function px() {
      Bx() && vx.workerStartedMs < 0 && (vx.workerStartedMs = performance.now())
    }
    let hx = null;

    function Px() {
      return hx
    }

    function Zx() {
      return {
        ...vx
      }
    }
    rx.l.subscribe("gameJoined", (() => {
      Bx() && (vx.maxMs = 0, hx = {
        atJoin: Zx(),
        joinedMs: performance.now()
      })
    }))
  },
  37281: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      g: () => Kx
    });
    const Kx = "bloxd-wasm-joined",
      rx = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);