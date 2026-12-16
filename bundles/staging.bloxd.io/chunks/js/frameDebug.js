export const id = 45;
export const ids = [45];
export const modules = {
  38552: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      e: () => kI,
      f: () => uI,
      h: () => gI,
      i: () => xI,
      k: () => EI
    });
    var pI = iI(2421);
    let rI = !1;
    const mI = [];

    function EI(II) {
      if (II !== rI) {
        rI = II;
        for (const II of mI) II()
      }
    }

    function gI(II) {
      mI.push(II)
    }

    function wI() {
      return rI
    }
    const MI = [];

    function uI() {
      for (const II of MI) II()
    }

    function xI(II) {
      MI.push(II)
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return rI || (0, pI.isTextEntry)(II)
    }
  },
  12418: (II, JI, iI) => {
    function pI(II, JI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(JI * II.length))]
    }

    function rI(II) {
      return II.toFixed(1)
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  38539: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      FIRST_SUMMARIES_FOR_MS: () => QI,
      FIRST_SUMMARY_MS: () => RI,
      FrameDebugLog: () => pJ,
      OUTLIER_BURST: () => lI,
      OUTLIER_MS: () => UI,
      OUTLIER_REFILL_MS: () => vI,
      SUMMARY_MS: () => YI,
      startFrameDebug: () => mJ
    });
    var pI = iI(7864),
      rI = iI(7850),
      mI = iI(12418),
      EI = iI(1746),
      gI = iI(7713),
      wI = iI(1441),
      MI = iI(1429),
      uI = iI(1761),
      xI = iI(19),
      kI = iI(38546);
    const eI = 9e4;

    function PI(II) {
      requestAnimationFrame((() => {
        setTimeout(II, 0)
      }))
    }

    function DI(II) {
      return performance.getEntriesByName(II, "mark").map((II => II.startTime))
    }

    function LI(II) {
      return function(II) {
        if (II.length <= 70) return II;
        const JI = Math.floor(33.5);
        return `${II.slice(0,JI)}...${II.slice(II.length-(67-JI))}`
      }(II.replace(/^https?:\/\//, ""))
    }

    function XI(II) {
      return {
        source: (0, uI.t)(II.sourceURL, 1 / 0),
        invoker: (0, uI.l)(II.invoker, II.invokerType, 1 / 0)
      }
    }

    function HI(II) {
      const {
        source: JI,
        invoker: iI
      } = XI(II), pI = [II.invokerType || "-"];
      iI !== JI && pI.push(LI(iI)), pI.push(`src ${""===JI?"-":LI(JI)}`), II.sourceCharPosition >= 0 && pI.push(`@${II.sourceCharPosition}`);
      const rI = (0, uI.i)(II.sourceFunctionName).slice(0, 70);
      return "" !== rI && pI.push(`fn ${rI}`), pI.join(" ")
    }

    function qI(II) {
      const {
        source: JI,
        invoker: iI
      } = XI(II);
      return [II.invokerType, iI, JI, II.sourceFunctionName, II.sourceCharPosition].join("\n")
    }

    function hI(II, JI) {
      const iI = JI.startTime + JI.duration;
      return iI > II.joinMs && iI <= II.untilMs && (null === II.endedAtMs || JI.startTime <= II.endedAtMs)
    }
    class ZI {
      constructor(II) {
        var JI, iI;
        this.deps = II, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const II = this.window;
          if (null === II) return;
          II.endedAtMs = performance.now();
          const JI = () => {
            this.window === II && this.close()
          };
          II.timer = setTimeout(JI, 15e3), this.afterNextFrame(JI)
        }, this.marks = null !== (JI = II.marks) && void 0 !== JI ? JI : DI, this.afterNextFrame = null !== (iI = II.afterNextFrame) && void 0 !== iI ? iI : PI
      }
      onEntry(II) {
        const JI = II.startTime + II.duration,
          iI = this.window,
          pI = this.cutWindow,
          rI = this.loggedWindow;
        if (null !== pI && hI(pI, II) ? this.addToWindow(pI, II) : null !== iI && hI(iI, II) ? this.addToWindow(iI, II) : null !== rI && hI(rI, II) && rI.lateFrames < 3 && (rI.lateFrames++, this.logLateFrame(rI, II)), Math.max(II.blockingDuration, (0, uI.r)(II)) < 1e3) return;
        const mI = this.marks(kI.h)[0];
        void 0 === mI || JI <= mI || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(II)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(II) {
        var JI;
        const iI = null !== (JI = this.marks(kI.h).at(-1)) && void 0 !== JI ? JI : II;
        if (iI === this.lastOpenedJoinMs) return;
        const pI = this.window;
        this.open(iI, II, !1), null !== pI && (clearTimeout(pI.timer), pI.untilMs = iI, this.cutWindow = pI, this.deps.drain(), this.cutWindow = null, this.logWindow(pI, "cut by join"))
      }
      playable(II) {
        const JI = this.window;
        if (null === JI || null !== JI.firstView || null !== JI.endedAtMs) return;
        const iI = this.marks(kI.e).at(-1);
        this.setFirstView(JI, void 0 !== iI && iI > JI.joinMs ? {
          atMs: iI,
          anchor: "mark"
        } : {
          atMs: II,
          anchor: "playable event"
        }, II)
      }
      lateStart(II) {
        const JI = this.marks(kI.h).at(-1);
        if (void 0 === JI || JI === this.lastOpenedJoinMs || II - JI >= eI) return;
        const iI = this.open(JI, II, !0),
          pI = this.marks(kI.e).at(-1);
        void 0 !== pI && pI > JI && this.setFirstView(iI, {
          atMs: pI,
          anchor: "mark"
        }, II)
      }
      hide() {
        const II = this.window;
        null === II || II.hiddenLogged || (II.hiddenLogged = !0, this.deps.drain(), this.logWindow(II, "so far, tab hidden"))
      }
      open(II, JI, iI) {
        this.lastOpenedJoinMs = II;
        const pI = {
          joinMs: II,
          lateStart: iI,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, II + eI - JI)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = pI, pI
      }
      setFirstView(II, JI, iI) {
        II.firstView = JI, clearTimeout(II.timer);
        const pI = Math.min(JI.atMs + 2e4, II.joinMs + eI);
        II.timer = setTimeout(this.timedOut, Math.max(0, pI - iI))
      }
      addToWindow(II, JI) {
        II.frames++, II.durationMs += JI.duration, II.blockingMs += JI.blockingDuration, II.scriptMs += (0, uI.r)(JI);
        for (const iI of JI.scripts) {
          const JI = qI(iI),
            pI = II.keys.get(JI);
          void 0 !== pI ? (pI.ms += iI.duration, pI.count++) : II.keys.size < 64 ? II.keys.set(JI, {
            ms: iI.duration,
            count: 1,
            names: HI(iI)
          }) : II.otherMs += iI.duration
        }
      }
      close() {
        this.deps.drain();
        const II = this.window;
        null !== II && (this.window = null, clearTimeout(II.timer), this.logWindow(II, null), this.loggedWindow = II)
      }
      logLateFrame(II, JI) {
        this.deps.log(`join late frame (window from ${Math.round(II.joinMs)} ms): ${Math.round(JI.duration)} ms at ${Math.round(JI.startTime)} ms, blocking ${Math.round(JI.blockingDuration)}, script ${Math.round((0,uI.r)(JI))}`);
        const iI = [...JI.scripts].sort(((II, JI) => JI.duration - II.duration))[0];
        void 0 !== iI && this.deps.log(`join late s1 ${Math.round(iI.duration)} ms ${HI(iI)}`)
      }
      logWindow(II, JI) {
        var iI;
        const pI = null !== (iI = II.endedAtMs) && void 0 !== iI ? iI : performance.now(),
          rI = [null === II.firstView ? "no first view yet" : `first view +${((II.firstView.atMs-II.joinMs)/1e3).toFixed(1)} s (${II.firstView.anchor})`, `window ${((pI-II.joinMs)/1e3).toFixed(1)} s`, `${II.frames} frames ${Math.round(II.durationMs)} ms, blocking ${Math.round(II.blockingMs)}, script ${Math.round(II.scriptMs)}`, `keys ${II.keys.size} (other ${Math.round(II.otherMs)} ms)`];
        null !== JI && rI.push(JI), this.deps.log(`join loafs${II.lateStart?" (late start)":""}: ${rI.join(", ")}`);
        [...II.keys.values()].sort(((II, JI) => JI.ms - II.ms)).slice(0, 5).forEach(((II, JI) => {
          this.deps.log(`join s${JI+1} ${Math.round(II.ms)} ms x${II.count} ${II.names}`)
        }))
      }
      logLongFrame(II) {
        const JI = II.startTime + II.duration,
          iI = II.renderStart > 0 ? JI - II.renderStart : 0,
          pI = II.styleAndLayoutStart > 0 ? JI - II.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(II.duration)} ms at ${Math.round(II.startTime)} ms: blocking ${Math.round(II.blockingDuration)}, script ${Math.round((0,uI.r)(II))}, render ${Math.round(iI)}, style/layout ${Math.round(pI)}, ${II.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...II.scripts].sort(((II, JI) => JI.duration - II.duration)).slice(0, 3).forEach(((II, JI) => {
          this.deps.log(`loaf s${JI+1} ${Math.round(II.duration)} ms forced ${Math.round(II.forcedStyleAndLayoutDuration)} ${HI(II)}`)
        }))
      }
    }
    var KI = iI(1765);
    class yI {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = II => {
          var JI;
          const iI = II;
          this.add(iI.startTime, iI.duration, iI.blockingDuration, (0, uI.r)(iI)), null === (JI = this.listener) || void 0 === JI || JI.call(this, iI)
        }, this.onLongTask = II => {
          this.add(II.startTime, II.duration, 0, 0)
        }, this.loafObserver = (0, KI.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, KI.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(II) {
        this.listener = II
      }
      drain() {
        var II;
        null === (II = this.loafObserver) || void 0 === II || II.takeRecords().forEach(this.onLongFrame)
      }
      add(II, JI, iI, pI) {
        this.entries.set([II, JI, iI, pI], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(II, JI) {
        if (null === this.kind) return "long tasks n/a";
        let iI = 0,
          pI = 0,
          rI = 0,
          mI = 0;
        for (let gI = 0; gI < this.size; gI++) {
          const EI = 4 * gI,
            wI = this.entries[EI] + this.entries[EI + 1];
          wI > II && wI <= JI + 2 && (iI++, pI += this.entries[EI + 1], rI += this.entries[EI + 2], mI += this.entries[EI + 3])
        }
        const EI = "loaf" === this.kind && iI > 0 ? ` (blocking ${rI.toFixed(0)}, script ${mI.toFixed(0)})` : "";
        return `${iI} ${this.kind} ${pI.toFixed(0)} ms${EI}`
      }
    }
    var cI = iI(38549);
    const nI = 1e4;

    function CI(II) {
      return Math.round(II).toString()
    }

    function FI(II, JI) {
      return II < 0 ? "not yet" : II < JI ? "before the join" : `+${((II-JI)/1e3).toFixed(1)} s`
    }
    let NI = !1,
      AI = null;

    function VI(II, JI, iI) {
      (0, EI.k)("frame", function(II, JI, iI, pI, rI) {
        const mI = iI.textureMs - JI.textureMs,
          EI = iI.rasterMs - JI.rasterMs,
          gI = iI.encodeMs - JI.encodeMs,
          wI = iI.modelMs - JI.modelMs,
          MI = iI.pageDraws - JI.pageDraws,
          uI = iI.modelPageDraws - JI.modelPageDraws;
        return `icons ${II} (${FI(rI,pI)}): page ${MI+uI} drawn (models ${uI}), ${CI(mI+EI+gI+wI)} ms main thread (textures ${CI(mI)}, raster ${CI(EI)}, encode ${CI(gI)}, models ${CI(wI)}), longest piece ${CI(iI.maxMs)} ms; worker ${iI.workerDraws-JI.workerDraws} drawn, asked ${FI(iI.workerAskedMs,pI)}, started ${FI(iI.workerStartedMs,pI)}`
      }(II, JI, (0, cI.e)(), iI, performance.now()))
    }
    var bI = iI(12410),
      WI = iI(38552);
    const GI = 250,
      jI = 40,
      oI = 240,
      fI = "ChatInput";
    let sI = !1;

    function tI(II) {
      let JI = 0;
      return iI => {
        JI >= II || (JI++, (0, EI.k)("frame", `${iI}${JI===II?" (last of these lines)":""}`))
      }
    }

    function SI() {
      if (sI) return;
      sI = !0;
      const II = tI(jI),
        JI = tI(jI),
        iI = tI(oI);
      let pI = 0,
        rI = !1,
        EI = 0,
        gI = 0,
        wI = 0,
        MI = 0,
        uI = null;

      function xI() {
        null !== uI && (clearTimeout(uI), uI = null), 0 !== wI && (iI(`chat keys ${wI} in ${(0,mI.c)(performance.now()-MI)} ms from ${(0,mI.c)(MI)} ms`), wI = 0, gI++)
      }

      function kI() {
        let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        pI = performance.now(), rI = !1, EI = 0, gI = 0, II(`chat ${JI?"already open":"opened"} at ${(0,mI.c)(pI)} ms`)
      }(0, WI.h)((() => {
        (0, WI.b)() ? kI(): function() {
          xI();
          const II = performance.now();
          JI(`chat closed (${rI?"sent":"not sent"}) at ${(0,mI.c)(II)} ms: open ${(0,mI.c)(II-pI)} ms, ${EI} keys in ${gI} batches`)
        }()
      })), (0, WI.i)((() => {
        (0, WI.b)() && (rI = !0)
      })), document.addEventListener("input", (II => {
        (0, WI.b)() && II.target instanceof HTMLElement && II.target.classList.contains(fI) && (EI++, 0 === wI && (MI = performance.now(), uI = setTimeout(xI, GI)), wI++)
      }), {
        capture: !0,
        passive: !0
      }), (0, WI.b)() && kI(!0)
    }
    var TI = iI(38559);

    function dI(II, JI) {
      return JI < 0 || II < JI ? II : II - JI
    }
    class aI {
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
        }, this.lastMs = 0, this.hidden = new TI.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(II) {
        this.source = II
      }
      start(II) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = II
      }
      take(II) {
        var JI;
        const iI = [];
        if (!0 === (null === (JI = this.source) || void 0 === JI ? void 0 : JI.call(this, this.now)) && (pI = this.now, rI = this.before, pI.chunksReceived !== rI.chunksReceived || pI.chunksCancelled !== rI.chunksCancelled || pI.chunksStored !== rI.chunksStored || pI.jobsSent !== rI.jobsSent || pI.jobsDone !== rI.jobsDone || pI.jobsInFlight !== rI.jobsInFlight || pI.workersLive !== rI.workersLive || pI.workersRetired !== rI.workersRetired)) {
          iI.push(function(II, JI) {
            const iI = [`chunks +${dI(II.chunksReceived,JI.chunksReceived)} got`, `+${dI(II.chunksCancelled,JI.chunksCancelled)} cancelled`];
            II.chunksStored >= 0 && iI.push(`${II.chunksStored} stored`);
            const pI = `jobs +${dI(II.jobsSent,JI.jobsSent)} sent, +${dI(II.jobsDone,JI.jobsDone)} done, ${II.jobsInFlight} in flight`;
            return `${iI.join(", ")}; ${pI}; workers ${II.workersLive} live, ${II.workersRetired} retired`
          }(this.now, this.before));
          const II = this.before;
          this.before = this.now, this.now = II
        }
        var pI, rI;
        const mI = this.hidden.totals(II),
          EI = mI.changes - this.hiddenBefore.changes,
          gI = mI.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((EI > 0 || gI > 0) && (iI.push((0, TI.d)({
            changes: EI,
            hiddenMs: gI
          })), this.hiddenBefore = mI), 0 === iI.length) return null;
        const wI = `load ${Math.round((II-this.lastMs)/1e3)}s: ${iI.join("; ")}`;
        return this.lastMs = II, wI
      }
    }
    class OI {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(II, JI, iI) {
        this.count++, "paced" === II ? this.paced++ : "skipped" === II && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = JI, this.longestAhead = iI)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const II = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${II} other, longest ${this.longest} in ${(0,mI.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const YI = 2e4,
      RI = 5e3,
      QI = 6e4,
      UI = 250,
      lI = 10,
      vI = 6e4,
      zI = 8192;

    function BI(II) {
      return II.mainMs = 0, II.renderMs = 0, II.ticks = 0, II.tickMs = 0, II.rafs = 0, II.pendingBefore = -1, II.pendingMax = -1, II.pendingAfter = -1, II
    }

    function IJ() {
      return BI({})
    }
    class JJ {
      constructor() {
        this.intervals = new Float64Array(zI), this.totals = IJ(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new OI, this.shown = 0, this.dropped = 0
      }
      reset() {
        BI(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function iJ() {
      var II, JI;
      const iI = MI.b.stack();
      return [null !== (II = null === (JI = (0, gI.g)(iI)) || void 0 === JI ? void 0 : JI.toLowerCase()) && void 0 !== II ? II : null, (0, wI.n)(iI)].filter((II => null !== II)).join("+") || "none"
    }
    class pJ {
      constructor() {
        this.longTasks = new yI, this.loafScripts = function(II, JI) {
          const iI = new ZI({
            openMenus: JI,
            log: II => {
              (0, EI.k)("frame", II)
            },
            drain: () => {
              II.drain()
            }
          });
          return "loaf" !== II.kind || (II.listen((II => {
            iI.onEntry(II)
          })), xI.p.subscribe("gameJoined", (() => {
            iI.joined(performance.now())
          })), xI.p.subscribe("gamePlayable", (() => {
            iI.playable(performance.now())
          })), (0, EI.A)((() => {
            iI.hide()
          })), iI.lateStart(performance.now())), iI
        }(this.longTasks, iJ), this.summary = new JJ, this.current = IJ(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = lI, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new aI, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (II, JI, iI, rI, mI, EI) => {
          this.ahead = II.headerWord(pI.I.Pacing) & pI.fb.AheadMask, this.frame(JI, iI, rI, mI, II.headerWord(pI.I.RenderUs) / 1e3, II.headerWord(pI.I.TicksRun), EI, II.headerWord(pI.I.RenderPending))
        }, this.wasmPeekPaced = II => {
          const JI = performance.now();
          this.frame(JI, JI, "paced", II, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (II, JI, iI) => {
          this.frame(II, JI, "drawn", iI, JI - II, 0, 0, -1)
        }, this.jsTick = II => {
          this.current.mainMs += II, this.current.ticks++, this.current.tickMs += II
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const II = performance.now();
          let JI = 0;
          for (const iI of this.waiting) {
            if (iI.dueMs > II) {
              this.waiting[JI++] = iI;
              continue
            }
            const pI = [`long frame ${(0,mI.c)(iI.intervalMs)} ms ending at ${(0,mI.c)(iI.endMs)} ms: main ${(0,mI.c)(iI.mainMs)} (render ${(0,mI.c)(iI.renderMs)}, ${iI.ticks} ticks ${(0,mI.c)(iI.tickMs)}), outside ${(0,mI.c)(iI.intervalMs-iI.mainMs)}`, `${iI.rafs} rafs`];
            iI.pendingBefore >= 0 && pI.push(`pending ${iI.pendingBefore} -> ${iI.pendingAfter} (max ${iI.pendingMax})`), pI.push(this.longTasks.describe(iI.endMs - iI.intervalMs, iI.endMs)), (0, EI.k)("frame", pI.join("; "))
          }
          this.waiting.length = JI, JI > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - II))
        }, this.flush = () => {
          this.flushTimer = null;
          const II = performance.now(),
            JI = Math.round((II - this.lastFlushMs) / 1e3);
          this.lastFlushMs = II, this.scheduleFlush();
          if (this.logSummary(JI) || this.inGameSinceFlush) {
            const JI = this.loadLine.take(II);
            null !== JI && (0, EI.k)("frame", JI)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(II, JI) {
        var iI;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, EI.k)("frame", `start: ${II} client, ${JI}, dpr ${window.devicePixelRatio}, long tasks ${null!==(iI=this.longTasks.kind)&&void 0!==iI?iI:"n/a"}; a summary each ${YI/1e3} s in game (${RI/1e3} s for the first ${QI/1e3} s), outliers over ${UI} ms`)
      }
      setLoadCounts(II) {
        this.loadLine.setSource(II)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const II = performance.now() - this.startedMs < QI;
        this.flushTimer = setTimeout(this.flush, II ? RI : YI)
      }
      frame(II, JI, iI, pI, mI, EI, gI, wI) {
        if (!pI) return this.restart(), void(this.lastPending = wI);
        const MI = this.current;
        (0, rI.d)(iI) ? (this.lastDrawnStartMs >= 0 && (MI.pendingAfter = this.lastPending, this.closeInterval(II - this.lastDrawnStartMs, II)), this.lastDrawnStartMs = II, BI(MI).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(iI, JI - this.lastDrawnStartMs, this.ahead), MI.mainMs += JI - II, MI.renderMs += mI, MI.ticks += EI, MI.tickMs += gI, MI.pendingMax = Math.max(MI.pendingMax, wI), this.lastPending = wI, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, wI)
      }
      closeInterval(II, JI) {
        const iI = this.summary,
          pI = this.current;
        iI.frames < zI && (iI.intervals[iI.frames] = II), iI.frames++, iI.maxMs = Math.max(iI.maxMs, II), (0, bI.t)(II);
        const rI = iI.totals;
        rI.mainMs += pI.mainMs, rI.renderMs += pI.renderMs, rI.ticks += pI.ticks, rI.tickMs += pI.tickMs, rI.rafs += pI.rafs, II > 50 && iI.slow++, II > UI && this.outlier(II, JI)
      }
      outlier(II, JI) {
        const iI = Math.floor((JI - this.lastRefillMs) / vI);
        iI > 0 && (this.tokens = Math.min(lI, this.tokens + iI), this.lastRefillMs += iI * vI), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: JI,
          intervalMs: II,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(II) {
        const JI = this.summary,
          iI = JI.totals;
        if (0 === JI.frames) return JI.undrawn.count > 0 && (0, EI.k)("frame", `${II}s: no frames drawn, ${JI.undrawn.describe()}; pending max ${iI.pendingMax}`), JI.undrawn.count > 0;
        const pI = JI.intervals.subarray(0, Math.min(JI.frames, zI)).sort(),
          rI = [`${JI.frames} frames, median ${(0,mI.c)((0,mI.f)(pI,.5))} p95 ${(0,mI.c)((0,mI.f)(pI,.95))} max ${(0,mI.c)(JI.maxMs)} ms, ${JI.slow} over 50, ${JI.shown+JI.dropped} over ${UI}`, `${iI.rafs} rafs, ${JI.undrawn.describe()}`, `main ${(0,mI.c)(iI.mainMs)} ms (render ${(0,mI.c)(iI.renderMs)}, ${iI.ticks} ticks ${(0,mI.c)(iI.tickMs)})`];
        return iI.pendingMax >= 0 && rI.push(`pending max ${iI.pendingMax}`), this.ahead >= 0 && rI.push(`${this.ahead} frames ahead`), rI.push(`outliers ${JI.shown} logged, ${JI.dropped} dropped`), this.loafScripts.dropped > 0 && rI.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, EI.k)("frame", `${II}s: ${rI.join("; ")}`), !0
      }
    }
    let rJ = null;

    function mJ(II, JI) {
      return rJ ??= new pJ, (0, bI.I)(JI.split(",", 1)[0]), NI || (NI = !0, xI.p.subscribe("gameJoined", (() => {
        null !== AI && (clearTimeout(AI), AI = null)
      })), xI.p.subscribe("gamePlayable", (() => {
        const II = (0, cI.f)();
        null !== II ? (VI("at playable", II.atJoin, II.joinedMs), AI = setTimeout((() => {
          AI = null, VI(nI / 1e3 + " s after playable", II.atJoin, II.joinedMs)
        }), nI)) : (0, EI.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, bI.M)(), SI(), rJ.start(II, JI), rJ
    }
  },
  12410: (II, JI, iI) => {
    iI.d(JI, {
      A: () => qI,
      E: () => PI,
      I: () => AI,
      M: () => eI,
      b: () => LI,
      d: () => DI,
      e: () => hI,
      h: () => jI,
      l: () => XI,
      m: () => bI,
      q: () => GI,
      t: () => cI,
      w: () => HI
    });
    var pI = iI(19),
      rI = iI(12414),
      mI = iI(12418),
      EI = iI(1746);
    const gI = 40;
    let wI = !1,
      MI = null,
      uI = null,
      xI = 0;

    function kI() {
      let II = 0;
      return JI => {
        II >= gI || (II++, (0, EI.k)("frame", `${JI} at ${(0,mI.c)(performance.now())} ms${II===gI?" (last of these lines)":""}`))
      }
    }

    function eI() {
      if (xI = 0, wI) return;
      wI = !0, document.hidden && (MI = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (MI = performance.now(), uI = null) : uI = performance.now()
      }));
      const II = kI();
      pI.p.subscribe("cameraZoomSet", (JI => {
        0 === xI && JI > 0 ? II(`zoom left first person (to ${JI.toFixed(1)})`) : xI > 0 && 0 === JI && II("zoom back to first person"), xI = JI
      }));
      const JI = kI(),
        iI = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [rI, mI] of Object.entries(iI)) pI.p.subscribe(rI, (() => {
        JI(`emote wheel asked for (${mI})`)
      }))
    }

    function PI(II, JI, iI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `${II} prewarm ${JI} after ${Math.round(iI)} ms, at ${(0,mI.c)(performance.now())} ms`)
    }

    function DI(II, JI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `chat effect prewarm scope ${II}, worn in the room: [${JI.join(", ")}], at ${(0,mI.c)(performance.now())} ms`)
    }

    function LI(II, JI, iI) {
      if ((0, EI.r)("frame")) {
        const pI = "menu" === iI ? "for the menu's tiles" : "for a player present";
        (0, EI.k)("frame", `chat effect prewarm drew ${II} ${pI} after ${Math.round(JI)} ms, at ${(0,mI.c)(performance.now())} ms`)
      }
    }

    function XI(II, JI, iI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `emote wheel drawn closed (opacity ${iI}) ${II} after ${Math.round(JI)} ms, at ${(0,mI.c)(performance.now())} ms`)
    }

    function HI(II, JI, iI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `join wait prewarm ${II} ${JI} after ${Math.round(iI)} ms, at ${(0,mI.c)(performance.now())} ms`)
    }

    function qI(II) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `join wait prewarm off (${II}), at ${(0,mI.c)(performance.now())} ms`)
    }

    function hI() {
      (0, EI.r)("frame") && (0, EI.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,mI.c)(performance.now())} ms`)
    }
    const ZI = 1e3,
      KI = 5e3,
      yI = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function cI(II) {
      var JI;
      yI.watching && (yI.frames++, yI.longestMs = Math.max(yI.longestMs, II), null !== (JI = FI) && void 0 !== JI && JI.tailOver && WI())
    }
    let nI = "unknown",
      CI = null,
      FI = null,
      NI = 0;

    function AI(II) {
      nI = II
    }

    function VI(II) {
      return II.join(",")
    }

    function bI(II, JI) {
      CI = {
        atMs: performance.now(),
        by: II,
        slots: VI(JI)
      }
    }

    function WI() {
      var II;
      const JI = FI;
      if (null === JI) return;
      FI = null, null !== JI.timer && clearTimeout(JI.timer);
      const {
        longestMs: iI,
        frames: pI
      } = yI;
      yI.watching = !1;
      const rI = performance.now(),
        wI = null !== (II = JI.closedMs) && void 0 !== II ? II : rI,
        MI = `to ${Math.round(rI-wI)} ms after its close ${Math.round(wI-JI.openedMs)} ms in`,
        uI = 0 === pI ? "no drawn frames counted" : `longest frame ${(0,mI.c)(iI)} ms of ${pI}`;
      NI++, (0, EI.k)("frame", `${JI.text}; ${uI} ${MI}${NI===gI?" (last of these lines)":""}`)
    }

    function GI(II, JI, iI) {
      if (null !== FI && null === FI.closedMs) return;
      if (WI(), !(0, EI.r)("frame") || NI >= gI) return;
      const pI = performance.now(),
        wI = (0, rI.d)(),
        xI = [`emote wheel opened (${II}) at ${(0,mI.c)(pI)} ms`];
      null === CI ? xI.push("never drawn before", null === wI ? "no render loss" : "a render loss before") : xI.push(`last drawn ${Math.round(pI-CI.atMs)} ms before (${CI.by})`, CI.slots === VI(JI) ? "slots same" : "slots changed", null !== wI && wI >= CI.atMs ? "a render loss since" : "no render loss since"), xI.push(iI ? "face drawn afresh" : "face same", function(II) {
        return null === MI ? "page not hidden since the frame topic started" : null === uI ? `page hidden ${Math.round(II-MI)} ms before, not shown since` : `page last hidden ${Math.round(II-MI)} ms before (for ${Math.round(uI-MI)} ms)`
      }(pI), `backend ${nI}`), FI = {
        openedMs: pI,
        closedMs: null,
        tailOver: !1,
        text: xI.join(", "),
        timer: null
      }, yI.longestMs = 0, yI.frames = 0, yI.watching = !0
    }

    function jI(II) {
      bI("open", II);
      const JI = FI;
      null !== JI && null === JI.closedMs && (JI.closedMs = performance.now(), JI.timer = setTimeout((() => {
        JI.tailOver = !0, JI.timer = setTimeout(WI, KI)
      }), ZI))
    }
  },
  7713: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      g: () => MI,
      k: () => eI
    });
    var pI = iI(2424),
      rI = iI(1441);
    const mI = 300,
      EI = 2e3,
      gI = 500,
      wI = 40;

    function MI(II) {
      const JI = II.findLast((II => "dialog" !== II.kind));
      return void 0 === JI ? null : (0, rI.m)(JI)
    }

    function uI(II) {
      const JI = (null !== II && void 0 !== II ? II : "").trim().replace(/[\s=,:]+/g, ".").slice(0, wI);
      return "" === JI ? "-" : JI
    }

    function xI(II) {
      return II ? "1" : "0"
    }

    function kI(II) {
      const JI = new Map;
      let iI = 0,
        pI = II.everythingMenu(),
        rI = II.inGameMenu(),
        wI = "inventory" === rI && II.chestOpen(),
        MI = null,
        kI = !1;
      const eI = pI => {
        II.defer((() => {
          (JI => {
            if (!kI) {
              if (iI === mI) return kI = !0, void II.log(`menu line cap reached: ${mI} lines logged this page load`);
              iI++, II.log(JI)
            }
          })(`${pI} ${function(II,JI){const iI=[...II].filter((II=>{let[,iI]=II;return JI-iI<=EI})).sort(((II,JI)=>JI[1]-II[1])).map((II=>{let[iI,pI]=II;return`
            $ {
              iI
            }: $ {
              Math.max(0, Math.round(JI - pI))
            }
            `}));return iI.length>0?`
            recent = $ {
              iI.join(",")
            }
            `:"via=programmatic"}(JI,II.now())} ${(()=>{const JI=II.page();return`locked=${xI(JI.locked)} hidden=${xI(JI.hidden)} focus=${xI(JI.focused)}`})()}`)
        }))
      };
      return {
        signal: iI => {
          JI.set(iI, II.now())
        },
        everythingMenuChanged: II => {
          const JI = pI;
          pI = II, null === JI && null !== II ? eI(`menu open name=${uI(II)}`) : null !== JI && null === II && eI(`menu close name=${uI(JI)}`)
        },
        inGameMenuChanged: JI => {
          const iI = rI;
          if (rI = JI, "inventory" === JI) return void(wI = II.chestOpen() || null !== MI && II.now() - MI <= gI);
          const pI = "inventory" === iI && (wI || II.chestOpen());
          wI = !1, pI && eI(`chest close to=${uI(JI)} menu=${uI(II.everythingMenu())} alive=${xI(II.alive())}`)
        },
        chestToggled: iI => {
          if (!iI) return void JI.set("serverClose", II.now());
          MI = II.now();
          eI(`chest open again=${xI("inventory"===rI)}`)
        }
      }
    }

    function eI(II) {
      return "Escape" === II.key ? "escape" : (0, pI.g)(II.target) ? null : "Tab" === II.key ? "tab" : "key"
    }
  },
  38559: (II, JI, iI) => {
    function pI(II) {
      return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
    }
    iI.d(JI, {
      c: () => rI,
      d: () => pI
    });
    class rI {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(II) {
        this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(II) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? II - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38549: (II, JI, iI) => {
    iI.d(JI, {
      e: () => PI,
      f: () => eI,
      i: () => uI,
      j: () => xI,
      n: () => wI,
      q: () => MI,
      r: () => gI
    });
    var pI = iI(1746),
      rI = iI(19);
    const mI = {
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

    function EI() {
      return (0, pI.r)("frame")
    }

    function gI(II, JI) {
      if (!EI()) return JI();
      const iI = performance.now();
      try {
        return JI()
      } finally {
        const JI = performance.now() - iI;
        mI[II] += JI, mI.maxMs = Math.max(mI.maxMs, JI)
      }
    }

    function wI(II) {
      EI() && (II ? mI.modelPageDraws++ : mI.pageDraws++)
    }

    function MI() {
      EI() && mI.workerDraws++
    }

    function uI() {
      EI() && mI.workerAskedMs < 0 && (mI.workerAskedMs = performance.now())
    }

    function xI() {
      EI() && mI.workerStartedMs < 0 && (mI.workerStartedMs = performance.now())
    }
    let kI = null;

    function eI() {
      return kI
    }

    function PI() {
      return {
        ...mI
      }
    }
    rI.p.subscribe("gameJoined", (() => {
      EI() && (mI.maxMs = 0, kI = {
        atJoin: PI(),
        joinedMs: performance.now()
      })
    }))
  },
  12414: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      f: () => rI
    });
    let pI = null;

    function rI() {
      pI = performance.now()
    }

    function mI() {
      return pI
    }
  },
  38546: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      h: () => pI
    });
    const pI = "bloxd-wasm-joined",
      rI = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);