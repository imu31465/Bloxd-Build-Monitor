export const id = 44;
export const ids = [44];
export const modules = {
  37245: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      f: () => Tt,
      j: () => kt,
      m: () => Ut,
      q: () => mt,
      r: () => bt
    });
    var Lt = ht(2169);
    let Rt = !1;
    const At = [];

    function bt(tt) {
      if (tt !== Rt) {
        Rt = tt;
        for (const tt of At) tt()
      }
    }

    function Ut(tt) {
      At.push(tt)
    }

    function Gt() {
      return Rt
    }
    const et = [];

    function kt() {
      for (const tt of et) tt()
    }

    function mt(tt) {
      et.push(tt)
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Rt || (0, Lt.isTextEntry)(tt)
    }
  },
  11446: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(pt * tt.length))]
    }

    function Rt(tt) {
      return tt.toFixed(1)
    }
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    })
  },
  37231: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      FIRST_SUMMARIES_FOR_MS: () => Vt,
      FIRST_SUMMARY_MS: () => Ht,
      FrameDebugLog: () => Lp,
      OUTLIER_BURST: () => zt,
      OUTLIER_MS: () => ct,
      OUTLIER_REFILL_MS: () => Et,
      SUMMARY_MS: () => xt,
      startFrameDebug: () => Ap
    });
    var Lt = ht(7145),
      Rt = ht(7136),
      At = ht(11446),
      bt = ht(424),
      Ut = ht(22),
      Gt = ht(2792),
      et = ht(1542),
      kt = ht(26),
      mt = ht(37234);
    const Tt = 9e4;

    function Ot(tt) {
      requestAnimationFrame((() => {
        setTimeout(tt, 0)
      }))
    }

    function rt(tt) {
      return performance.getEntriesByName(tt, "mark").map((tt => tt.startTime))
    }

    function ft(tt) {
      return function(tt) {
        if (tt.length <= 70) return tt;
        const pt = Math.floor(33.5);
        return `${tt.slice(0,pt)}...${tt.slice(tt.length-(67-pt))}`
      }(tt.replace(/^https?:\/\//, ""))
    }

    function Kt(tt) {
      return {
        source: (0, et.u)(tt.sourceURL, 1 / 0),
        invoker: (0, et.n)(tt.invoker, tt.invokerType, 1 / 0)
      }
    }

    function it(tt) {
      const {
        source: pt,
        invoker: ht
      } = Kt(tt), Lt = [tt.invokerType || "-"];
      ht !== pt && Lt.push(ft(ht)), Lt.push(`src ${""===pt?"-":ft(pt)}`), tt.sourceCharPosition >= 0 && Lt.push(`@${tt.sourceCharPosition}`);
      const Rt = (0, et.m)(tt.sourceFunctionName).slice(0, 70);
      return "" !== Rt && Lt.push(`fn ${Rt}`), Lt.join(" ")
    }

    function qt(tt) {
      const {
        source: pt,
        invoker: ht
      } = Kt(tt);
      return [tt.invokerType, ht, pt, tt.sourceFunctionName, tt.sourceCharPosition].join("\n")
    }

    function ot(tt, pt) {
      const ht = pt.startTime + pt.duration;
      return ht > tt.joinMs && ht <= tt.untilMs && (null === tt.endedAtMs || pt.startTime <= tt.endedAtMs)
    }
    class It {
      constructor(tt) {
        var pt, ht;
        this.deps = tt, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const tt = this.window;
          if (null === tt) return;
          tt.endedAtMs = performance.now();
          const pt = () => {
            this.window === tt && this.close()
          };
          tt.timer = setTimeout(pt, 15e3), this.afterNextFrame(pt)
        }, this.marks = null !== (pt = tt.marks) && void 0 !== pt ? pt : rt, this.afterNextFrame = null !== (ht = tt.afterNextFrame) && void 0 !== ht ? ht : Ot
      }
      onEntry(tt) {
        const pt = tt.startTime + tt.duration,
          ht = this.window,
          Lt = this.cutWindow,
          Rt = this.loggedWindow;
        if (null !== Lt && ot(Lt, tt) ? this.addToWindow(Lt, tt) : null !== ht && ot(ht, tt) ? this.addToWindow(ht, tt) : null !== Rt && ot(Rt, tt) && Rt.lateFrames < 3 && (Rt.lateFrames++, this.logLateFrame(Rt, tt)), Math.max(tt.blockingDuration, (0, et.s)(tt)) < 1e3) return;
        const At = this.marks(mt.i)[0];
        void 0 === At || pt <= At || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(tt)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(tt) {
        var pt;
        const ht = null !== (pt = this.marks(mt.i).at(-1)) && void 0 !== pt ? pt : tt;
        if (ht === this.lastOpenedJoinMs) return;
        const Lt = this.window;
        this.open(ht, tt, !1), null !== Lt && (clearTimeout(Lt.timer), Lt.untilMs = ht, this.cutWindow = Lt, this.deps.drain(), this.cutWindow = null, this.logWindow(Lt, "cut by join"))
      }
      playable(tt) {
        const pt = this.window;
        if (null === pt || null !== pt.firstView || null !== pt.endedAtMs) return;
        const ht = this.marks(mt.e).at(-1);
        this.setFirstView(pt, void 0 !== ht && ht > pt.joinMs ? {
          atMs: ht,
          anchor: "mark"
        } : {
          atMs: tt,
          anchor: "playable event"
        }, tt)
      }
      lateStart(tt) {
        const pt = this.marks(mt.i).at(-1);
        if (void 0 === pt || pt === this.lastOpenedJoinMs || tt - pt >= Tt) return;
        const ht = this.open(pt, tt, !0),
          Lt = this.marks(mt.e).at(-1);
        void 0 !== Lt && Lt > pt && this.setFirstView(ht, {
          atMs: Lt,
          anchor: "mark"
        }, tt)
      }
      hide() {
        const tt = this.window;
        null === tt || tt.hiddenLogged || (tt.hiddenLogged = !0, this.deps.drain(), this.logWindow(tt, "so far, tab hidden"))
      }
      open(tt, pt, ht) {
        this.lastOpenedJoinMs = tt;
        const Lt = {
          joinMs: tt,
          lateStart: ht,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, tt + Tt - pt)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Lt, Lt
      }
      setFirstView(tt, pt, ht) {
        tt.firstView = pt, clearTimeout(tt.timer);
        const Lt = Math.min(pt.atMs + 2e4, tt.joinMs + Tt);
        tt.timer = setTimeout(this.timedOut, Math.max(0, Lt - ht))
      }
      addToWindow(tt, pt) {
        tt.frames++, tt.durationMs += pt.duration, tt.blockingMs += pt.blockingDuration, tt.scriptMs += (0, et.s)(pt);
        for (const ht of pt.scripts) {
          const pt = qt(ht),
            Lt = tt.keys.get(pt);
          void 0 !== Lt ? (Lt.ms += ht.duration, Lt.count++) : tt.keys.size < 64 ? tt.keys.set(pt, {
            ms: ht.duration,
            count: 1,
            names: it(ht)
          }) : tt.otherMs += ht.duration
        }
      }
      close() {
        this.deps.drain();
        const tt = this.window;
        null !== tt && (this.window = null, clearTimeout(tt.timer), this.logWindow(tt, null), this.loggedWindow = tt)
      }
      logLateFrame(tt, pt) {
        this.deps.log(`join late frame (window from ${Math.round(tt.joinMs)} ms): ${Math.round(pt.duration)} ms at ${Math.round(pt.startTime)} ms, blocking ${Math.round(pt.blockingDuration)}, script ${Math.round((0,et.s)(pt))}`);
        const ht = [...pt.scripts].sort(((tt, pt) => pt.duration - tt.duration))[0];
        void 0 !== ht && this.deps.log(`join late s1 ${Math.round(ht.duration)} ms ${it(ht)}`)
      }
      logWindow(tt, pt) {
        var ht;
        const Lt = null !== (ht = tt.endedAtMs) && void 0 !== ht ? ht : performance.now(),
          Rt = [null === tt.firstView ? "no first view yet" : `first view +${((tt.firstView.atMs-tt.joinMs)/1e3).toFixed(1)} s (${tt.firstView.anchor})`, `window ${((Lt-tt.joinMs)/1e3).toFixed(1)} s`, `${tt.frames} frames ${Math.round(tt.durationMs)} ms, blocking ${Math.round(tt.blockingMs)}, script ${Math.round(tt.scriptMs)}`, `keys ${tt.keys.size} (other ${Math.round(tt.otherMs)} ms)`];
        null !== pt && Rt.push(pt), this.deps.log(`join loafs${tt.lateStart?" (late start)":""}: ${Rt.join(", ")}`);
        [...tt.keys.values()].sort(((tt, pt) => pt.ms - tt.ms)).slice(0, 5).forEach(((tt, pt) => {
          this.deps.log(`join s${pt+1} ${Math.round(tt.ms)} ms x${tt.count} ${tt.names}`)
        }))
      }
      logLongFrame(tt) {
        const pt = tt.startTime + tt.duration,
          ht = tt.renderStart > 0 ? pt - tt.renderStart : 0,
          Lt = tt.styleAndLayoutStart > 0 ? pt - tt.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(tt.duration)} ms at ${Math.round(tt.startTime)} ms: blocking ${Math.round(tt.blockingDuration)}, script ${Math.round((0,et.s)(tt))}, render ${Math.round(ht)}, style/layout ${Math.round(Lt)}, ${tt.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...tt.scripts].sort(((tt, pt) => pt.duration - tt.duration)).slice(0, 3).forEach(((tt, pt) => {
          this.deps.log(`loaf s${pt+1} ${Math.round(tt.duration)} ms forced ${Math.round(tt.forcedStyleAndLayoutDuration)} ${it(tt)}`)
        }))
      }
    }
    var Qt = ht(1589);
    class Yt {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = tt => {
          var pt;
          const ht = tt;
          this.add(ht.startTime, ht.duration, ht.blockingDuration, (0, et.s)(ht)), null === (pt = this.listener) || void 0 === pt || pt.call(this, ht)
        }, this.onLongTask = tt => {
          this.add(tt.startTime, tt.duration, 0, 0)
        }, this.loafObserver = (0, Qt.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Qt.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(tt) {
        this.listener = tt
      }
      drain() {
        var tt;
        null === (tt = this.loafObserver) || void 0 === tt || tt.takeRecords().forEach(this.onLongFrame)
      }
      add(tt, pt, ht, Lt) {
        this.entries.set([tt, pt, ht, Lt], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(tt, pt) {
        if (null === this.kind) return "long tasks n/a";
        let ht = 0,
          Lt = 0,
          Rt = 0,
          At = 0;
        for (let Ut = 0; Ut < this.size; Ut++) {
          const bt = 4 * Ut,
            Gt = this.entries[bt] + this.entries[bt + 1];
          Gt > tt && Gt <= pt + 2 && (ht++, Lt += this.entries[bt + 1], Rt += this.entries[bt + 2], At += this.entries[bt + 3])
        }
        const bt = "loaf" === this.kind && ht > 0 ? ` (blocking ${Rt.toFixed(0)}, script ${At.toFixed(0)})` : "";
        return `${ht} ${this.kind} ${Lt.toFixed(0)} ms${bt}`
      }
    }
    var Bt = ht(37243);
    const Dt = 1e4;

    function Mt(tt) {
      return Math.round(tt).toString()
    }

    function Ct(tt, pt) {
      return tt < 0 ? "not yet" : tt < pt ? "before the join" : `+${((tt-pt)/1e3).toFixed(1)} s`
    }
    let jt = !1,
      lt = null;

    function Xt(tt, pt, ht) {
      (0, Gt.j)("frame", function(tt, pt, ht, Lt, Rt) {
        const At = ht.textureMs - pt.textureMs,
          bt = ht.rasterMs - pt.rasterMs,
          Ut = ht.encodeMs - pt.encodeMs,
          Gt = ht.modelMs - pt.modelMs,
          et = ht.pageDraws - pt.pageDraws,
          kt = ht.modelPageDraws - pt.modelPageDraws;
        return `icons ${tt} (${Ct(Rt,Lt)}): page ${et+kt} drawn (models ${kt}), ${Mt(At+bt+Ut+Gt)} ms main thread (textures ${Mt(At)}, raster ${Mt(bt)}, encode ${Mt(Ut)}, models ${Mt(Gt)}), longest piece ${Mt(ht.maxMs)} ms; worker ${ht.workerDraws-pt.workerDraws} drawn, asked ${Ct(ht.workerAskedMs,Lt)}, started ${Ct(ht.workerStartedMs,Lt)}`
      }(tt, pt, (0, Bt.e)(), ht, performance.now()))
    }
    var st = ht(11442),
      dt = ht(37245);
    const Wt = 250,
      ut = 40,
      Pt = 240,
      gt = "ChatInput";
    let Ft = !1;

    function nt(tt) {
      let pt = 0;
      return ht => {
        pt >= tt || (pt++, (0, Gt.j)("frame", `${ht}${pt===tt?" (last of these lines)":""}`))
      }
    }

    function vt() {
      if (Ft) return;
      Ft = !0;
      const tt = nt(ut),
        pt = nt(ut),
        ht = nt(Pt);
      let Lt = 0,
        Rt = !1,
        bt = 0,
        Ut = 0,
        Gt = 0,
        et = 0,
        kt = null;

      function mt() {
        null !== kt && (clearTimeout(kt), kt = null), 0 !== Gt && (ht(`chat keys ${Gt} in ${(0,At.c)(performance.now()-et)} ms from ${(0,At.c)(et)} ms`), Gt = 0, Ut++)
      }

      function Tt() {
        let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Lt = performance.now(), Rt = !1, bt = 0, Ut = 0, tt(`chat ${pt?"already open":"opened"} at ${(0,At.c)(Lt)} ms`)
      }(0, dt.m)((() => {
        (0, dt.d)() ? Tt(): function() {
          mt();
          const tt = performance.now();
          pt(`chat closed (${Rt?"sent":"not sent"}) at ${(0,At.c)(tt)} ms: open ${(0,At.c)(tt-Lt)} ms, ${bt} keys in ${Ut} batches`)
        }()
      })), (0, dt.q)((() => {
        (0, dt.d)() && (Rt = !0)
      })), document.addEventListener("input", (tt => {
        (0, dt.d)() && tt.target instanceof HTMLElement && tt.target.classList.contains(gt) && (bt++, 0 === Gt && (et = performance.now(), kt = setTimeout(mt, Wt)), Gt++)
      }), {
        capture: !0,
        passive: !0
      }), (0, dt.d)() && Tt(!0)
    }
    var Zt = ht(37254);

    function yt(tt, pt) {
      return pt < 0 || tt < pt ? tt : tt - pt
    }
    class Nt {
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
        }, this.lastMs = 0, this.hidden = new Zt.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(tt) {
        this.source = tt
      }
      start(tt) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = tt
      }
      take(tt) {
        var pt;
        const ht = [];
        if (!0 === (null === (pt = this.source) || void 0 === pt ? void 0 : pt.call(this, this.now)) && (Lt = this.now, Rt = this.before, Lt.chunksReceived !== Rt.chunksReceived || Lt.chunksCancelled !== Rt.chunksCancelled || Lt.chunksStored !== Rt.chunksStored || Lt.jobsSent !== Rt.jobsSent || Lt.jobsDone !== Rt.jobsDone || Lt.jobsInFlight !== Rt.jobsInFlight || Lt.workersLive !== Rt.workersLive || Lt.workersRetired !== Rt.workersRetired)) {
          ht.push(function(tt, pt) {
            const ht = [`chunks +${yt(tt.chunksReceived,pt.chunksReceived)} got`, `+${yt(tt.chunksCancelled,pt.chunksCancelled)} cancelled`];
            tt.chunksStored >= 0 && ht.push(`${tt.chunksStored} stored`);
            const Lt = `jobs +${yt(tt.jobsSent,pt.jobsSent)} sent, +${yt(tt.jobsDone,pt.jobsDone)} done, ${tt.jobsInFlight} in flight`;
            return `${ht.join(", ")}; ${Lt}; workers ${tt.workersLive} live, ${tt.workersRetired} retired`
          }(this.now, this.before));
          const tt = this.before;
          this.before = this.now, this.now = tt
        }
        var Lt, Rt;
        const At = this.hidden.totals(tt),
          bt = At.changes - this.hiddenBefore.changes,
          Ut = At.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((bt > 0 || Ut > 0) && (ht.push((0, Zt.f)({
            changes: bt,
            hiddenMs: Ut
          })), this.hiddenBefore = At), 0 === ht.length) return null;
        const Gt = `load ${Math.round((tt-this.lastMs)/1e3)}s: ${ht.join("; ")}`;
        return this.lastMs = tt, Gt
      }
    }
    class wt {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(tt, pt, ht) {
        this.count++, "paced" === tt ? this.paced++ : "skipped" === tt && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = pt, this.longestAhead = ht)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const tt = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${tt} other, longest ${this.longest} in ${(0,At.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const xt = 2e4,
      Ht = 5e3,
      Vt = 6e4,
      ct = 250,
      zt = 10,
      Et = 6e4,
      St = 8192;

    function Jt(tt) {
      return tt.mainMs = 0, tt.renderMs = 0, tt.ticks = 0, tt.tickMs = 0, tt.rafs = 0, tt.pendingBefore = -1, tt.pendingMax = -1, tt.pendingAfter = -1, tt
    }

    function tp() {
      return Jt({})
    }
    class pp {
      constructor() {
        this.intervals = new Float64Array(St), this.totals = tp(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new wt, this.shown = 0, this.dropped = 0
      }
      reset() {
        Jt(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function hp() {
      const tt = Ut.b.get("openEverythingMenuName");
      return [null === tt ? null : bt.q[tt].toLowerCase(), Ut.b.get("openInGameMenuName")].filter((tt => null !== tt)).join("+") || "none"
    }
    class Lp {
      constructor() {
        this.longTasks = new Yt, this.loafScripts = function(tt, pt) {
          const ht = new It({
            openMenus: pt,
            log: tt => {
              (0, Gt.j)("frame", tt)
            },
            drain: () => {
              tt.drain()
            }
          });
          return "loaf" !== tt.kind || (tt.listen((tt => {
            ht.onEntry(tt)
          })), kt.m.subscribe("gameJoined", (() => {
            ht.joined(performance.now())
          })), kt.m.subscribe("gamePlayable", (() => {
            ht.playable(performance.now())
          })), (0, Gt.x)((() => {
            ht.hide()
          })), ht.lateStart(performance.now())), ht
        }(this.longTasks, hp), this.summary = new pp, this.current = tp(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = zt, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Nt, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (tt, pt, ht, Rt, At, bt) => {
          this.ahead = tt.headerWord(Lt.K.Pacing) & Lt.gb.AheadMask, this.frame(pt, ht, Rt, At, tt.headerWord(Lt.K.RenderUs) / 1e3, tt.headerWord(Lt.K.TicksRun), bt, tt.headerWord(Lt.K.RenderPending))
        }, this.wasmPeekPaced = tt => {
          const pt = performance.now();
          this.frame(pt, pt, "paced", tt, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (tt, pt, ht) => {
          this.frame(tt, pt, "drawn", ht, pt - tt, 0, 0, -1)
        }, this.jsTick = tt => {
          this.current.mainMs += tt, this.current.ticks++, this.current.tickMs += tt
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const tt = performance.now();
          let pt = 0;
          for (const ht of this.waiting) {
            if (ht.dueMs > tt) {
              this.waiting[pt++] = ht;
              continue
            }
            const Lt = [`long frame ${(0,At.c)(ht.intervalMs)} ms ending at ${(0,At.c)(ht.endMs)} ms: main ${(0,At.c)(ht.mainMs)} (render ${(0,At.c)(ht.renderMs)}, ${ht.ticks} ticks ${(0,At.c)(ht.tickMs)}), outside ${(0,At.c)(ht.intervalMs-ht.mainMs)}`, `${ht.rafs} rafs`];
            ht.pendingBefore >= 0 && Lt.push(`pending ${ht.pendingBefore} -> ${ht.pendingAfter} (max ${ht.pendingMax})`), Lt.push(this.longTasks.describe(ht.endMs - ht.intervalMs, ht.endMs)), (0, Gt.j)("frame", Lt.join("; "))
          }
          this.waiting.length = pt, pt > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - tt))
        }, this.flush = () => {
          this.flushTimer = null;
          const tt = performance.now(),
            pt = Math.round((tt - this.lastFlushMs) / 1e3);
          this.lastFlushMs = tt, this.scheduleFlush();
          if (this.logSummary(pt) || this.inGameSinceFlush) {
            const pt = this.loadLine.take(tt);
            null !== pt && (0, Gt.j)("frame", pt)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(tt, pt) {
        var ht;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Gt.j)("frame", `start: ${tt} client, ${pt}, dpr ${window.devicePixelRatio}, long tasks ${null!==(ht=this.longTasks.kind)&&void 0!==ht?ht:"n/a"}; a summary each ${xt/1e3} s in game (${Ht/1e3} s for the first ${Vt/1e3} s), outliers over ${ct} ms`)
      }
      setLoadCounts(tt) {
        this.loadLine.setSource(tt)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const tt = performance.now() - this.startedMs < Vt;
        this.flushTimer = setTimeout(this.flush, tt ? Ht : xt)
      }
      frame(tt, pt, ht, Lt, At, bt, Ut, Gt) {
        if (!Lt) return this.restart(), void(this.lastPending = Gt);
        const et = this.current;
        (0, Rt.b)(ht) ? (this.lastDrawnStartMs >= 0 && (et.pendingAfter = this.lastPending, this.closeInterval(tt - this.lastDrawnStartMs, tt)), this.lastDrawnStartMs = tt, Jt(et).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(ht, pt - this.lastDrawnStartMs, this.ahead), et.mainMs += pt - tt, et.renderMs += At, et.ticks += bt, et.tickMs += Ut, et.pendingMax = Math.max(et.pendingMax, Gt), this.lastPending = Gt, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Gt)
      }
      closeInterval(tt, pt) {
        const ht = this.summary,
          Lt = this.current;
        ht.frames < St && (ht.intervals[ht.frames] = tt), ht.frames++, ht.maxMs = Math.max(ht.maxMs, tt);
        const Rt = ht.totals;
        Rt.mainMs += Lt.mainMs, Rt.renderMs += Lt.renderMs, Rt.ticks += Lt.ticks, Rt.tickMs += Lt.tickMs, Rt.rafs += Lt.rafs, tt > 50 && ht.slow++, tt > ct && this.outlier(tt, pt)
      }
      outlier(tt, pt) {
        const ht = Math.floor((pt - this.lastRefillMs) / Et);
        ht > 0 && (this.tokens = Math.min(zt, this.tokens + ht), this.lastRefillMs += ht * Et), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: pt,
          intervalMs: tt,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(tt) {
        const pt = this.summary,
          ht = pt.totals;
        if (0 === pt.frames) return pt.undrawn.count > 0 && (0, Gt.j)("frame", `${tt}s: no frames drawn, ${pt.undrawn.describe()}; pending max ${ht.pendingMax}`), pt.undrawn.count > 0;
        const Lt = pt.intervals.subarray(0, Math.min(pt.frames, St)).sort(),
          Rt = [`${pt.frames} frames, median ${(0,At.c)((0,At.e)(Lt,.5))} p95 ${(0,At.c)((0,At.e)(Lt,.95))} max ${(0,At.c)(pt.maxMs)} ms, ${pt.slow} over 50, ${pt.shown+pt.dropped} over ${ct}`, `${ht.rafs} rafs, ${pt.undrawn.describe()}`, `main ${(0,At.c)(ht.mainMs)} ms (render ${(0,At.c)(ht.renderMs)}, ${ht.ticks} ticks ${(0,At.c)(ht.tickMs)})`];
        return ht.pendingMax >= 0 && Rt.push(`pending max ${ht.pendingMax}`), this.ahead >= 0 && Rt.push(`${this.ahead} frames ahead`), Rt.push(`outliers ${pt.shown} logged, ${pt.dropped} dropped`), this.loafScripts.dropped > 0 && Rt.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Gt.j)("frame", `${tt}s: ${Rt.join("; ")}`), !0
      }
    }
    let Rp = null;

    function Ap(tt, pt) {
      return Rp ??= new Lp, jt || (jt = !0, kt.m.subscribe("gameJoined", (() => {
        null !== lt && (clearTimeout(lt), lt = null)
      })), kt.m.subscribe("gamePlayable", (() => {
        const tt = (0, Bt.g)();
        null !== tt ? (Xt("at playable", tt.atJoin, tt.joinedMs), lt = setTimeout((() => {
          lt = null, Xt(Dt / 1e3 + " s after playable", tt.atJoin, tt.joinedMs)
        }), Dt)) : (0, Gt.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, st.k)(), vt(), Rp.start(tt, pt), Rp
    }
  },
  11442: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ot,
      g: () => Tt,
      i: () => mt,
      k: () => kt
    });
    var Lt = ht(26),
      Rt = ht(11446),
      At = ht(2792);
    const bt = 40;
    let Ut = !1,
      Gt = 0;

    function et() {
      let tt = 0;
      return pt => {
        tt >= bt || (tt++, (0, At.j)("frame", `${pt} at ${(0,Rt.c)(performance.now())} ms${tt===bt?" (last of these lines)":""}`))
      }
    }

    function kt() {
      if (Gt = 0, Ut) return;
      Ut = !0;
      const tt = et();
      Lt.m.subscribe("cameraZoomSet", (pt => {
        0 === Gt && pt > 0 ? tt(`zoom left first person (to ${pt.toFixed(1)})`) : Gt > 0 && 0 === pt && tt("zoom back to first person"), Gt = pt
      }));
      const pt = et(),
        ht = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Rt, At] of Object.entries(ht)) Lt.m.subscribe(Rt, (() => {
        pt(`emote wheel asked for (${At})`)
      }))
    }

    function mt(tt, pt, ht) {
      (0, At.m)("frame") && (0, At.j)("frame", `${tt} prewarm ${pt} after ${Math.round(ht)} ms, at ${(0,Rt.c)(performance.now())} ms`)
    }

    function Tt(tt, pt, ht) {
      (0, At.m)("frame") && (0, At.j)("frame", `emote wheel drawn closed (opacity ${ht}) ${tt} after ${Math.round(pt)} ms, at ${(0,Rt.c)(performance.now())} ms`)
    }

    function Ot() {
      (0, At.m)("frame") && (0, At.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Rt.c)(performance.now())} ms`)
    }
  },
  37254: (tt, pt, ht) => {
    function Lt(tt) {
      return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
    }
    ht.d(pt, {
      e: () => Rt,
      f: () => Lt
    });
    class Rt {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(tt) {
        this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(tt) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? tt - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37243: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => rt,
      g: () => Ot,
      h: () => kt,
      k: () => mt,
      o: () => Gt,
      s: () => et,
      v: () => Ut
    });
    var Lt = ht(2792),
      Rt = ht(26);
    const At = {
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

    function bt() {
      return (0, Lt.m)("frame")
    }

    function Ut(tt, pt) {
      if (!bt()) return pt();
      const ht = performance.now();
      try {
        return pt()
      } finally {
        const pt = performance.now() - ht;
        At[tt] += pt, At.maxMs = Math.max(At.maxMs, pt)
      }
    }

    function Gt(tt) {
      bt() && (tt ? At.modelPageDraws++ : At.pageDraws++)
    }

    function et() {
      bt() && At.workerDraws++
    }

    function kt() {
      bt() && At.workerAskedMs < 0 && (At.workerAskedMs = performance.now())
    }

    function mt() {
      bt() && At.workerStartedMs < 0 && (At.workerStartedMs = performance.now())
    }
    let Tt = null;

    function Ot() {
      return Tt
    }

    function rt() {
      return {
        ...At
      }
    }
    Rt.m.subscribe("gameJoined", (() => {
      bt() && (At.maxMs = 0, Tt = {
        atJoin: rt(),
        joinedMs: performance.now()
      })
    }))
  },
  37234: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      i: () => Lt
    });
    const Lt = "bloxd-wasm-joined",
      Rt = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);