export const id = 41;
export const ids = [41];
export const modules = {
  35660: (CC, DC, lC) => {
    function oC(CC, DC) {
      return 0 === CC.length ? 0 : CC[Math.min(CC.length - 1, Math.floor(DC * CC.length))]
    }

    function aC(CC) {
      return CC.toFixed(1)
    }
    lC.d(DC, {
      b: () => aC,
      c: () => oC
    })
  },
  35657: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      FIRST_SUMMARIES_FOR_MS: () => qC,
      FIRST_SUMMARY_MS: () => eC,
      FrameDebugLog: () => fC,
      OUTLIER_BURST: () => FC,
      OUTLIER_MS: () => tC,
      OUTLIER_REFILL_MS: () => JC,
      SUMMARY_MS: () => IC,
      startFrameDebug: () => gC
    });
    var oC = lC(5932),
      aC = lC(5920),
      PC = lC(35660),
      AC = lC(368),
      KC = lC(22),
      LC = lC(4101),
      vC = lC(1475),
      bC = lC(29),
      cC = lC(35663);
    const hC = 9e4;

    function kC(CC) {
      requestAnimationFrame((() => {
        setTimeout(CC, 0)
      }))
    }

    function QC(CC) {
      return performance.getEntriesByName(CC, "mark").map((CC => CC.startTime))
    }

    function rC(CC) {
      return function(CC) {
        if (CC.length <= 70) return CC;
        const DC = Math.floor(33.5);
        return `${CC.slice(0,DC)}...${CC.slice(CC.length-(67-DC))}`
      }(CC.replace(/^https?:\/\//, ""))
    }

    function yC(CC) {
      return {
        source: (0, vC.p)(CC.sourceURL, 1 / 0),
        invoker: (0, vC.h)(CC.invoker, CC.invokerType, 1 / 0)
      }
    }

    function iC(CC) {
      const {
        source: DC,
        invoker: lC
      } = yC(CC), oC = [CC.invokerType || "-"];
      lC !== DC && oC.push(rC(lC)), oC.push(`src ${""===DC?"-":rC(DC)}`), CC.sourceCharPosition >= 0 && oC.push(`@${CC.sourceCharPosition}`);
      const aC = (0, vC.g)(CC.sourceFunctionName).slice(0, 70);
      return "" !== aC && oC.push(`fn ${aC}`), oC.join(" ")
    }

    function XC(CC) {
      const {
        source: DC,
        invoker: lC
      } = yC(CC);
      return [CC.invokerType, lC, DC, CC.sourceFunctionName, CC.sourceCharPosition].join("\n")
    }

    function RC(CC, DC) {
      const lC = DC.startTime + DC.duration;
      return lC > CC.joinMs && lC <= CC.untilMs && (null === CC.endedAtMs || DC.startTime <= CC.endedAtMs)
    }
    class EC {
      constructor(CC) {
        var DC, lC;
        this.deps = CC, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const CC = this.window;
          if (null === CC) return;
          CC.endedAtMs = performance.now();
          const DC = () => {
            this.window === CC && this.close()
          };
          CC.timer = setTimeout(DC, 15e3), this.afterNextFrame(DC)
        }, this.marks = null !== (DC = CC.marks) && void 0 !== DC ? DC : QC, this.afterNextFrame = null !== (lC = CC.afterNextFrame) && void 0 !== lC ? lC : kC
      }
      onEntry(CC) {
        const DC = CC.startTime + CC.duration,
          lC = this.window,
          oC = this.cutWindow,
          aC = this.loggedWindow;
        if (null !== oC && RC(oC, CC) ? this.addToWindow(oC, CC) : null !== lC && RC(lC, CC) ? this.addToWindow(lC, CC) : null !== aC && RC(aC, CC) && aC.lateFrames < 3 && (aC.lateFrames++, this.logLateFrame(aC, CC)), Math.max(CC.blockingDuration, (0, vC.o)(CC)) < 1e3) return;
        const PC = this.marks(cC.f)[0];
        void 0 === PC || DC <= PC || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(CC)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(CC) {
        var DC;
        const lC = null !== (DC = this.marks(cC.f).at(-1)) && void 0 !== DC ? DC : CC;
        if (lC === this.lastOpenedJoinMs) return;
        const oC = this.window;
        this.open(lC, CC, !1), null !== oC && (clearTimeout(oC.timer), oC.untilMs = lC, this.cutWindow = oC, this.deps.drain(), this.cutWindow = null, this.logWindow(oC, "cut by join"))
      }
      playable(CC) {
        const DC = this.window;
        if (null === DC || null !== DC.firstView || null !== DC.endedAtMs) return;
        const lC = this.marks(cC.e).at(-1);
        this.setFirstView(DC, void 0 !== lC && lC > DC.joinMs ? {
          atMs: lC,
          anchor: "mark"
        } : {
          atMs: CC,
          anchor: "playable event"
        }, CC)
      }
      lateStart(CC) {
        const DC = this.marks(cC.f).at(-1);
        if (void 0 === DC || DC === this.lastOpenedJoinMs || CC - DC >= hC) return;
        const lC = this.open(DC, CC, !0),
          oC = this.marks(cC.e).at(-1);
        void 0 !== oC && oC > DC && this.setFirstView(lC, {
          atMs: oC,
          anchor: "mark"
        }, CC)
      }
      hide() {
        const CC = this.window;
        null === CC || CC.hiddenLogged || (CC.hiddenLogged = !0, this.deps.drain(), this.logWindow(CC, "so far, tab hidden"))
      }
      open(CC, DC, lC) {
        this.lastOpenedJoinMs = CC;
        const oC = {
          joinMs: CC,
          lateStart: lC,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, CC + hC - DC)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = oC, oC
      }
      setFirstView(CC, DC, lC) {
        CC.firstView = DC, clearTimeout(CC.timer);
        const oC = Math.min(DC.atMs + 2e4, CC.joinMs + hC);
        CC.timer = setTimeout(this.timedOut, Math.max(0, oC - lC))
      }
      addToWindow(CC, DC) {
        CC.frames++, CC.durationMs += DC.duration, CC.blockingMs += DC.blockingDuration, CC.scriptMs += (0, vC.o)(DC);
        for (const lC of DC.scripts) {
          const DC = XC(lC),
            oC = CC.keys.get(DC);
          void 0 !== oC ? (oC.ms += lC.duration, oC.count++) : CC.keys.size < 64 ? CC.keys.set(DC, {
            ms: lC.duration,
            count: 1,
            names: iC(lC)
          }) : CC.otherMs += lC.duration
        }
      }
      close() {
        this.deps.drain();
        const CC = this.window;
        null !== CC && (this.window = null, clearTimeout(CC.timer), this.logWindow(CC, null), this.loggedWindow = CC)
      }
      logLateFrame(CC, DC) {
        this.deps.log(`join late frame (window from ${Math.round(CC.joinMs)} ms): ${Math.round(DC.duration)} ms at ${Math.round(DC.startTime)} ms, blocking ${Math.round(DC.blockingDuration)}, script ${Math.round((0,vC.o)(DC))}`);
        const lC = [...DC.scripts].sort(((CC, DC) => DC.duration - CC.duration))[0];
        void 0 !== lC && this.deps.log(`join late s1 ${Math.round(lC.duration)} ms ${iC(lC)}`)
      }
      logWindow(CC, DC) {
        var lC;
        const oC = null !== (lC = CC.endedAtMs) && void 0 !== lC ? lC : performance.now(),
          aC = [null === CC.firstView ? "no first view yet" : `first view +${((CC.firstView.atMs-CC.joinMs)/1e3).toFixed(1)} s (${CC.firstView.anchor})`, `window ${((oC-CC.joinMs)/1e3).toFixed(1)} s`, `${CC.frames} frames ${Math.round(CC.durationMs)} ms, blocking ${Math.round(CC.blockingMs)}, script ${Math.round(CC.scriptMs)}`, `keys ${CC.keys.size} (other ${Math.round(CC.otherMs)} ms)`];
        null !== DC && aC.push(DC), this.deps.log(`join loafs${CC.lateStart?" (late start)":""}: ${aC.join(", ")}`);
        [...CC.keys.values()].sort(((CC, DC) => DC.ms - CC.ms)).slice(0, 5).forEach(((CC, DC) => {
          this.deps.log(`join s${DC+1} ${Math.round(CC.ms)} ms x${CC.count} ${CC.names}`)
        }))
      }
      logLongFrame(CC) {
        const DC = CC.startTime + CC.duration,
          lC = CC.renderStart > 0 ? DC - CC.renderStart : 0,
          oC = CC.styleAndLayoutStart > 0 ? DC - CC.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(CC.duration)} ms at ${Math.round(CC.startTime)} ms: blocking ${Math.round(CC.blockingDuration)}, script ${Math.round((0,vC.o)(CC))}, render ${Math.round(lC)}, style/layout ${Math.round(oC)}, ${CC.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...CC.scripts].sort(((CC, DC) => DC.duration - CC.duration)).slice(0, 3).forEach(((CC, DC) => {
          this.deps.log(`loaf s${DC+1} ${Math.round(CC.duration)} ms forced ${Math.round(CC.forcedStyleAndLayoutDuration)} ${iC(CC)}`)
        }))
      }
    }
    var xC = lC(1508);
    class nC {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = CC => {
          var DC;
          const lC = CC;
          this.add(lC.startTime, lC.duration, lC.blockingDuration, (0, vC.o)(lC)), null === (DC = this.listener) || void 0 === DC || DC.call(this, lC)
        }, this.onLongTask = CC => {
          this.add(CC.startTime, CC.duration, 0, 0)
        }, this.loafObserver = (0, xC.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, xC.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(CC) {
        this.listener = CC
      }
      drain() {
        var CC;
        null === (CC = this.loafObserver) || void 0 === CC || CC.takeRecords().forEach(this.onLongFrame)
      }
      add(CC, DC, lC, oC) {
        this.entries.set([CC, DC, lC, oC], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(CC, DC) {
        if (null === this.kind) return "long tasks n/a";
        let lC = 0,
          oC = 0,
          aC = 0,
          PC = 0;
        for (let KC = 0; KC < this.size; KC++) {
          const AC = 4 * KC,
            LC = this.entries[AC] + this.entries[AC + 1];
          LC > CC && LC <= DC + 2 && (lC++, oC += this.entries[AC + 1], aC += this.entries[AC + 2], PC += this.entries[AC + 3])
        }
        const AC = "loaf" === this.kind && lC > 0 ? ` (blocking ${aC.toFixed(0)}, script ${PC.toFixed(0)})` : "";
        return `${lC} ${this.kind} ${oC.toFixed(0)} ms${AC}`
      }
    }
    var wC = lC(35672);
    const uC = 1e4;

    function jC(CC) {
      return Math.round(CC).toString()
    }

    function SC(CC, DC) {
      return CC < 0 ? "not yet" : CC < DC ? "before the join" : `+${((CC-DC)/1e3).toFixed(1)} s`
    }
    let BC = !1,
      sC = null;

    function ZC(CC, DC, lC) {
      (0, LC.m)("frame", function(CC, DC, lC, oC, aC) {
        const PC = lC.textureMs - DC.textureMs,
          AC = lC.rasterMs - DC.rasterMs,
          KC = lC.encodeMs - DC.encodeMs,
          LC = lC.modelMs - DC.modelMs,
          vC = lC.pageDraws - DC.pageDraws,
          bC = lC.modelPageDraws - DC.modelPageDraws;
        return `icons ${CC} (${SC(aC,oC)}): page ${vC+bC} drawn (models ${bC}), ${jC(PC+AC+KC+LC)} ms main thread (textures ${jC(PC)}, raster ${jC(AC)}, encode ${jC(KC)}, models ${jC(LC)}), longest piece ${jC(lC.maxMs)} ms; worker ${lC.workerDraws-DC.workerDraws} drawn, asked ${SC(lC.workerAskedMs,oC)}, started ${SC(lC.workerStartedMs,oC)}`
      }(CC, DC, (0, wC.b)(), lC, performance.now()))
    }
    var UC = lC(35681);

    function TC(CC, DC) {
      return DC < 0 || CC < DC ? CC : CC - DC
    }
    class dC {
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
        }, this.lastMs = 0, this.hidden = new UC.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(CC) {
        this.source = CC
      }
      start(CC) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = CC
      }
      take(CC) {
        var DC;
        const lC = [];
        if (!0 === (null === (DC = this.source) || void 0 === DC ? void 0 : DC.call(this, this.now)) && (oC = this.now, aC = this.before, oC.chunksReceived !== aC.chunksReceived || oC.chunksCancelled !== aC.chunksCancelled || oC.chunksStored !== aC.chunksStored || oC.jobsSent !== aC.jobsSent || oC.jobsDone !== aC.jobsDone || oC.jobsInFlight !== aC.jobsInFlight || oC.workersLive !== aC.workersLive || oC.workersRetired !== aC.workersRetired)) {
          lC.push(function(CC, DC) {
            const lC = [`chunks +${TC(CC.chunksReceived,DC.chunksReceived)} got`, `+${TC(CC.chunksCancelled,DC.chunksCancelled)} cancelled`];
            CC.chunksStored >= 0 && lC.push(`${CC.chunksStored} stored`);
            const oC = `jobs +${TC(CC.jobsSent,DC.jobsSent)} sent, +${TC(CC.jobsDone,DC.jobsDone)} done, ${CC.jobsInFlight} in flight`;
            return `${lC.join(", ")}; ${oC}; workers ${CC.workersLive} live, ${CC.workersRetired} retired`
          }(this.now, this.before));
          const CC = this.before;
          this.before = this.now, this.now = CC
        }
        var oC, aC;
        const PC = this.hidden.totals(CC),
          AC = PC.changes - this.hiddenBefore.changes,
          KC = PC.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((AC > 0 || KC > 0) && (lC.push((0, UC.f)({
            changes: AC,
            hiddenMs: KC
          })), this.hiddenBefore = PC), 0 === lC.length) return null;
        const LC = `load ${Math.round((CC-this.lastMs)/1e3)}s: ${lC.join("; ")}`;
        return this.lastMs = CC, LC
      }
    }
    class MC {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(CC, DC, lC) {
        this.count++, "paced" === CC ? this.paced++ : "skipped" === CC && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = DC, this.longestAhead = lC)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const CC = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${CC} other, longest ${this.longest} in ${(0,PC.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const IC = 2e4,
      eC = 5e3,
      qC = 6e4,
      tC = 250,
      FC = 10,
      JC = 6e4,
      OC = 8192;

    function VC(CC) {
      return CC.mainMs = 0, CC.renderMs = 0, CC.ticks = 0, CC.tickMs = 0, CC.rafs = 0, CC.pendingBefore = -1, CC.pendingMax = -1, CC.pendingAfter = -1, CC
    }

    function HC() {
      return VC({})
    }
    class WC {
      constructor() {
        this.intervals = new Float64Array(OC), this.totals = HC(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new MC, this.shown = 0, this.dropped = 0
      }
      reset() {
        VC(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function mC() {
      const CC = KC.e.get("openEverythingMenuName");
      return [null === CC ? null : AC.n[CC].toLowerCase(), KC.e.get("openInGameMenuName")].filter((CC => null !== CC)).join("+") || "none"
    }
    class fC {
      constructor() {
        this.longTasks = new nC, this.loafScripts = function(CC, DC) {
          const lC = new EC({
            openMenus: DC,
            log: CC => {
              (0, LC.m)("frame", CC)
            },
            drain: () => {
              CC.drain()
            }
          });
          return "loaf" !== CC.kind || (CC.listen((CC => {
            lC.onEntry(CC)
          })), bC.h.subscribe("gameJoined", (() => {
            lC.joined(performance.now())
          })), bC.h.subscribe("gamePlayable", (() => {
            lC.playable(performance.now())
          })), (0, LC.B)((() => {
            lC.hide()
          })), lC.lateStart(performance.now())), lC
        }(this.longTasks, mC), this.summary = new WC, this.current = HC(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = FC, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new dC, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (CC, DC, lC, aC, PC, AC) => {
          this.ahead = CC.headerWord(oC.J.Pacing) & oC.db.AheadMask, this.frame(DC, lC, aC, PC, CC.headerWord(oC.J.RenderUs) / 1e3, CC.headerWord(oC.J.TicksRun), AC, CC.headerWord(oC.J.RenderPending))
        }, this.wasmPeekPaced = CC => {
          const DC = performance.now();
          this.frame(DC, DC, "paced", CC, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (CC, DC, lC) => {
          this.frame(CC, DC, "drawn", lC, DC - CC, 0, 0, -1)
        }, this.jsTick = CC => {
          this.current.mainMs += CC, this.current.ticks++, this.current.tickMs += CC
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const CC = performance.now();
          let DC = 0;
          for (const lC of this.waiting) {
            if (lC.dueMs > CC) {
              this.waiting[DC++] = lC;
              continue
            }
            const oC = [`long frame ${(0,PC.b)(lC.intervalMs)} ms ending at ${(0,PC.b)(lC.endMs)} ms: main ${(0,PC.b)(lC.mainMs)} (render ${(0,PC.b)(lC.renderMs)}, ${lC.ticks} ticks ${(0,PC.b)(lC.tickMs)}), outside ${(0,PC.b)(lC.intervalMs-lC.mainMs)}`, `${lC.rafs} rafs`];
            lC.pendingBefore >= 0 && oC.push(`pending ${lC.pendingBefore} -> ${lC.pendingAfter} (max ${lC.pendingMax})`), oC.push(this.longTasks.describe(lC.endMs - lC.intervalMs, lC.endMs)), (0, LC.m)("frame", oC.join("; "))
          }
          this.waiting.length = DC, DC > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - CC))
        }, this.flush = () => {
          this.flushTimer = null;
          const CC = performance.now(),
            DC = Math.round((CC - this.lastFlushMs) / 1e3);
          this.lastFlushMs = CC, this.scheduleFlush();
          if (this.logSummary(DC) || this.inGameSinceFlush) {
            const DC = this.loadLine.take(CC);
            null !== DC && (0, LC.m)("frame", DC)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(CC, DC) {
        var lC;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, LC.m)("frame", `start: ${CC} client, ${DC}, dpr ${window.devicePixelRatio}, long tasks ${null!==(lC=this.longTasks.kind)&&void 0!==lC?lC:"n/a"}; a summary each ${IC/1e3} s in game (${eC/1e3} s for the first ${qC/1e3} s), outliers over ${tC} ms`)
      }
      setLoadCounts(CC) {
        this.loadLine.setSource(CC)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const CC = performance.now() - this.startedMs < qC;
        this.flushTimer = setTimeout(this.flush, CC ? eC : IC)
      }
      frame(CC, DC, lC, oC, PC, AC, KC, LC) {
        if (!oC) return this.restart(), void(this.lastPending = LC);
        const vC = this.current;
        (0, aC.b)(lC) ? (this.lastDrawnStartMs >= 0 && (vC.pendingAfter = this.lastPending, this.closeInterval(CC - this.lastDrawnStartMs, CC)), this.lastDrawnStartMs = CC, VC(vC).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(lC, DC - this.lastDrawnStartMs, this.ahead), vC.mainMs += DC - CC, vC.renderMs += PC, vC.ticks += AC, vC.tickMs += KC, vC.pendingMax = Math.max(vC.pendingMax, LC), this.lastPending = LC, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, LC)
      }
      closeInterval(CC, DC) {
        const lC = this.summary,
          oC = this.current;
        lC.frames < OC && (lC.intervals[lC.frames] = CC), lC.frames++, lC.maxMs = Math.max(lC.maxMs, CC);
        const aC = lC.totals;
        aC.mainMs += oC.mainMs, aC.renderMs += oC.renderMs, aC.ticks += oC.ticks, aC.tickMs += oC.tickMs, aC.rafs += oC.rafs, CC > 50 && lC.slow++, CC > tC && this.outlier(CC, DC)
      }
      outlier(CC, DC) {
        const lC = Math.floor((DC - this.lastRefillMs) / JC);
        lC > 0 && (this.tokens = Math.min(FC, this.tokens + lC), this.lastRefillMs += lC * JC), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: DC,
          intervalMs: CC,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(CC) {
        const DC = this.summary,
          lC = DC.totals;
        if (0 === DC.frames) return DC.undrawn.count > 0 && (0, LC.m)("frame", `${CC}s: no frames drawn, ${DC.undrawn.describe()}; pending max ${lC.pendingMax}`), DC.undrawn.count > 0;
        const oC = DC.intervals.subarray(0, Math.min(DC.frames, OC)).sort(),
          aC = [`${DC.frames} frames, median ${(0,PC.b)((0,PC.c)(oC,.5))} p95 ${(0,PC.b)((0,PC.c)(oC,.95))} max ${(0,PC.b)(DC.maxMs)} ms, ${DC.slow} over 50, ${DC.shown+DC.dropped} over ${tC}`, `${lC.rafs} rafs, ${DC.undrawn.describe()}`, `main ${(0,PC.b)(lC.mainMs)} ms (render ${(0,PC.b)(lC.renderMs)}, ${lC.ticks} ticks ${(0,PC.b)(lC.tickMs)})`];
        return lC.pendingMax >= 0 && aC.push(`pending max ${lC.pendingMax}`), this.ahead >= 0 && aC.push(`${this.ahead} frames ahead`), aC.push(`outliers ${DC.shown} logged, ${DC.dropped} dropped`), this.loafScripts.dropped > 0 && aC.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, LC.m)("frame", `${CC}s: ${aC.join("; ")}`), !0
      }
    }
    let GC = null;

    function gC(CC, DC) {
      return GC ??= new fC, BC || (BC = !0, bC.h.subscribe("gameJoined", (() => {
        null !== sC && (clearTimeout(sC), sC = null)
      })), bC.h.subscribe("gamePlayable", (() => {
        const CC = (0, wC.c)();
        null !== CC ? (ZC("at playable", CC.atJoin, CC.joinedMs), sC = setTimeout((() => {
          sC = null, ZC(uC / 1e3 + " s after playable", CC.atJoin, CC.joinedMs)
        }), uC)) : (0, LC.m)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), GC.start(CC, DC), GC
    }
  },
  35681: (CC, DC, lC) => {
    function oC(CC) {
      return `hidden ${CC.changes} changes, ${Math.round(CC.hiddenMs)} ms`
    }
    lC.d(DC, {
      b: () => aC,
      f: () => oC
    });
    class aC {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(CC) {
        this.changes++, document.hidden ? this.hiddenSinceMs = CC : this.hiddenSinceMs >= 0 && (this.hiddenMs += CC - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(CC) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? CC - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  35672: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      c: () => kC,
      g: () => bC,
      h: () => cC,
      j: () => LC,
      l: () => vC,
      p: () => KC
    });
    var oC = lC(4101),
      aC = lC(29);
    const PC = {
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

    function AC() {
      return (0, oC.s)("frame")
    }

    function KC(CC, DC) {
      if (!AC()) return DC();
      const lC = performance.now();
      try {
        return DC()
      } finally {
        const DC = performance.now() - lC;
        PC[CC] += DC, PC.maxMs = Math.max(PC.maxMs, DC)
      }
    }

    function LC(CC) {
      AC() && (CC ? PC.modelPageDraws++ : PC.pageDraws++)
    }

    function vC() {
      AC() && PC.workerDraws++
    }

    function bC() {
      AC() && PC.workerAskedMs < 0 && (PC.workerAskedMs = performance.now())
    }

    function cC() {
      AC() && PC.workerStartedMs < 0 && (PC.workerStartedMs = performance.now())
    }
    let hC = null;

    function kC() {
      return hC
    }

    function QC() {
      return {
        ...PC
      }
    }
    aC.h.subscribe("gameJoined", (() => {
      AC() && (PC.maxMs = 0, hC = {
        atJoin: QC(),
        joinedMs: performance.now()
      })
    }))
  },
  35663: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => oC
    });
    const oC = "bloxd-wasm-joined",
      aC = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);