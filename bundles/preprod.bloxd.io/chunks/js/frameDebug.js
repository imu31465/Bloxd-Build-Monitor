export const id = 45;
export const ids = [45];
export const modules = {
  38618: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      g: () => Re,
      i: () => Qe,
      j: () => te,
      m: () => xe,
      p: () => Ye
    });
    var Me = Ne(2398);
    let qe = !1;
    const ye = [];

    function Ye(ee) {
      if (ee !== qe) {
        qe = ee;
        for (const ee of ye) ee()
      }
    }

    function te(ee) {
      ye.push(ee)
    }

    function le() {
      return qe
    }
    const se = [];

    function Qe() {
      for (const ee of se) ee()
    }

    function xe(ee) {
      se.push(ee)
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return qe || (0, Me.isTextEntry)(ee)
    }
  },
  12838: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Pe * ee.length))]
    }

    function qe(ee) {
      return ee.toFixed(1)
    }
    Ne.d(Pe, {
      d: () => qe,
      h: () => Me
    })
  },
  38603: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      FIRST_SUMMARIES_FOR_MS: () => Ie,
      FIRST_SUMMARY_MS: () => fe,
      FrameDebugLog: () => MP,
      OUTLIER_BURST: () => Oe,
      OUTLIER_MS: () => ie,
      OUTLIER_REFILL_MS: () => ce,
      SUMMARY_MS: () => Ce,
      startFrameDebug: () => yP
    });
    var Me = Ne(7850),
      qe = Ne(7841),
      ye = Ne(12838),
      Ye = Ne(1723),
      te = Ne(7707),
      le = Ne(1389),
      se = Ne(1381),
      Qe = Ne(1740),
      xe = Ne(29),
      Re = Ne(38607);
    const Le = 9e4;

    function me(ee) {
      requestAnimationFrame((() => {
        setTimeout(ee, 0)
      }))
    }

    function he(ee) {
      return performance.getEntriesByName(ee, "mark").map((ee => ee.startTime))
    }

    function ue(ee) {
      return function(ee) {
        if (ee.length <= 70) return ee;
        const Pe = Math.floor(33.5);
        return `${ee.slice(0,Pe)}...${ee.slice(ee.length-(67-Pe))}`
      }(ee.replace(/^https?:\/\//, ""))
    }

    function He(ee) {
      return {
        source: (0, Qe.n)(ee.sourceURL, 1 / 0),
        invoker: (0, Qe.h)(ee.invoker, ee.invokerType, 1 / 0)
      }
    }

    function Xe(ee) {
      const {
        source: Pe,
        invoker: Ne
      } = He(ee), Me = [ee.invokerType || "-"];
      Ne !== Pe && Me.push(ue(Ne)), Me.push(`src ${""===Pe?"-":ue(Pe)}`), ee.sourceCharPosition >= 0 && Me.push(`@${ee.sourceCharPosition}`);
      const qe = (0, Qe.e)(ee.sourceFunctionName).slice(0, 70);
      return "" !== qe && Me.push(`fn ${qe}`), Me.join(" ")
    }

    function de(ee) {
      const {
        source: Pe,
        invoker: Ne
      } = He(ee);
      return [ee.invokerType, Ne, Pe, ee.sourceFunctionName, ee.sourceCharPosition].join("\n")
    }

    function Ve(ee, Pe) {
      const Ne = Pe.startTime + Pe.duration;
      return Ne > ee.joinMs && Ne <= ee.untilMs && (null === ee.endedAtMs || Pe.startTime <= ee.endedAtMs)
    }
    class Fe {
      constructor(ee) {
        var Pe, Ne;
        this.deps = ee, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ee = this.window;
          if (null === ee) return;
          ee.endedAtMs = performance.now();
          const Pe = () => {
            this.window === ee && this.close()
          };
          ee.timer = setTimeout(Pe, 15e3), this.afterNextFrame(Pe)
        }, this.marks = null !== (Pe = ee.marks) && void 0 !== Pe ? Pe : he, this.afterNextFrame = null !== (Ne = ee.afterNextFrame) && void 0 !== Ne ? Ne : me
      }
      onEntry(ee) {
        const Pe = ee.startTime + ee.duration,
          Ne = this.window,
          Me = this.cutWindow,
          qe = this.loggedWindow;
        if (null !== Me && Ve(Me, ee) ? this.addToWindow(Me, ee) : null !== Ne && Ve(Ne, ee) ? this.addToWindow(Ne, ee) : null !== qe && Ve(qe, ee) && qe.lateFrames < 3 && (qe.lateFrames++, this.logLateFrame(qe, ee)), Math.max(ee.blockingDuration, (0, Qe.m)(ee)) < 1e3) return;
        const ye = this.marks(Re.e)[0];
        void 0 === ye || Pe <= ye || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ee)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ee) {
        var Pe;
        const Ne = null !== (Pe = this.marks(Re.e).at(-1)) && void 0 !== Pe ? Pe : ee;
        if (Ne === this.lastOpenedJoinMs) return;
        const Me = this.window;
        this.open(Ne, ee, !1), null !== Me && (clearTimeout(Me.timer), Me.untilMs = Ne, this.cutWindow = Me, this.deps.drain(), this.cutWindow = null, this.logWindow(Me, "cut by join"))
      }
      playable(ee) {
        const Pe = this.window;
        if (null === Pe || null !== Pe.firstView || null !== Pe.endedAtMs) return;
        const Ne = this.marks(Re.d).at(-1);
        this.setFirstView(Pe, void 0 !== Ne && Ne > Pe.joinMs ? {
          atMs: Ne,
          anchor: "mark"
        } : {
          atMs: ee,
          anchor: "playable event"
        }, ee)
      }
      lateStart(ee) {
        const Pe = this.marks(Re.e).at(-1);
        if (void 0 === Pe || Pe === this.lastOpenedJoinMs || ee - Pe >= Le) return;
        const Ne = this.open(Pe, ee, !0),
          Me = this.marks(Re.d).at(-1);
        void 0 !== Me && Me > Pe && this.setFirstView(Ne, {
          atMs: Me,
          anchor: "mark"
        }, ee)
      }
      hide() {
        const ee = this.window;
        null === ee || ee.hiddenLogged || (ee.hiddenLogged = !0, this.deps.drain(), this.logWindow(ee, "so far, tab hidden"))
      }
      open(ee, Pe, Ne) {
        this.lastOpenedJoinMs = ee;
        const Me = {
          joinMs: ee,
          lateStart: Ne,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ee + Le - Pe)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Me, Me
      }
      setFirstView(ee, Pe, Ne) {
        ee.firstView = Pe, clearTimeout(ee.timer);
        const Me = Math.min(Pe.atMs + 2e4, ee.joinMs + Le);
        ee.timer = setTimeout(this.timedOut, Math.max(0, Me - Ne))
      }
      addToWindow(ee, Pe) {
        ee.frames++, ee.durationMs += Pe.duration, ee.blockingMs += Pe.blockingDuration, ee.scriptMs += (0, Qe.m)(Pe);
        for (const Ne of Pe.scripts) {
          const Pe = de(Ne),
            Me = ee.keys.get(Pe);
          void 0 !== Me ? (Me.ms += Ne.duration, Me.count++) : ee.keys.size < 64 ? ee.keys.set(Pe, {
            ms: Ne.duration,
            count: 1,
            names: Xe(Ne)
          }) : ee.otherMs += Ne.duration
        }
      }
      close() {
        this.deps.drain();
        const ee = this.window;
        null !== ee && (this.window = null, clearTimeout(ee.timer), this.logWindow(ee, null), this.loggedWindow = ee)
      }
      logLateFrame(ee, Pe) {
        this.deps.log(`join late frame (window from ${Math.round(ee.joinMs)} ms): ${Math.round(Pe.duration)} ms at ${Math.round(Pe.startTime)} ms, blocking ${Math.round(Pe.blockingDuration)}, script ${Math.round((0,Qe.m)(Pe))}`);
        const Ne = [...Pe.scripts].sort(((ee, Pe) => Pe.duration - ee.duration))[0];
        void 0 !== Ne && this.deps.log(`join late s1 ${Math.round(Ne.duration)} ms ${Xe(Ne)}`)
      }
      logWindow(ee, Pe) {
        var Ne;
        const Me = null !== (Ne = ee.endedAtMs) && void 0 !== Ne ? Ne : performance.now(),
          qe = [null === ee.firstView ? "no first view yet" : `first view +${((ee.firstView.atMs-ee.joinMs)/1e3).toFixed(1)} s (${ee.firstView.anchor})`, `window ${((Me-ee.joinMs)/1e3).toFixed(1)} s`, `${ee.frames} frames ${Math.round(ee.durationMs)} ms, blocking ${Math.round(ee.blockingMs)}, script ${Math.round(ee.scriptMs)}`, `keys ${ee.keys.size} (other ${Math.round(ee.otherMs)} ms)`];
        null !== Pe && qe.push(Pe), this.deps.log(`join loafs${ee.lateStart?" (late start)":""}: ${qe.join(", ")}`);
        [...ee.keys.values()].sort(((ee, Pe) => Pe.ms - ee.ms)).slice(0, 5).forEach(((ee, Pe) => {
          this.deps.log(`join s${Pe+1} ${Math.round(ee.ms)} ms x${ee.count} ${ee.names}`)
        }))
      }
      logLongFrame(ee) {
        const Pe = ee.startTime + ee.duration,
          Ne = ee.renderStart > 0 ? Pe - ee.renderStart : 0,
          Me = ee.styleAndLayoutStart > 0 ? Pe - ee.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ee.duration)} ms at ${Math.round(ee.startTime)} ms: blocking ${Math.round(ee.blockingDuration)}, script ${Math.round((0,Qe.m)(ee))}, render ${Math.round(Ne)}, style/layout ${Math.round(Me)}, ${ee.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ee.scripts].sort(((ee, Pe) => Pe.duration - ee.duration)).slice(0, 3).forEach(((ee, Pe) => {
          this.deps.log(`loaf s${Pe+1} ${Math.round(ee.duration)} ms forced ${Math.round(ee.forcedStyleAndLayoutDuration)} ${Xe(ee)}`)
        }))
      }
    }
    var Se = Ne(1747);
    class Ze {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ee => {
          var Pe;
          const Ne = ee;
          this.add(Ne.startTime, Ne.duration, Ne.blockingDuration, (0, Qe.m)(Ne)), null === (Pe = this.listener) || void 0 === Pe || Pe.call(this, Ne)
        }, this.onLongTask = ee => {
          this.add(ee.startTime, ee.duration, 0, 0)
        }, this.loafObserver = (0, Se.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Se.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ee) {
        this.listener = ee
      }
      drain() {
        var ee;
        null === (ee = this.loafObserver) || void 0 === ee || ee.takeRecords().forEach(this.onLongFrame)
      }
      add(ee, Pe, Ne, Me) {
        this.entries.set([ee, Pe, Ne, Me], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ee, Pe) {
        if (null === this.kind) return "long tasks n/a";
        let Ne = 0,
          Me = 0,
          qe = 0,
          ye = 0;
        for (let te = 0; te < this.size; te++) {
          const Ye = 4 * te,
            le = this.entries[Ye] + this.entries[Ye + 1];
          le > ee && le <= Pe + 2 && (Ne++, Me += this.entries[Ye + 1], qe += this.entries[Ye + 2], ye += this.entries[Ye + 3])
        }
        const Ye = "loaf" === this.kind && Ne > 0 ? ` (blocking ${qe.toFixed(0)}, script ${ye.toFixed(0)})` : "";
        return `${Ne} ${this.kind} ${Me.toFixed(0)} ms${Ye}`
      }
    }
    var je = Ne(38609);
    const Ke = 1e4;

    function ze(ee) {
      return Math.round(ee).toString()
    }

    function We(ee, Pe) {
      return ee < 0 ? "not yet" : ee < Pe ? "before the join" : `+${((ee-Pe)/1e3).toFixed(1)} s`
    }
    let ke = !1,
      De = null;

    function Je(ee, Pe, Ne) {
      (0, Ye.l)("frame", function(ee, Pe, Ne, Me, qe) {
        const ye = Ne.textureMs - Pe.textureMs,
          Ye = Ne.rasterMs - Pe.rasterMs,
          te = Ne.encodeMs - Pe.encodeMs,
          le = Ne.modelMs - Pe.modelMs,
          se = Ne.pageDraws - Pe.pageDraws,
          Qe = Ne.modelPageDraws - Pe.modelPageDraws;
        return `icons ${ee} (${We(qe,Me)}): page ${se+Qe} drawn (models ${Qe}), ${ze(ye+Ye+te+le)} ms main thread (textures ${ze(ye)}, raster ${ze(Ye)}, encode ${ze(te)}, models ${ze(le)}), longest piece ${ze(Ne.maxMs)} ms; worker ${Ne.workerDraws-Pe.workerDraws} drawn, asked ${We(Ne.workerAskedMs,Me)}, started ${We(Ne.workerStartedMs,Me)}`
      }(ee, Pe, (0, je.e)(), Ne, performance.now()))
    }
    var ve = Ne(12830),
      pe = Ne(38618);
    const Ae = 250,
      ne = 40,
      Ue = 240,
      we = "ChatInput";
    let Ee = !1;

    function Te(ee) {
      let Pe = 0;
      return Ne => {
        Pe >= ee || (Pe++, (0, Ye.l)("frame", `${Ne}${Pe===ee?" (last of these lines)":""}`))
      }
    }

    function oe() {
      if (Ee) return;
      Ee = !0;
      const ee = Te(ne),
        Pe = Te(ne),
        Ne = Te(Ue);
      let Me = 0,
        qe = !1,
        Ye = 0,
        te = 0,
        le = 0,
        se = 0,
        Qe = null;

      function xe() {
        null !== Qe && (clearTimeout(Qe), Qe = null), 0 !== le && (Ne(`chat keys ${le} in ${(0,ye.d)(performance.now()-se)} ms from ${(0,ye.d)(se)} ms`), le = 0, te++)
      }

      function Re() {
        let Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Me = performance.now(), qe = !1, Ye = 0, te = 0, ee(`chat ${Pe?"already open":"opened"} at ${(0,ye.d)(Me)} ms`)
      }(0, pe.j)((() => {
        (0, pe.c)() ? Re(): function() {
          xe();
          const ee = performance.now();
          Pe(`chat closed (${qe?"sent":"not sent"}) at ${(0,ye.d)(ee)} ms: open ${(0,ye.d)(ee-Me)} ms, ${Ye} keys in ${te} batches`)
        }()
      })), (0, pe.m)((() => {
        (0, pe.c)() && (qe = !0)
      })), document.addEventListener("input", (ee => {
        (0, pe.c)() && ee.target instanceof HTMLElement && ee.target.classList.contains(we) && (Ye++, 0 === le && (se = performance.now(), Qe = setTimeout(xe, Ae)), le++)
      }), {
        capture: !0,
        passive: !0
      }), (0, pe.c)() && Re(!0)
    }
    var ge = Ne(38623);

    function Ge(ee, Pe) {
      return Pe < 0 || ee < Pe ? ee : ee - Pe
    }
    class re {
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
        }, this.lastMs = 0, this.hidden = new ge.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ee) {
        this.source = ee
      }
      start(ee) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ee
      }
      take(ee) {
        var Pe;
        const Ne = [];
        if (!0 === (null === (Pe = this.source) || void 0 === Pe ? void 0 : Pe.call(this, this.now)) && (Me = this.now, qe = this.before, Me.chunksReceived !== qe.chunksReceived || Me.chunksCancelled !== qe.chunksCancelled || Me.chunksStored !== qe.chunksStored || Me.jobsSent !== qe.jobsSent || Me.jobsDone !== qe.jobsDone || Me.jobsInFlight !== qe.jobsInFlight || Me.workersLive !== qe.workersLive || Me.workersRetired !== qe.workersRetired)) {
          Ne.push(function(ee, Pe) {
            const Ne = [`chunks +${Ge(ee.chunksReceived,Pe.chunksReceived)} got`, `+${Ge(ee.chunksCancelled,Pe.chunksCancelled)} cancelled`];
            ee.chunksStored >= 0 && Ne.push(`${ee.chunksStored} stored`);
            const Me = `jobs +${Ge(ee.jobsSent,Pe.jobsSent)} sent, +${Ge(ee.jobsDone,Pe.jobsDone)} done, ${ee.jobsInFlight} in flight`;
            return `${Ne.join(", ")}; ${Me}; workers ${ee.workersLive} live, ${ee.workersRetired} retired`
          }(this.now, this.before));
          const ee = this.before;
          this.before = this.now, this.now = ee
        }
        var Me, qe;
        const ye = this.hidden.totals(ee),
          Ye = ye.changes - this.hiddenBefore.changes,
          te = ye.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Ye > 0 || te > 0) && (Ne.push((0, ge.e)({
            changes: Ye,
            hiddenMs: te
          })), this.hiddenBefore = ye), 0 === Ne.length) return null;
        const le = `load ${Math.round((ee-this.lastMs)/1e3)}s: ${Ne.join("; ")}`;
        return this.lastMs = ee, le
      }
    }
    class Be {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ee, Pe, Ne) {
        this.count++, "paced" === ee ? this.paced++ : "skipped" === ee && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Pe, this.longestAhead = Ne)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ee = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ee} other, longest ${this.longest} in ${(0,ye.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Ce = 2e4,
      fe = 5e3,
      Ie = 6e4,
      ie = 250,
      Oe = 10,
      ce = 6e4,
      ae = 8192;

    function be(ee) {
      return ee.mainMs = 0, ee.renderMs = 0, ee.ticks = 0, ee.tickMs = 0, ee.rafs = 0, ee.pendingBefore = -1, ee.pendingMax = -1, ee.pendingAfter = -1, ee
    }

    function eP() {
      return be({})
    }
    class PP {
      constructor() {
        this.intervals = new Float64Array(ae), this.totals = eP(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Be, this.shown = 0, this.dropped = 0
      }
      reset() {
        be(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function NP() {
      var ee, Pe;
      const Ne = se.h.stack();
      return [null !== (ee = null === (Pe = (0, te.h)(Ne)) || void 0 === Pe ? void 0 : Pe.toLowerCase()) && void 0 !== ee ? ee : null, (0, le.w)(Ne)].filter((ee => null !== ee)).join("+") || "none"
    }
    class MP {
      constructor() {
        this.longTasks = new Ze, this.loafScripts = function(ee, Pe) {
          const Ne = new Fe({
            openMenus: Pe,
            log: ee => {
              (0, Ye.l)("frame", ee)
            },
            drain: () => {
              ee.drain()
            }
          });
          return "loaf" !== ee.kind || (ee.listen((ee => {
            Ne.onEntry(ee)
          })), xe.l.subscribe("gameJoined", (() => {
            Ne.joined(performance.now())
          })), xe.l.subscribe("gamePlayable", (() => {
            Ne.playable(performance.now())
          })), (0, Ye.B)((() => {
            Ne.hide()
          })), Ne.lateStart(performance.now())), Ne
        }(this.longTasks, NP), this.summary = new PP, this.current = eP(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Oe, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new re, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ee, Pe, Ne, qe, ye, Ye) => {
          this.ahead = ee.headerWord(Me.K.Pacing) & Me.fb.AheadMask, this.frame(Pe, Ne, qe, ye, ee.headerWord(Me.K.RenderUs) / 1e3, ee.headerWord(Me.K.TicksRun), Ye, ee.headerWord(Me.K.RenderPending))
        }, this.wasmPeekPaced = ee => {
          const Pe = performance.now();
          this.frame(Pe, Pe, "paced", ee, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ee, Pe, Ne) => {
          this.frame(ee, Pe, "drawn", Ne, Pe - ee, 0, 0, -1)
        }, this.jsTick = ee => {
          this.current.mainMs += ee, this.current.ticks++, this.current.tickMs += ee
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ee = performance.now();
          let Pe = 0;
          for (const Ne of this.waiting) {
            if (Ne.dueMs > ee) {
              this.waiting[Pe++] = Ne;
              continue
            }
            const Me = [`long frame ${(0,ye.d)(Ne.intervalMs)} ms ending at ${(0,ye.d)(Ne.endMs)} ms: main ${(0,ye.d)(Ne.mainMs)} (render ${(0,ye.d)(Ne.renderMs)}, ${Ne.ticks} ticks ${(0,ye.d)(Ne.tickMs)}), outside ${(0,ye.d)(Ne.intervalMs-Ne.mainMs)}`, `${Ne.rafs} rafs`];
            Ne.pendingBefore >= 0 && Me.push(`pending ${Ne.pendingBefore} -> ${Ne.pendingAfter} (max ${Ne.pendingMax})`), Me.push(this.longTasks.describe(Ne.endMs - Ne.intervalMs, Ne.endMs)), (0, Ye.l)("frame", Me.join("; "))
          }
          this.waiting.length = Pe, Pe > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ee))
        }, this.flush = () => {
          this.flushTimer = null;
          const ee = performance.now(),
            Pe = Math.round((ee - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ee, this.scheduleFlush();
          if (this.logSummary(Pe) || this.inGameSinceFlush) {
            const Pe = this.loadLine.take(ee);
            null !== Pe && (0, Ye.l)("frame", Pe)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ee, Pe) {
        var Ne;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Ye.l)("frame", `start: ${ee} client, ${Pe}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Ne=this.longTasks.kind)&&void 0!==Ne?Ne:"n/a"}; a summary each ${Ce/1e3} s in game (${fe/1e3} s for the first ${Ie/1e3} s), outliers over ${ie} ms`)
      }
      setLoadCounts(ee) {
        this.loadLine.setSource(ee)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ee = performance.now() - this.startedMs < Ie;
        this.flushTimer = setTimeout(this.flush, ee ? fe : Ce)
      }
      frame(ee, Pe, Ne, Me, ye, Ye, te, le) {
        if (!Me) return this.restart(), void(this.lastPending = le);
        const se = this.current;
        (0, qe.d)(Ne) ? (this.lastDrawnStartMs >= 0 && (se.pendingAfter = this.lastPending, this.closeInterval(ee - this.lastDrawnStartMs, ee)), this.lastDrawnStartMs = ee, be(se).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Ne, Pe - this.lastDrawnStartMs, this.ahead), se.mainMs += Pe - ee, se.renderMs += ye, se.ticks += Ye, se.tickMs += te, se.pendingMax = Math.max(se.pendingMax, le), this.lastPending = le, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, le)
      }
      closeInterval(ee, Pe) {
        const Ne = this.summary,
          Me = this.current;
        Ne.frames < ae && (Ne.intervals[Ne.frames] = ee), Ne.frames++, Ne.maxMs = Math.max(Ne.maxMs, ee), (0, ve.w)(ee);
        const qe = Ne.totals;
        qe.mainMs += Me.mainMs, qe.renderMs += Me.renderMs, qe.ticks += Me.ticks, qe.tickMs += Me.tickMs, qe.rafs += Me.rafs, ee > 50 && Ne.slow++, ee > ie && this.outlier(ee, Pe)
      }
      outlier(ee, Pe) {
        const Ne = Math.floor((Pe - this.lastRefillMs) / ce);
        Ne > 0 && (this.tokens = Math.min(Oe, this.tokens + Ne), this.lastRefillMs += Ne * ce), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Pe,
          intervalMs: ee,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ee) {
        const Pe = this.summary,
          Ne = Pe.totals;
        if (0 === Pe.frames) return Pe.undrawn.count > 0 && (0, Ye.l)("frame", `${ee}s: no frames drawn, ${Pe.undrawn.describe()}; pending max ${Ne.pendingMax}`), Pe.undrawn.count > 0;
        const Me = Pe.intervals.subarray(0, Math.min(Pe.frames, ae)).sort(),
          qe = [`${Pe.frames} frames, median ${(0,ye.d)((0,ye.h)(Me,.5))} p95 ${(0,ye.d)((0,ye.h)(Me,.95))} max ${(0,ye.d)(Pe.maxMs)} ms, ${Pe.slow} over 50, ${Pe.shown+Pe.dropped} over ${ie}`, `${Ne.rafs} rafs, ${Pe.undrawn.describe()}`, `main ${(0,ye.d)(Ne.mainMs)} ms (render ${(0,ye.d)(Ne.renderMs)}, ${Ne.ticks} ticks ${(0,ye.d)(Ne.tickMs)})`];
        return Ne.pendingMax >= 0 && qe.push(`pending max ${Ne.pendingMax}`), this.ahead >= 0 && qe.push(`${this.ahead} frames ahead`), qe.push(`outliers ${Pe.shown} logged, ${Pe.dropped} dropped`), this.loafScripts.dropped > 0 && qe.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Ye.l)("frame", `${ee}s: ${qe.join("; ")}`), !0
      }
    }
    let qP = null;

    function yP(ee, Pe) {
      return qP ??= new MP, (0, ve.J)(Pe.split(",", 1)[0]), ke || (ke = !0, xe.l.subscribe("gameJoined", (() => {
        null !== De && (clearTimeout(De), De = null)
      })), xe.l.subscribe("gamePlayable", (() => {
        const ee = (0, je.i)();
        null !== ee ? (Je("at playable", ee.atJoin, ee.joinedMs), De = setTimeout((() => {
          De = null, Je(Ke / 1e3 + " s after playable", ee.atJoin, ee.joinedMs)
        }), Ke)) : (0, Ye.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, ve.K)(), oe(), qP.start(ee, Pe), qP
    }
  },
  12830: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => de,
      F: () => me,
      J: () => De,
      K: () => Le,
      b: () => ue,
      f: () => he,
      g: () => Ve,
      j: () => ne,
      m: () => He,
      q: () => ve,
      s: () => Ae,
      w: () => je,
      z: () => Xe
    });
    var Me = Ne(29),
      qe = Ne(12835),
      ye = Ne(12838),
      Ye = Ne(1723);
    const te = 40;
    let le = !1,
      se = null,
      Qe = null,
      xe = 0;

    function Re() {
      let ee = 0;
      return Pe => {
        ee >= te || (ee++, (0, Ye.l)("frame", `${Pe} at ${(0,ye.d)(performance.now())} ms${ee===te?" (last of these lines)":""}`))
      }
    }

    function Le() {
      if (xe = 0, le) return;
      le = !0, document.hidden && (se = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (se = performance.now(), Qe = null) : Qe = performance.now()
      }));
      const ee = Re();
      Me.l.subscribe("cameraZoomSet", (Pe => {
        0 === xe && Pe > 0 ? ee(`zoom left first person (to ${Pe.toFixed(1)})`) : xe > 0 && 0 === Pe && ee("zoom back to first person"), xe = Pe
      }));
      const Pe = Re(),
        Ne = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [qe, ye] of Object.entries(Ne)) Me.l.subscribe(qe, (() => {
        Pe(`emote wheel asked for (${ye})`)
      }))
    }

    function me(ee, Pe, Ne) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `${ee} prewarm ${Pe} after ${Math.round(Ne)} ms, at ${(0,ye.d)(performance.now())} ms`)
    }

    function he(ee, Pe) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `chat effect prewarm scope ${ee}, worn in the room: [${Pe.join(", ")}], at ${(0,ye.d)(performance.now())} ms`)
    }

    function ue(ee, Pe, Ne) {
      if ((0, Ye.p)("frame")) {
        const Me = "menu" === Ne ? "for the menu's tiles" : "for a player present";
        (0, Ye.l)("frame", `chat effect prewarm drew ${ee} ${Me} after ${Math.round(Pe)} ms, at ${(0,ye.d)(performance.now())} ms`)
      }
    }

    function He(ee, Pe, Ne) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `emote wheel drawn closed (opacity ${Ne}) ${ee} after ${Math.round(Pe)} ms, at ${(0,ye.d)(performance.now())} ms`)
    }

    function Xe(ee, Pe, Ne) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `join wait prewarm ${ee} ${Pe} after ${Math.round(Ne)} ms, at ${(0,ye.d)(performance.now())} ms`)
    }

    function de(ee) {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `join wait prewarm off (${ee}), at ${(0,ye.d)(performance.now())} ms`)
    }

    function Ve() {
      (0, Ye.p)("frame") && (0, Ye.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ye.d)(performance.now())} ms`)
    }
    const Fe = 1e3,
      Se = 5e3,
      Ze = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function je(ee) {
      var Pe;
      Ze.watching && (Ze.frames++, Ze.longestMs = Math.max(Ze.longestMs, ee), null !== (Pe = We) && void 0 !== Pe && Pe.tailOver && pe())
    }
    let Ke = "unknown",
      ze = null,
      We = null,
      ke = 0;

    function De(ee) {
      Ke = ee
    }

    function Je(ee) {
      return ee.join(",")
    }

    function ve(ee, Pe) {
      ze = {
        atMs: performance.now(),
        by: ee,
        slots: Je(Pe)
      }
    }

    function pe() {
      var ee;
      const Pe = We;
      if (null === Pe) return;
      We = null, null !== Pe.timer && clearTimeout(Pe.timer);
      const {
        longestMs: Ne,
        frames: Me
      } = Ze;
      Ze.watching = !1;
      const qe = performance.now(),
        le = null !== (ee = Pe.closedMs) && void 0 !== ee ? ee : qe,
        se = `to ${Math.round(qe-le)} ms after its close ${Math.round(le-Pe.openedMs)} ms in`,
        Qe = 0 === Me ? "no drawn frames counted" : `longest frame ${(0,ye.d)(Ne)} ms of ${Me}`;
      ke++, (0, Ye.l)("frame", `${Pe.text}; ${Qe} ${se}${ke===te?" (last of these lines)":""}`)
    }

    function Ae(ee, Pe, Ne) {
      if (null !== We && null === We.closedMs) return;
      if (pe(), !(0, Ye.p)("frame") || ke >= te) return;
      const Me = performance.now(),
        le = (0, qe.e)(),
        xe = [`emote wheel opened (${ee}) at ${(0,ye.d)(Me)} ms`];
      null === ze ? xe.push("never drawn before", null === le ? "no render loss" : "a render loss before") : xe.push(`last drawn ${Math.round(Me-ze.atMs)} ms before (${ze.by})`, ze.slots === Je(Pe) ? "slots same" : "slots changed", null !== le && le >= ze.atMs ? "a render loss since" : "no render loss since"), xe.push(Ne ? "face drawn afresh" : "face same", function(ee) {
        return null === se ? "page not hidden since the frame topic started" : null === Qe ? `page hidden ${Math.round(ee-se)} ms before, not shown since` : `page last hidden ${Math.round(ee-se)} ms before (for ${Math.round(Qe-se)} ms)`
      }(Me), `backend ${Ke}`), We = {
        openedMs: Me,
        closedMs: null,
        tailOver: !1,
        text: xe.join(", "),
        timer: null
      }, Ze.longestMs = 0, Ze.frames = 0, Ze.watching = !0
    }

    function ne(ee) {
      ve("open", ee);
      const Pe = We;
      null !== Pe && null === Pe.closedMs && (Pe.closedMs = performance.now(), Pe.timer = setTimeout((() => {
        Pe.tailOver = !0, Pe.timer = setTimeout(pe, Se)
      }), Fe))
    }
  },
  7707: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => se,
      k: () => Le
    });
    var Me = Ne(2405),
      qe = Ne(1389);
    const ye = 300,
      Ye = 2e3,
      te = 500,
      le = 40;

    function se(ee) {
      const Pe = ee.findLast((ee => "dialog" !== ee.kind));
      return void 0 === Pe ? null : (0, qe.u)(Pe)
    }

    function Qe(ee) {
      const Pe = (null !== ee && void 0 !== ee ? ee : "").trim().replace(/[\s=,:]+/g, ".").slice(0, le);
      return "" === Pe ? "-" : Pe
    }

    function xe(ee) {
      return ee ? "1" : "0"
    }

    function Re(ee) {
      const Pe = new Map;
      let Ne = 0,
        Me = ee.everythingMenu(),
        qe = ee.inGameMenu(),
        le = "inventory" === qe && ee.chestOpen(),
        se = null,
        Re = !1;
      const Le = Me => {
        ee.defer((() => {
          (Pe => {
            if (!Re) {
              if (Ne === ye) return Re = !0, void ee.log(`menu line cap reached: ${ye} lines logged this page load`);
              Ne++, ee.log(Pe)
            }
          })(`${Me} ${function(ee,Pe){const Ne=[...ee].filter((ee=>{let[,Ne]=ee;return Pe-Ne<=Ye})).sort(((ee,Pe)=>Pe[1]-ee[1])).map((ee=>{let[Ne,Me]=ee;return`
            $ {
              Ne
            }: $ {
              Math.max(0, Math.round(Pe - Me))
            }
            `}));return Ne.length>0?`
            recent = $ {
              Ne.join(",")
            }
            `:"via=programmatic"}(Pe,ee.now())} ${(()=>{const Pe=ee.page();return`locked=${xe(Pe.locked)} hidden=${xe(Pe.hidden)} focus=${xe(Pe.focused)}`})()}`)
        }))
      };
      return {
        signal: Ne => {
          Pe.set(Ne, ee.now())
        },
        everythingMenuChanged: ee => {
          const Pe = Me;
          Me = ee, null === Pe && null !== ee ? Le(`menu open name=${Qe(ee)}`) : null !== Pe && null === ee && Le(`menu close name=${Qe(Pe)}`)
        },
        inGameMenuChanged: Pe => {
          const Ne = qe;
          if (qe = Pe, "inventory" === Pe) return void(le = ee.chestOpen() || null !== se && ee.now() - se <= te);
          const Me = "inventory" === Ne && (le || ee.chestOpen());
          le = !1, Me && Le(`chest close to=${Qe(Pe)} menu=${Qe(ee.everythingMenu())} alive=${xe(ee.alive())}`)
        },
        chestToggled: Ne => {
          if (!Ne) return void Pe.set("serverClose", ee.now());
          se = ee.now();
          Le(`chest open again=${xe("inventory"===qe)}`)
        }
      }
    }

    function Le(ee) {
      return "Escape" === ee.key ? "escape" : (0, Me.h)(ee.target) ? null : "Tab" === ee.key ? "tab" : "key"
    }
  },
  38623: (ee, Pe, Ne) => {
    function Me(ee) {
      return `hidden ${ee.changes} changes, ${Math.round(ee.hiddenMs)} ms`
    }
    Ne.d(Pe, {
      d: () => qe,
      e: () => Me
    });
    class qe {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ee) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ee : this.hiddenSinceMs >= 0 && (this.hiddenMs += ee - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ee) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ee - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38609: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      i: () => Le,
      m: () => Qe,
      p: () => xe,
      t: () => le,
      w: () => se,
      z: () => te
    });
    var Me = Ne(1723),
      qe = Ne(29);
    const ye = {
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

    function Ye() {
      return (0, Me.p)("frame")
    }

    function te(ee, Pe) {
      if (!Ye()) return Pe();
      const Ne = performance.now();
      try {
        return Pe()
      } finally {
        const Pe = performance.now() - Ne;
        ye[ee] += Pe, ye.maxMs = Math.max(ye.maxMs, Pe)
      }
    }

    function le(ee) {
      Ye() && (ee ? ye.modelPageDraws++ : ye.pageDraws++)
    }

    function se() {
      Ye() && ye.workerDraws++
    }

    function Qe() {
      Ye() && ye.workerAskedMs < 0 && (ye.workerAskedMs = performance.now())
    }

    function xe() {
      Ye() && ye.workerStartedMs < 0 && (ye.workerStartedMs = performance.now())
    }
    let Re = null;

    function Le() {
      return Re
    }

    function me() {
      return {
        ...ye
      }
    }
    qe.l.subscribe("gameJoined", (() => {
      Ye() && (ye.maxMs = 0, Re = {
        atJoin: me(),
        joinedMs: performance.now()
      })
    }))
  },
  12835: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => qe
    });
    let Me = null;

    function qe() {
      Me = performance.now()
    }

    function ye() {
      return Me
    }
  },
  38607: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      e: () => Me
    });
    const Me = "bloxd-wasm-joined",
      qe = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);