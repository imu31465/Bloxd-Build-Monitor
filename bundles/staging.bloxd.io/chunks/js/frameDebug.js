export const id = 44;
export const ids = [44];
export const modules = {
  36762: (xx, px, gx) => {
    function Zx(xx, px) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(px * xx.length))]
    }

    function Px(xx) {
      return xx.toFixed(1)
    }
    gx.d(px, {
      e: () => Px,
      g: () => Zx
    })
  },
  36758: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      FIRST_SUMMARIES_FOR_MS: () => Wx,
      FIRST_SUMMARY_MS: () => Kx,
      FrameDebugLog: () => rx,
      OUTLIER_BURST: () => Ox,
      OUTLIER_MS: () => tx,
      OUTLIER_REFILL_MS: () => Vx,
      SUMMARY_MS: () => Qx,
      startFrameDebug: () => Ex
    });
    var Zx = gx(6830),
      Px = gx(6816),
      Ux = gx(36762),
      bx = gx(475),
      Fx = gx(24),
      fx = gx(4468),
      zx = gx(1571),
      kx = gx(32),
      sx = gx(36766);
    const ax = 9e4;

    function wx(xx) {
      requestAnimationFrame((() => {
        setTimeout(xx, 0)
      }))
    }

    function Nx(xx) {
      return performance.getEntriesByName(xx, "mark").map((xx => xx.startTime))
    }

    function lx(xx) {
      return function(xx) {
        if (xx.length <= 70) return xx;
        const px = Math.floor(33.5);
        return `${xx.slice(0,px)}...${xx.slice(xx.length-(67-px))}`
      }(xx.replace(/^https?:\/\//, ""))
    }

    function Ix(xx) {
      return {
        source: (0, zx.r)(xx.sourceURL, 1 / 0),
        invoker: (0, zx.j)(xx.invoker, xx.invokerType, 1 / 0)
      }
    }

    function cx(xx) {
      const {
        source: px,
        invoker: gx
      } = Ix(xx), Zx = [xx.invokerType || "-"];
      gx !== px && Zx.push(lx(gx)), Zx.push(`src ${""===px?"-":lx(px)}`), xx.sourceCharPosition >= 0 && Zx.push(`@${xx.sourceCharPosition}`);
      const Px = (0, zx.g)(xx.sourceFunctionName).slice(0, 70);
      return "" !== Px && Zx.push(`fn ${Px}`), Zx.join(" ")
    }

    function vx(xx) {
      const {
        source: px,
        invoker: gx
      } = Ix(xx);
      return [xx.invokerType, gx, px, xx.sourceFunctionName, xx.sourceCharPosition].join("\n")
    }

    function dx(xx, px) {
      const gx = px.startTime + px.duration;
      return gx > xx.joinMs && gx <= xx.untilMs && (null === xx.endedAtMs || px.startTime <= xx.endedAtMs)
    }
    class Yx {
      constructor(xx) {
        var px, gx;
        this.deps = xx, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const xx = this.window;
          if (null === xx) return;
          xx.endedAtMs = performance.now();
          const px = () => {
            this.window === xx && this.close()
          };
          xx.timer = setTimeout(px, 15e3), this.afterNextFrame(px)
        }, this.marks = null !== (px = xx.marks) && void 0 !== px ? px : Nx, this.afterNextFrame = null !== (gx = xx.afterNextFrame) && void 0 !== gx ? gx : wx
      }
      onEntry(xx) {
        const px = xx.startTime + xx.duration,
          gx = this.window,
          Zx = this.cutWindow,
          Px = this.loggedWindow;
        if (null !== Zx && dx(Zx, xx) ? this.addToWindow(Zx, xx) : null !== gx && dx(gx, xx) ? this.addToWindow(gx, xx) : null !== Px && dx(Px, xx) && Px.lateFrames < 3 && (Px.lateFrames++, this.logLateFrame(Px, xx)), Math.max(xx.blockingDuration, (0, zx.q)(xx)) < 1e3) return;
        const Ux = this.marks(sx.g)[0];
        void 0 === Ux || px <= Ux || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(xx)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(xx) {
        var px;
        const gx = null !== (px = this.marks(sx.g).at(-1)) && void 0 !== px ? px : xx;
        if (gx === this.lastOpenedJoinMs) return;
        const Zx = this.window;
        this.open(gx, xx, !1), null !== Zx && (clearTimeout(Zx.timer), Zx.untilMs = gx, this.cutWindow = Zx, this.deps.drain(), this.cutWindow = null, this.logWindow(Zx, "cut by join"))
      }
      playable(xx) {
        const px = this.window;
        if (null === px || null !== px.firstView || null !== px.endedAtMs) return;
        const gx = this.marks(sx.c).at(-1);
        this.setFirstView(px, void 0 !== gx && gx > px.joinMs ? {
          atMs: gx,
          anchor: "mark"
        } : {
          atMs: xx,
          anchor: "playable event"
        }, xx)
      }
      lateStart(xx) {
        const px = this.marks(sx.g).at(-1);
        if (void 0 === px || px === this.lastOpenedJoinMs || xx - px >= ax) return;
        const gx = this.open(px, xx, !0),
          Zx = this.marks(sx.c).at(-1);
        void 0 !== Zx && Zx > px && this.setFirstView(gx, {
          atMs: Zx,
          anchor: "mark"
        }, xx)
      }
      hide() {
        const xx = this.window;
        null === xx || xx.hiddenLogged || (xx.hiddenLogged = !0, this.deps.drain(), this.logWindow(xx, "so far, tab hidden"))
      }
      open(xx, px, gx) {
        this.lastOpenedJoinMs = xx;
        const Zx = {
          joinMs: xx,
          lateStart: gx,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, xx + ax - px)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Zx, Zx
      }
      setFirstView(xx, px, gx) {
        xx.firstView = px, clearTimeout(xx.timer);
        const Zx = Math.min(px.atMs + 2e4, xx.joinMs + ax);
        xx.timer = setTimeout(this.timedOut, Math.max(0, Zx - gx))
      }
      addToWindow(xx, px) {
        xx.frames++, xx.durationMs += px.duration, xx.blockingMs += px.blockingDuration, xx.scriptMs += (0, zx.q)(px);
        for (const gx of px.scripts) {
          const px = vx(gx),
            Zx = xx.keys.get(px);
          void 0 !== Zx ? (Zx.ms += gx.duration, Zx.count++) : xx.keys.size < 64 ? xx.keys.set(px, {
            ms: gx.duration,
            count: 1,
            names: cx(gx)
          }) : xx.otherMs += gx.duration
        }
      }
      close() {
        this.deps.drain();
        const xx = this.window;
        null !== xx && (this.window = null, clearTimeout(xx.timer), this.logWindow(xx, null), this.loggedWindow = xx)
      }
      logLateFrame(xx, px) {
        this.deps.log(`join late frame (window from ${Math.round(xx.joinMs)} ms): ${Math.round(px.duration)} ms at ${Math.round(px.startTime)} ms, blocking ${Math.round(px.blockingDuration)}, script ${Math.round((0,zx.q)(px))}`);
        const gx = [...px.scripts].sort(((xx, px) => px.duration - xx.duration))[0];
        void 0 !== gx && this.deps.log(`join late s1 ${Math.round(gx.duration)} ms ${cx(gx)}`)
      }
      logWindow(xx, px) {
        var gx;
        const Zx = null !== (gx = xx.endedAtMs) && void 0 !== gx ? gx : performance.now(),
          Px = [null === xx.firstView ? "no first view yet" : `first view +${((xx.firstView.atMs-xx.joinMs)/1e3).toFixed(1)} s (${xx.firstView.anchor})`, `window ${((Zx-xx.joinMs)/1e3).toFixed(1)} s`, `${xx.frames} frames ${Math.round(xx.durationMs)} ms, blocking ${Math.round(xx.blockingMs)}, script ${Math.round(xx.scriptMs)}`, `keys ${xx.keys.size} (other ${Math.round(xx.otherMs)} ms)`];
        null !== px && Px.push(px), this.deps.log(`join loafs${xx.lateStart?" (late start)":""}: ${Px.join(", ")}`);
        [...xx.keys.values()].sort(((xx, px) => px.ms - xx.ms)).slice(0, 5).forEach(((xx, px) => {
          this.deps.log(`join s${px+1} ${Math.round(xx.ms)} ms x${xx.count} ${xx.names}`)
        }))
      }
      logLongFrame(xx) {
        const px = xx.startTime + xx.duration,
          gx = xx.renderStart > 0 ? px - xx.renderStart : 0,
          Zx = xx.styleAndLayoutStart > 0 ? px - xx.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(xx.duration)} ms at ${Math.round(xx.startTime)} ms: blocking ${Math.round(xx.blockingDuration)}, script ${Math.round((0,zx.q)(xx))}, render ${Math.round(gx)}, style/layout ${Math.round(Zx)}, ${xx.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...xx.scripts].sort(((xx, px) => px.duration - xx.duration)).slice(0, 3).forEach(((xx, px) => {
          this.deps.log(`loaf s${px+1} ${Math.round(xx.duration)} ms forced ${Math.round(xx.forcedStyleAndLayoutDuration)} ${cx(xx)}`)
        }))
      }
    }
    var qx = gx(1610);
    class hx {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = xx => {
          var px;
          const gx = xx;
          this.add(gx.startTime, gx.duration, gx.blockingDuration, (0, zx.q)(gx)), null === (px = this.listener) || void 0 === px || px.call(this, gx)
        }, this.onLongTask = xx => {
          this.add(xx.startTime, xx.duration, 0, 0)
        }, this.loafObserver = (0, qx.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, qx.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(xx) {
        this.listener = xx
      }
      drain() {
        var xx;
        null === (xx = this.loafObserver) || void 0 === xx || xx.takeRecords().forEach(this.onLongFrame)
      }
      add(xx, px, gx, Zx) {
        this.entries.set([xx, px, gx, Zx], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(xx, px) {
        if (null === this.kind) return "long tasks n/a";
        let gx = 0,
          Zx = 0,
          Px = 0,
          Ux = 0;
        for (let Fx = 0; Fx < this.size; Fx++) {
          const bx = 4 * Fx,
            fx = this.entries[bx] + this.entries[bx + 1];
          fx > xx && fx <= px + 2 && (gx++, Zx += this.entries[bx + 1], Px += this.entries[bx + 2], Ux += this.entries[bx + 3])
        }
        const bx = "loaf" === this.kind && gx > 0 ? ` (blocking ${Px.toFixed(0)}, script ${Ux.toFixed(0)})` : "";
        return `${gx} ${this.kind} ${Zx.toFixed(0)} ms${bx}`
      }
    }
    var nx = gx(36768);
    const ox = 1e4;

    function Lx(xx) {
      return Math.round(xx).toString()
    }

    function Tx(xx, px) {
      return xx < 0 ? "not yet" : xx < px ? "before the join" : `+${((xx-px)/1e3).toFixed(1)} s`
    }
    let Cx = !1,
      Hx = null;

    function Bx(xx, px, gx) {
      (0, fx.i)("frame", function(xx, px, gx, Zx, Px) {
        const Ux = gx.textureMs - px.textureMs,
          bx = gx.rasterMs - px.rasterMs,
          Fx = gx.encodeMs - px.encodeMs,
          fx = gx.modelMs - px.modelMs,
          zx = gx.pageDraws - px.pageDraws,
          kx = gx.modelPageDraws - px.modelPageDraws;
        return `icons ${xx} (${Tx(Px,Zx)}): page ${zx+kx} drawn (models ${kx}), ${Lx(Ux+bx+Fx+fx)} ms main thread (textures ${Lx(Ux)}, raster ${Lx(bx)}, encode ${Lx(Fx)}, models ${Lx(fx)}), longest piece ${Lx(gx.maxMs)} ms; worker ${gx.workerDraws-px.workerDraws} drawn, asked ${Tx(gx.workerAskedMs,Zx)}, started ${Tx(gx.workerStartedMs,Zx)}`
      }(xx, px, (0, nx.d)(), gx, performance.now()))
    }
    var ex = gx(36772),
      Xx = gx(36781);

    function yx(xx, px) {
      return px < 0 || xx < px ? xx : xx - px
    }
    class Dx {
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
        }, this.lastMs = 0, this.hidden = new Xx.c, this.hiddenBefore = {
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
        var px;
        const gx = [];
        if (!0 === (null === (px = this.source) || void 0 === px ? void 0 : px.call(this, this.now)) && (Zx = this.now, Px = this.before, Zx.chunksReceived !== Px.chunksReceived || Zx.chunksCancelled !== Px.chunksCancelled || Zx.chunksStored !== Px.chunksStored || Zx.jobsSent !== Px.jobsSent || Zx.jobsDone !== Px.jobsDone || Zx.jobsInFlight !== Px.jobsInFlight || Zx.workersLive !== Px.workersLive || Zx.workersRetired !== Px.workersRetired)) {
          gx.push(function(xx, px) {
            const gx = [`chunks +${yx(xx.chunksReceived,px.chunksReceived)} got`, `+${yx(xx.chunksCancelled,px.chunksCancelled)} cancelled`];
            xx.chunksStored >= 0 && gx.push(`${xx.chunksStored} stored`);
            const Zx = `jobs +${yx(xx.jobsSent,px.jobsSent)} sent, +${yx(xx.jobsDone,px.jobsDone)} done, ${xx.jobsInFlight} in flight`;
            return `${gx.join(", ")}; ${Zx}; workers ${xx.workersLive} live, ${xx.workersRetired} retired`
          }(this.now, this.before));
          const xx = this.before;
          this.before = this.now, this.now = xx
        }
        var Zx, Px;
        const Ux = this.hidden.totals(xx),
          bx = Ux.changes - this.hiddenBefore.changes,
          Fx = Ux.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((bx > 0 || Fx > 0) && (gx.push((0, Xx.g)({
            changes: bx,
            hiddenMs: Fx
          })), this.hiddenBefore = Ux), 0 === gx.length) return null;
        const fx = `load ${Math.round((xx-this.lastMs)/1e3)}s: ${gx.join("; ")}`;
        return this.lastMs = xx, fx
      }
    }
    class Jx {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(xx, px, gx) {
        this.count++, "paced" === xx ? this.paced++ : "skipped" === xx && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = px, this.longestAhead = gx)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const xx = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${xx} other, longest ${this.longest} in ${(0,Ux.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Qx = 2e4,
      Kx = 5e3,
      Wx = 6e4,
      tx = 250,
      Ox = 10,
      Vx = 6e4,
      Mx = 8192;

    function Gx(xx) {
      return xx.mainMs = 0, xx.renderMs = 0, xx.ticks = 0, xx.tickMs = 0, xx.rafs = 0, xx.pendingBefore = -1, xx.pendingMax = -1, xx.pendingAfter = -1, xx
    }

    function Sx() {
      return Gx({})
    }
    class ux {
      constructor() {
        this.intervals = new Float64Array(Mx), this.totals = Sx(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Jx, this.shown = 0, this.dropped = 0
      }
      reset() {
        Gx(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function ix() {
      const xx = Fx.e.get("openEverythingMenuName");
      return [null === xx ? null : bx.k[xx].toLowerCase(), Fx.e.get("openInGameMenuName")].filter((xx => null !== xx)).join("+") || "none"
    }
    class rx {
      constructor() {
        this.longTasks = new hx, this.loafScripts = function(xx, px) {
          const gx = new Yx({
            openMenus: px,
            log: xx => {
              (0, fx.i)("frame", xx)
            },
            drain: () => {
              xx.drain()
            }
          });
          return "loaf" !== xx.kind || (xx.listen((xx => {
            gx.onEntry(xx)
          })), kx.m.subscribe("gameJoined", (() => {
            gx.joined(performance.now())
          })), kx.m.subscribe("gamePlayable", (() => {
            gx.playable(performance.now())
          })), (0, fx.r)((() => {
            gx.hide()
          })), gx.lateStart(performance.now())), gx
        }(this.longTasks, ix), this.summary = new ux, this.current = Sx(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Ox, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Dx, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (xx, px, gx, Px, Ux, bx) => {
          this.ahead = xx.headerWord(Zx.F.Pacing) & Zx.cb.AheadMask, this.frame(px, gx, Px, Ux, xx.headerWord(Zx.F.RenderUs) / 1e3, xx.headerWord(Zx.F.TicksRun), bx, xx.headerWord(Zx.F.RenderPending))
        }, this.wasmPeekPaced = xx => {
          const px = performance.now();
          this.frame(px, px, "paced", xx, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (xx, px, gx) => {
          this.frame(xx, px, "drawn", gx, px - xx, 0, 0, -1)
        }, this.jsTick = xx => {
          this.current.mainMs += xx, this.current.ticks++, this.current.tickMs += xx
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const xx = performance.now();
          let px = 0;
          for (const gx of this.waiting) {
            if (gx.dueMs > xx) {
              this.waiting[px++] = gx;
              continue
            }
            const Zx = [`long frame ${(0,Ux.e)(gx.intervalMs)} ms ending at ${(0,Ux.e)(gx.endMs)} ms: main ${(0,Ux.e)(gx.mainMs)} (render ${(0,Ux.e)(gx.renderMs)}, ${gx.ticks} ticks ${(0,Ux.e)(gx.tickMs)}), outside ${(0,Ux.e)(gx.intervalMs-gx.mainMs)}`, `${gx.rafs} rafs`];
            gx.pendingBefore >= 0 && Zx.push(`pending ${gx.pendingBefore} -> ${gx.pendingAfter} (max ${gx.pendingMax})`), Zx.push(this.longTasks.describe(gx.endMs - gx.intervalMs, gx.endMs)), (0, fx.i)("frame", Zx.join("; "))
          }
          this.waiting.length = px, px > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - xx))
        }, this.flush = () => {
          this.flushTimer = null;
          const xx = performance.now(),
            px = Math.round((xx - this.lastFlushMs) / 1e3);
          this.lastFlushMs = xx, this.scheduleFlush();
          if (this.logSummary(px) || this.inGameSinceFlush) {
            const px = this.loadLine.take(xx);
            null !== px && (0, fx.i)("frame", px)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(xx, px) {
        var gx;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, fx.i)("frame", `start: ${xx} client, ${px}, dpr ${window.devicePixelRatio}, long tasks ${null!==(gx=this.longTasks.kind)&&void 0!==gx?gx:"n/a"}; a summary each ${Qx/1e3} s in game (${Kx/1e3} s for the first ${Wx/1e3} s), outliers over ${tx} ms`)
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
        const xx = performance.now() - this.startedMs < Wx;
        this.flushTimer = setTimeout(this.flush, xx ? Kx : Qx)
      }
      frame(xx, px, gx, Zx, Ux, bx, Fx, fx) {
        if (!Zx) return this.restart(), void(this.lastPending = fx);
        const zx = this.current;
        (0, Px.b)(gx) ? (this.lastDrawnStartMs >= 0 && (zx.pendingAfter = this.lastPending, this.closeInterval(xx - this.lastDrawnStartMs, xx)), this.lastDrawnStartMs = xx, Gx(zx).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(gx, px - this.lastDrawnStartMs, this.ahead), zx.mainMs += px - xx, zx.renderMs += Ux, zx.ticks += bx, zx.tickMs += Fx, zx.pendingMax = Math.max(zx.pendingMax, fx), this.lastPending = fx, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, fx)
      }
      closeInterval(xx, px) {
        const gx = this.summary,
          Zx = this.current;
        gx.frames < Mx && (gx.intervals[gx.frames] = xx), gx.frames++, gx.maxMs = Math.max(gx.maxMs, xx);
        const Px = gx.totals;
        Px.mainMs += Zx.mainMs, Px.renderMs += Zx.renderMs, Px.ticks += Zx.ticks, Px.tickMs += Zx.tickMs, Px.rafs += Zx.rafs, xx > 50 && gx.slow++, xx > tx && this.outlier(xx, px)
      }
      outlier(xx, px) {
        const gx = Math.floor((px - this.lastRefillMs) / Vx);
        gx > 0 && (this.tokens = Math.min(Ox, this.tokens + gx), this.lastRefillMs += gx * Vx), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: px,
          intervalMs: xx,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(xx) {
        const px = this.summary,
          gx = px.totals;
        if (0 === px.frames) return px.undrawn.count > 0 && (0, fx.i)("frame", `${xx}s: no frames drawn, ${px.undrawn.describe()}; pending max ${gx.pendingMax}`), px.undrawn.count > 0;
        const Zx = px.intervals.subarray(0, Math.min(px.frames, Mx)).sort(),
          Px = [`${px.frames} frames, median ${(0,Ux.e)((0,Ux.g)(Zx,.5))} p95 ${(0,Ux.e)((0,Ux.g)(Zx,.95))} max ${(0,Ux.e)(px.maxMs)} ms, ${px.slow} over 50, ${px.shown+px.dropped} over ${tx}`, `${gx.rafs} rafs, ${px.undrawn.describe()}`, `main ${(0,Ux.e)(gx.mainMs)} ms (render ${(0,Ux.e)(gx.renderMs)}, ${gx.ticks} ticks ${(0,Ux.e)(gx.tickMs)})`];
        return gx.pendingMax >= 0 && Px.push(`pending max ${gx.pendingMax}`), this.ahead >= 0 && Px.push(`${this.ahead} frames ahead`), Px.push(`outliers ${px.shown} logged, ${px.dropped} dropped`), this.loafScripts.dropped > 0 && Px.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, fx.i)("frame", `${xx}s: ${Px.join("; ")}`), !0
      }
    }
    let mx = null;

    function Ex(xx, px) {
      return mx ??= new rx, Cx || (Cx = !0, kx.m.subscribe("gameJoined", (() => {
        null !== Hx && (clearTimeout(Hx), Hx = null)
      })), kx.m.subscribe("gamePlayable", (() => {
        const xx = (0, nx.e)();
        null !== xx ? (Bx("at playable", xx.atJoin, xx.joinedMs), Hx = setTimeout((() => {
          Hx = null, Bx(ox / 1e3 + " s after playable", xx.atJoin, xx.joinedMs)
        }), ox)) : (0, fx.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, ex.c)(), mx.start(xx, px), mx
    }
  },
  36772: (xx, px, gx) => {
    gx.d(px, {
      b: () => sx,
      c: () => kx
    });
    var Zx = gx(32),
      Px = gx(36762),
      Ux = gx(4468);
    const bx = 40;
    let Fx = !1,
      fx = 0;

    function zx() {
      let xx = 0;
      return px => {
        xx >= bx || (xx++, (0, Ux.i)("frame", `${px} at ${(0,Px.e)(performance.now())} ms${xx===bx?" (last of these lines)":""}`))
      }
    }

    function kx() {
      if (fx = 0, Fx) return;
      Fx = !0;
      const xx = zx();
      Zx.m.subscribe("cameraZoomSet", (px => {
        0 === fx && px > 0 ? xx(`zoom left first person (to ${px.toFixed(1)})`) : fx > 0 && 0 === px && xx("zoom back to first person"), fx = px
      }));
      const px = zx(),
        gx = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Px, Ux] of Object.entries(gx)) Zx.m.subscribe(Px, (() => {
        px(`emote wheel asked for (${Ux})`)
      }))
    }

    function sx(xx, px) {
      (0, Ux.k)("frame") && (0, Ux.i)("frame", `emote wheel prewarm ${xx} after ${Math.round(px)} ms, at ${(0,Px.e)(performance.now())} ms`)
    }
  },
  36781: (xx, px, gx) => {
    function Zx(xx) {
      return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
    }
    gx.d(px, {
      c: () => Px,
      g: () => Zx
    });
    class Px {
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
  36768: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => wx,
      i: () => kx,
      m: () => sx,
      p: () => fx,
      s: () => zx,
      w: () => Fx
    });
    var Zx = gx(4468),
      Px = gx(32);
    const Ux = {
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

    function bx() {
      return (0, Zx.k)("frame")
    }

    function Fx(xx, px) {
      if (!bx()) return px();
      const gx = performance.now();
      try {
        return px()
      } finally {
        const px = performance.now() - gx;
        Ux[xx] += px, Ux.maxMs = Math.max(Ux.maxMs, px)
      }
    }

    function fx(xx) {
      bx() && (xx ? Ux.modelPageDraws++ : Ux.pageDraws++)
    }

    function zx() {
      bx() && Ux.workerDraws++
    }

    function kx() {
      bx() && Ux.workerAskedMs < 0 && (Ux.workerAskedMs = performance.now())
    }

    function sx() {
      bx() && Ux.workerStartedMs < 0 && (Ux.workerStartedMs = performance.now())
    }
    let ax = null;

    function wx() {
      return ax
    }

    function Nx() {
      return {
        ...Ux
      }
    }
    Px.m.subscribe("gameJoined", (() => {
      bx() && (Ux.maxMs = 0, ax = {
        atJoin: Nx(),
        joinedMs: performance.now()
      })
    }))
  },
  36766: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      g: () => Zx
    });
    const Zx = "bloxd-wasm-joined",
      Px = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);