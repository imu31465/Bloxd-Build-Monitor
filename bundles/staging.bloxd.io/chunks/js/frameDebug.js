export const id = 43;
export const ids = [43];
export const modules = {
  35938: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Me * ee.length))]
    }

    function fe(ee) {
      return ee.toFixed(1)
    }
    Pe.d(Me, {
      c: () => fe,
      d: () => Be
    })
  },
  35934: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      FIRST_SUMMARIES_FOR_MS: () => ye,
      FIRST_SUMMARY_MS: () => Ve,
      FrameDebugLog: () => ze,
      OUTLIER_BURST: () => Ce,
      OUTLIER_MS: () => Le,
      OUTLIER_REFILL_MS: () => We,
      SUMMARY_MS: () => Ge,
      startFrameDebug: () => ce
    });
    var Be = Pe(5949),
      fe = Pe(5936),
      Ee = Pe(35938),
      Ne = Pe(340),
      Qe = Pe(24),
      Fe = Pe(4115),
      ge = Pe(1487),
      Ue = Pe(26),
      Ke = Pe(35943);
    const ke = 9e4;

    function ie(ee) {
      requestAnimationFrame((() => {
        setTimeout(ee, 0)
      }))
    }

    function de(ee) {
      return performance.getEntriesByName(ee, "mark").map((ee => ee.startTime))
    }

    function me(ee) {
      return function(ee) {
        if (ee.length <= 70) return ee;
        const Me = Math.floor(33.5);
        return `${ee.slice(0,Me)}...${ee.slice(ee.length-(67-Me))}`
      }(ee.replace(/^https?:\/\//, ""))
    }

    function Oe(ee) {
      return {
        source: (0, ge.u)(ee.sourceURL, 1 / 0),
        invoker: (0, ge.l)(ee.invoker, ee.invokerType, 1 / 0)
      }
    }

    function Re(ee) {
      const {
        source: Me,
        invoker: Pe
      } = Oe(ee), Be = [ee.invokerType || "-"];
      Pe !== Me && Be.push(me(Pe)), Be.push(`src ${""===Me?"-":me(Me)}`), ee.sourceCharPosition >= 0 && Be.push(`@${ee.sourceCharPosition}`);
      const fe = (0, ge.i)(ee.sourceFunctionName).slice(0, 70);
      return "" !== fe && Be.push(`fn ${fe}`), Be.join(" ")
    }

    function ue(ee) {
      const {
        source: Me,
        invoker: Pe
      } = Oe(ee);
      return [ee.invokerType, Pe, Me, ee.sourceFunctionName, ee.sourceCharPosition].join("\n")
    }

    function Ze(ee, Me) {
      const Pe = Me.startTime + Me.duration;
      return Pe > ee.joinMs && Pe <= ee.untilMs && (null === ee.endedAtMs || Me.startTime <= ee.endedAtMs)
    }
    class Se {
      constructor(ee) {
        var Me, Pe;
        this.deps = ee, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ee = this.window;
          if (null === ee) return;
          ee.endedAtMs = performance.now();
          const Me = () => {
            this.window === ee && this.close()
          };
          ee.timer = setTimeout(Me, 15e3), this.afterNextFrame(Me)
        }, this.marks = null !== (Me = ee.marks) && void 0 !== Me ? Me : de, this.afterNextFrame = null !== (Pe = ee.afterNextFrame) && void 0 !== Pe ? Pe : ie
      }
      onEntry(ee) {
        const Me = ee.startTime + ee.duration,
          Pe = this.window,
          Be = this.cutWindow,
          fe = this.loggedWindow;
        if (null !== Be && Ze(Be, ee) ? this.addToWindow(Be, ee) : null !== Pe && Ze(Pe, ee) ? this.addToWindow(Pe, ee) : null !== fe && Ze(fe, ee) && fe.lateFrames < 3 && (fe.lateFrames++, this.logLateFrame(fe, ee)), Math.max(ee.blockingDuration, (0, ge.s)(ee)) < 1e3) return;
        const Ee = this.marks(Ke.i)[0];
        void 0 === Ee || Me <= Ee || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ee)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ee) {
        var Me;
        const Pe = null !== (Me = this.marks(Ke.i).at(-1)) && void 0 !== Me ? Me : ee;
        if (Pe === this.lastOpenedJoinMs) return;
        const Be = this.window;
        this.open(Pe, ee, !1), null !== Be && (clearTimeout(Be.timer), Be.untilMs = Pe, this.cutWindow = Be, this.deps.drain(), this.cutWindow = null, this.logWindow(Be, "cut by join"))
      }
      playable(ee) {
        const Me = this.window;
        if (null === Me || null !== Me.firstView || null !== Me.endedAtMs) return;
        const Pe = this.marks(Ke.e).at(-1);
        this.setFirstView(Me, void 0 !== Pe && Pe > Me.joinMs ? {
          atMs: Pe,
          anchor: "mark"
        } : {
          atMs: ee,
          anchor: "playable event"
        }, ee)
      }
      lateStart(ee) {
        const Me = this.marks(Ke.i).at(-1);
        if (void 0 === Me || Me === this.lastOpenedJoinMs || ee - Me >= ke) return;
        const Pe = this.open(Me, ee, !0),
          Be = this.marks(Ke.e).at(-1);
        void 0 !== Be && Be > Me && this.setFirstView(Pe, {
          atMs: Be,
          anchor: "mark"
        }, ee)
      }
      hide() {
        const ee = this.window;
        null === ee || ee.hiddenLogged || (ee.hiddenLogged = !0, this.deps.drain(), this.logWindow(ee, "so far, tab hidden"))
      }
      open(ee, Me, Pe) {
        this.lastOpenedJoinMs = ee;
        const Be = {
          joinMs: ee,
          lateStart: Pe,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ee + ke - Me)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Be, Be
      }
      setFirstView(ee, Me, Pe) {
        ee.firstView = Me, clearTimeout(ee.timer);
        const Be = Math.min(Me.atMs + 2e4, ee.joinMs + ke);
        ee.timer = setTimeout(this.timedOut, Math.max(0, Be - Pe))
      }
      addToWindow(ee, Me) {
        ee.frames++, ee.durationMs += Me.duration, ee.blockingMs += Me.blockingDuration, ee.scriptMs += (0, ge.s)(Me);
        for (const Pe of Me.scripts) {
          const Me = ue(Pe),
            Be = ee.keys.get(Me);
          void 0 !== Be ? (Be.ms += Pe.duration, Be.count++) : ee.keys.size < 64 ? ee.keys.set(Me, {
            ms: Pe.duration,
            count: 1,
            names: Re(Pe)
          }) : ee.otherMs += Pe.duration
        }
      }
      close() {
        this.deps.drain();
        const ee = this.window;
        null !== ee && (this.window = null, clearTimeout(ee.timer), this.logWindow(ee, null), this.loggedWindow = ee)
      }
      logLateFrame(ee, Me) {
        this.deps.log(`join late frame (window from ${Math.round(ee.joinMs)} ms): ${Math.round(Me.duration)} ms at ${Math.round(Me.startTime)} ms, blocking ${Math.round(Me.blockingDuration)}, script ${Math.round((0,ge.s)(Me))}`);
        const Pe = [...Me.scripts].sort(((ee, Me) => Me.duration - ee.duration))[0];
        void 0 !== Pe && this.deps.log(`join late s1 ${Math.round(Pe.duration)} ms ${Re(Pe)}`)
      }
      logWindow(ee, Me) {
        var Pe;
        const Be = null !== (Pe = ee.endedAtMs) && void 0 !== Pe ? Pe : performance.now(),
          fe = [null === ee.firstView ? "no first view yet" : `first view +${((ee.firstView.atMs-ee.joinMs)/1e3).toFixed(1)} s (${ee.firstView.anchor})`, `window ${((Be-ee.joinMs)/1e3).toFixed(1)} s`, `${ee.frames} frames ${Math.round(ee.durationMs)} ms, blocking ${Math.round(ee.blockingMs)}, script ${Math.round(ee.scriptMs)}`, `keys ${ee.keys.size} (other ${Math.round(ee.otherMs)} ms)`];
        null !== Me && fe.push(Me), this.deps.log(`join loafs${ee.lateStart?" (late start)":""}: ${fe.join(", ")}`);
        [...ee.keys.values()].sort(((ee, Me) => Me.ms - ee.ms)).slice(0, 5).forEach(((ee, Me) => {
          this.deps.log(`join s${Me+1} ${Math.round(ee.ms)} ms x${ee.count} ${ee.names}`)
        }))
      }
      logLongFrame(ee) {
        const Me = ee.startTime + ee.duration,
          Pe = ee.renderStart > 0 ? Me - ee.renderStart : 0,
          Be = ee.styleAndLayoutStart > 0 ? Me - ee.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ee.duration)} ms at ${Math.round(ee.startTime)} ms: blocking ${Math.round(ee.blockingDuration)}, script ${Math.round((0,ge.s)(ee))}, render ${Math.round(Pe)}, style/layout ${Math.round(Be)}, ${ee.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ee.scripts].sort(((ee, Me) => Me.duration - ee.duration)).slice(0, 3).forEach(((ee, Me) => {
          this.deps.log(`loaf s${Me+1} ${Math.round(ee.duration)} ms forced ${Math.round(ee.forcedStyleAndLayoutDuration)} ${Re(ee)}`)
        }))
      }
    }
    var re = Pe(1520);
    class Ie {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ee => {
          var Me;
          const Pe = ee;
          this.add(Pe.startTime, Pe.duration, Pe.blockingDuration, (0, ge.s)(Pe)), null === (Me = this.listener) || void 0 === Me || Me.call(this, Pe)
        }, this.onLongTask = ee => {
          this.add(ee.startTime, ee.duration, 0, 0)
        }, this.loafObserver = (0, re.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, re.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ee) {
        this.listener = ee
      }
      drain() {
        var ee;
        null === (ee = this.loafObserver) || void 0 === ee || ee.takeRecords().forEach(this.onLongFrame)
      }
      add(ee, Me, Pe, Be) {
        this.entries.set([ee, Me, Pe, Be], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ee, Me) {
        if (null === this.kind) return "long tasks n/a";
        let Pe = 0,
          Be = 0,
          fe = 0,
          Ee = 0;
        for (let Qe = 0; Qe < this.size; Qe++) {
          const Ne = 4 * Qe,
            Fe = this.entries[Ne] + this.entries[Ne + 1];
          Fe > ee && Fe <= Me + 2 && (Pe++, Be += this.entries[Ne + 1], fe += this.entries[Ne + 2], Ee += this.entries[Ne + 3])
        }
        const Ne = "loaf" === this.kind && Pe > 0 ? ` (blocking ${fe.toFixed(0)}, script ${Ee.toFixed(0)})` : "";
        return `${Pe} ${this.kind} ${Be.toFixed(0)} ms${Ne}`
      }
    }
    var De = Pe(35948);
    const be = 1e4;

    function ve(ee) {
      return Math.round(ee).toString()
    }

    function ne(ee, Me) {
      return ee < 0 ? "not yet" : ee < Me ? "before the join" : `+${((ee-Me)/1e3).toFixed(1)} s`
    }
    let Ae = !1,
      ae = null;

    function oe(ee, Me, Pe) {
      (0, Fe.j)("frame", function(ee, Me, Pe, Be, fe) {
        const Ee = Pe.textureMs - Me.textureMs,
          Ne = Pe.rasterMs - Me.rasterMs,
          Qe = Pe.encodeMs - Me.encodeMs,
          Fe = Pe.modelMs - Me.modelMs,
          ge = Pe.pageDraws - Me.pageDraws,
          Ue = Pe.modelPageDraws - Me.modelPageDraws;
        return `icons ${ee} (${ne(fe,Be)}): page ${ge+Ue} drawn (models ${Ue}), ${ve(Ee+Ne+Qe+Fe)} ms main thread (textures ${ve(Ee)}, raster ${ve(Ne)}, encode ${ve(Qe)}, models ${ve(Fe)}), longest piece ${ve(Pe.maxMs)} ms; worker ${Pe.workerDraws-Me.workerDraws} drawn, asked ${ne(Pe.workerAskedMs,Be)}, started ${ne(Pe.workerStartedMs,Be)}`
      }(ee, Me, (0, De.c)(), Pe, performance.now()))
    }
    var we = Pe(35952);

    function Je(ee, Me) {
      return Me < 0 || ee < Me ? ee : ee - Me
    }
    class Xe {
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
        }, this.lastMs = 0, this.hidden = new we.d, this.hiddenBefore = {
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
        var Me;
        const Pe = [];
        if (!0 === (null === (Me = this.source) || void 0 === Me ? void 0 : Me.call(this, this.now)) && (Be = this.now, fe = this.before, Be.chunksReceived !== fe.chunksReceived || Be.chunksCancelled !== fe.chunksCancelled || Be.chunksStored !== fe.chunksStored || Be.jobsSent !== fe.jobsSent || Be.jobsDone !== fe.jobsDone || Be.jobsInFlight !== fe.jobsInFlight || Be.workersLive !== fe.workersLive || Be.workersRetired !== fe.workersRetired)) {
          Pe.push(function(ee, Me) {
            const Pe = [`chunks +${Je(ee.chunksReceived,Me.chunksReceived)} got`, `+${Je(ee.chunksCancelled,Me.chunksCancelled)} cancelled`];
            ee.chunksStored >= 0 && Pe.push(`${ee.chunksStored} stored`);
            const Be = `jobs +${Je(ee.jobsSent,Me.jobsSent)} sent, +${Je(ee.jobsDone,Me.jobsDone)} done, ${ee.jobsInFlight} in flight`;
            return `${Pe.join(", ")}; ${Be}; workers ${ee.workersLive} live, ${ee.workersRetired} retired`
          }(this.now, this.before));
          const ee = this.before;
          this.before = this.now, this.now = ee
        }
        var Be, fe;
        const Ee = this.hidden.totals(ee),
          Ne = Ee.changes - this.hiddenBefore.changes,
          Qe = Ee.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Ne > 0 || Qe > 0) && (Pe.push((0, we.f)({
            changes: Ne,
            hiddenMs: Qe
          })), this.hiddenBefore = Ee), 0 === Pe.length) return null;
        const Fe = `load ${Math.round((ee-this.lastMs)/1e3)}s: ${Pe.join("; ")}`;
        return this.lastMs = ee, Fe
      }
    }
    class le {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ee, Me, Pe) {
        this.count++, "paced" === ee ? this.paced++ : "skipped" === ee && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Me, this.longestAhead = Pe)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ee = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ee} other, longest ${this.longest} in ${(0,Ee.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Ge = 2e4,
      Ve = 5e3,
      ye = 6e4,
      Le = 250,
      Ce = 10,
      We = 6e4,
      Ye = 8192;

    function Te(ee) {
      return ee.mainMs = 0, ee.renderMs = 0, ee.ticks = 0, ee.tickMs = 0, ee.rafs = 0, ee.pendingBefore = -1, ee.pendingMax = -1, ee.pendingAfter = -1, ee
    }

    function xe() {
      return Te({})
    }
    class He {
      constructor() {
        this.intervals = new Float64Array(Ye), this.totals = xe(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new le, this.shown = 0, this.dropped = 0
      }
      reset() {
        Te(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function qe() {
      const ee = Qe.d.get("openEverythingMenuName");
      return [null === ee ? null : Ne.r[ee].toLowerCase(), Qe.d.get("openInGameMenuName")].filter((ee => null !== ee)).join("+") || "none"
    }
    class ze {
      constructor() {
        this.longTasks = new Ie, this.loafScripts = function(ee, Me) {
          const Pe = new Se({
            openMenus: Me,
            log: ee => {
              (0, Fe.j)("frame", ee)
            },
            drain: () => {
              ee.drain()
            }
          });
          return "loaf" !== ee.kind || (ee.listen((ee => {
            Pe.onEntry(ee)
          })), Ue.i.subscribe("gameJoined", (() => {
            Pe.joined(performance.now())
          })), Ue.i.subscribe("gamePlayable", (() => {
            Pe.playable(performance.now())
          })), (0, Fe.C)((() => {
            Pe.hide()
          })), Pe.lateStart(performance.now())), Pe
        }(this.longTasks, qe), this.summary = new He, this.current = xe(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Ce, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Xe, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ee, Me, Pe, fe, Ee, Ne) => {
          this.ahead = ee.headerWord(Be.D.Pacing) & Be.Y.AheadMask, this.frame(Me, Pe, fe, Ee, ee.headerWord(Be.D.RenderUs) / 1e3, ee.headerWord(Be.D.TicksRun), Ne, ee.headerWord(Be.D.RenderPending))
        }, this.wasmPeekPaced = ee => {
          const Me = performance.now();
          this.frame(Me, Me, "paced", ee, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ee, Me, Pe) => {
          this.frame(ee, Me, "drawn", Pe, Me - ee, 0, 0, -1)
        }, this.jsTick = ee => {
          this.current.mainMs += ee, this.current.ticks++, this.current.tickMs += ee
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ee = performance.now();
          let Me = 0;
          for (const Pe of this.waiting) {
            if (Pe.dueMs > ee) {
              this.waiting[Me++] = Pe;
              continue
            }
            const Be = [`long frame ${(0,Ee.c)(Pe.intervalMs)} ms ending at ${(0,Ee.c)(Pe.endMs)} ms: main ${(0,Ee.c)(Pe.mainMs)} (render ${(0,Ee.c)(Pe.renderMs)}, ${Pe.ticks} ticks ${(0,Ee.c)(Pe.tickMs)}), outside ${(0,Ee.c)(Pe.intervalMs-Pe.mainMs)}`, `${Pe.rafs} rafs`];
            Pe.pendingBefore >= 0 && Be.push(`pending ${Pe.pendingBefore} -> ${Pe.pendingAfter} (max ${Pe.pendingMax})`), Be.push(this.longTasks.describe(Pe.endMs - Pe.intervalMs, Pe.endMs)), (0, Fe.j)("frame", Be.join("; "))
          }
          this.waiting.length = Me, Me > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ee))
        }, this.flush = () => {
          this.flushTimer = null;
          const ee = performance.now(),
            Me = Math.round((ee - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ee, this.scheduleFlush();
          if (this.logSummary(Me) || this.inGameSinceFlush) {
            const Me = this.loadLine.take(ee);
            null !== Me && (0, Fe.j)("frame", Me)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ee, Me) {
        var Pe;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Fe.j)("frame", `start: ${ee} client, ${Me}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Pe=this.longTasks.kind)&&void 0!==Pe?Pe:"n/a"}; a summary each ${Ge/1e3} s in game (${Ve/1e3} s for the first ${ye/1e3} s), outliers over ${Le} ms`)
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
        const ee = performance.now() - this.startedMs < ye;
        this.flushTimer = setTimeout(this.flush, ee ? Ve : Ge)
      }
      frame(ee, Me, Pe, Be, Ee, Ne, Qe, Fe) {
        if (!Be) return this.restart(), void(this.lastPending = Fe);
        const ge = this.current;
        (0, fe.b)(Pe) ? (this.lastDrawnStartMs >= 0 && (ge.pendingAfter = this.lastPending, this.closeInterval(ee - this.lastDrawnStartMs, ee)), this.lastDrawnStartMs = ee, Te(ge).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Pe, Me - this.lastDrawnStartMs, this.ahead), ge.mainMs += Me - ee, ge.renderMs += Ee, ge.ticks += Ne, ge.tickMs += Qe, ge.pendingMax = Math.max(ge.pendingMax, Fe), this.lastPending = Fe, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Fe)
      }
      closeInterval(ee, Me) {
        const Pe = this.summary,
          Be = this.current;
        Pe.frames < Ye && (Pe.intervals[Pe.frames] = ee), Pe.frames++, Pe.maxMs = Math.max(Pe.maxMs, ee);
        const fe = Pe.totals;
        fe.mainMs += Be.mainMs, fe.renderMs += Be.renderMs, fe.ticks += Be.ticks, fe.tickMs += Be.tickMs, fe.rafs += Be.rafs, ee > 50 && Pe.slow++, ee > Le && this.outlier(ee, Me)
      }
      outlier(ee, Me) {
        const Pe = Math.floor((Me - this.lastRefillMs) / We);
        Pe > 0 && (this.tokens = Math.min(Ce, this.tokens + Pe), this.lastRefillMs += Pe * We), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Me,
          intervalMs: ee,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ee) {
        const Me = this.summary,
          Pe = Me.totals;
        if (0 === Me.frames) return Me.undrawn.count > 0 && (0, Fe.j)("frame", `${ee}s: no frames drawn, ${Me.undrawn.describe()}; pending max ${Pe.pendingMax}`), Me.undrawn.count > 0;
        const Be = Me.intervals.subarray(0, Math.min(Me.frames, Ye)).sort(),
          fe = [`${Me.frames} frames, median ${(0,Ee.c)((0,Ee.d)(Be,.5))} p95 ${(0,Ee.c)((0,Ee.d)(Be,.95))} max ${(0,Ee.c)(Me.maxMs)} ms, ${Me.slow} over 50, ${Me.shown+Me.dropped} over ${Le}`, `${Pe.rafs} rafs, ${Me.undrawn.describe()}`, `main ${(0,Ee.c)(Pe.mainMs)} ms (render ${(0,Ee.c)(Pe.renderMs)}, ${Pe.ticks} ticks ${(0,Ee.c)(Pe.tickMs)})`];
        return Pe.pendingMax >= 0 && fe.push(`pending max ${Pe.pendingMax}`), this.ahead >= 0 && fe.push(`${this.ahead} frames ahead`), fe.push(`outliers ${Me.shown} logged, ${Me.dropped} dropped`), this.loafScripts.dropped > 0 && fe.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Fe.j)("frame", `${ee}s: ${fe.join("; ")}`), !0
      }
    }
    let pe = null;

    function ce(ee, Me) {
      return pe ??= new ze, Ae || (Ae = !0, Ue.i.subscribe("gameJoined", (() => {
        null !== ae && (clearTimeout(ae), ae = null)
      })), Ue.i.subscribe("gamePlayable", (() => {
        const ee = (0, De.d)();
        null !== ee ? (oe("at playable", ee.atJoin, ee.joinedMs), ae = setTimeout((() => {
          ae = null, oe(be / 1e3 + " s after playable", ee.atJoin, ee.joinedMs)
        }), be)) : (0, Fe.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), pe.start(ee, Me), pe
    }
  },
  35952: (ee, Me, Pe) => {
    function Be(ee) {
      return `hidden ${ee.changes} changes, ${Math.round(ee.hiddenMs)} ms`
    }
    Pe.d(Me, {
      d: () => fe,
      f: () => Be
    });
    class fe {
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
  35948: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de,
      d: () => ie,
      h: () => Ue,
      k: () => Ke,
      l: () => Fe,
      m: () => ge,
      p: () => Qe
    });
    var Be = Pe(4115),
      fe = Pe(26);
    const Ee = {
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

    function Ne() {
      return (0, Be.o)("frame")
    }

    function Qe(ee, Me) {
      if (!Ne()) return Me();
      const Pe = performance.now();
      try {
        return Me()
      } finally {
        const Me = performance.now() - Pe;
        Ee[ee] += Me, Ee.maxMs = Math.max(Ee.maxMs, Me)
      }
    }

    function Fe(ee) {
      Ne() && (ee ? Ee.modelPageDraws++ : Ee.pageDraws++)
    }

    function ge() {
      Ne() && Ee.workerDraws++
    }

    function Ue() {
      Ne() && Ee.workerAskedMs < 0 && (Ee.workerAskedMs = performance.now())
    }

    function Ke() {
      Ne() && Ee.workerStartedMs < 0 && (Ee.workerStartedMs = performance.now())
    }
    let ke = null;

    function ie() {
      return ke
    }

    function de() {
      return {
        ...Ee
      }
    }
    fe.i.subscribe("gameJoined", (() => {
      Ne() && (Ee.maxMs = 0, ke = {
        atJoin: de(),
        joinedMs: performance.now()
      })
    }))
  },
  35943: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Be
    });
    const Be = "bloxd-wasm-joined",
      fe = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);