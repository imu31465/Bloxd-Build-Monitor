export const id = 44;
export const ids = [44];
export const modules = {
  36609: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return 0 === bb.length ? 0 : bb[Math.min(bb.length - 1, Math.floor(Lb * bb.length))]
    }

    function Vb(bb) {
      return bb.toFixed(1)
    }
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Yb
    })
  },
  36607: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      FIRST_SUMMARIES_FOR_MS: () => hb,
      FIRST_SUMMARY_MS: () => Bb,
      FrameDebugLog: () => Ub,
      OUTLIER_BURST: () => Cb,
      OUTLIER_MS: () => tb,
      OUTLIER_REFILL_MS: () => qb,
      SUMMARY_MS: () => Ob,
      startFrameDebug: () => nb
    });
    var Yb = Qb(6817),
      Vb = Qb(6811),
      Hb = Qb(36609),
      Sb = Qb(430),
      rb = Qb(23),
      fb = Qb(4419),
      mb = Qb(1611),
      Ab = Qb(30),
      Fb = Qb(36612);
    const wb = 9e4;

    function Xb(bb) {
      requestAnimationFrame((() => {
        setTimeout(bb, 0)
      }))
    }

    function Gb(bb) {
      return performance.getEntriesByName(bb, "mark").map((bb => bb.startTime))
    }

    function Tb(bb) {
      return function(bb) {
        if (bb.length <= 70) return bb;
        const Lb = Math.floor(33.5);
        return `${bb.slice(0,Lb)}...${bb.slice(bb.length-(67-Lb))}`
      }(bb.replace(/^https?:\/\//, ""))
    }

    function kb(bb) {
      return {
        source: (0, mb.q)(bb.sourceURL, 1 / 0),
        invoker: (0, mb.j)(bb.invoker, bb.invokerType, 1 / 0)
      }
    }

    function ib(bb) {
      const {
        source: Lb,
        invoker: Qb
      } = kb(bb), Yb = [bb.invokerType || "-"];
      Qb !== Lb && Yb.push(Tb(Qb)), Yb.push(`src ${""===Lb?"-":Tb(Lb)}`), bb.sourceCharPosition >= 0 && Yb.push(`@${bb.sourceCharPosition}`);
      const Vb = (0, mb.i)(bb.sourceFunctionName).slice(0, 70);
      return "" !== Vb && Yb.push(`fn ${Vb}`), Yb.join(" ")
    }

    function ab(bb) {
      const {
        source: Lb,
        invoker: Qb
      } = kb(bb);
      return [bb.invokerType, Qb, Lb, bb.sourceFunctionName, bb.sourceCharPosition].join("\n")
    }

    function lb(bb, Lb) {
      const Qb = Lb.startTime + Lb.duration;
      return Qb > bb.joinMs && Qb <= bb.untilMs && (null === bb.endedAtMs || Lb.startTime <= bb.endedAtMs)
    }
    class Nb {
      constructor(bb) {
        var Lb, Qb;
        this.deps = bb, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const bb = this.window;
          if (null === bb) return;
          bb.endedAtMs = performance.now();
          const Lb = () => {
            this.window === bb && this.close()
          };
          bb.timer = setTimeout(Lb, 15e3), this.afterNextFrame(Lb)
        }, this.marks = null !== (Lb = bb.marks) && void 0 !== Lb ? Lb : Gb, this.afterNextFrame = null !== (Qb = bb.afterNextFrame) && void 0 !== Qb ? Qb : Xb
      }
      onEntry(bb) {
        const Lb = bb.startTime + bb.duration,
          Qb = this.window,
          Yb = this.cutWindow,
          Vb = this.loggedWindow;
        if (null !== Yb && lb(Yb, bb) ? this.addToWindow(Yb, bb) : null !== Qb && lb(Qb, bb) ? this.addToWindow(Qb, bb) : null !== Vb && lb(Vb, bb) && Vb.lateFrames < 3 && (Vb.lateFrames++, this.logLateFrame(Vb, bb)), Math.max(bb.blockingDuration, (0, mb.n)(bb)) < 1e3) return;
        const Hb = this.marks(Fb.h)[0];
        void 0 === Hb || Lb <= Hb || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(bb)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(bb) {
        var Lb;
        const Qb = null !== (Lb = this.marks(Fb.h).at(-1)) && void 0 !== Lb ? Lb : bb;
        if (Qb === this.lastOpenedJoinMs) return;
        const Yb = this.window;
        this.open(Qb, bb, !1), null !== Yb && (clearTimeout(Yb.timer), Yb.untilMs = Qb, this.cutWindow = Yb, this.deps.drain(), this.cutWindow = null, this.logWindow(Yb, "cut by join"))
      }
      playable(bb) {
        const Lb = this.window;
        if (null === Lb || null !== Lb.firstView || null !== Lb.endedAtMs) return;
        const Qb = this.marks(Fb.d).at(-1);
        this.setFirstView(Lb, void 0 !== Qb && Qb > Lb.joinMs ? {
          atMs: Qb,
          anchor: "mark"
        } : {
          atMs: bb,
          anchor: "playable event"
        }, bb)
      }
      lateStart(bb) {
        const Lb = this.marks(Fb.h).at(-1);
        if (void 0 === Lb || Lb === this.lastOpenedJoinMs || bb - Lb >= wb) return;
        const Qb = this.open(Lb, bb, !0),
          Yb = this.marks(Fb.d).at(-1);
        void 0 !== Yb && Yb > Lb && this.setFirstView(Qb, {
          atMs: Yb,
          anchor: "mark"
        }, bb)
      }
      hide() {
        const bb = this.window;
        null === bb || bb.hiddenLogged || (bb.hiddenLogged = !0, this.deps.drain(), this.logWindow(bb, "so far, tab hidden"))
      }
      open(bb, Lb, Qb) {
        this.lastOpenedJoinMs = bb;
        const Yb = {
          joinMs: bb,
          lateStart: Qb,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, bb + wb - Lb)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Yb, Yb
      }
      setFirstView(bb, Lb, Qb) {
        bb.firstView = Lb, clearTimeout(bb.timer);
        const Yb = Math.min(Lb.atMs + 2e4, bb.joinMs + wb);
        bb.timer = setTimeout(this.timedOut, Math.max(0, Yb - Qb))
      }
      addToWindow(bb, Lb) {
        bb.frames++, bb.durationMs += Lb.duration, bb.blockingMs += Lb.blockingDuration, bb.scriptMs += (0, mb.n)(Lb);
        for (const Qb of Lb.scripts) {
          const Lb = ab(Qb),
            Yb = bb.keys.get(Lb);
          void 0 !== Yb ? (Yb.ms += Qb.duration, Yb.count++) : bb.keys.size < 64 ? bb.keys.set(Lb, {
            ms: Qb.duration,
            count: 1,
            names: ib(Qb)
          }) : bb.otherMs += Qb.duration
        }
      }
      close() {
        this.deps.drain();
        const bb = this.window;
        null !== bb && (this.window = null, clearTimeout(bb.timer), this.logWindow(bb, null), this.loggedWindow = bb)
      }
      logLateFrame(bb, Lb) {
        this.deps.log(`join late frame (window from ${Math.round(bb.joinMs)} ms): ${Math.round(Lb.duration)} ms at ${Math.round(Lb.startTime)} ms, blocking ${Math.round(Lb.blockingDuration)}, script ${Math.round((0,mb.n)(Lb))}`);
        const Qb = [...Lb.scripts].sort(((bb, Lb) => Lb.duration - bb.duration))[0];
        void 0 !== Qb && this.deps.log(`join late s1 ${Math.round(Qb.duration)} ms ${ib(Qb)}`)
      }
      logWindow(bb, Lb) {
        var Qb;
        const Yb = null !== (Qb = bb.endedAtMs) && void 0 !== Qb ? Qb : performance.now(),
          Vb = [null === bb.firstView ? "no first view yet" : `first view +${((bb.firstView.atMs-bb.joinMs)/1e3).toFixed(1)} s (${bb.firstView.anchor})`, `window ${((Yb-bb.joinMs)/1e3).toFixed(1)} s`, `${bb.frames} frames ${Math.round(bb.durationMs)} ms, blocking ${Math.round(bb.blockingMs)}, script ${Math.round(bb.scriptMs)}`, `keys ${bb.keys.size} (other ${Math.round(bb.otherMs)} ms)`];
        null !== Lb && Vb.push(Lb), this.deps.log(`join loafs${bb.lateStart?" (late start)":""}: ${Vb.join(", ")}`);
        [...bb.keys.values()].sort(((bb, Lb) => Lb.ms - bb.ms)).slice(0, 5).forEach(((bb, Lb) => {
          this.deps.log(`join s${Lb+1} ${Math.round(bb.ms)} ms x${bb.count} ${bb.names}`)
        }))
      }
      logLongFrame(bb) {
        const Lb = bb.startTime + bb.duration,
          Qb = bb.renderStart > 0 ? Lb - bb.renderStart : 0,
          Yb = bb.styleAndLayoutStart > 0 ? Lb - bb.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(bb.duration)} ms at ${Math.round(bb.startTime)} ms: blocking ${Math.round(bb.blockingDuration)}, script ${Math.round((0,mb.n)(bb))}, render ${Math.round(Qb)}, style/layout ${Math.round(Yb)}, ${bb.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...bb.scripts].sort(((bb, Lb) => Lb.duration - bb.duration)).slice(0, 3).forEach(((bb, Lb) => {
          this.deps.log(`loaf s${Lb+1} ${Math.round(bb.duration)} ms forced ${Math.round(bb.forcedStyleAndLayoutDuration)} ${ib(bb)}`)
        }))
      }
    }
    var sb = Qb(1652);
    class xb {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = bb => {
          var Lb;
          const Qb = bb;
          this.add(Qb.startTime, Qb.duration, Qb.blockingDuration, (0, mb.n)(Qb)), null === (Lb = this.listener) || void 0 === Lb || Lb.call(this, Qb)
        }, this.onLongTask = bb => {
          this.add(bb.startTime, bb.duration, 0, 0)
        }, this.loafObserver = (0, sb.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, sb.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(bb) {
        this.listener = bb
      }
      drain() {
        var bb;
        null === (bb = this.loafObserver) || void 0 === bb || bb.takeRecords().forEach(this.onLongFrame)
      }
      add(bb, Lb, Qb, Yb) {
        this.entries.set([bb, Lb, Qb, Yb], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(bb, Lb) {
        if (null === this.kind) return "long tasks n/a";
        let Qb = 0,
          Yb = 0,
          Vb = 0,
          Hb = 0;
        for (let rb = 0; rb < this.size; rb++) {
          const Sb = 4 * rb,
            fb = this.entries[Sb] + this.entries[Sb + 1];
          fb > bb && fb <= Lb + 2 && (Qb++, Yb += this.entries[Sb + 1], Vb += this.entries[Sb + 2], Hb += this.entries[Sb + 3])
        }
        const Sb = "loaf" === this.kind && Qb > 0 ? ` (blocking ${Vb.toFixed(0)}, script ${Hb.toFixed(0)})` : "";
        return `${Qb} ${this.kind} ${Yb.toFixed(0)} ms${Sb}`
      }
    }
    var zb = Qb(36620);
    const Pb = 1e4;

    function gb(bb) {
      return Math.round(bb).toString()
    }

    function Jb(bb, Lb) {
      return bb < 0 ? "not yet" : bb < Lb ? "before the join" : `+${((bb-Lb)/1e3).toFixed(1)} s`
    }
    let eb = !1,
      Kb = null;

    function pb(bb, Lb, Qb) {
      (0, fb.j)("frame", function(bb, Lb, Qb, Yb, Vb) {
        const Hb = Qb.textureMs - Lb.textureMs,
          Sb = Qb.rasterMs - Lb.rasterMs,
          rb = Qb.encodeMs - Lb.encodeMs,
          fb = Qb.modelMs - Lb.modelMs,
          mb = Qb.pageDraws - Lb.pageDraws,
          Ab = Qb.modelPageDraws - Lb.modelPageDraws;
        return `icons ${bb} (${Jb(Vb,Yb)}): page ${mb+Ab} drawn (models ${Ab}), ${gb(Hb+Sb+rb+fb)} ms main thread (textures ${gb(Hb)}, raster ${gb(Sb)}, encode ${gb(rb)}, models ${gb(fb)}), longest piece ${gb(Qb.maxMs)} ms; worker ${Qb.workerDraws-Lb.workerDraws} drawn, asked ${Jb(Qb.workerAskedMs,Yb)}, started ${Jb(Qb.workerStartedMs,Yb)}`
      }(bb, Lb, (0, zb.d)(), Qb, performance.now()))
    }
    var Mb = Qb(36624),
      ob = Qb(36631);

    function jb(bb, Lb) {
      return Lb < 0 || bb < Lb ? bb : bb - Lb
    }
    class Ib {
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
        }, this.lastMs = 0, this.hidden = new ob.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(bb) {
        this.source = bb
      }
      start(bb) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = bb
      }
      take(bb) {
        var Lb;
        const Qb = [];
        if (!0 === (null === (Lb = this.source) || void 0 === Lb ? void 0 : Lb.call(this, this.now)) && (Yb = this.now, Vb = this.before, Yb.chunksReceived !== Vb.chunksReceived || Yb.chunksCancelled !== Vb.chunksCancelled || Yb.chunksStored !== Vb.chunksStored || Yb.jobsSent !== Vb.jobsSent || Yb.jobsDone !== Vb.jobsDone || Yb.jobsInFlight !== Vb.jobsInFlight || Yb.workersLive !== Vb.workersLive || Yb.workersRetired !== Vb.workersRetired)) {
          Qb.push(function(bb, Lb) {
            const Qb = [`chunks +${jb(bb.chunksReceived,Lb.chunksReceived)} got`, `+${jb(bb.chunksCancelled,Lb.chunksCancelled)} cancelled`];
            bb.chunksStored >= 0 && Qb.push(`${bb.chunksStored} stored`);
            const Yb = `jobs +${jb(bb.jobsSent,Lb.jobsSent)} sent, +${jb(bb.jobsDone,Lb.jobsDone)} done, ${bb.jobsInFlight} in flight`;
            return `${Qb.join(", ")}; ${Yb}; workers ${bb.workersLive} live, ${bb.workersRetired} retired`
          }(this.now, this.before));
          const bb = this.before;
          this.before = this.now, this.now = bb
        }
        var Yb, Vb;
        const Hb = this.hidden.totals(bb),
          Sb = Hb.changes - this.hiddenBefore.changes,
          rb = Hb.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Sb > 0 || rb > 0) && (Qb.push((0, ob.f)({
            changes: Sb,
            hiddenMs: rb
          })), this.hiddenBefore = Hb), 0 === Qb.length) return null;
        const fb = `load ${Math.round((bb-this.lastMs)/1e3)}s: ${Qb.join("; ")}`;
        return this.lastMs = bb, fb
      }
    }
    class Eb {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(bb, Lb, Qb) {
        this.count++, "paced" === bb ? this.paced++ : "skipped" === bb && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Lb, this.longestAhead = Qb)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const bb = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${bb} other, longest ${this.longest} in ${(0,Hb.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Ob = 2e4,
      Bb = 5e3,
      hb = 6e4,
      tb = 250,
      Cb = 10,
      qb = 6e4,
      ub = 8192;

    function cb(bb) {
      return bb.mainMs = 0, bb.renderMs = 0, bb.ticks = 0, bb.tickMs = 0, bb.rafs = 0, bb.pendingBefore = -1, bb.pendingMax = -1, bb.pendingAfter = -1, bb
    }

    function yb() {
      return cb({})
    }
    class Wb {
      constructor() {
        this.intervals = new Float64Array(ub), this.totals = yb(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Eb, this.shown = 0, this.dropped = 0
      }
      reset() {
        cb(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Db() {
      const bb = rb.c.get("openEverythingMenuName");
      return [null === bb ? null : Sb.p[bb].toLowerCase(), rb.c.get("openInGameMenuName")].filter((bb => null !== bb)).join("+") || "none"
    }
    class Ub {
      constructor() {
        this.longTasks = new xb, this.loafScripts = function(bb, Lb) {
          const Qb = new Nb({
            openMenus: Lb,
            log: bb => {
              (0, fb.j)("frame", bb)
            },
            drain: () => {
              bb.drain()
            }
          });
          return "loaf" !== bb.kind || (bb.listen((bb => {
            Qb.onEntry(bb)
          })), Ab.i.subscribe("gameJoined", (() => {
            Qb.joined(performance.now())
          })), Ab.i.subscribe("gamePlayable", (() => {
            Qb.playable(performance.now())
          })), (0, fb.z)((() => {
            Qb.hide()
          })), Qb.lateStart(performance.now())), Qb
        }(this.longTasks, Db), this.summary = new Wb, this.current = yb(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Cb, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Ib, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (bb, Lb, Qb, Vb, Hb, Sb) => {
          this.ahead = bb.headerWord(Yb.I.Pacing) & Yb.cb.AheadMask, this.frame(Lb, Qb, Vb, Hb, bb.headerWord(Yb.I.RenderUs) / 1e3, bb.headerWord(Yb.I.TicksRun), Sb, bb.headerWord(Yb.I.RenderPending))
        }, this.wasmPeekPaced = bb => {
          const Lb = performance.now();
          this.frame(Lb, Lb, "paced", bb, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (bb, Lb, Qb) => {
          this.frame(bb, Lb, "drawn", Qb, Lb - bb, 0, 0, -1)
        }, this.jsTick = bb => {
          this.current.mainMs += bb, this.current.ticks++, this.current.tickMs += bb
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const bb = performance.now();
          let Lb = 0;
          for (const Qb of this.waiting) {
            if (Qb.dueMs > bb) {
              this.waiting[Lb++] = Qb;
              continue
            }
            const Yb = [`long frame ${(0,Hb.e)(Qb.intervalMs)} ms ending at ${(0,Hb.e)(Qb.endMs)} ms: main ${(0,Hb.e)(Qb.mainMs)} (render ${(0,Hb.e)(Qb.renderMs)}, ${Qb.ticks} ticks ${(0,Hb.e)(Qb.tickMs)}), outside ${(0,Hb.e)(Qb.intervalMs-Qb.mainMs)}`, `${Qb.rafs} rafs`];
            Qb.pendingBefore >= 0 && Yb.push(`pending ${Qb.pendingBefore} -> ${Qb.pendingAfter} (max ${Qb.pendingMax})`), Yb.push(this.longTasks.describe(Qb.endMs - Qb.intervalMs, Qb.endMs)), (0, fb.j)("frame", Yb.join("; "))
          }
          this.waiting.length = Lb, Lb > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - bb))
        }, this.flush = () => {
          this.flushTimer = null;
          const bb = performance.now(),
            Lb = Math.round((bb - this.lastFlushMs) / 1e3);
          this.lastFlushMs = bb, this.scheduleFlush();
          if (this.logSummary(Lb) || this.inGameSinceFlush) {
            const Lb = this.loadLine.take(bb);
            null !== Lb && (0, fb.j)("frame", Lb)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(bb, Lb) {
        var Qb;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, fb.j)("frame", `start: ${bb} client, ${Lb}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Qb=this.longTasks.kind)&&void 0!==Qb?Qb:"n/a"}; a summary each ${Ob/1e3} s in game (${Bb/1e3} s for the first ${hb/1e3} s), outliers over ${tb} ms`)
      }
      setLoadCounts(bb) {
        this.loadLine.setSource(bb)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const bb = performance.now() - this.startedMs < hb;
        this.flushTimer = setTimeout(this.flush, bb ? Bb : Ob)
      }
      frame(bb, Lb, Qb, Yb, Hb, Sb, rb, fb) {
        if (!Yb) return this.restart(), void(this.lastPending = fb);
        const mb = this.current;
        (0, Vb.e)(Qb) ? (this.lastDrawnStartMs >= 0 && (mb.pendingAfter = this.lastPending, this.closeInterval(bb - this.lastDrawnStartMs, bb)), this.lastDrawnStartMs = bb, cb(mb).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Qb, Lb - this.lastDrawnStartMs, this.ahead), mb.mainMs += Lb - bb, mb.renderMs += Hb, mb.ticks += Sb, mb.tickMs += rb, mb.pendingMax = Math.max(mb.pendingMax, fb), this.lastPending = fb, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, fb)
      }
      closeInterval(bb, Lb) {
        const Qb = this.summary,
          Yb = this.current;
        Qb.frames < ub && (Qb.intervals[Qb.frames] = bb), Qb.frames++, Qb.maxMs = Math.max(Qb.maxMs, bb);
        const Vb = Qb.totals;
        Vb.mainMs += Yb.mainMs, Vb.renderMs += Yb.renderMs, Vb.ticks += Yb.ticks, Vb.tickMs += Yb.tickMs, Vb.rafs += Yb.rafs, bb > 50 && Qb.slow++, bb > tb && this.outlier(bb, Lb)
      }
      outlier(bb, Lb) {
        const Qb = Math.floor((Lb - this.lastRefillMs) / qb);
        Qb > 0 && (this.tokens = Math.min(Cb, this.tokens + Qb), this.lastRefillMs += Qb * qb), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Lb,
          intervalMs: bb,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(bb) {
        const Lb = this.summary,
          Qb = Lb.totals;
        if (0 === Lb.frames) return Lb.undrawn.count > 0 && (0, fb.j)("frame", `${bb}s: no frames drawn, ${Lb.undrawn.describe()}; pending max ${Qb.pendingMax}`), Lb.undrawn.count > 0;
        const Yb = Lb.intervals.subarray(0, Math.min(Lb.frames, ub)).sort(),
          Vb = [`${Lb.frames} frames, median ${(0,Hb.e)((0,Hb.h)(Yb,.5))} p95 ${(0,Hb.e)((0,Hb.h)(Yb,.95))} max ${(0,Hb.e)(Lb.maxMs)} ms, ${Lb.slow} over 50, ${Lb.shown+Lb.dropped} over ${tb}`, `${Qb.rafs} rafs, ${Lb.undrawn.describe()}`, `main ${(0,Hb.e)(Qb.mainMs)} ms (render ${(0,Hb.e)(Qb.renderMs)}, ${Qb.ticks} ticks ${(0,Hb.e)(Qb.tickMs)})`];
        return Qb.pendingMax >= 0 && Vb.push(`pending max ${Qb.pendingMax}`), this.ahead >= 0 && Vb.push(`${this.ahead} frames ahead`), Vb.push(`outliers ${Lb.shown} logged, ${Lb.dropped} dropped`), this.loafScripts.dropped > 0 && Vb.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, fb.j)("frame", `${bb}s: ${Vb.join("; ")}`), !0
      }
    }
    let Zb = null;

    function nb(bb, Lb) {
      return Zb ??= new Ub, eb || (eb = !0, Ab.i.subscribe("gameJoined", (() => {
        null !== Kb && (clearTimeout(Kb), Kb = null)
      })), Ab.i.subscribe("gamePlayable", (() => {
        const bb = (0, zb.g)();
        null !== bb ? (pb("at playable", bb.atJoin, bb.joinedMs), Kb = setTimeout((() => {
          Kb = null, pb(Pb / 1e3 + " s after playable", bb.atJoin, bb.joinedMs)
        }), Pb)) : (0, fb.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Mb.d)(), Zb.start(bb, Lb), Zb
    }
  },
  36624: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb,
      d: () => Ab
    });
    var Yb = Qb(30),
      Vb = Qb(36609),
      Hb = Qb(4419);
    const Sb = 40;
    let rb = !1,
      fb = 0;

    function mb() {
      let bb = 0;
      return Lb => {
        bb >= Sb || (bb++, (0, Hb.j)("frame", `${Lb} at ${(0,Vb.e)(performance.now())} ms${bb===Sb?" (last of these lines)":""}`))
      }
    }

    function Ab() {
      if (fb = 0, rb) return;
      rb = !0;
      const bb = mb();
      Yb.i.subscribe("cameraZoomSet", (Lb => {
        0 === fb && Lb > 0 ? bb(`zoom left first person (to ${Lb.toFixed(1)})`) : fb > 0 && 0 === Lb && bb("zoom back to first person"), fb = Lb
      }));
      const Lb = mb(),
        Qb = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Vb, Hb] of Object.entries(Qb)) Yb.i.subscribe(Vb, (() => {
        Lb(`emote wheel asked for (${Hb})`)
      }))
    }

    function Fb(bb, Lb) {
      (0, Hb.p)("frame") && (0, Hb.j)("frame", `emote wheel prewarm ${bb} after ${Math.round(Lb)} ms, at ${(0,Vb.e)(performance.now())} ms`)
    }
  },
  36631: (bb, Lb, Qb) => {
    function Yb(bb) {
      return `hidden ${bb.changes} changes, ${Math.round(bb.hiddenMs)} ms`
    }
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Yb
    });
    class Vb {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(bb) {
        this.changes++, document.hidden ? this.hiddenSinceMs = bb : this.hiddenSinceMs >= 0 && (this.hiddenMs += bb - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(bb) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? bb - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36620: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      g: () => Xb,
      j: () => Ab,
      k: () => Fb,
      m: () => fb,
      p: () => mb,
      s: () => rb
    });
    var Yb = Qb(4419),
      Vb = Qb(30);
    const Hb = {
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

    function Sb() {
      return (0, Yb.p)("frame")
    }

    function rb(bb, Lb) {
      if (!Sb()) return Lb();
      const Qb = performance.now();
      try {
        return Lb()
      } finally {
        const Lb = performance.now() - Qb;
        Hb[bb] += Lb, Hb.maxMs = Math.max(Hb.maxMs, Lb)
      }
    }

    function fb(bb) {
      Sb() && (bb ? Hb.modelPageDraws++ : Hb.pageDraws++)
    }

    function mb() {
      Sb() && Hb.workerDraws++
    }

    function Ab() {
      Sb() && Hb.workerAskedMs < 0 && (Hb.workerAskedMs = performance.now())
    }

    function Fb() {
      Sb() && Hb.workerStartedMs < 0 && (Hb.workerStartedMs = performance.now())
    }
    let wb = null;

    function Xb() {
      return wb
    }

    function Gb() {
      return {
        ...Hb
      }
    }
    Vb.i.subscribe("gameJoined", (() => {
      Sb() && (Hb.maxMs = 0, wb = {
        atJoin: Gb(),
        joinedMs: performance.now()
      })
    }))
  },
  36612: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Yb
    });
    const Yb = "bloxd-wasm-joined",
      Vb = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);