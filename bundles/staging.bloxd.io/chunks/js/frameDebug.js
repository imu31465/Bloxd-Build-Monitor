export const id = 41;
export const ids = [41];
export const modules = {
  35814: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Hx * xx.length))]
    }

    function Kx(xx) {
      return xx.toFixed(1)
    }
    Ox.d(Hx, {
      e: () => Kx,
      h: () => rx
    })
  },
  35811: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      FIRST_SUMMARIES_FOR_MS: () => ex,
      FIRST_SUMMARY_MS: () => lx,
      FrameDebugLog: () => Bx,
      OUTLIER_BURST: () => Ex,
      OUTLIER_MS: () => px,
      OUTLIER_REFILL_MS: () => Rx,
      SUMMARY_MS: () => nx,
      startFrameDebug: () => gx
    });
    var rx = Ox(5964),
      Kx = Ox(5948),
      hx = Ox(35814),
      cx = Ox(390),
      Jx = Ox(17),
      tx = Ox(4160),
      Sx = Ox(1540),
      Dx = Ox(21),
      ox = Ox(35817);
    const ix = 9e4;

    function Xx(xx) {
      requestAnimationFrame((() => {
        setTimeout(xx, 0)
      }))
    }

    function Ix(xx) {
      return performance.getEntriesByName(xx, "mark").map((xx => xx.startTime))
    }

    function jx(xx) {
      return function(xx) {
        if (xx.length <= 70) return xx;
        const Hx = Math.floor(33.5);
        return `${xx.slice(0,Hx)}...${xx.slice(xx.length-(67-Hx))}`
      }(xx.replace(/^https?:\/\//, ""))
    }

    function Nx(xx) {
      return {
        source: (0, Sx.u)(xx.sourceURL, 1 / 0),
        invoker: (0, Sx.l)(xx.invoker, xx.invokerType, 1 / 0)
      }
    }

    function Ax(xx) {
      const {
        source: Hx,
        invoker: Ox
      } = Nx(xx), rx = [xx.invokerType || "-"];
      Ox !== Hx && rx.push(jx(Ox)), rx.push(`src ${""===Hx?"-":jx(Hx)}`), xx.sourceCharPosition >= 0 && rx.push(`@${xx.sourceCharPosition}`);
      const Kx = (0, Sx.j)(xx.sourceFunctionName).slice(0, 70);
      return "" !== Kx && rx.push(`fn ${Kx}`), rx.join(" ")
    }

    function fx(xx) {
      const {
        source: Hx,
        invoker: Ox
      } = Nx(xx);
      return [xx.invokerType, Ox, Hx, xx.sourceFunctionName, xx.sourceCharPosition].join("\n")
    }

    function Tx(xx, Hx) {
      const Ox = Hx.startTime + Hx.duration;
      return Ox > xx.joinMs && Ox <= xx.untilMs && (null === xx.endedAtMs || Hx.startTime <= xx.endedAtMs)
    }
    class ax {
      constructor(xx) {
        var Hx, Ox;
        this.deps = xx, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const xx = this.window;
          if (null === xx) return;
          xx.endedAtMs = performance.now();
          const Hx = () => {
            this.window === xx && this.close()
          };
          xx.timer = setTimeout(Hx, 15e3), this.afterNextFrame(Hx)
        }, this.marks = null !== (Hx = xx.marks) && void 0 !== Hx ? Hx : Ix, this.afterNextFrame = null !== (Ox = xx.afterNextFrame) && void 0 !== Ox ? Ox : Xx
      }
      onEntry(xx) {
        const Hx = xx.startTime + xx.duration,
          Ox = this.window,
          rx = this.cutWindow,
          Kx = this.loggedWindow;
        if (null !== rx && Tx(rx, xx) ? this.addToWindow(rx, xx) : null !== Ox && Tx(Ox, xx) ? this.addToWindow(Ox, xx) : null !== Kx && Tx(Kx, xx) && Kx.lateFrames < 3 && (Kx.lateFrames++, this.logLateFrame(Kx, xx)), Math.max(xx.blockingDuration, (0, Sx.q)(xx)) < 1e3) return;
        const hx = this.marks(ox.i)[0];
        void 0 === hx || Hx <= hx || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(xx)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(xx) {
        var Hx;
        const Ox = null !== (Hx = this.marks(ox.i).at(-1)) && void 0 !== Hx ? Hx : xx;
        if (Ox === this.lastOpenedJoinMs) return;
        const rx = this.window;
        this.open(Ox, xx, !1), null !== rx && (clearTimeout(rx.timer), rx.untilMs = Ox, this.cutWindow = rx, this.deps.drain(), this.cutWindow = null, this.logWindow(rx, "cut by join"))
      }
      playable(xx) {
        const Hx = this.window;
        if (null === Hx || null !== Hx.firstView || null !== Hx.endedAtMs) return;
        const Ox = this.marks(ox.e).at(-1);
        this.setFirstView(Hx, void 0 !== Ox && Ox > Hx.joinMs ? {
          atMs: Ox,
          anchor: "mark"
        } : {
          atMs: xx,
          anchor: "playable event"
        }, xx)
      }
      lateStart(xx) {
        const Hx = this.marks(ox.i).at(-1);
        if (void 0 === Hx || Hx === this.lastOpenedJoinMs || xx - Hx >= ix) return;
        const Ox = this.open(Hx, xx, !0),
          rx = this.marks(ox.e).at(-1);
        void 0 !== rx && rx > Hx && this.setFirstView(Ox, {
          atMs: rx,
          anchor: "mark"
        }, xx)
      }
      hide() {
        const xx = this.window;
        null === xx || xx.hiddenLogged || (xx.hiddenLogged = !0, this.deps.drain(), this.logWindow(xx, "so far, tab hidden"))
      }
      open(xx, Hx, Ox) {
        this.lastOpenedJoinMs = xx;
        const rx = {
          joinMs: xx,
          lateStart: Ox,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, xx + ix - Hx)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = rx, rx
      }
      setFirstView(xx, Hx, Ox) {
        xx.firstView = Hx, clearTimeout(xx.timer);
        const rx = Math.min(Hx.atMs + 2e4, xx.joinMs + ix);
        xx.timer = setTimeout(this.timedOut, Math.max(0, rx - Ox))
      }
      addToWindow(xx, Hx) {
        xx.frames++, xx.durationMs += Hx.duration, xx.blockingMs += Hx.blockingDuration, xx.scriptMs += (0, Sx.q)(Hx);
        for (const Ox of Hx.scripts) {
          const Hx = fx(Ox),
            rx = xx.keys.get(Hx);
          void 0 !== rx ? (rx.ms += Ox.duration, rx.count++) : xx.keys.size < 64 ? xx.keys.set(Hx, {
            ms: Ox.duration,
            count: 1,
            names: Ax(Ox)
          }) : xx.otherMs += Ox.duration
        }
      }
      close() {
        this.deps.drain();
        const xx = this.window;
        null !== xx && (this.window = null, clearTimeout(xx.timer), this.logWindow(xx, null), this.loggedWindow = xx)
      }
      logLateFrame(xx, Hx) {
        this.deps.log(`join late frame (window from ${Math.round(xx.joinMs)} ms): ${Math.round(Hx.duration)} ms at ${Math.round(Hx.startTime)} ms, blocking ${Math.round(Hx.blockingDuration)}, script ${Math.round((0,Sx.q)(Hx))}`);
        const Ox = [...Hx.scripts].sort(((xx, Hx) => Hx.duration - xx.duration))[0];
        void 0 !== Ox && this.deps.log(`join late s1 ${Math.round(Ox.duration)} ms ${Ax(Ox)}`)
      }
      logWindow(xx, Hx) {
        var Ox;
        const rx = null !== (Ox = xx.endedAtMs) && void 0 !== Ox ? Ox : performance.now(),
          Kx = [null === xx.firstView ? "no first view yet" : `first view +${((xx.firstView.atMs-xx.joinMs)/1e3).toFixed(1)} s (${xx.firstView.anchor})`, `window ${((rx-xx.joinMs)/1e3).toFixed(1)} s`, `${xx.frames} frames ${Math.round(xx.durationMs)} ms, blocking ${Math.round(xx.blockingMs)}, script ${Math.round(xx.scriptMs)}`, `keys ${xx.keys.size} (other ${Math.round(xx.otherMs)} ms)`];
        null !== Hx && Kx.push(Hx), this.deps.log(`join loafs${xx.lateStart?" (late start)":""}: ${Kx.join(", ")}`);
        [...xx.keys.values()].sort(((xx, Hx) => Hx.ms - xx.ms)).slice(0, 5).forEach(((xx, Hx) => {
          this.deps.log(`join s${Hx+1} ${Math.round(xx.ms)} ms x${xx.count} ${xx.names}`)
        }))
      }
      logLongFrame(xx) {
        const Hx = xx.startTime + xx.duration,
          Ox = xx.renderStart > 0 ? Hx - xx.renderStart : 0,
          rx = xx.styleAndLayoutStart > 0 ? Hx - xx.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(xx.duration)} ms at ${Math.round(xx.startTime)} ms: blocking ${Math.round(xx.blockingDuration)}, script ${Math.round((0,Sx.q)(xx))}, render ${Math.round(Ox)}, style/layout ${Math.round(rx)}, ${xx.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...xx.scripts].sort(((xx, Hx) => Hx.duration - xx.duration)).slice(0, 3).forEach(((xx, Hx) => {
          this.deps.log(`loaf s${Hx+1} ${Math.round(xx.duration)} ms forced ${Math.round(xx.forcedStyleAndLayoutDuration)} ${Ax(xx)}`)
        }))
      }
    }
    var Px = Ox(1574);
    class zx {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = xx => {
          var Hx;
          const Ox = xx;
          this.add(Ox.startTime, Ox.duration, Ox.blockingDuration, (0, Sx.q)(Ox)), null === (Hx = this.listener) || void 0 === Hx || Hx.call(this, Ox)
        }, this.onLongTask = xx => {
          this.add(xx.startTime, xx.duration, 0, 0)
        }, this.loafObserver = (0, Px.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Px.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(xx) {
        this.listener = xx
      }
      drain() {
        var xx;
        null === (xx = this.loafObserver) || void 0 === xx || xx.takeRecords().forEach(this.onLongFrame)
      }
      add(xx, Hx, Ox, rx) {
        this.entries.set([xx, Hx, Ox, rx], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(xx, Hx) {
        if (null === this.kind) return "long tasks n/a";
        let Ox = 0,
          rx = 0,
          Kx = 0,
          hx = 0;
        for (let Jx = 0; Jx < this.size; Jx++) {
          const cx = 4 * Jx,
            tx = this.entries[cx] + this.entries[cx + 1];
          tx > xx && tx <= Hx + 2 && (Ox++, rx += this.entries[cx + 1], Kx += this.entries[cx + 2], hx += this.entries[cx + 3])
        }
        const cx = "loaf" === this.kind && Ox > 0 ? ` (blocking ${Kx.toFixed(0)}, script ${hx.toFixed(0)})` : "";
        return `${Ox} ${this.kind} ${rx.toFixed(0)} ms${cx}`
      }
    }
    var Wx = Ox(35819);
    const Yx = 1e4;

    function Fx(xx) {
      return Math.round(xx).toString()
    }

    function ux(xx, Hx) {
      return xx < 0 ? "not yet" : xx < Hx ? "before the join" : `+${((xx-Hx)/1e3).toFixed(1)} s`
    }
    let dx = !1,
      Gx = null;

    function bx(xx, Hx, Ox) {
      (0, tx.j)("frame", function(xx, Hx, Ox, rx, Kx) {
        const hx = Ox.textureMs - Hx.textureMs,
          cx = Ox.rasterMs - Hx.rasterMs,
          Jx = Ox.encodeMs - Hx.encodeMs,
          tx = Ox.modelMs - Hx.modelMs,
          Sx = Ox.pageDraws - Hx.pageDraws,
          Dx = Ox.modelPageDraws - Hx.modelPageDraws;
        return `icons ${xx} (${ux(Kx,rx)}): page ${Sx+Dx} drawn (models ${Dx}), ${Fx(hx+cx+Jx+tx)} ms main thread (textures ${Fx(hx)}, raster ${Fx(cx)}, encode ${Fx(Jx)}, models ${Fx(tx)}), longest piece ${Fx(Ox.maxMs)} ms; worker ${Ox.workerDraws-Hx.workerDraws} drawn, asked ${ux(Ox.workerAskedMs,rx)}, started ${ux(Ox.workerStartedMs,rx)}`
      }(xx, Hx, (0, Wx.d)(), Ox, performance.now()))
    }
    var Mx = Ox(35826);

    function Qx(xx, Hx) {
      return Hx < 0 || xx < Hx ? xx : xx - Hx
    }
    class mx {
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
        }, this.lastMs = 0, this.hidden = new Mx.e, this.hiddenBefore = {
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
        var Hx;
        const Ox = [];
        if (!0 === (null === (Hx = this.source) || void 0 === Hx ? void 0 : Hx.call(this, this.now)) && (rx = this.now, Kx = this.before, rx.chunksReceived !== Kx.chunksReceived || rx.chunksCancelled !== Kx.chunksCancelled || rx.chunksStored !== Kx.chunksStored || rx.jobsSent !== Kx.jobsSent || rx.jobsDone !== Kx.jobsDone || rx.jobsInFlight !== Kx.jobsInFlight || rx.workersLive !== Kx.workersLive || rx.workersRetired !== Kx.workersRetired)) {
          Ox.push(function(xx, Hx) {
            const Ox = [`chunks +${Qx(xx.chunksReceived,Hx.chunksReceived)} got`, `+${Qx(xx.chunksCancelled,Hx.chunksCancelled)} cancelled`];
            xx.chunksStored >= 0 && Ox.push(`${xx.chunksStored} stored`);
            const rx = `jobs +${Qx(xx.jobsSent,Hx.jobsSent)} sent, +${Qx(xx.jobsDone,Hx.jobsDone)} done, ${xx.jobsInFlight} in flight`;
            return `${Ox.join(", ")}; ${rx}; workers ${xx.workersLive} live, ${xx.workersRetired} retired`
          }(this.now, this.before));
          const xx = this.before;
          this.before = this.now, this.now = xx
        }
        var rx, Kx;
        const hx = this.hidden.totals(xx),
          cx = hx.changes - this.hiddenBefore.changes,
          Jx = hx.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((cx > 0 || Jx > 0) && (Ox.push((0, Mx.h)({
            changes: cx,
            hiddenMs: Jx
          })), this.hiddenBefore = hx), 0 === Ox.length) return null;
        const tx = `load ${Math.round((xx-this.lastMs)/1e3)}s: ${Ox.join("; ")}`;
        return this.lastMs = xx, tx
      }
    }
    class sx {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(xx, Hx, Ox) {
        this.count++, "paced" === xx ? this.paced++ : "skipped" === xx && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Hx, this.longestAhead = Ox)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const xx = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${xx} other, longest ${this.longest} in ${(0,hx.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const nx = 2e4,
      lx = 5e3,
      ex = 6e4,
      px = 250,
      Ex = 10,
      Rx = 6e4,
      Ux = 8192;

    function qx(xx) {
      return xx.mainMs = 0, xx.renderMs = 0, xx.ticks = 0, xx.tickMs = 0, xx.rafs = 0, xx.pendingBefore = -1, xx.pendingMax = -1, xx.pendingAfter = -1, xx
    }

    function Lx() {
      return qx({})
    }
    class Vx {
      constructor() {
        this.intervals = new Float64Array(Ux), this.totals = Lx(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new sx, this.shown = 0, this.dropped = 0
      }
      reset() {
        qx(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function wx() {
      const xx = Jx.b.get("openEverythingMenuName");
      return [null === xx ? null : cx.m[xx].toLowerCase(), Jx.b.get("openInGameMenuName")].filter((xx => null !== xx)).join("+") || "none"
    }
    class Bx {
      constructor() {
        this.longTasks = new zx, this.loafScripts = function(xx, Hx) {
          const Ox = new ax({
            openMenus: Hx,
            log: xx => {
              (0, tx.j)("frame", xx)
            },
            drain: () => {
              xx.drain()
            }
          });
          return "loaf" !== xx.kind || (xx.listen((xx => {
            Ox.onEntry(xx)
          })), Dx.j.subscribe("gameJoined", (() => {
            Ox.joined(performance.now())
          })), Dx.j.subscribe("gamePlayable", (() => {
            Ox.playable(performance.now())
          })), (0, tx.y)((() => {
            Ox.hide()
          })), Ox.lateStart(performance.now())), Ox
        }(this.longTasks, wx), this.summary = new Vx, this.current = Lx(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Ex, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new mx, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (xx, Hx, Ox, Kx, hx, cx) => {
          this.ahead = xx.headerWord(rx.F.Pacing) & rx.W.AheadMask, this.frame(Hx, Ox, Kx, hx, xx.headerWord(rx.F.RenderUs) / 1e3, xx.headerWord(rx.F.TicksRun), cx, xx.headerWord(rx.F.RenderPending))
        }, this.wasmPeekPaced = xx => {
          const Hx = performance.now();
          this.frame(Hx, Hx, "paced", xx, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (xx, Hx, Ox) => {
          this.frame(xx, Hx, "drawn", Ox, Hx - xx, 0, 0, -1)
        }, this.jsTick = xx => {
          this.current.mainMs += xx, this.current.ticks++, this.current.tickMs += xx
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const xx = performance.now();
          let Hx = 0;
          for (const Ox of this.waiting) {
            if (Ox.dueMs > xx) {
              this.waiting[Hx++] = Ox;
              continue
            }
            const rx = [`long frame ${(0,hx.e)(Ox.intervalMs)} ms ending at ${(0,hx.e)(Ox.endMs)} ms: main ${(0,hx.e)(Ox.mainMs)} (render ${(0,hx.e)(Ox.renderMs)}, ${Ox.ticks} ticks ${(0,hx.e)(Ox.tickMs)}), outside ${(0,hx.e)(Ox.intervalMs-Ox.mainMs)}`, `${Ox.rafs} rafs`];
            Ox.pendingBefore >= 0 && rx.push(`pending ${Ox.pendingBefore} -> ${Ox.pendingAfter} (max ${Ox.pendingMax})`), rx.push(this.longTasks.describe(Ox.endMs - Ox.intervalMs, Ox.endMs)), (0, tx.j)("frame", rx.join("; "))
          }
          this.waiting.length = Hx, Hx > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - xx))
        }, this.flush = () => {
          this.flushTimer = null;
          const xx = performance.now(),
            Hx = Math.round((xx - this.lastFlushMs) / 1e3);
          this.lastFlushMs = xx, this.scheduleFlush();
          if (this.logSummary(Hx) || this.inGameSinceFlush) {
            const Hx = this.loadLine.take(xx);
            null !== Hx && (0, tx.j)("frame", Hx)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(xx, Hx) {
        var Ox;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, tx.j)("frame", `start: ${xx} client, ${Hx}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Ox=this.longTasks.kind)&&void 0!==Ox?Ox:"n/a"}; a summary each ${nx/1e3} s in game (${lx/1e3} s for the first ${ex/1e3} s), outliers over ${px} ms`)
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
        const xx = performance.now() - this.startedMs < ex;
        this.flushTimer = setTimeout(this.flush, xx ? lx : nx)
      }
      frame(xx, Hx, Ox, rx, hx, cx, Jx, tx) {
        if (!rx) return this.restart(), void(this.lastPending = tx);
        const Sx = this.current;
        (0, Kx.c)(Ox) ? (this.lastDrawnStartMs >= 0 && (Sx.pendingAfter = this.lastPending, this.closeInterval(xx - this.lastDrawnStartMs, xx)), this.lastDrawnStartMs = xx, qx(Sx).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Ox, Hx - this.lastDrawnStartMs, this.ahead), Sx.mainMs += Hx - xx, Sx.renderMs += hx, Sx.ticks += cx, Sx.tickMs += Jx, Sx.pendingMax = Math.max(Sx.pendingMax, tx), this.lastPending = tx, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, tx)
      }
      closeInterval(xx, Hx) {
        const Ox = this.summary,
          rx = this.current;
        Ox.frames < Ux && (Ox.intervals[Ox.frames] = xx), Ox.frames++, Ox.maxMs = Math.max(Ox.maxMs, xx);
        const Kx = Ox.totals;
        Kx.mainMs += rx.mainMs, Kx.renderMs += rx.renderMs, Kx.ticks += rx.ticks, Kx.tickMs += rx.tickMs, Kx.rafs += rx.rafs, xx > 50 && Ox.slow++, xx > px && this.outlier(xx, Hx)
      }
      outlier(xx, Hx) {
        const Ox = Math.floor((Hx - this.lastRefillMs) / Rx);
        Ox > 0 && (this.tokens = Math.min(Ex, this.tokens + Ox), this.lastRefillMs += Ox * Rx), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Hx,
          intervalMs: xx,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(xx) {
        const Hx = this.summary,
          Ox = Hx.totals;
        if (0 === Hx.frames) return Hx.undrawn.count > 0 && (0, tx.j)("frame", `${xx}s: no frames drawn, ${Hx.undrawn.describe()}; pending max ${Ox.pendingMax}`), Hx.undrawn.count > 0;
        const rx = Hx.intervals.subarray(0, Math.min(Hx.frames, Ux)).sort(),
          Kx = [`${Hx.frames} frames, median ${(0,hx.e)((0,hx.h)(rx,.5))} p95 ${(0,hx.e)((0,hx.h)(rx,.95))} max ${(0,hx.e)(Hx.maxMs)} ms, ${Hx.slow} over 50, ${Hx.shown+Hx.dropped} over ${px}`, `${Ox.rafs} rafs, ${Hx.undrawn.describe()}`, `main ${(0,hx.e)(Ox.mainMs)} ms (render ${(0,hx.e)(Ox.renderMs)}, ${Ox.ticks} ticks ${(0,hx.e)(Ox.tickMs)})`];
        return Ox.pendingMax >= 0 && Kx.push(`pending max ${Ox.pendingMax}`), this.ahead >= 0 && Kx.push(`${this.ahead} frames ahead`), Kx.push(`outliers ${Hx.shown} logged, ${Hx.dropped} dropped`), this.loafScripts.dropped > 0 && Kx.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, tx.j)("frame", `${xx}s: ${Kx.join("; ")}`), !0
      }
    }
    let Zx = null;

    function gx(xx, Hx) {
      return Zx ??= new Bx, dx || (dx = !0, Dx.j.subscribe("gameJoined", (() => {
        null !== Gx && (clearTimeout(Gx), Gx = null)
      })), Dx.j.subscribe("gamePlayable", (() => {
        const xx = (0, Wx.h)();
        null !== xx ? (bx("at playable", xx.atJoin, xx.joinedMs), Gx = setTimeout((() => {
          Gx = null, bx(Yx / 1e3 + " s after playable", xx.atJoin, xx.joinedMs)
        }), Yx)) : (0, tx.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), Zx.start(xx, Hx), Zx
    }
  },
  35826: (xx, Hx, Ox) => {
    function rx(xx) {
      return `hidden ${xx.changes} changes, ${Math.round(xx.hiddenMs)} ms`
    }
    Ox.d(Hx, {
      e: () => Kx,
      h: () => rx
    });
    class Kx {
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
  35819: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix,
      h: () => Xx,
      k: () => Dx,
      n: () => ox,
      r: () => tx,
      s: () => Sx,
      t: () => Jx
    });
    var rx = Ox(4160),
      Kx = Ox(21);
    const hx = {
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

    function cx() {
      return (0, rx.o)("frame")
    }

    function Jx(xx, Hx) {
      if (!cx()) return Hx();
      const Ox = performance.now();
      try {
        return Hx()
      } finally {
        const Hx = performance.now() - Ox;
        hx[xx] += Hx, hx.maxMs = Math.max(hx.maxMs, Hx)
      }
    }

    function tx(xx) {
      cx() && (xx ? hx.modelPageDraws++ : hx.pageDraws++)
    }

    function Sx() {
      cx() && hx.workerDraws++
    }

    function Dx() {
      cx() && hx.workerAskedMs < 0 && (hx.workerAskedMs = performance.now())
    }

    function ox() {
      cx() && hx.workerStartedMs < 0 && (hx.workerStartedMs = performance.now())
    }
    let ix = null;

    function Xx() {
      return ix
    }

    function Ix() {
      return {
        ...hx
      }
    }
    Kx.j.subscribe("gameJoined", (() => {
      cx() && (hx.maxMs = 0, ix = {
        atJoin: Ix(),
        joinedMs: performance.now()
      })
    }))
  },
  35817: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      i: () => rx
    });
    const rx = "bloxd-wasm-joined",
      Kx = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);