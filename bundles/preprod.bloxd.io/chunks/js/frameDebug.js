export const id = 43;
export const ids = [43];
export const modules = {
  36265: (VV, XV, PV) => {
    function tV(VV, XV) {
      return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(XV * VV.length))]
    }

    function pV(VV) {
      return VV.toFixed(1)
    }
    PV.d(XV, {
      b: () => pV,
      d: () => tV
    })
  },
  36260: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      FIRST_SUMMARIES_FOR_MS: () => DV,
      FIRST_SUMMARY_MS: () => vV,
      FrameDebugLog: () => RV,
      OUTLIER_BURST: () => QV,
      OUTLIER_MS: () => BV,
      OUTLIER_REFILL_MS: () => oV,
      SUMMARY_MS: () => uV,
      startFrameDebug: () => AV
    });
    var tV = PV(6234),
      pV = PV(6225),
      fV = PV(36265),
      IV = PV(396),
      SV = PV(24),
      gV = PV(4265),
      jV = PV(1493),
      ZV = PV(32),
      cV = PV(36268);
    const bV = 9e4;

    function kV(VV) {
      requestAnimationFrame((() => {
        setTimeout(VV, 0)
      }))
    }

    function LV(VV) {
      return performance.getEntriesByName(VV, "mark").map((VV => VV.startTime))
    }

    function TV(VV) {
      return function(VV) {
        if (VV.length <= 70) return VV;
        const XV = Math.floor(33.5);
        return `${VV.slice(0,XV)}...${VV.slice(VV.length-(67-XV))}`
      }(VV.replace(/^https?:\/\//, ""))
    }

    function wV(VV) {
      return {
        source: (0, jV.q)(VV.sourceURL, 1 / 0),
        invoker: (0, jV.i)(VV.invoker, VV.invokerType, 1 / 0)
      }
    }

    function nV(VV) {
      const {
        source: XV,
        invoker: PV
      } = wV(VV), tV = [VV.invokerType || "-"];
      PV !== XV && tV.push(TV(PV)), tV.push(`src ${""===XV?"-":TV(XV)}`), VV.sourceCharPosition >= 0 && tV.push(`@${VV.sourceCharPosition}`);
      const pV = (0, jV.h)(VV.sourceFunctionName).slice(0, 70);
      return "" !== pV && tV.push(`fn ${pV}`), tV.join(" ")
    }

    function eV(VV) {
      const {
        source: XV,
        invoker: PV
      } = wV(VV);
      return [VV.invokerType, PV, XV, VV.sourceFunctionName, VV.sourceCharPosition].join("\n")
    }

    function sV(VV, XV) {
      const PV = XV.startTime + XV.duration;
      return PV > VV.joinMs && PV <= VV.untilMs && (null === VV.endedAtMs || XV.startTime <= VV.endedAtMs)
    }
    class YV {
      constructor(VV) {
        var XV, PV;
        this.deps = VV, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const VV = this.window;
          if (null === VV) return;
          VV.endedAtMs = performance.now();
          const XV = () => {
            this.window === VV && this.close()
          };
          VV.timer = setTimeout(XV, 15e3), this.afterNextFrame(XV)
        }, this.marks = null !== (XV = VV.marks) && void 0 !== XV ? XV : LV, this.afterNextFrame = null !== (PV = VV.afterNextFrame) && void 0 !== PV ? PV : kV
      }
      onEntry(VV) {
        const XV = VV.startTime + VV.duration,
          PV = this.window,
          tV = this.cutWindow,
          pV = this.loggedWindow;
        if (null !== tV && sV(tV, VV) ? this.addToWindow(tV, VV) : null !== PV && sV(PV, VV) ? this.addToWindow(PV, VV) : null !== pV && sV(pV, VV) && pV.lateFrames < 3 && (pV.lateFrames++, this.logLateFrame(pV, VV)), Math.max(VV.blockingDuration, (0, jV.m)(VV)) < 1e3) return;
        const fV = this.marks(cV.h)[0];
        void 0 === fV || XV <= fV || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(VV)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(VV) {
        var XV;
        const PV = null !== (XV = this.marks(cV.h).at(-1)) && void 0 !== XV ? XV : VV;
        if (PV === this.lastOpenedJoinMs) return;
        const tV = this.window;
        this.open(PV, VV, !1), null !== tV && (clearTimeout(tV.timer), tV.untilMs = PV, this.cutWindow = tV, this.deps.drain(), this.cutWindow = null, this.logWindow(tV, "cut by join"))
      }
      playable(VV) {
        const XV = this.window;
        if (null === XV || null !== XV.firstView || null !== XV.endedAtMs) return;
        const PV = this.marks(cV.d).at(-1);
        this.setFirstView(XV, void 0 !== PV && PV > XV.joinMs ? {
          atMs: PV,
          anchor: "mark"
        } : {
          atMs: VV,
          anchor: "playable event"
        }, VV)
      }
      lateStart(VV) {
        const XV = this.marks(cV.h).at(-1);
        if (void 0 === XV || XV === this.lastOpenedJoinMs || VV - XV >= bV) return;
        const PV = this.open(XV, VV, !0),
          tV = this.marks(cV.d).at(-1);
        void 0 !== tV && tV > XV && this.setFirstView(PV, {
          atMs: tV,
          anchor: "mark"
        }, VV)
      }
      hide() {
        const VV = this.window;
        null === VV || VV.hiddenLogged || (VV.hiddenLogged = !0, this.deps.drain(), this.logWindow(VV, "so far, tab hidden"))
      }
      open(VV, XV, PV) {
        this.lastOpenedJoinMs = VV;
        const tV = {
          joinMs: VV,
          lateStart: PV,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, VV + bV - XV)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = tV, tV
      }
      setFirstView(VV, XV, PV) {
        VV.firstView = XV, clearTimeout(VV.timer);
        const tV = Math.min(XV.atMs + 2e4, VV.joinMs + bV);
        VV.timer = setTimeout(this.timedOut, Math.max(0, tV - PV))
      }
      addToWindow(VV, XV) {
        VV.frames++, VV.durationMs += XV.duration, VV.blockingMs += XV.blockingDuration, VV.scriptMs += (0, jV.m)(XV);
        for (const PV of XV.scripts) {
          const XV = eV(PV),
            tV = VV.keys.get(XV);
          void 0 !== tV ? (tV.ms += PV.duration, tV.count++) : VV.keys.size < 64 ? VV.keys.set(XV, {
            ms: PV.duration,
            count: 1,
            names: nV(PV)
          }) : VV.otherMs += PV.duration
        }
      }
      close() {
        this.deps.drain();
        const VV = this.window;
        null !== VV && (this.window = null, clearTimeout(VV.timer), this.logWindow(VV, null), this.loggedWindow = VV)
      }
      logLateFrame(VV, XV) {
        this.deps.log(`join late frame (window from ${Math.round(VV.joinMs)} ms): ${Math.round(XV.duration)} ms at ${Math.round(XV.startTime)} ms, blocking ${Math.round(XV.blockingDuration)}, script ${Math.round((0,jV.m)(XV))}`);
        const PV = [...XV.scripts].sort(((VV, XV) => XV.duration - VV.duration))[0];
        void 0 !== PV && this.deps.log(`join late s1 ${Math.round(PV.duration)} ms ${nV(PV)}`)
      }
      logWindow(VV, XV) {
        var PV;
        const tV = null !== (PV = VV.endedAtMs) && void 0 !== PV ? PV : performance.now(),
          pV = [null === VV.firstView ? "no first view yet" : `first view +${((VV.firstView.atMs-VV.joinMs)/1e3).toFixed(1)} s (${VV.firstView.anchor})`, `window ${((tV-VV.joinMs)/1e3).toFixed(1)} s`, `${VV.frames} frames ${Math.round(VV.durationMs)} ms, blocking ${Math.round(VV.blockingMs)}, script ${Math.round(VV.scriptMs)}`, `keys ${VV.keys.size} (other ${Math.round(VV.otherMs)} ms)`];
        null !== XV && pV.push(XV), this.deps.log(`join loafs${VV.lateStart?" (late start)":""}: ${pV.join(", ")}`);
        [...VV.keys.values()].sort(((VV, XV) => XV.ms - VV.ms)).slice(0, 5).forEach(((VV, XV) => {
          this.deps.log(`join s${XV+1} ${Math.round(VV.ms)} ms x${VV.count} ${VV.names}`)
        }))
      }
      logLongFrame(VV) {
        const XV = VV.startTime + VV.duration,
          PV = VV.renderStart > 0 ? XV - VV.renderStart : 0,
          tV = VV.styleAndLayoutStart > 0 ? XV - VV.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(VV.duration)} ms at ${Math.round(VV.startTime)} ms: blocking ${Math.round(VV.blockingDuration)}, script ${Math.round((0,jV.m)(VV))}, render ${Math.round(PV)}, style/layout ${Math.round(tV)}, ${VV.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...VV.scripts].sort(((VV, XV) => XV.duration - VV.duration)).slice(0, 3).forEach(((VV, XV) => {
          this.deps.log(`loaf s${XV+1} ${Math.round(VV.duration)} ms forced ${Math.round(VV.forcedStyleAndLayoutDuration)} ${nV(VV)}`)
        }))
      }
    }
    var UV = PV(1533);
    class CV {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = VV => {
          var XV;
          const PV = VV;
          this.add(PV.startTime, PV.duration, PV.blockingDuration, (0, jV.m)(PV)), null === (XV = this.listener) || void 0 === XV || XV.call(this, PV)
        }, this.onLongTask = VV => {
          this.add(VV.startTime, VV.duration, 0, 0)
        }, this.loafObserver = (0, UV.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, UV.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(VV) {
        this.listener = VV
      }
      drain() {
        var VV;
        null === (VV = this.loafObserver) || void 0 === VV || VV.takeRecords().forEach(this.onLongFrame)
      }
      add(VV, XV, PV, tV) {
        this.entries.set([VV, XV, PV, tV], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(VV, XV) {
        if (null === this.kind) return "long tasks n/a";
        let PV = 0,
          tV = 0,
          pV = 0,
          fV = 0;
        for (let SV = 0; SV < this.size; SV++) {
          const IV = 4 * SV,
            gV = this.entries[IV] + this.entries[IV + 1];
          gV > VV && gV <= XV + 2 && (PV++, tV += this.entries[IV + 1], pV += this.entries[IV + 2], fV += this.entries[IV + 3])
        }
        const IV = "loaf" === this.kind && PV > 0 ? ` (blocking ${pV.toFixed(0)}, script ${fV.toFixed(0)})` : "";
        return `${PV} ${this.kind} ${tV.toFixed(0)} ms${IV}`
      }
    }
    var lV = PV(36275);
    const EV = 1e4;

    function OV(VV) {
      return Math.round(VV).toString()
    }

    function FV(VV, XV) {
      return VV < 0 ? "not yet" : VV < XV ? "before the join" : `+${((VV-XV)/1e3).toFixed(1)} s`
    }
    let KV = !1,
      rV = null;

    function WV(VV, XV, PV) {
      (0, gV.i)("frame", function(VV, XV, PV, tV, pV) {
        const fV = PV.textureMs - XV.textureMs,
          IV = PV.rasterMs - XV.rasterMs,
          SV = PV.encodeMs - XV.encodeMs,
          gV = PV.modelMs - XV.modelMs,
          jV = PV.pageDraws - XV.pageDraws,
          ZV = PV.modelPageDraws - XV.modelPageDraws;
        return `icons ${VV} (${FV(pV,tV)}): page ${jV+ZV} drawn (models ${ZV}), ${OV(fV+IV+SV+gV)} ms main thread (textures ${OV(fV)}, raster ${OV(IV)}, encode ${OV(SV)}, models ${OV(gV)}), longest piece ${OV(PV.maxMs)} ms; worker ${PV.workerDraws-XV.workerDraws} drawn, asked ${FV(PV.workerAskedMs,tV)}, started ${FV(PV.workerStartedMs,tV)}`
      }(VV, XV, (0, lV.b)(), PV, performance.now()))
    }
    var dV = PV(36278);

    function aV(VV, XV) {
      return XV < 0 || VV < XV ? VV : VV - XV
    }
    class iV {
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
        }, this.lastMs = 0, this.hidden = new dV.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(VV) {
        this.source = VV
      }
      start(VV) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = VV
      }
      take(VV) {
        var XV;
        const PV = [];
        if (!0 === (null === (XV = this.source) || void 0 === XV ? void 0 : XV.call(this, this.now)) && (tV = this.now, pV = this.before, tV.chunksReceived !== pV.chunksReceived || tV.chunksCancelled !== pV.chunksCancelled || tV.chunksStored !== pV.chunksStored || tV.jobsSent !== pV.jobsSent || tV.jobsDone !== pV.jobsDone || tV.jobsInFlight !== pV.jobsInFlight || tV.workersLive !== pV.workersLive || tV.workersRetired !== pV.workersRetired)) {
          PV.push(function(VV, XV) {
            const PV = [`chunks +${aV(VV.chunksReceived,XV.chunksReceived)} got`, `+${aV(VV.chunksCancelled,XV.chunksCancelled)} cancelled`];
            VV.chunksStored >= 0 && PV.push(`${VV.chunksStored} stored`);
            const tV = `jobs +${aV(VV.jobsSent,XV.jobsSent)} sent, +${aV(VV.jobsDone,XV.jobsDone)} done, ${VV.jobsInFlight} in flight`;
            return `${PV.join(", ")}; ${tV}; workers ${VV.workersLive} live, ${VV.workersRetired} retired`
          }(this.now, this.before));
          const VV = this.before;
          this.before = this.now, this.now = VV
        }
        var tV, pV;
        const fV = this.hidden.totals(VV),
          IV = fV.changes - this.hiddenBefore.changes,
          SV = fV.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((IV > 0 || SV > 0) && (PV.push((0, dV.h)({
            changes: IV,
            hiddenMs: SV
          })), this.hiddenBefore = fV), 0 === PV.length) return null;
        const gV = `load ${Math.round((VV-this.lastMs)/1e3)}s: ${PV.join("; ")}`;
        return this.lastMs = VV, gV
      }
    }
    class zV {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(VV, XV, PV) {
        this.count++, "paced" === VV ? this.paced++ : "skipped" === VV && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = XV, this.longestAhead = PV)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const VV = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${VV} other, longest ${this.longest} in ${(0,fV.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const uV = 2e4,
      vV = 5e3,
      DV = 6e4,
      BV = 250,
      QV = 10,
      oV = 6e4,
      hV = 8192;

    function qV(VV) {
      return VV.mainMs = 0, VV.renderMs = 0, VV.ticks = 0, VV.tickMs = 0, VV.rafs = 0, VV.pendingBefore = -1, VV.pendingMax = -1, VV.pendingAfter = -1, VV
    }

    function GV() {
      return qV({})
    }
    class JV {
      constructor() {
        this.intervals = new Float64Array(hV), this.totals = GV(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new zV, this.shown = 0, this.dropped = 0
      }
      reset() {
        qV(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function NV() {
      const VV = SV.b.get("openEverythingMenuName");
      return [null === VV ? null : IV.m[VV].toLowerCase(), SV.b.get("openInGameMenuName")].filter((VV => null !== VV)).join("+") || "none"
    }
    class RV {
      constructor() {
        this.longTasks = new CV, this.loafScripts = function(VV, XV) {
          const PV = new YV({
            openMenus: XV,
            log: VV => {
              (0, gV.i)("frame", VV)
            },
            drain: () => {
              VV.drain()
            }
          });
          return "loaf" !== VV.kind || (VV.listen((VV => {
            PV.onEntry(VV)
          })), ZV.j.subscribe("gameJoined", (() => {
            PV.joined(performance.now())
          })), ZV.j.subscribe("gamePlayable", (() => {
            PV.playable(performance.now())
          })), (0, gV.A)((() => {
            PV.hide()
          })), PV.lateStart(performance.now())), PV
        }(this.longTasks, NV), this.summary = new JV, this.current = GV(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = QV, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new iV, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (VV, XV, PV, pV, fV, IV) => {
          this.ahead = VV.headerWord(tV.L.Pacing) & tV.ib.AheadMask, this.frame(XV, PV, pV, fV, VV.headerWord(tV.L.RenderUs) / 1e3, VV.headerWord(tV.L.TicksRun), IV, VV.headerWord(tV.L.RenderPending))
        }, this.wasmPeekPaced = VV => {
          const XV = performance.now();
          this.frame(XV, XV, "paced", VV, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (VV, XV, PV) => {
          this.frame(VV, XV, "drawn", PV, XV - VV, 0, 0, -1)
        }, this.jsTick = VV => {
          this.current.mainMs += VV, this.current.ticks++, this.current.tickMs += VV
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const VV = performance.now();
          let XV = 0;
          for (const PV of this.waiting) {
            if (PV.dueMs > VV) {
              this.waiting[XV++] = PV;
              continue
            }
            const tV = [`long frame ${(0,fV.b)(PV.intervalMs)} ms ending at ${(0,fV.b)(PV.endMs)} ms: main ${(0,fV.b)(PV.mainMs)} (render ${(0,fV.b)(PV.renderMs)}, ${PV.ticks} ticks ${(0,fV.b)(PV.tickMs)}), outside ${(0,fV.b)(PV.intervalMs-PV.mainMs)}`, `${PV.rafs} rafs`];
            PV.pendingBefore >= 0 && tV.push(`pending ${PV.pendingBefore} -> ${PV.pendingAfter} (max ${PV.pendingMax})`), tV.push(this.longTasks.describe(PV.endMs - PV.intervalMs, PV.endMs)), (0, gV.i)("frame", tV.join("; "))
          }
          this.waiting.length = XV, XV > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - VV))
        }, this.flush = () => {
          this.flushTimer = null;
          const VV = performance.now(),
            XV = Math.round((VV - this.lastFlushMs) / 1e3);
          this.lastFlushMs = VV, this.scheduleFlush();
          if (this.logSummary(XV) || this.inGameSinceFlush) {
            const XV = this.loadLine.take(VV);
            null !== XV && (0, gV.i)("frame", XV)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(VV, XV) {
        var PV;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, gV.i)("frame", `start: ${VV} client, ${XV}, dpr ${window.devicePixelRatio}, long tasks ${null!==(PV=this.longTasks.kind)&&void 0!==PV?PV:"n/a"}; a summary each ${uV/1e3} s in game (${vV/1e3} s for the first ${DV/1e3} s), outliers over ${BV} ms`)
      }
      setLoadCounts(VV) {
        this.loadLine.setSource(VV)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const VV = performance.now() - this.startedMs < DV;
        this.flushTimer = setTimeout(this.flush, VV ? vV : uV)
      }
      frame(VV, XV, PV, tV, fV, IV, SV, gV) {
        if (!tV) return this.restart(), void(this.lastPending = gV);
        const jV = this.current;
        (0, pV.b)(PV) ? (this.lastDrawnStartMs >= 0 && (jV.pendingAfter = this.lastPending, this.closeInterval(VV - this.lastDrawnStartMs, VV)), this.lastDrawnStartMs = VV, qV(jV).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(PV, XV - this.lastDrawnStartMs, this.ahead), jV.mainMs += XV - VV, jV.renderMs += fV, jV.ticks += IV, jV.tickMs += SV, jV.pendingMax = Math.max(jV.pendingMax, gV), this.lastPending = gV, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, gV)
      }
      closeInterval(VV, XV) {
        const PV = this.summary,
          tV = this.current;
        PV.frames < hV && (PV.intervals[PV.frames] = VV), PV.frames++, PV.maxMs = Math.max(PV.maxMs, VV);
        const pV = PV.totals;
        pV.mainMs += tV.mainMs, pV.renderMs += tV.renderMs, pV.ticks += tV.ticks, pV.tickMs += tV.tickMs, pV.rafs += tV.rafs, VV > 50 && PV.slow++, VV > BV && this.outlier(VV, XV)
      }
      outlier(VV, XV) {
        const PV = Math.floor((XV - this.lastRefillMs) / oV);
        PV > 0 && (this.tokens = Math.min(QV, this.tokens + PV), this.lastRefillMs += PV * oV), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: XV,
          intervalMs: VV,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(VV) {
        const XV = this.summary,
          PV = XV.totals;
        if (0 === XV.frames) return XV.undrawn.count > 0 && (0, gV.i)("frame", `${VV}s: no frames drawn, ${XV.undrawn.describe()}; pending max ${PV.pendingMax}`), XV.undrawn.count > 0;
        const tV = XV.intervals.subarray(0, Math.min(XV.frames, hV)).sort(),
          pV = [`${XV.frames} frames, median ${(0,fV.b)((0,fV.d)(tV,.5))} p95 ${(0,fV.b)((0,fV.d)(tV,.95))} max ${(0,fV.b)(XV.maxMs)} ms, ${XV.slow} over 50, ${XV.shown+XV.dropped} over ${BV}`, `${PV.rafs} rafs, ${XV.undrawn.describe()}`, `main ${(0,fV.b)(PV.mainMs)} ms (render ${(0,fV.b)(PV.renderMs)}, ${PV.ticks} ticks ${(0,fV.b)(PV.tickMs)})`];
        return PV.pendingMax >= 0 && pV.push(`pending max ${PV.pendingMax}`), this.ahead >= 0 && pV.push(`${this.ahead} frames ahead`), pV.push(`outliers ${XV.shown} logged, ${XV.dropped} dropped`), this.loafScripts.dropped > 0 && pV.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, gV.i)("frame", `${VV}s: ${pV.join("; ")}`), !0
      }
    }
    let MV = null;

    function AV(VV, XV) {
      return MV ??= new RV, KV || (KV = !0, ZV.j.subscribe("gameJoined", (() => {
        null !== rV && (clearTimeout(rV), rV = null)
      })), ZV.j.subscribe("gamePlayable", (() => {
        const VV = (0, lV.f)();
        null !== VV ? (WV("at playable", VV.atJoin, VV.joinedMs), rV = setTimeout((() => {
          rV = null, WV(EV / 1e3 + " s after playable", VV.atJoin, VV.joinedMs)
        }), EV)) : (0, gV.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), MV.start(VV, XV), MV
    }
  },
  36278: (VV, XV, PV) => {
    function tV(VV) {
      return `hidden ${VV.changes} changes, ${Math.round(VV.hiddenMs)} ms`
    }
    PV.d(XV, {
      e: () => pV,
      h: () => tV
    });
    class pV {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(VV) {
        this.changes++, document.hidden ? this.hiddenSinceMs = VV : this.hiddenSinceMs >= 0 && (this.hiddenMs += VV - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(VV) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? VV - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36275: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      f: () => kV,
      g: () => ZV,
      j: () => cV,
      k: () => gV,
      n: () => jV,
      p: () => SV
    });
    var tV = PV(4265),
      pV = PV(32);
    const fV = {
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

    function IV() {
      return (0, tV.o)("frame")
    }

    function SV(VV, XV) {
      if (!IV()) return XV();
      const PV = performance.now();
      try {
        return XV()
      } finally {
        const XV = performance.now() - PV;
        fV[VV] += XV, fV.maxMs = Math.max(fV.maxMs, XV)
      }
    }

    function gV(VV) {
      IV() && (VV ? fV.modelPageDraws++ : fV.pageDraws++)
    }

    function jV() {
      IV() && fV.workerDraws++
    }

    function ZV() {
      IV() && fV.workerAskedMs < 0 && (fV.workerAskedMs = performance.now())
    }

    function cV() {
      IV() && fV.workerStartedMs < 0 && (fV.workerStartedMs = performance.now())
    }
    let bV = null;

    function kV() {
      return bV
    }

    function LV() {
      return {
        ...fV
      }
    }
    pV.j.subscribe("gameJoined", (() => {
      IV() && (fV.maxMs = 0, bV = {
        atJoin: LV(),
        joinedMs: performance.now()
      })
    }))
  },
  36268: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      h: () => tV
    });
    const tV = "bloxd-wasm-joined",
      pV = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);