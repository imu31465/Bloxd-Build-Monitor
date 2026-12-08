export const id = 44;
export const ids = [44];
export const modules = {
  36899: (PP, JP, RP) => {
    function AP(PP, JP) {
      return 0 === PP.length ? 0 : PP[Math.min(PP.length - 1, Math.floor(JP * PP.length))]
    }

    function fP(PP) {
      return PP.toFixed(1)
    }
    RP.d(JP, {
      c: () => fP,
      e: () => AP
    })
  },
  36893: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      FIRST_SUMMARIES_FOR_MS: () => kP,
      FIRST_SUMMARY_MS: () => FP,
      FrameDebugLog: () => UP,
      OUTLIER_BURST: () => eP,
      OUTLIER_MS: () => qP,
      OUTLIER_REFILL_MS: () => dP,
      SUMMARY_MS: () => cP,
      startFrameDebug: () => bP
    });
    var AP = RP(6854),
      fP = RP(6837),
      sP = RP(36899),
      SP = RP(445),
      GP = RP(16),
      lP = RP(4492),
      wP = RP(1571),
      IP = RP(23),
      gP = RP(36904);
    const jP = 9e4;

    function vP(PP) {
      requestAnimationFrame((() => {
        setTimeout(PP, 0)
      }))
    }

    function yP(PP) {
      return performance.getEntriesByName(PP, "mark").map((PP => PP.startTime))
    }

    function zP(PP) {
      return function(PP) {
        if (PP.length <= 70) return PP;
        const JP = Math.floor(33.5);
        return `${PP.slice(0,JP)}...${PP.slice(PP.length-(67-JP))}`
      }(PP.replace(/^https?:\/\//, ""))
    }

    function pP(PP) {
      return {
        source: (0, wP.w)(PP.sourceURL, 1 / 0),
        invoker: (0, wP.m)(PP.invoker, PP.invokerType, 1 / 0)
      }
    }

    function xP(PP) {
      const {
        source: JP,
        invoker: RP
      } = pP(PP), AP = [PP.invokerType || "-"];
      RP !== JP && AP.push(zP(RP)), AP.push(`src ${""===JP?"-":zP(JP)}`), PP.sourceCharPosition >= 0 && AP.push(`@${PP.sourceCharPosition}`);
      const fP = (0, wP.j)(PP.sourceFunctionName).slice(0, 70);
      return "" !== fP && AP.push(`fn ${fP}`), AP.join(" ")
    }

    function LP(PP) {
      const {
        source: JP,
        invoker: RP
      } = pP(PP);
      return [PP.invokerType, RP, JP, PP.sourceFunctionName, PP.sourceCharPosition].join("\n")
    }

    function HP(PP, JP) {
      const RP = JP.startTime + JP.duration;
      return RP > PP.joinMs && RP <= PP.untilMs && (null === PP.endedAtMs || JP.startTime <= PP.endedAtMs)
    }
    class ZP {
      constructor(PP) {
        var JP, RP;
        this.deps = PP, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const PP = this.window;
          if (null === PP) return;
          PP.endedAtMs = performance.now();
          const JP = () => {
            this.window === PP && this.close()
          };
          PP.timer = setTimeout(JP, 15e3), this.afterNextFrame(JP)
        }, this.marks = null !== (JP = PP.marks) && void 0 !== JP ? JP : yP, this.afterNextFrame = null !== (RP = PP.afterNextFrame) && void 0 !== RP ? RP : vP
      }
      onEntry(PP) {
        const JP = PP.startTime + PP.duration,
          RP = this.window,
          AP = this.cutWindow,
          fP = this.loggedWindow;
        if (null !== AP && HP(AP, PP) ? this.addToWindow(AP, PP) : null !== RP && HP(RP, PP) ? this.addToWindow(RP, PP) : null !== fP && HP(fP, PP) && fP.lateFrames < 3 && (fP.lateFrames++, this.logLateFrame(fP, PP)), Math.max(PP.blockingDuration, (0, wP.t)(PP)) < 1e3) return;
        const sP = this.marks(gP.f)[0];
        void 0 === sP || JP <= sP || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(PP)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(PP) {
        var JP;
        const RP = null !== (JP = this.marks(gP.f).at(-1)) && void 0 !== JP ? JP : PP;
        if (RP === this.lastOpenedJoinMs) return;
        const AP = this.window;
        this.open(RP, PP, !1), null !== AP && (clearTimeout(AP.timer), AP.untilMs = RP, this.cutWindow = AP, this.deps.drain(), this.cutWindow = null, this.logWindow(AP, "cut by join"))
      }
      playable(PP) {
        const JP = this.window;
        if (null === JP || null !== JP.firstView || null !== JP.endedAtMs) return;
        const RP = this.marks(gP.c).at(-1);
        this.setFirstView(JP, void 0 !== RP && RP > JP.joinMs ? {
          atMs: RP,
          anchor: "mark"
        } : {
          atMs: PP,
          anchor: "playable event"
        }, PP)
      }
      lateStart(PP) {
        const JP = this.marks(gP.f).at(-1);
        if (void 0 === JP || JP === this.lastOpenedJoinMs || PP - JP >= jP) return;
        const RP = this.open(JP, PP, !0),
          AP = this.marks(gP.c).at(-1);
        void 0 !== AP && AP > JP && this.setFirstView(RP, {
          atMs: AP,
          anchor: "mark"
        }, PP)
      }
      hide() {
        const PP = this.window;
        null === PP || PP.hiddenLogged || (PP.hiddenLogged = !0, this.deps.drain(), this.logWindow(PP, "so far, tab hidden"))
      }
      open(PP, JP, RP) {
        this.lastOpenedJoinMs = PP;
        const AP = {
          joinMs: PP,
          lateStart: RP,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, PP + jP - JP)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = AP, AP
      }
      setFirstView(PP, JP, RP) {
        PP.firstView = JP, clearTimeout(PP.timer);
        const AP = Math.min(JP.atMs + 2e4, PP.joinMs + jP);
        PP.timer = setTimeout(this.timedOut, Math.max(0, AP - RP))
      }
      addToWindow(PP, JP) {
        PP.frames++, PP.durationMs += JP.duration, PP.blockingMs += JP.blockingDuration, PP.scriptMs += (0, wP.t)(JP);
        for (const RP of JP.scripts) {
          const JP = LP(RP),
            AP = PP.keys.get(JP);
          void 0 !== AP ? (AP.ms += RP.duration, AP.count++) : PP.keys.size < 64 ? PP.keys.set(JP, {
            ms: RP.duration,
            count: 1,
            names: xP(RP)
          }) : PP.otherMs += RP.duration
        }
      }
      close() {
        this.deps.drain();
        const PP = this.window;
        null !== PP && (this.window = null, clearTimeout(PP.timer), this.logWindow(PP, null), this.loggedWindow = PP)
      }
      logLateFrame(PP, JP) {
        this.deps.log(`join late frame (window from ${Math.round(PP.joinMs)} ms): ${Math.round(JP.duration)} ms at ${Math.round(JP.startTime)} ms, blocking ${Math.round(JP.blockingDuration)}, script ${Math.round((0,wP.t)(JP))}`);
        const RP = [...JP.scripts].sort(((PP, JP) => JP.duration - PP.duration))[0];
        void 0 !== RP && this.deps.log(`join late s1 ${Math.round(RP.duration)} ms ${xP(RP)}`)
      }
      logWindow(PP, JP) {
        var RP;
        const AP = null !== (RP = PP.endedAtMs) && void 0 !== RP ? RP : performance.now(),
          fP = [null === PP.firstView ? "no first view yet" : `first view +${((PP.firstView.atMs-PP.joinMs)/1e3).toFixed(1)} s (${PP.firstView.anchor})`, `window ${((AP-PP.joinMs)/1e3).toFixed(1)} s`, `${PP.frames} frames ${Math.round(PP.durationMs)} ms, blocking ${Math.round(PP.blockingMs)}, script ${Math.round(PP.scriptMs)}`, `keys ${PP.keys.size} (other ${Math.round(PP.otherMs)} ms)`];
        null !== JP && fP.push(JP), this.deps.log(`join loafs${PP.lateStart?" (late start)":""}: ${fP.join(", ")}`);
        [...PP.keys.values()].sort(((PP, JP) => JP.ms - PP.ms)).slice(0, 5).forEach(((PP, JP) => {
          this.deps.log(`join s${JP+1} ${Math.round(PP.ms)} ms x${PP.count} ${PP.names}`)
        }))
      }
      logLongFrame(PP) {
        const JP = PP.startTime + PP.duration,
          RP = PP.renderStart > 0 ? JP - PP.renderStart : 0,
          AP = PP.styleAndLayoutStart > 0 ? JP - PP.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(PP.duration)} ms at ${Math.round(PP.startTime)} ms: blocking ${Math.round(PP.blockingDuration)}, script ${Math.round((0,wP.t)(PP))}, render ${Math.round(RP)}, style/layout ${Math.round(AP)}, ${PP.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...PP.scripts].sort(((PP, JP) => JP.duration - PP.duration)).slice(0, 3).forEach(((PP, JP) => {
          this.deps.log(`loaf s${JP+1} ${Math.round(PP.duration)} ms forced ${Math.round(PP.forcedStyleAndLayoutDuration)} ${xP(PP)}`)
        }))
      }
    }
    var nP = RP(1615);
    class DP {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = PP => {
          var JP;
          const RP = PP;
          this.add(RP.startTime, RP.duration, RP.blockingDuration, (0, wP.t)(RP)), null === (JP = this.listener) || void 0 === JP || JP.call(this, RP)
        }, this.onLongTask = PP => {
          this.add(PP.startTime, PP.duration, 0, 0)
        }, this.loafObserver = (0, nP.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, nP.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(PP) {
        this.listener = PP
      }
      drain() {
        var PP;
        null === (PP = this.loafObserver) || void 0 === PP || PP.takeRecords().forEach(this.onLongFrame)
      }
      add(PP, JP, RP, AP) {
        this.entries.set([PP, JP, RP, AP], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(PP, JP) {
        if (null === this.kind) return "long tasks n/a";
        let RP = 0,
          AP = 0,
          fP = 0,
          sP = 0;
        for (let GP = 0; GP < this.size; GP++) {
          const SP = 4 * GP,
            lP = this.entries[SP] + this.entries[SP + 1];
          lP > PP && lP <= JP + 2 && (RP++, AP += this.entries[SP + 1], fP += this.entries[SP + 2], sP += this.entries[SP + 3])
        }
        const SP = "loaf" === this.kind && RP > 0 ? ` (blocking ${fP.toFixed(0)}, script ${sP.toFixed(0)})` : "";
        return `${RP} ${this.kind} ${AP.toFixed(0)} ms${SP}`
      }
    }
    var TP = RP(36911);
    const hP = 1e4;

    function aP(PP) {
      return Math.round(PP).toString()
    }

    function YP(PP, JP) {
      return PP < 0 ? "not yet" : PP < JP ? "before the join" : `+${((PP-JP)/1e3).toFixed(1)} s`
    }
    let iP = !1,
      WP = null;

    function mP(PP, JP, RP) {
      (0, lP.e)("frame", function(PP, JP, RP, AP, fP) {
        const sP = RP.textureMs - JP.textureMs,
          SP = RP.rasterMs - JP.rasterMs,
          GP = RP.encodeMs - JP.encodeMs,
          lP = RP.modelMs - JP.modelMs,
          wP = RP.pageDraws - JP.pageDraws,
          IP = RP.modelPageDraws - JP.modelPageDraws;
        return `icons ${PP} (${YP(fP,AP)}): page ${wP+IP} drawn (models ${IP}), ${aP(sP+SP+GP+lP)} ms main thread (textures ${aP(sP)}, raster ${aP(SP)}, encode ${aP(GP)}, models ${aP(lP)}), longest piece ${aP(RP.maxMs)} ms; worker ${RP.workerDraws-JP.workerDraws} drawn, asked ${YP(RP.workerAskedMs,AP)}, started ${YP(RP.workerStartedMs,AP)}`
      }(PP, JP, (0, TP.c)(), RP, performance.now()))
    }
    var OP = RP(36919),
      rP = RP(36928);

    function XP(PP, JP) {
      return JP < 0 || PP < JP ? PP : PP - JP
    }
    class oP {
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
        }, this.lastMs = 0, this.hidden = new rP.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(PP) {
        this.source = PP
      }
      start(PP) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = PP
      }
      take(PP) {
        var JP;
        const RP = [];
        if (!0 === (null === (JP = this.source) || void 0 === JP ? void 0 : JP.call(this, this.now)) && (AP = this.now, fP = this.before, AP.chunksReceived !== fP.chunksReceived || AP.chunksCancelled !== fP.chunksCancelled || AP.chunksStored !== fP.chunksStored || AP.jobsSent !== fP.jobsSent || AP.jobsDone !== fP.jobsDone || AP.jobsInFlight !== fP.jobsInFlight || AP.workersLive !== fP.workersLive || AP.workersRetired !== fP.workersRetired)) {
          RP.push(function(PP, JP) {
            const RP = [`chunks +${XP(PP.chunksReceived,JP.chunksReceived)} got`, `+${XP(PP.chunksCancelled,JP.chunksCancelled)} cancelled`];
            PP.chunksStored >= 0 && RP.push(`${PP.chunksStored} stored`);
            const AP = `jobs +${XP(PP.jobsSent,JP.jobsSent)} sent, +${XP(PP.jobsDone,JP.jobsDone)} done, ${PP.jobsInFlight} in flight`;
            return `${RP.join(", ")}; ${AP}; workers ${PP.workersLive} live, ${PP.workersRetired} retired`
          }(this.now, this.before));
          const PP = this.before;
          this.before = this.now, this.now = PP
        }
        var AP, fP;
        const sP = this.hidden.totals(PP),
          SP = sP.changes - this.hiddenBefore.changes,
          GP = sP.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((SP > 0 || GP > 0) && (RP.push((0, rP.e)({
            changes: SP,
            hiddenMs: GP
          })), this.hiddenBefore = sP), 0 === RP.length) return null;
        const lP = `load ${Math.round((PP-this.lastMs)/1e3)}s: ${RP.join("; ")}`;
        return this.lastMs = PP, lP
      }
    }
    class NP {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(PP, JP, RP) {
        this.count++, "paced" === PP ? this.paced++ : "skipped" === PP && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = JP, this.longestAhead = RP)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const PP = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${PP} other, longest ${this.longest} in ${(0,sP.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const cP = 2e4,
      FP = 5e3,
      kP = 6e4,
      qP = 250,
      eP = 10,
      dP = 6e4,
      KP = 8192;

    function BP(PP) {
      return PP.mainMs = 0, PP.renderMs = 0, PP.ticks = 0, PP.tickMs = 0, PP.rafs = 0, PP.pendingBefore = -1, PP.pendingMax = -1, PP.pendingAfter = -1, PP
    }

    function QP() {
      return BP({})
    }
    class CP {
      constructor() {
        this.intervals = new Float64Array(KP), this.totals = QP(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new NP, this.shown = 0, this.dropped = 0
      }
      reset() {
        BP(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function MP() {
      const PP = GP.e.get("openEverythingMenuName");
      return [null === PP ? null : SP.r[PP].toLowerCase(), GP.e.get("openInGameMenuName")].filter((PP => null !== PP)).join("+") || "none"
    }
    class UP {
      constructor() {
        this.longTasks = new DP, this.loafScripts = function(PP, JP) {
          const RP = new ZP({
            openMenus: JP,
            log: PP => {
              (0, lP.e)("frame", PP)
            },
            drain: () => {
              PP.drain()
            }
          });
          return "loaf" !== PP.kind || (PP.listen((PP => {
            RP.onEntry(PP)
          })), IP.m.subscribe("gameJoined", (() => {
            RP.joined(performance.now())
          })), IP.m.subscribe("gamePlayable", (() => {
            RP.playable(performance.now())
          })), (0, lP.u)((() => {
            RP.hide()
          })), RP.lateStart(performance.now())), RP
        }(this.longTasks, MP), this.summary = new CP, this.current = QP(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = eP, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new oP, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (PP, JP, RP, fP, sP, SP) => {
          this.ahead = PP.headerWord(AP.K.Pacing) & AP.eb.AheadMask, this.frame(JP, RP, fP, sP, PP.headerWord(AP.K.RenderUs) / 1e3, PP.headerWord(AP.K.TicksRun), SP, PP.headerWord(AP.K.RenderPending))
        }, this.wasmPeekPaced = PP => {
          const JP = performance.now();
          this.frame(JP, JP, "paced", PP, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (PP, JP, RP) => {
          this.frame(PP, JP, "drawn", RP, JP - PP, 0, 0, -1)
        }, this.jsTick = PP => {
          this.current.mainMs += PP, this.current.ticks++, this.current.tickMs += PP
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const PP = performance.now();
          let JP = 0;
          for (const RP of this.waiting) {
            if (RP.dueMs > PP) {
              this.waiting[JP++] = RP;
              continue
            }
            const AP = [`long frame ${(0,sP.c)(RP.intervalMs)} ms ending at ${(0,sP.c)(RP.endMs)} ms: main ${(0,sP.c)(RP.mainMs)} (render ${(0,sP.c)(RP.renderMs)}, ${RP.ticks} ticks ${(0,sP.c)(RP.tickMs)}), outside ${(0,sP.c)(RP.intervalMs-RP.mainMs)}`, `${RP.rafs} rafs`];
            RP.pendingBefore >= 0 && AP.push(`pending ${RP.pendingBefore} -> ${RP.pendingAfter} (max ${RP.pendingMax})`), AP.push(this.longTasks.describe(RP.endMs - RP.intervalMs, RP.endMs)), (0, lP.e)("frame", AP.join("; "))
          }
          this.waiting.length = JP, JP > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - PP))
        }, this.flush = () => {
          this.flushTimer = null;
          const PP = performance.now(),
            JP = Math.round((PP - this.lastFlushMs) / 1e3);
          this.lastFlushMs = PP, this.scheduleFlush();
          if (this.logSummary(JP) || this.inGameSinceFlush) {
            const JP = this.loadLine.take(PP);
            null !== JP && (0, lP.e)("frame", JP)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(PP, JP) {
        var RP;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, lP.e)("frame", `start: ${PP} client, ${JP}, dpr ${window.devicePixelRatio}, long tasks ${null!==(RP=this.longTasks.kind)&&void 0!==RP?RP:"n/a"}; a summary each ${cP/1e3} s in game (${FP/1e3} s for the first ${kP/1e3} s), outliers over ${qP} ms`)
      }
      setLoadCounts(PP) {
        this.loadLine.setSource(PP)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const PP = performance.now() - this.startedMs < kP;
        this.flushTimer = setTimeout(this.flush, PP ? FP : cP)
      }
      frame(PP, JP, RP, AP, sP, SP, GP, lP) {
        if (!AP) return this.restart(), void(this.lastPending = lP);
        const wP = this.current;
        (0, fP.c)(RP) ? (this.lastDrawnStartMs >= 0 && (wP.pendingAfter = this.lastPending, this.closeInterval(PP - this.lastDrawnStartMs, PP)), this.lastDrawnStartMs = PP, BP(wP).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(RP, JP - this.lastDrawnStartMs, this.ahead), wP.mainMs += JP - PP, wP.renderMs += sP, wP.ticks += SP, wP.tickMs += GP, wP.pendingMax = Math.max(wP.pendingMax, lP), this.lastPending = lP, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, lP)
      }
      closeInterval(PP, JP) {
        const RP = this.summary,
          AP = this.current;
        RP.frames < KP && (RP.intervals[RP.frames] = PP), RP.frames++, RP.maxMs = Math.max(RP.maxMs, PP);
        const fP = RP.totals;
        fP.mainMs += AP.mainMs, fP.renderMs += AP.renderMs, fP.ticks += AP.ticks, fP.tickMs += AP.tickMs, fP.rafs += AP.rafs, PP > 50 && RP.slow++, PP > qP && this.outlier(PP, JP)
      }
      outlier(PP, JP) {
        const RP = Math.floor((JP - this.lastRefillMs) / dP);
        RP > 0 && (this.tokens = Math.min(eP, this.tokens + RP), this.lastRefillMs += RP * dP), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: JP,
          intervalMs: PP,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(PP) {
        const JP = this.summary,
          RP = JP.totals;
        if (0 === JP.frames) return JP.undrawn.count > 0 && (0, lP.e)("frame", `${PP}s: no frames drawn, ${JP.undrawn.describe()}; pending max ${RP.pendingMax}`), JP.undrawn.count > 0;
        const AP = JP.intervals.subarray(0, Math.min(JP.frames, KP)).sort(),
          fP = [`${JP.frames} frames, median ${(0,sP.c)((0,sP.e)(AP,.5))} p95 ${(0,sP.c)((0,sP.e)(AP,.95))} max ${(0,sP.c)(JP.maxMs)} ms, ${JP.slow} over 50, ${JP.shown+JP.dropped} over ${qP}`, `${RP.rafs} rafs, ${JP.undrawn.describe()}`, `main ${(0,sP.c)(RP.mainMs)} ms (render ${(0,sP.c)(RP.renderMs)}, ${RP.ticks} ticks ${(0,sP.c)(RP.tickMs)})`];
        return RP.pendingMax >= 0 && fP.push(`pending max ${RP.pendingMax}`), this.ahead >= 0 && fP.push(`${this.ahead} frames ahead`), fP.push(`outliers ${JP.shown} logged, ${JP.dropped} dropped`), this.loafScripts.dropped > 0 && fP.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, lP.e)("frame", `${PP}s: ${fP.join("; ")}`), !0
      }
    }
    let tP = null;

    function bP(PP, JP) {
      return tP ??= new UP, iP || (iP = !0, IP.m.subscribe("gameJoined", (() => {
        null !== WP && (clearTimeout(WP), WP = null)
      })), IP.m.subscribe("gamePlayable", (() => {
        const PP = (0, TP.g)();
        null !== PP ? (mP("at playable", PP.atJoin, PP.joinedMs), WP = setTimeout((() => {
          WP = null, mP(hP / 1e3 + " s after playable", PP.atJoin, PP.joinedMs)
        }), hP)) : (0, lP.e)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, OP.g)(), tP.start(PP, JP), tP
    }
  },
  36919: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP,
      g: () => IP
    });
    var AP = RP(23),
      fP = RP(36899),
      sP = RP(4492);
    const SP = 40;
    let GP = !1,
      lP = 0;

    function wP() {
      let PP = 0;
      return JP => {
        PP >= SP || (PP++, (0, sP.e)("frame", `${JP} at ${(0,fP.c)(performance.now())} ms${PP===SP?" (last of these lines)":""}`))
      }
    }

    function IP() {
      if (lP = 0, GP) return;
      GP = !0;
      const PP = wP();
      AP.m.subscribe("cameraZoomSet", (JP => {
        0 === lP && JP > 0 ? PP(`zoom left first person (to ${JP.toFixed(1)})`) : lP > 0 && 0 === JP && PP("zoom back to first person"), lP = JP
      }));
      const JP = wP(),
        RP = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [fP, sP] of Object.entries(RP)) AP.m.subscribe(fP, (() => {
        JP(`emote wheel asked for (${sP})`)
      }))
    }

    function gP(PP, JP, RP) {
      (0, sP.h)("frame") && (0, sP.e)("frame", `${PP} prewarm ${JP} after ${Math.round(RP)} ms, at ${(0,fP.c)(performance.now())} ms`)
    }
  },
  36928: (PP, JP, RP) => {
    function AP(PP) {
      return `hidden ${PP.changes} changes, ${Math.round(PP.hiddenMs)} ms`
    }
    RP.d(JP, {
      b: () => fP,
      e: () => AP
    });
    class fP {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(PP) {
        this.changes++, document.hidden ? this.hiddenSinceMs = PP : this.hiddenSinceMs >= 0 && (this.hiddenMs += PP - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(PP) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? PP - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  36911: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      g: () => vP,
      h: () => IP,
      j: () => gP,
      m: () => lP,
      o: () => wP,
      p: () => GP
    });
    var AP = RP(4492),
      fP = RP(23);
    const sP = {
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

    function SP() {
      return (0, AP.h)("frame")
    }

    function GP(PP, JP) {
      if (!SP()) return JP();
      const RP = performance.now();
      try {
        return JP()
      } finally {
        const JP = performance.now() - RP;
        sP[PP] += JP, sP.maxMs = Math.max(sP.maxMs, JP)
      }
    }

    function lP(PP) {
      SP() && (PP ? sP.modelPageDraws++ : sP.pageDraws++)
    }

    function wP() {
      SP() && sP.workerDraws++
    }

    function IP() {
      SP() && sP.workerAskedMs < 0 && (sP.workerAskedMs = performance.now())
    }

    function gP() {
      SP() && sP.workerStartedMs < 0 && (sP.workerStartedMs = performance.now())
    }
    let jP = null;

    function vP() {
      return jP
    }

    function yP() {
      return {
        ...sP
      }
    }
    fP.m.subscribe("gameJoined", (() => {
      SP() && (sP.maxMs = 0, jP = {
        atJoin: yP(),
        joinedMs: performance.now()
      })
    }))
  },
  36904: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => AP
    });
    const AP = "bloxd-wasm-joined",
      fP = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);