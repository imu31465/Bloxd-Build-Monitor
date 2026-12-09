export const id = 44;
export const ids = [44];
export const modules = {
  36927: (ee, Qe, je) => {
    function le(ee, Qe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Qe * ee.length))]
    }

    function Me(ee) {
      return ee.toFixed(1)
    }
    je.d(Qe, {
      e: () => Me,
      h: () => le
    })
  },
  36918: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      FIRST_SUMMARIES_FOR_MS: () => ye,
      FIRST_SUMMARY_MS: () => Ce,
      FrameDebugLog: () => xe,
      OUTLIER_BURST: () => He,
      OUTLIER_MS: () => Ie,
      OUTLIER_REFILL_MS: () => se,
      SUMMARY_MS: () => We,
      startFrameDebug: () => Ve
    });
    var le = je(6839),
      Me = je(6827),
      ae = je(36927),
      Re = je(439),
      ne = je(20),
      Ye = je(4462),
      re = je(1557),
      oe = je(28),
      Ke = je(36932);
    const ie = 9e4;

    function Ae(ee) {
      requestAnimationFrame((() => {
        setTimeout(ee, 0)
      }))
    }

    function we(ee) {
      return performance.getEntriesByName(ee, "mark").map((ee => ee.startTime))
    }

    function fe(ee) {
      return function(ee) {
        if (ee.length <= 70) return ee;
        const Qe = Math.floor(33.5);
        return `${ee.slice(0,Qe)}...${ee.slice(ee.length-(67-Qe))}`
      }(ee.replace(/^https?:\/\//, ""))
    }

    function Ne(ee) {
      return {
        source: (0, re.o)(ee.sourceURL, 1 / 0),
        invoker: (0, re.h)(ee.invoker, ee.invokerType, 1 / 0)
      }
    }

    function Pe(ee) {
      const {
        source: Qe,
        invoker: je
      } = Ne(ee), le = [ee.invokerType || "-"];
      je !== Qe && le.push(fe(je)), le.push(`src ${""===Qe?"-":fe(Qe)}`), ee.sourceCharPosition >= 0 && le.push(`@${ee.sourceCharPosition}`);
      const Me = (0, re.f)(ee.sourceFunctionName).slice(0, 70);
      return "" !== Me && le.push(`fn ${Me}`), le.join(" ")
    }

    function me(ee) {
      const {
        source: Qe,
        invoker: je
      } = Ne(ee);
      return [ee.invokerType, je, Qe, ee.sourceFunctionName, ee.sourceCharPosition].join("\n")
    }

    function pe(ee, Qe) {
      const je = Qe.startTime + Qe.duration;
      return je > ee.joinMs && je <= ee.untilMs && (null === ee.endedAtMs || Qe.startTime <= ee.endedAtMs)
    }
    class ce {
      constructor(ee) {
        var Qe, je;
        this.deps = ee, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ee = this.window;
          if (null === ee) return;
          ee.endedAtMs = performance.now();
          const Qe = () => {
            this.window === ee && this.close()
          };
          ee.timer = setTimeout(Qe, 15e3), this.afterNextFrame(Qe)
        }, this.marks = null !== (Qe = ee.marks) && void 0 !== Qe ? Qe : we, this.afterNextFrame = null !== (je = ee.afterNextFrame) && void 0 !== je ? je : Ae
      }
      onEntry(ee) {
        const Qe = ee.startTime + ee.duration,
          je = this.window,
          le = this.cutWindow,
          Me = this.loggedWindow;
        if (null !== le && pe(le, ee) ? this.addToWindow(le, ee) : null !== je && pe(je, ee) ? this.addToWindow(je, ee) : null !== Me && pe(Me, ee) && Me.lateFrames < 3 && (Me.lateFrames++, this.logLateFrame(Me, ee)), Math.max(ee.blockingDuration, (0, re.n)(ee)) < 1e3) return;
        const ae = this.marks(Ke.g)[0];
        void 0 === ae || Qe <= ae || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ee)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ee) {
        var Qe;
        const je = null !== (Qe = this.marks(Ke.g).at(-1)) && void 0 !== Qe ? Qe : ee;
        if (je === this.lastOpenedJoinMs) return;
        const le = this.window;
        this.open(je, ee, !1), null !== le && (clearTimeout(le.timer), le.untilMs = je, this.cutWindow = le, this.deps.drain(), this.cutWindow = null, this.logWindow(le, "cut by join"))
      }
      playable(ee) {
        const Qe = this.window;
        if (null === Qe || null !== Qe.firstView || null !== Qe.endedAtMs) return;
        const je = this.marks(Ke.e).at(-1);
        this.setFirstView(Qe, void 0 !== je && je > Qe.joinMs ? {
          atMs: je,
          anchor: "mark"
        } : {
          atMs: ee,
          anchor: "playable event"
        }, ee)
      }
      lateStart(ee) {
        const Qe = this.marks(Ke.g).at(-1);
        if (void 0 === Qe || Qe === this.lastOpenedJoinMs || ee - Qe >= ie) return;
        const je = this.open(Qe, ee, !0),
          le = this.marks(Ke.e).at(-1);
        void 0 !== le && le > Qe && this.setFirstView(je, {
          atMs: le,
          anchor: "mark"
        }, ee)
      }
      hide() {
        const ee = this.window;
        null === ee || ee.hiddenLogged || (ee.hiddenLogged = !0, this.deps.drain(), this.logWindow(ee, "so far, tab hidden"))
      }
      open(ee, Qe, je) {
        this.lastOpenedJoinMs = ee;
        const le = {
          joinMs: ee,
          lateStart: je,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ee + ie - Qe)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = le, le
      }
      setFirstView(ee, Qe, je) {
        ee.firstView = Qe, clearTimeout(ee.timer);
        const le = Math.min(Qe.atMs + 2e4, ee.joinMs + ie);
        ee.timer = setTimeout(this.timedOut, Math.max(0, le - je))
      }
      addToWindow(ee, Qe) {
        ee.frames++, ee.durationMs += Qe.duration, ee.blockingMs += Qe.blockingDuration, ee.scriptMs += (0, re.n)(Qe);
        for (const je of Qe.scripts) {
          const Qe = me(je),
            le = ee.keys.get(Qe);
          void 0 !== le ? (le.ms += je.duration, le.count++) : ee.keys.size < 64 ? ee.keys.set(Qe, {
            ms: je.duration,
            count: 1,
            names: Pe(je)
          }) : ee.otherMs += je.duration
        }
      }
      close() {
        this.deps.drain();
        const ee = this.window;
        null !== ee && (this.window = null, clearTimeout(ee.timer), this.logWindow(ee, null), this.loggedWindow = ee)
      }
      logLateFrame(ee, Qe) {
        this.deps.log(`join late frame (window from ${Math.round(ee.joinMs)} ms): ${Math.round(Qe.duration)} ms at ${Math.round(Qe.startTime)} ms, blocking ${Math.round(Qe.blockingDuration)}, script ${Math.round((0,re.n)(Qe))}`);
        const je = [...Qe.scripts].sort(((ee, Qe) => Qe.duration - ee.duration))[0];
        void 0 !== je && this.deps.log(`join late s1 ${Math.round(je.duration)} ms ${Pe(je)}`)
      }
      logWindow(ee, Qe) {
        var je;
        const le = null !== (je = ee.endedAtMs) && void 0 !== je ? je : performance.now(),
          Me = [null === ee.firstView ? "no first view yet" : `first view +${((ee.firstView.atMs-ee.joinMs)/1e3).toFixed(1)} s (${ee.firstView.anchor})`, `window ${((le-ee.joinMs)/1e3).toFixed(1)} s`, `${ee.frames} frames ${Math.round(ee.durationMs)} ms, blocking ${Math.round(ee.blockingMs)}, script ${Math.round(ee.scriptMs)}`, `keys ${ee.keys.size} (other ${Math.round(ee.otherMs)} ms)`];
        null !== Qe && Me.push(Qe), this.deps.log(`join loafs${ee.lateStart?" (late start)":""}: ${Me.join(", ")}`);
        [...ee.keys.values()].sort(((ee, Qe) => Qe.ms - ee.ms)).slice(0, 5).forEach(((ee, Qe) => {
          this.deps.log(`join s${Qe+1} ${Math.round(ee.ms)} ms x${ee.count} ${ee.names}`)
        }))
      }
      logLongFrame(ee) {
        const Qe = ee.startTime + ee.duration,
          je = ee.renderStart > 0 ? Qe - ee.renderStart : 0,
          le = ee.styleAndLayoutStart > 0 ? Qe - ee.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ee.duration)} ms at ${Math.round(ee.startTime)} ms: blocking ${Math.round(ee.blockingDuration)}, script ${Math.round((0,re.n)(ee))}, render ${Math.round(je)}, style/layout ${Math.round(le)}, ${ee.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ee.scripts].sort(((ee, Qe) => Qe.duration - ee.duration)).slice(0, 3).forEach(((ee, Qe) => {
          this.deps.log(`loaf s${Qe+1} ${Math.round(ee.duration)} ms forced ${Math.round(ee.forcedStyleAndLayoutDuration)} ${Pe(ee)}`)
        }))
      }
    }
    var ve = je(1601);
    class Se {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ee => {
          var Qe;
          const je = ee;
          this.add(je.startTime, je.duration, je.blockingDuration, (0, re.n)(je)), null === (Qe = this.listener) || void 0 === Qe || Qe.call(this, je)
        }, this.onLongTask = ee => {
          this.add(ee.startTime, ee.duration, 0, 0)
        }, this.loafObserver = (0, ve.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, ve.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ee) {
        this.listener = ee
      }
      drain() {
        var ee;
        null === (ee = this.loafObserver) || void 0 === ee || ee.takeRecords().forEach(this.onLongFrame)
      }
      add(ee, Qe, je, le) {
        this.entries.set([ee, Qe, je, le], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ee, Qe) {
        if (null === this.kind) return "long tasks n/a";
        let je = 0,
          le = 0,
          Me = 0,
          ae = 0;
        for (let ne = 0; ne < this.size; ne++) {
          const Re = 4 * ne,
            Ye = this.entries[Re] + this.entries[Re + 1];
          Ye > ee && Ye <= Qe + 2 && (je++, le += this.entries[Re + 1], Me += this.entries[Re + 2], ae += this.entries[Re + 3])
        }
        const Re = "loaf" === this.kind && je > 0 ? ` (blocking ${Me.toFixed(0)}, script ${ae.toFixed(0)})` : "";
        return `${je} ${this.kind} ${le.toFixed(0)} ms${Re}`
      }
    }
    var he = je(36941);
    const Ge = 1e4;

    function Fe(ee) {
      return Math.round(ee).toString()
    }

    function ge(ee, Qe) {
      return ee < 0 ? "not yet" : ee < Qe ? "before the join" : `+${((ee-Qe)/1e3).toFixed(1)} s`
    }
    let te = !1,
      Be = null;

    function ze(ee, Qe, je) {
      (0, Ye.p)("frame", function(ee, Qe, je, le, Me) {
        const ae = je.textureMs - Qe.textureMs,
          Re = je.rasterMs - Qe.rasterMs,
          ne = je.encodeMs - Qe.encodeMs,
          Ye = je.modelMs - Qe.modelMs,
          re = je.pageDraws - Qe.pageDraws,
          oe = je.modelPageDraws - Qe.modelPageDraws;
        return `icons ${ee} (${ge(Me,le)}): page ${re+oe} drawn (models ${oe}), ${Fe(ae+Re+ne+Ye)} ms main thread (textures ${Fe(ae)}, raster ${Fe(Re)}, encode ${Fe(ne)}, models ${Fe(Ye)}), longest piece ${Fe(je.maxMs)} ms; worker ${je.workerDraws-Qe.workerDraws} drawn, asked ${ge(je.workerAskedMs,le)}, started ${ge(je.workerStartedMs,le)}`
      }(ee, Qe, (0, he.e)(), je, performance.now()))
    }
    var Le = je(36945),
      Te = je(36948);

    function Ue(ee, Qe) {
      return Qe < 0 || ee < Qe ? ee : ee - Qe
    }
    class qe {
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
        }, this.lastMs = 0, this.hidden = new Te.e, this.hiddenBefore = {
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
        var Qe;
        const je = [];
        if (!0 === (null === (Qe = this.source) || void 0 === Qe ? void 0 : Qe.call(this, this.now)) && (le = this.now, Me = this.before, le.chunksReceived !== Me.chunksReceived || le.chunksCancelled !== Me.chunksCancelled || le.chunksStored !== Me.chunksStored || le.jobsSent !== Me.jobsSent || le.jobsDone !== Me.jobsDone || le.jobsInFlight !== Me.jobsInFlight || le.workersLive !== Me.workersLive || le.workersRetired !== Me.workersRetired)) {
          je.push(function(ee, Qe) {
            const je = [`chunks +${Ue(ee.chunksReceived,Qe.chunksReceived)} got`, `+${Ue(ee.chunksCancelled,Qe.chunksCancelled)} cancelled`];
            ee.chunksStored >= 0 && je.push(`${ee.chunksStored} stored`);
            const le = `jobs +${Ue(ee.jobsSent,Qe.jobsSent)} sent, +${Ue(ee.jobsDone,Qe.jobsDone)} done, ${ee.jobsInFlight} in flight`;
            return `${je.join(", ")}; ${le}; workers ${ee.workersLive} live, ${ee.workersRetired} retired`
          }(this.now, this.before));
          const ee = this.before;
          this.before = this.now, this.now = ee
        }
        var le, Me;
        const ae = this.hidden.totals(ee),
          Re = ae.changes - this.hiddenBefore.changes,
          ne = ae.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Re > 0 || ne > 0) && (je.push((0, Te.g)({
            changes: Re,
            hiddenMs: ne
          })), this.hiddenBefore = ae), 0 === je.length) return null;
        const Ye = `load ${Math.round((ee-this.lastMs)/1e3)}s: ${je.join("; ")}`;
        return this.lastMs = ee, Ye
      }
    }
    class Je {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ee, Qe, je) {
        this.count++, "paced" === ee ? this.paced++ : "skipped" === ee && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Qe, this.longestAhead = je)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ee = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ee} other, longest ${this.longest} in ${(0,ae.e)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const We = 2e4,
      Ce = 5e3,
      ye = 6e4,
      Ie = 250,
      He = 10,
      se = 6e4,
      be = 8192;

    function de(ee) {
      return ee.mainMs = 0, ee.renderMs = 0, ee.ticks = 0, ee.tickMs = 0, ee.rafs = 0, ee.pendingBefore = -1, ee.pendingMax = -1, ee.pendingAfter = -1, ee
    }

    function ke() {
      return de({})
    }
    class Oe {
      constructor() {
        this.intervals = new Float64Array(be), this.totals = ke(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Je, this.shown = 0, this.dropped = 0
      }
      reset() {
        de(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Xe() {
      const ee = ne.d.get("openEverythingMenuName");
      return [null === ee ? null : Re.r[ee].toLowerCase(), ne.d.get("openInGameMenuName")].filter((ee => null !== ee)).join("+") || "none"
    }
    class xe {
      constructor() {
        this.longTasks = new Se, this.loafScripts = function(ee, Qe) {
          const je = new ce({
            openMenus: Qe,
            log: ee => {
              (0, Ye.p)("frame", ee)
            },
            drain: () => {
              ee.drain()
            }
          });
          return "loaf" !== ee.kind || (ee.listen((ee => {
            je.onEntry(ee)
          })), oe.i.subscribe("gameJoined", (() => {
            je.joined(performance.now())
          })), oe.i.subscribe("gamePlayable", (() => {
            je.playable(performance.now())
          })), (0, Ye.I)((() => {
            je.hide()
          })), je.lateStart(performance.now())), je
        }(this.longTasks, Xe), this.summary = new Oe, this.current = ke(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = He, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new qe, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ee, Qe, je, Me, ae, Re) => {
          this.ahead = ee.headerWord(le.E.Pacing) & le.Z.AheadMask, this.frame(Qe, je, Me, ae, ee.headerWord(le.E.RenderUs) / 1e3, ee.headerWord(le.E.TicksRun), Re, ee.headerWord(le.E.RenderPending))
        }, this.wasmPeekPaced = ee => {
          const Qe = performance.now();
          this.frame(Qe, Qe, "paced", ee, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ee, Qe, je) => {
          this.frame(ee, Qe, "drawn", je, Qe - ee, 0, 0, -1)
        }, this.jsTick = ee => {
          this.current.mainMs += ee, this.current.ticks++, this.current.tickMs += ee
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ee = performance.now();
          let Qe = 0;
          for (const je of this.waiting) {
            if (je.dueMs > ee) {
              this.waiting[Qe++] = je;
              continue
            }
            const le = [`long frame ${(0,ae.e)(je.intervalMs)} ms ending at ${(0,ae.e)(je.endMs)} ms: main ${(0,ae.e)(je.mainMs)} (render ${(0,ae.e)(je.renderMs)}, ${je.ticks} ticks ${(0,ae.e)(je.tickMs)}), outside ${(0,ae.e)(je.intervalMs-je.mainMs)}`, `${je.rafs} rafs`];
            je.pendingBefore >= 0 && le.push(`pending ${je.pendingBefore} -> ${je.pendingAfter} (max ${je.pendingMax})`), le.push(this.longTasks.describe(je.endMs - je.intervalMs, je.endMs)), (0, Ye.p)("frame", le.join("; "))
          }
          this.waiting.length = Qe, Qe > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ee))
        }, this.flush = () => {
          this.flushTimer = null;
          const ee = performance.now(),
            Qe = Math.round((ee - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ee, this.scheduleFlush();
          if (this.logSummary(Qe) || this.inGameSinceFlush) {
            const Qe = this.loadLine.take(ee);
            null !== Qe && (0, Ye.p)("frame", Qe)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ee, Qe) {
        var je;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Ye.p)("frame", `start: ${ee} client, ${Qe}, dpr ${window.devicePixelRatio}, long tasks ${null!==(je=this.longTasks.kind)&&void 0!==je?je:"n/a"}; a summary each ${We/1e3} s in game (${Ce/1e3} s for the first ${ye/1e3} s), outliers over ${Ie} ms`)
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
        this.flushTimer = setTimeout(this.flush, ee ? Ce : We)
      }
      frame(ee, Qe, je, le, ae, Re, ne, Ye) {
        if (!le) return this.restart(), void(this.lastPending = Ye);
        const re = this.current;
        (0, Me.d)(je) ? (this.lastDrawnStartMs >= 0 && (re.pendingAfter = this.lastPending, this.closeInterval(ee - this.lastDrawnStartMs, ee)), this.lastDrawnStartMs = ee, de(re).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(je, Qe - this.lastDrawnStartMs, this.ahead), re.mainMs += Qe - ee, re.renderMs += ae, re.ticks += Re, re.tickMs += ne, re.pendingMax = Math.max(re.pendingMax, Ye), this.lastPending = Ye, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Ye)
      }
      closeInterval(ee, Qe) {
        const je = this.summary,
          le = this.current;
        je.frames < be && (je.intervals[je.frames] = ee), je.frames++, je.maxMs = Math.max(je.maxMs, ee);
        const Me = je.totals;
        Me.mainMs += le.mainMs, Me.renderMs += le.renderMs, Me.ticks += le.ticks, Me.tickMs += le.tickMs, Me.rafs += le.rafs, ee > 50 && je.slow++, ee > Ie && this.outlier(ee, Qe)
      }
      outlier(ee, Qe) {
        const je = Math.floor((Qe - this.lastRefillMs) / se);
        je > 0 && (this.tokens = Math.min(He, this.tokens + je), this.lastRefillMs += je * se), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Qe,
          intervalMs: ee,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ee) {
        const Qe = this.summary,
          je = Qe.totals;
        if (0 === Qe.frames) return Qe.undrawn.count > 0 && (0, Ye.p)("frame", `${ee}s: no frames drawn, ${Qe.undrawn.describe()}; pending max ${je.pendingMax}`), Qe.undrawn.count > 0;
        const le = Qe.intervals.subarray(0, Math.min(Qe.frames, be)).sort(),
          Me = [`${Qe.frames} frames, median ${(0,ae.e)((0,ae.h)(le,.5))} p95 ${(0,ae.e)((0,ae.h)(le,.95))} max ${(0,ae.e)(Qe.maxMs)} ms, ${Qe.slow} over 50, ${Qe.shown+Qe.dropped} over ${Ie}`, `${je.rafs} rafs, ${Qe.undrawn.describe()}`, `main ${(0,ae.e)(je.mainMs)} ms (render ${(0,ae.e)(je.renderMs)}, ${je.ticks} ticks ${(0,ae.e)(je.tickMs)})`];
        return je.pendingMax >= 0 && Me.push(`pending max ${je.pendingMax}`), this.ahead >= 0 && Me.push(`${this.ahead} frames ahead`), Me.push(`outliers ${Qe.shown} logged, ${Qe.dropped} dropped`), this.loafScripts.dropped > 0 && Me.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Ye.p)("frame", `${ee}s: ${Me.join("; ")}`), !0
      }
    }
    let Ee = null;

    function Ve(ee, Qe) {
      return Ee ??= new xe, te || (te = !0, oe.i.subscribe("gameJoined", (() => {
        null !== Be && (clearTimeout(Be), Be = null)
      })), oe.i.subscribe("gamePlayable", (() => {
        const ee = (0, he.f)();
        null !== ee ? (ze("at playable", ee.atJoin, ee.joinedMs), Be = setTimeout((() => {
          Be = null, ze(Ge / 1e3 + " s after playable", ee.atJoin, ee.joinedMs)
        }), Ge)) : (0, Ye.p)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Le.h)(), Ee.start(ee, Qe), Ee
    }
  },
  36945: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ke,
      h: () => oe
    });
    var le = je(28),
      Me = je(36927),
      ae = je(4462);
    const Re = 40;
    let ne = !1,
      Ye = 0;

    function re() {
      let ee = 0;
      return Qe => {
        ee >= Re || (ee++, (0, ae.p)("frame", `${Qe} at ${(0,Me.e)(performance.now())} ms${ee===Re?" (last of these lines)":""}`))
      }
    }

    function oe() {
      if (Ye = 0, ne) return;
      ne = !0;
      const ee = re();
      le.i.subscribe("cameraZoomSet", (Qe => {
        0 === Ye && Qe > 0 ? ee(`zoom left first person (to ${Qe.toFixed(1)})`) : Ye > 0 && 0 === Qe && ee("zoom back to first person"), Ye = Qe
      }));
      const Qe = re(),
        je = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Me, ae] of Object.entries(je)) le.i.subscribe(Me, (() => {
        Qe(`emote wheel asked for (${ae})`)
      }))
    }

    function Ke(ee, Qe, je) {
      (0, ae.v)("frame") && (0, ae.p)("frame", `${ee} prewarm ${Qe} after ${Math.round(je)} ms, at ${(0,Me.e)(performance.now())} ms`)
    }
  },
  36948: (ee, Qe, je) => {
    function le(ee) {
      return `hidden ${ee.changes} changes, ${Math.round(ee.hiddenMs)} ms`
    }
    je.d(Qe, {
      e: () => Me,
      g: () => le
    });
    class Me {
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
  36941: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => we,
      f: () => Ae,
      j: () => oe,
      l: () => Ke,
      n: () => Ye,
      q: () => re,
      u: () => ne
    });
    var le = je(4462),
      Me = je(28);
    const ae = {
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

    function Re() {
      return (0, le.v)("frame")
    }

    function ne(ee, Qe) {
      if (!Re()) return Qe();
      const je = performance.now();
      try {
        return Qe()
      } finally {
        const Qe = performance.now() - je;
        ae[ee] += Qe, ae.maxMs = Math.max(ae.maxMs, Qe)
      }
    }

    function Ye(ee) {
      Re() && (ee ? ae.modelPageDraws++ : ae.pageDraws++)
    }

    function re() {
      Re() && ae.workerDraws++
    }

    function oe() {
      Re() && ae.workerAskedMs < 0 && (ae.workerAskedMs = performance.now())
    }

    function Ke() {
      Re() && ae.workerStartedMs < 0 && (ae.workerStartedMs = performance.now())
    }
    let ie = null;

    function Ae() {
      return ie
    }

    function we() {
      return {
        ...ae
      }
    }
    Me.i.subscribe("gameJoined", (() => {
      Re() && (ae.maxMs = 0, ie = {
        atJoin: we(),
        joinedMs: performance.now()
      })
    }))
  },
  36932: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      g: () => le
    });
    const le = "bloxd-wasm-joined",
      Me = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);