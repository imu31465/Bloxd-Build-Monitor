export const id = 45;
export const ids = [45];
export const modules = {
  37774: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      g: () => bp,
      i: () => Ip,
      k: () => Dp,
      l: () => lp,
      n: () => Op
    });
    var Zp = gp(2348);
    let Tp = !1;
    const zp = [];

    function Op(pp) {
      if (pp !== Tp) {
        Tp = pp;
        for (const pp of zp) pp()
      }
    }

    function Dp(pp) {
      zp.push(pp)
    }

    function ap() {
      return Tp
    }
    const Bp = [];

    function Ip() {
      for (const pp of Bp) pp()
    }

    function lp(pp) {
      Bp.push(pp)
    }

    function bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Tp || (0, Zp.isTextEntry)(pp)
    }
  },
  11797: (pp, op, gp) => {
    function Zp(pp, op) {
      return 0 === pp.length ? 0 : pp[Math.min(pp.length - 1, Math.floor(op * pp.length))]
    }

    function Tp(pp) {
      return pp.toFixed(1)
    }
    gp.d(op, {
      d: () => Tp,
      e: () => Zp
    })
  },
  37764: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      FIRST_SUMMARIES_FOR_MS: () => tp,
      FIRST_SUMMARY_MS: () => hp,
      FrameDebugLog: () => To,
      OUTLIER_BURST: () => fp,
      OUTLIER_MS: () => ep,
      OUTLIER_REFILL_MS: () => Kp,
      SUMMARY_MS: () => Ep,
      startFrameDebug: () => Oo
    });
    var Zp = gp(7419),
      Tp = gp(7411),
      zp = gp(11797),
      Op = gp(1735),
      Dp = gp(7298),
      ap = gp(1415),
      Bp = gp(1401),
      Ip = gp(1746),
      lp = gp(20),
      bp = gp(37769);
    const jp = 9e4;

    function qp(pp) {
      requestAnimationFrame((() => {
        setTimeout(pp, 0)
      }))
    }

    function Cp(pp) {
      return performance.getEntriesByName(pp, "mark").map((pp => pp.startTime))
    }

    function ip(pp) {
      return function(pp) {
        if (pp.length <= 70) return pp;
        const op = Math.floor(33.5);
        return `${pp.slice(0,op)}...${pp.slice(pp.length-(67-op))}`
      }(pp.replace(/^https?:\/\//, ""))
    }

    function Up(pp) {
      return {
        source: (0, Ip.q)(pp.sourceURL, 1 / 0),
        invoker: (0, Ip.k)(pp.invoker, pp.invokerType, 1 / 0)
      }
    }

    function rp(pp) {
      const {
        source: op,
        invoker: gp
      } = Up(pp), Zp = [pp.invokerType || "-"];
      gp !== op && Zp.push(ip(gp)), Zp.push(`src ${""===op?"-":ip(op)}`), pp.sourceCharPosition >= 0 && Zp.push(`@${pp.sourceCharPosition}`);
      const Tp = (0, Ip.h)(pp.sourceFunctionName).slice(0, 70);
      return "" !== Tp && Zp.push(`fn ${Tp}`), Zp.join(" ")
    }

    function dp(pp) {
      const {
        source: op,
        invoker: gp
      } = Up(pp);
      return [pp.invokerType, gp, op, pp.sourceFunctionName, pp.sourceCharPosition].join("\n")
    }

    function Vp(pp, op) {
      const gp = op.startTime + op.duration;
      return gp > pp.joinMs && gp <= pp.untilMs && (null === pp.endedAtMs || op.startTime <= pp.endedAtMs)
    }
    class vp {
      constructor(pp) {
        var op, gp;
        this.deps = pp, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const pp = this.window;
          if (null === pp) return;
          pp.endedAtMs = performance.now();
          const op = () => {
            this.window === pp && this.close()
          };
          pp.timer = setTimeout(op, 15e3), this.afterNextFrame(op)
        }, this.marks = null !== (op = pp.marks) && void 0 !== op ? op : Cp, this.afterNextFrame = null !== (gp = pp.afterNextFrame) && void 0 !== gp ? gp : qp
      }
      onEntry(pp) {
        const op = pp.startTime + pp.duration,
          gp = this.window,
          Zp = this.cutWindow,
          Tp = this.loggedWindow;
        if (null !== Zp && Vp(Zp, pp) ? this.addToWindow(Zp, pp) : null !== gp && Vp(gp, pp) ? this.addToWindow(gp, pp) : null !== Tp && Vp(Tp, pp) && Tp.lateFrames < 3 && (Tp.lateFrames++, this.logLateFrame(Tp, pp)), Math.max(pp.blockingDuration, (0, Ip.m)(pp)) < 1e3) return;
        const zp = this.marks(bp.d)[0];
        void 0 === zp || op <= zp || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(pp)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(pp) {
        var op;
        const gp = null !== (op = this.marks(bp.d).at(-1)) && void 0 !== op ? op : pp;
        if (gp === this.lastOpenedJoinMs) return;
        const Zp = this.window;
        this.open(gp, pp, !1), null !== Zp && (clearTimeout(Zp.timer), Zp.untilMs = gp, this.cutWindow = Zp, this.deps.drain(), this.cutWindow = null, this.logWindow(Zp, "cut by join"))
      }
      playable(pp) {
        const op = this.window;
        if (null === op || null !== op.firstView || null !== op.endedAtMs) return;
        const gp = this.marks(bp.b).at(-1);
        this.setFirstView(op, void 0 !== gp && gp > op.joinMs ? {
          atMs: gp,
          anchor: "mark"
        } : {
          atMs: pp,
          anchor: "playable event"
        }, pp)
      }
      lateStart(pp) {
        const op = this.marks(bp.d).at(-1);
        if (void 0 === op || op === this.lastOpenedJoinMs || pp - op >= jp) return;
        const gp = this.open(op, pp, !0),
          Zp = this.marks(bp.b).at(-1);
        void 0 !== Zp && Zp > op && this.setFirstView(gp, {
          atMs: Zp,
          anchor: "mark"
        }, pp)
      }
      hide() {
        const pp = this.window;
        null === pp || pp.hiddenLogged || (pp.hiddenLogged = !0, this.deps.drain(), this.logWindow(pp, "so far, tab hidden"))
      }
      open(pp, op, gp) {
        this.lastOpenedJoinMs = pp;
        const Zp = {
          joinMs: pp,
          lateStart: gp,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, pp + jp - op)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Zp, Zp
      }
      setFirstView(pp, op, gp) {
        pp.firstView = op, clearTimeout(pp.timer);
        const Zp = Math.min(op.atMs + 2e4, pp.joinMs + jp);
        pp.timer = setTimeout(this.timedOut, Math.max(0, Zp - gp))
      }
      addToWindow(pp, op) {
        pp.frames++, pp.durationMs += op.duration, pp.blockingMs += op.blockingDuration, pp.scriptMs += (0, Ip.m)(op);
        for (const gp of op.scripts) {
          const op = dp(gp),
            Zp = pp.keys.get(op);
          void 0 !== Zp ? (Zp.ms += gp.duration, Zp.count++) : pp.keys.size < 64 ? pp.keys.set(op, {
            ms: gp.duration,
            count: 1,
            names: rp(gp)
          }) : pp.otherMs += gp.duration
        }
      }
      close() {
        this.deps.drain();
        const pp = this.window;
        null !== pp && (this.window = null, clearTimeout(pp.timer), this.logWindow(pp, null), this.loggedWindow = pp)
      }
      logLateFrame(pp, op) {
        this.deps.log(`join late frame (window from ${Math.round(pp.joinMs)} ms): ${Math.round(op.duration)} ms at ${Math.round(op.startTime)} ms, blocking ${Math.round(op.blockingDuration)}, script ${Math.round((0,Ip.m)(op))}`);
        const gp = [...op.scripts].sort(((pp, op) => op.duration - pp.duration))[0];
        void 0 !== gp && this.deps.log(`join late s1 ${Math.round(gp.duration)} ms ${rp(gp)}`)
      }
      logWindow(pp, op) {
        var gp;
        const Zp = null !== (gp = pp.endedAtMs) && void 0 !== gp ? gp : performance.now(),
          Tp = [null === pp.firstView ? "no first view yet" : `first view +${((pp.firstView.atMs-pp.joinMs)/1e3).toFixed(1)} s (${pp.firstView.anchor})`, `window ${((Zp-pp.joinMs)/1e3).toFixed(1)} s`, `${pp.frames} frames ${Math.round(pp.durationMs)} ms, blocking ${Math.round(pp.blockingMs)}, script ${Math.round(pp.scriptMs)}`, `keys ${pp.keys.size} (other ${Math.round(pp.otherMs)} ms)`];
        null !== op && Tp.push(op), this.deps.log(`join loafs${pp.lateStart?" (late start)":""}: ${Tp.join(", ")}`);
        [...pp.keys.values()].sort(((pp, op) => op.ms - pp.ms)).slice(0, 5).forEach(((pp, op) => {
          this.deps.log(`join s${op+1} ${Math.round(pp.ms)} ms x${pp.count} ${pp.names}`)
        }))
      }
      logLongFrame(pp) {
        const op = pp.startTime + pp.duration,
          gp = pp.renderStart > 0 ? op - pp.renderStart : 0,
          Zp = pp.styleAndLayoutStart > 0 ? op - pp.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(pp.duration)} ms at ${Math.round(pp.startTime)} ms: blocking ${Math.round(pp.blockingDuration)}, script ${Math.round((0,Ip.m)(pp))}, render ${Math.round(gp)}, style/layout ${Math.round(Zp)}, ${pp.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...pp.scripts].sort(((pp, op) => op.duration - pp.duration)).slice(0, 3).forEach(((pp, op) => {
          this.deps.log(`loaf s${op+1} ${Math.round(pp.duration)} ms forced ${Math.round(pp.forcedStyleAndLayoutDuration)} ${rp(pp)}`)
        }))
      }
    }
    var Sp = gp(1749);
    class Rp {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = pp => {
          var op;
          const gp = pp;
          this.add(gp.startTime, gp.duration, gp.blockingDuration, (0, Ip.m)(gp)), null === (op = this.listener) || void 0 === op || op.call(this, gp)
        }, this.onLongTask = pp => {
          this.add(pp.startTime, pp.duration, 0, 0)
        }, this.loafObserver = (0, Sp.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Sp.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(pp) {
        this.listener = pp
      }
      drain() {
        var pp;
        null === (pp = this.loafObserver) || void 0 === pp || pp.takeRecords().forEach(this.onLongFrame)
      }
      add(pp, op, gp, Zp) {
        this.entries.set([pp, op, gp, Zp], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(pp, op) {
        if (null === this.kind) return "long tasks n/a";
        let gp = 0,
          Zp = 0,
          Tp = 0,
          zp = 0;
        for (let Dp = 0; Dp < this.size; Dp++) {
          const Op = 4 * Dp,
            ap = this.entries[Op] + this.entries[Op + 1];
          ap > pp && ap <= op + 2 && (gp++, Zp += this.entries[Op + 1], Tp += this.entries[Op + 2], zp += this.entries[Op + 3])
        }
        const Op = "loaf" === this.kind && gp > 0 ? ` (blocking ${Tp.toFixed(0)}, script ${zp.toFixed(0)})` : "";
        return `${gp} ${this.kind} ${Zp.toFixed(0)} ms${Op}`
      }
    }
    var Fp = gp(37772);
    const Ap = 1e4;

    function yp(pp) {
      return Math.round(pp).toString()
    }

    function sp(pp, op) {
      return pp < 0 ? "not yet" : pp < op ? "before the join" : `+${((pp-op)/1e3).toFixed(1)} s`
    }
    let Jp = !1,
      Lp = null;

    function kp(pp, op, gp) {
      (0, Op.l)("frame", function(pp, op, gp, Zp, Tp) {
        const zp = gp.textureMs - op.textureMs,
          Op = gp.rasterMs - op.rasterMs,
          Dp = gp.encodeMs - op.encodeMs,
          ap = gp.modelMs - op.modelMs,
          Bp = gp.pageDraws - op.pageDraws,
          Ip = gp.modelPageDraws - op.modelPageDraws;
        return `icons ${pp} (${sp(Tp,Zp)}): page ${Bp+Ip} drawn (models ${Ip}), ${yp(zp+Op+Dp+ap)} ms main thread (textures ${yp(zp)}, raster ${yp(Op)}, encode ${yp(Dp)}, models ${yp(ap)}), longest piece ${yp(gp.maxMs)} ms; worker ${gp.workerDraws-op.workerDraws} drawn, asked ${sp(gp.workerAskedMs,Zp)}, started ${sp(gp.workerStartedMs,Zp)}`
      }(pp, op, (0, Fp.d)(), gp, performance.now()))
    }
    var Mp = gp(11783),
      np = gp(37774);
    const Xp = 250,
      mp = 40,
      Wp = 240,
      cp = "ChatInput";
    let Gp = !1;

    function wp(pp) {
      let op = 0;
      return gp => {
        op >= pp || (op++, (0, Op.l)("frame", `${gp}${op===pp?" (last of these lines)":""}`))
      }
    }

    function Pp() {
      if (Gp) return;
      Gp = !0;
      const pp = wp(mp),
        op = wp(mp),
        gp = wp(Wp);
      let Zp = 0,
        Tp = !1,
        Op = 0,
        Dp = 0,
        ap = 0,
        Bp = 0,
        Ip = null;

      function lp() {
        null !== Ip && (clearTimeout(Ip), Ip = null), 0 !== ap && (gp(`chat keys ${ap} in ${(0,zp.d)(performance.now()-Bp)} ms from ${(0,zp.d)(Bp)} ms`), ap = 0, Dp++)
      }

      function bp() {
        let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Zp = performance.now(), Tp = !1, Op = 0, Dp = 0, pp(`chat ${op?"already open":"opened"} at ${(0,zp.d)(Zp)} ms`)
      }(0, np.k)((() => {
        (0, np.d)() ? bp(): function() {
          lp();
          const pp = performance.now();
          op(`chat closed (${Tp?"sent":"not sent"}) at ${(0,zp.d)(pp)} ms: open ${(0,zp.d)(pp-Zp)} ms, ${Op} keys in ${Dp} batches`)
        }()
      })), (0, np.l)((() => {
        (0, np.d)() && (Tp = !0)
      })), document.addEventListener("input", (pp => {
        (0, np.d)() && pp.target instanceof HTMLElement && pp.target.classList.contains(cp) && (Op++, 0 === ap && (Bp = performance.now(), Ip = setTimeout(lp, Xp)), ap++)
      }), {
        capture: !0,
        passive: !0
      }), (0, np.d)() && bp(!0)
    }
    var Hp = gp(37776);

    function Yp(pp, op) {
      return op < 0 || pp < op ? pp : pp - op
    }
    class xp {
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
        }, this.lastMs = 0, this.hidden = new Hp.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(pp) {
        this.source = pp
      }
      start(pp) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = pp
      }
      take(pp) {
        var op;
        const gp = [];
        if (!0 === (null === (op = this.source) || void 0 === op ? void 0 : op.call(this, this.now)) && (Zp = this.now, Tp = this.before, Zp.chunksReceived !== Tp.chunksReceived || Zp.chunksCancelled !== Tp.chunksCancelled || Zp.chunksStored !== Tp.chunksStored || Zp.jobsSent !== Tp.jobsSent || Zp.jobsDone !== Tp.jobsDone || Zp.jobsInFlight !== Tp.jobsInFlight || Zp.workersLive !== Tp.workersLive || Zp.workersRetired !== Tp.workersRetired)) {
          gp.push(function(pp, op) {
            const gp = [`chunks +${Yp(pp.chunksReceived,op.chunksReceived)} got`, `+${Yp(pp.chunksCancelled,op.chunksCancelled)} cancelled`];
            pp.chunksStored >= 0 && gp.push(`${pp.chunksStored} stored`);
            const Zp = `jobs +${Yp(pp.jobsSent,op.jobsSent)} sent, +${Yp(pp.jobsDone,op.jobsDone)} done, ${pp.jobsInFlight} in flight`;
            return `${gp.join(", ")}; ${Zp}; workers ${pp.workersLive} live, ${pp.workersRetired} retired`
          }(this.now, this.before));
          const pp = this.before;
          this.before = this.now, this.now = pp
        }
        var Zp, Tp;
        const zp = this.hidden.totals(pp),
          Op = zp.changes - this.hiddenBefore.changes,
          Dp = zp.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Op > 0 || Dp > 0) && (gp.push((0, Hp.h)({
            changes: Op,
            hiddenMs: Dp
          })), this.hiddenBefore = zp), 0 === gp.length) return null;
        const ap = `load ${Math.round((pp-this.lastMs)/1e3)}s: ${gp.join("; ")}`;
        return this.lastMs = pp, ap
      }
    }
    class Qp {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(pp, op, gp) {
        this.count++, "paced" === pp ? this.paced++ : "skipped" === pp && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = op, this.longestAhead = gp)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const pp = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${pp} other, longest ${this.longest} in ${(0,zp.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Ep = 2e4,
      hp = 5e3,
      tp = 6e4,
      ep = 250,
      fp = 10,
      Kp = 6e4,
      Np = 8192;

    function po(pp) {
      return pp.mainMs = 0, pp.renderMs = 0, pp.ticks = 0, pp.tickMs = 0, pp.rafs = 0, pp.pendingBefore = -1, pp.pendingMax = -1, pp.pendingAfter = -1, pp
    }

    function oo() {
      return po({})
    }
    class go {
      constructor() {
        this.intervals = new Float64Array(Np), this.totals = oo(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Qp, this.shown = 0, this.dropped = 0
      }
      reset() {
        po(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Zo() {
      var pp, op;
      const gp = Bp.b.stack();
      return [null !== (pp = null === (op = (0, Dp.h)(gp)) || void 0 === op ? void 0 : op.toLowerCase()) && void 0 !== pp ? pp : null, (0, ap.r)(gp)].filter((pp => null !== pp)).join("+") || "none"
    }
    class To {
      constructor() {
        this.longTasks = new Rp, this.loafScripts = function(pp, op) {
          const gp = new vp({
            openMenus: op,
            log: pp => {
              (0, Op.l)("frame", pp)
            },
            drain: () => {
              pp.drain()
            }
          });
          return "loaf" !== pp.kind || (pp.listen((pp => {
            gp.onEntry(pp)
          })), lp.e.subscribe("gameJoined", (() => {
            gp.joined(performance.now())
          })), lp.e.subscribe("gamePlayable", (() => {
            gp.playable(performance.now())
          })), (0, Op.u)((() => {
            gp.hide()
          })), gp.lateStart(performance.now())), gp
        }(this.longTasks, Zo), this.summary = new go, this.current = oo(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = fp, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new xp, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (pp, op, gp, Tp, zp, Op) => {
          this.ahead = pp.headerWord(Zp.J.Pacing) & Zp.ab.AheadMask, this.frame(op, gp, Tp, zp, pp.headerWord(Zp.J.RenderUs) / 1e3, pp.headerWord(Zp.J.TicksRun), Op, pp.headerWord(Zp.J.RenderPending))
        }, this.wasmPeekPaced = pp => {
          const op = performance.now();
          this.frame(op, op, "paced", pp, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (pp, op, gp) => {
          this.frame(pp, op, "drawn", gp, op - pp, 0, 0, -1)
        }, this.jsTick = pp => {
          this.current.mainMs += pp, this.current.ticks++, this.current.tickMs += pp
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const pp = performance.now();
          let op = 0;
          for (const gp of this.waiting) {
            if (gp.dueMs > pp) {
              this.waiting[op++] = gp;
              continue
            }
            const Zp = [`long frame ${(0,zp.d)(gp.intervalMs)} ms ending at ${(0,zp.d)(gp.endMs)} ms: main ${(0,zp.d)(gp.mainMs)} (render ${(0,zp.d)(gp.renderMs)}, ${gp.ticks} ticks ${(0,zp.d)(gp.tickMs)}), outside ${(0,zp.d)(gp.intervalMs-gp.mainMs)}`, `${gp.rafs} rafs`];
            gp.pendingBefore >= 0 && Zp.push(`pending ${gp.pendingBefore} -> ${gp.pendingAfter} (max ${gp.pendingMax})`), Zp.push(this.longTasks.describe(gp.endMs - gp.intervalMs, gp.endMs)), (0, Op.l)("frame", Zp.join("; "))
          }
          this.waiting.length = op, op > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - pp))
        }, this.flush = () => {
          this.flushTimer = null;
          const pp = performance.now(),
            op = Math.round((pp - this.lastFlushMs) / 1e3);
          this.lastFlushMs = pp, this.scheduleFlush();
          if (this.logSummary(op) || this.inGameSinceFlush) {
            const op = this.loadLine.take(pp);
            null !== op && (0, Op.l)("frame", op)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(pp, op) {
        var gp;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Op.l)("frame", `start: ${pp} client, ${op}, dpr ${window.devicePixelRatio}, long tasks ${null!==(gp=this.longTasks.kind)&&void 0!==gp?gp:"n/a"}; a summary each ${Ep/1e3} s in game (${hp/1e3} s for the first ${tp/1e3} s), outliers over ${ep} ms`)
      }
      setLoadCounts(pp) {
        this.loadLine.setSource(pp)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const pp = performance.now() - this.startedMs < tp;
        this.flushTimer = setTimeout(this.flush, pp ? hp : Ep)
      }
      frame(pp, op, gp, Zp, zp, Op, Dp, ap) {
        if (!Zp) return this.restart(), void(this.lastPending = ap);
        const Bp = this.current;
        (0, Tp.b)(gp) ? (this.lastDrawnStartMs >= 0 && (Bp.pendingAfter = this.lastPending, this.closeInterval(pp - this.lastDrawnStartMs, pp)), this.lastDrawnStartMs = pp, po(Bp).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(gp, op - this.lastDrawnStartMs, this.ahead), Bp.mainMs += op - pp, Bp.renderMs += zp, Bp.ticks += Op, Bp.tickMs += Dp, Bp.pendingMax = Math.max(Bp.pendingMax, ap), this.lastPending = ap, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, ap)
      }
      closeInterval(pp, op) {
        const gp = this.summary,
          Zp = this.current;
        gp.frames < Np && (gp.intervals[gp.frames] = pp), gp.frames++, gp.maxMs = Math.max(gp.maxMs, pp), (0, Mp.y)(pp);
        const Tp = gp.totals;
        Tp.mainMs += Zp.mainMs, Tp.renderMs += Zp.renderMs, Tp.ticks += Zp.ticks, Tp.tickMs += Zp.tickMs, Tp.rafs += Zp.rafs, pp > 50 && gp.slow++, pp > ep && this.outlier(pp, op)
      }
      outlier(pp, op) {
        const gp = Math.floor((op - this.lastRefillMs) / Kp);
        gp > 0 && (this.tokens = Math.min(fp, this.tokens + gp), this.lastRefillMs += gp * Kp), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: op,
          intervalMs: pp,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(pp) {
        const op = this.summary,
          gp = op.totals;
        if (0 === op.frames) return op.undrawn.count > 0 && (0, Op.l)("frame", `${pp}s: no frames drawn, ${op.undrawn.describe()}; pending max ${gp.pendingMax}`), op.undrawn.count > 0;
        const Zp = op.intervals.subarray(0, Math.min(op.frames, Np)).sort(),
          Tp = [`${op.frames} frames, median ${(0,zp.d)((0,zp.e)(Zp,.5))} p95 ${(0,zp.d)((0,zp.e)(Zp,.95))} max ${(0,zp.d)(op.maxMs)} ms, ${op.slow} over 50, ${op.shown+op.dropped} over ${ep}`, `${gp.rafs} rafs, ${op.undrawn.describe()}`, `main ${(0,zp.d)(gp.mainMs)} ms (render ${(0,zp.d)(gp.renderMs)}, ${gp.ticks} ticks ${(0,zp.d)(gp.tickMs)})`];
        return gp.pendingMax >= 0 && Tp.push(`pending max ${gp.pendingMax}`), this.ahead >= 0 && Tp.push(`${this.ahead} frames ahead`), Tp.push(`outliers ${op.shown} logged, ${op.dropped} dropped`), this.loafScripts.dropped > 0 && Tp.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Op.l)("frame", `${pp}s: ${Tp.join("; ")}`), !0
      }
    }
    let zo = null;

    function Oo(pp, op) {
      return zo ??= new To, (0, Mp.I)(op.split(",", 1)[0]), Jp || (Jp = !0, lp.e.subscribe("gameJoined", (() => {
        null !== Lp && (clearTimeout(Lp), Lp = null)
      })), lp.e.subscribe("gamePlayable", (() => {
        const pp = (0, Fp.f)();
        null !== pp ? (kp("at playable", pp.atJoin, pp.joinedMs), Lp = setTimeout((() => {
          Lp = null, kp(Ap / 1e3 + " s after playable", pp.atJoin, pp.joinedMs)
        }), Ap)) : (0, Op.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Mp.J)(), Pp(), zo.start(pp, op), zo
    }
  },
  11783: (pp, op, gp) => {
    gp.d(op, {
      C: () => rp,
      D: () => dp,
      H: () => qp,
      I: () => Lp,
      J: () => jp,
      e: () => ip,
      i: () => Cp,
      j: () => Vp,
      k: () => mp,
      o: () => Up,
      q: () => Mp,
      u: () => Xp,
      y: () => Fp
    });
    var Zp = gp(20),
      Tp = gp(11791),
      zp = gp(11797),
      Op = gp(1735);
    const Dp = 40;
    let ap = !1,
      Bp = null,
      Ip = null,
      lp = 0;

    function bp() {
      let pp = 0;
      return op => {
        pp >= Dp || (pp++, (0, Op.l)("frame", `${op} at ${(0,zp.d)(performance.now())} ms${pp===Dp?" (last of these lines)":""}`))
      }
    }

    function jp() {
      if (lp = 0, ap) return;
      ap = !0, document.hidden && (Bp = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Bp = performance.now(), Ip = null) : Ip = performance.now()
      }));
      const pp = bp();
      Zp.e.subscribe("cameraZoomSet", (op => {
        0 === lp && op > 0 ? pp(`zoom left first person (to ${op.toFixed(1)})`) : lp > 0 && 0 === op && pp("zoom back to first person"), lp = op
      }));
      const op = bp(),
        gp = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Tp, zp] of Object.entries(gp)) Zp.e.subscribe(Tp, (() => {
        op(`emote wheel asked for (${zp})`)
      }))
    }

    function qp(pp, op, gp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `${pp} prewarm ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
    }

    function Cp(pp, op) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `chat effect prewarm scope ${pp}, worn in the room: [${op.join(", ")}], at ${(0,zp.d)(performance.now())} ms`)
    }

    function ip(pp, op, gp) {
      if ((0, Op.o)("frame")) {
        const Zp = "menu" === gp ? "for the menu's tiles" : "for a player present";
        (0, Op.l)("frame", `chat effect prewarm drew ${pp} ${Zp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
      }
    }

    function Up(pp, op, gp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel drawn closed (opacity ${gp}) ${pp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
    }

    function rp(pp, op, gp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm ${pp} ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
    }

    function dp(pp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm off (${pp}), at ${(0,zp.d)(performance.now())} ms`)
    }

    function Vp() {
      (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,zp.d)(performance.now())} ms`)
    }
    const vp = 1e3,
      Sp = 5e3,
      Rp = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Fp(pp) {
      var op;
      Rp.watching && (Rp.frames++, Rp.longestMs = Math.max(Rp.longestMs, pp), null !== (op = sp) && void 0 !== op && op.tailOver && np())
    }
    let Ap = "unknown",
      yp = null,
      sp = null,
      Jp = 0;

    function Lp(pp) {
      Ap = pp
    }

    function kp(pp) {
      return pp.join(",")
    }

    function Mp(pp, op) {
      yp = {
        atMs: performance.now(),
        by: pp,
        slots: kp(op)
      }
    }

    function np() {
      var pp;
      const op = sp;
      if (null === op) return;
      sp = null, null !== op.timer && clearTimeout(op.timer);
      const {
        longestMs: gp,
        frames: Zp
      } = Rp;
      Rp.watching = !1;
      const Tp = performance.now(),
        ap = null !== (pp = op.closedMs) && void 0 !== pp ? pp : Tp,
        Bp = `to ${Math.round(Tp-ap)} ms after its close ${Math.round(ap-op.openedMs)} ms in`,
        Ip = 0 === Zp ? "no drawn frames counted" : `longest frame ${(0,zp.d)(gp)} ms of ${Zp}`;
      Jp++, (0, Op.l)("frame", `${op.text}; ${Ip} ${Bp}${Jp===Dp?" (last of these lines)":""}`)
    }

    function Xp(pp, op, gp) {
      if (null !== sp && null === sp.closedMs) return;
      if (np(), !(0, Op.o)("frame") || Jp >= Dp) return;
      const Zp = performance.now(),
        ap = (0, Tp.b)(),
        lp = [`emote wheel opened (${pp}) at ${(0,zp.d)(Zp)} ms`];
      null === yp ? lp.push("never drawn before", null === ap ? "no render loss" : "a render loss before") : lp.push(`last drawn ${Math.round(Zp-yp.atMs)} ms before (${yp.by})`, yp.slots === kp(op) ? "slots same" : "slots changed", null !== ap && ap >= yp.atMs ? "a render loss since" : "no render loss since"), lp.push(gp ? "face drawn afresh" : "face same", function(pp) {
        return null === Bp ? "page not hidden since the frame topic started" : null === Ip ? `page hidden ${Math.round(pp-Bp)} ms before, not shown since` : `page last hidden ${Math.round(pp-Bp)} ms before (for ${Math.round(Ip-Bp)} ms)`
      }(Zp), `backend ${Ap}`), sp = {
        openedMs: Zp,
        closedMs: null,
        tailOver: !1,
        text: lp.join(", "),
        timer: null
      }, Rp.longestMs = 0, Rp.frames = 0, Rp.watching = !0
    }

    function mp(pp) {
      Mp("open", pp);
      const op = sp;
      null !== op && null === op.closedMs && (op.closedMs = performance.now(), op.timer = setTimeout((() => {
        op.tailOver = !0, op.timer = setTimeout(np, Sp)
      }), vp))
    }
  },
  7298: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      h: () => Bp,
      l: () => jp
    });
    var Zp = gp(2353),
      Tp = gp(1415);
    const zp = 300,
      Op = 2e3,
      Dp = 500,
      ap = 40;

    function Bp(pp) {
      const op = pp.findLast((pp => "dialog" !== pp.kind));
      return void 0 === op ? null : (0, Tp.q)(op)
    }

    function Ip(pp) {
      const op = (null !== pp && void 0 !== pp ? pp : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ap);
      return "" === op ? "-" : op
    }

    function lp(pp) {
      return pp ? "1" : "0"
    }

    function bp(pp) {
      const op = new Map;
      let gp = 0,
        Zp = pp.everythingMenu(),
        Tp = pp.inGameMenu(),
        ap = "inventory" === Tp && pp.chestOpen(),
        Bp = null,
        bp = !1;
      const jp = Zp => {
        pp.defer((() => {
          (op => {
            if (!bp) {
              if (gp === zp) return bp = !0, void pp.log(`menu line cap reached: ${zp} lines logged this page load`);
              gp++, pp.log(op)
            }
          })(`${Zp} ${function(pp,op){const gp=[...pp].filter((pp=>{let[,gp]=pp;return op-gp<=Op})).sort(((pp,op)=>op[1]-pp[1])).map((pp=>{let[gp,Zp]=pp;return`
            $ {
              gp
            }: $ {
              Math.max(0, Math.round(op - Zp))
            }
            `}));return gp.length>0?`
            recent = $ {
              gp.join(",")
            }
            `:"via=programmatic"}(op,pp.now())} ${(()=>{const op=pp.page();return`locked=${lp(op.locked)} hidden=${lp(op.hidden)} focus=${lp(op.focused)}`})()}`)
        }))
      };
      return {
        signal: gp => {
          op.set(gp, pp.now())
        },
        everythingMenuChanged: pp => {
          const op = Zp;
          Zp = pp, null === op && null !== pp ? jp(`menu open name=${Ip(pp)}`) : null !== op && null === pp && jp(`menu close name=${Ip(op)}`)
        },
        inGameMenuChanged: op => {
          const gp = Tp;
          if (Tp = op, "inventory" === op) return void(ap = pp.chestOpen() || null !== Bp && pp.now() - Bp <= Dp);
          const Zp = "inventory" === gp && (ap || pp.chestOpen());
          ap = !1, Zp && jp(`chest close to=${Ip(op)} menu=${Ip(pp.everythingMenu())} alive=${lp(pp.alive())}`)
        },
        chestToggled: gp => {
          if (!gp) return void op.set("serverClose", pp.now());
          Bp = pp.now();
          jp(`chest open again=${lp("inventory"===Tp)}`)
        }
      }
    }

    function jp(pp) {
      return "Escape" === pp.key ? "escape" : (0, Zp.d)(pp.target) ? null : "Tab" === pp.key ? "tab" : "key"
    }
  },
  37776: (pp, op, gp) => {
    function Zp(pp) {
      return `hidden ${pp.changes} changes, ${Math.round(pp.hiddenMs)} ms`
    }
    gp.d(op, {
      e: () => Tp,
      h: () => Zp
    });
    class Tp {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(pp) {
        this.changes++, document.hidden ? this.hiddenSinceMs = pp : this.hiddenSinceMs >= 0 && (this.hiddenMs += pp - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(pp) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? pp - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37772: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp,
      f: () => jp,
      g: () => Ip,
      j: () => lp,
      l: () => ap,
      m: () => Bp,
      n: () => Dp
    });
    var Zp = gp(1735),
      Tp = gp(20);
    const zp = {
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

    function Op() {
      return (0, Zp.o)("frame")
    }

    function Dp(pp, op) {
      if (!Op()) return op();
      const gp = performance.now();
      try {
        return op()
      } finally {
        const op = performance.now() - gp;
        zp[pp] += op, zp.maxMs = Math.max(zp.maxMs, op)
      }
    }

    function ap(pp) {
      Op() && (pp ? zp.modelPageDraws++ : zp.pageDraws++)
    }

    function Bp() {
      Op() && zp.workerDraws++
    }

    function Ip() {
      Op() && zp.workerAskedMs < 0 && (zp.workerAskedMs = performance.now())
    }

    function lp() {
      Op() && zp.workerStartedMs < 0 && (zp.workerStartedMs = performance.now())
    }
    let bp = null;

    function jp() {
      return bp
    }

    function qp() {
      return {
        ...zp
      }
    }
    Tp.e.subscribe("gameJoined", (() => {
      Op() && (zp.maxMs = 0, bp = {
        atJoin: qp(),
        joinedMs: performance.now()
      })
    }))
  },
  11791: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      d: () => Tp
    });
    let Zp = null;

    function Tp() {
      Zp = performance.now()
    }

    function zp() {
      return Zp
    }
  },
  37769: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      d: () => Zp
    });
    const Zp = "bloxd-wasm-joined",
      Tp = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);