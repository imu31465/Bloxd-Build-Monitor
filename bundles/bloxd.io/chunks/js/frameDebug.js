export const id = 44;
export const ids = [44];
export const modules = {
  37258: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      d: () => dN,
      e: () => fN,
      h: () => KN,
      j: () => rN,
      n: () => uN
    });
    var tN = eN(2152);
    let ON = !1;
    const VN = [];

    function uN(NN) {
      if (NN !== ON) {
        ON = NN;
        for (const NN of VN) NN()
      }
    }

    function KN(NN) {
      VN.push(NN)
    }

    function HN() {
      return ON
    }
    const FN = [];

    function fN() {
      for (const NN of FN) NN()
    }

    function rN(NN) {
      FN.push(NN)
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return ON || (0, tN.isTextEntry)(NN)
    }
  },
  11640: (NN, nN, eN) => {
    function tN(NN, nN) {
      return 0 === NN.length ? 0 : NN[Math.min(NN.length - 1, Math.floor(nN * NN.length))]
    }

    function ON(NN) {
      return NN.toFixed(1)
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    })
  },
  37246: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      FIRST_SUMMARIES_FOR_MS: () => PN,
      FIRST_SUMMARY_MS: () => aN,
      FrameDebugLog: () => en,
      OUTLIER_BURST: () => mN,
      OUTLIER_MS: () => EN,
      OUTLIER_REFILL_MS: () => WN,
      SUMMARY_MS: () => xN,
      startFrameDebug: () => On
    });
    var tN = eN(7217),
      ON = eN(7210),
      VN = eN(11640),
      uN = eN(435),
      KN = eN(21),
      HN = eN(2892),
      FN = eN(1568),
      fN = eN(27),
      rN = eN(37248);
    const dN = 9e4;

    function LN(NN) {
      requestAnimationFrame((() => {
        setTimeout(NN, 0)
      }))
    }

    function BN(NN) {
      return performance.getEntriesByName(NN, "mark").map((NN => NN.startTime))
    }

    function jN(NN) {
      return function(NN) {
        if (NN.length <= 70) return NN;
        const nN = Math.floor(33.5);
        return `${NN.slice(0,nN)}...${NN.slice(NN.length-(67-nN))}`
      }(NN.replace(/^https?:\/\//, ""))
    }

    function TN(NN) {
      return {
        source: (0, FN.t)(NN.sourceURL, 1 / 0),
        invoker: (0, FN.j)(NN.invoker, NN.invokerType, 1 / 0)
      }
    }

    function hN(NN) {
      const {
        source: nN,
        invoker: eN
      } = TN(NN), tN = [NN.invokerType || "-"];
      eN !== nN && tN.push(jN(eN)), tN.push(`src ${""===nN?"-":jN(nN)}`), NN.sourceCharPosition >= 0 && tN.push(`@${NN.sourceCharPosition}`);
      const ON = (0, FN.f)(NN.sourceFunctionName).slice(0, 70);
      return "" !== ON && tN.push(`fn ${ON}`), tN.join(" ")
    }

    function RN(NN) {
      const {
        source: nN,
        invoker: eN
      } = TN(NN);
      return [NN.invokerType, eN, nN, NN.sourceFunctionName, NN.sourceCharPosition].join("\n")
    }

    function XN(NN, nN) {
      const eN = nN.startTime + nN.duration;
      return eN > NN.joinMs && eN <= NN.untilMs && (null === NN.endedAtMs || nN.startTime <= NN.endedAtMs)
    }
    class YN {
      constructor(NN) {
        var nN, eN;
        this.deps = NN, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const NN = this.window;
          if (null === NN) return;
          NN.endedAtMs = performance.now();
          const nN = () => {
            this.window === NN && this.close()
          };
          NN.timer = setTimeout(nN, 15e3), this.afterNextFrame(nN)
        }, this.marks = null !== (nN = NN.marks) && void 0 !== nN ? nN : BN, this.afterNextFrame = null !== (eN = NN.afterNextFrame) && void 0 !== eN ? eN : LN
      }
      onEntry(NN) {
        const nN = NN.startTime + NN.duration,
          eN = this.window,
          tN = this.cutWindow,
          ON = this.loggedWindow;
        if (null !== tN && XN(tN, NN) ? this.addToWindow(tN, NN) : null !== eN && XN(eN, NN) ? this.addToWindow(eN, NN) : null !== ON && XN(ON, NN) && ON.lateFrames < 3 && (ON.lateFrames++, this.logLateFrame(ON, NN)), Math.max(NN.blockingDuration, (0, FN.p)(NN)) < 1e3) return;
        const VN = this.marks(rN.g)[0];
        void 0 === VN || nN <= VN || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(NN)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(NN) {
        var nN;
        const eN = null !== (nN = this.marks(rN.g).at(-1)) && void 0 !== nN ? nN : NN;
        if (eN === this.lastOpenedJoinMs) return;
        const tN = this.window;
        this.open(eN, NN, !1), null !== tN && (clearTimeout(tN.timer), tN.untilMs = eN, this.cutWindow = tN, this.deps.drain(), this.cutWindow = null, this.logWindow(tN, "cut by join"))
      }
      playable(NN) {
        const nN = this.window;
        if (null === nN || null !== nN.firstView || null !== nN.endedAtMs) return;
        const eN = this.marks(rN.d).at(-1);
        this.setFirstView(nN, void 0 !== eN && eN > nN.joinMs ? {
          atMs: eN,
          anchor: "mark"
        } : {
          atMs: NN,
          anchor: "playable event"
        }, NN)
      }
      lateStart(NN) {
        const nN = this.marks(rN.g).at(-1);
        if (void 0 === nN || nN === this.lastOpenedJoinMs || NN - nN >= dN) return;
        const eN = this.open(nN, NN, !0),
          tN = this.marks(rN.d).at(-1);
        void 0 !== tN && tN > nN && this.setFirstView(eN, {
          atMs: tN,
          anchor: "mark"
        }, NN)
      }
      hide() {
        const NN = this.window;
        null === NN || NN.hiddenLogged || (NN.hiddenLogged = !0, this.deps.drain(), this.logWindow(NN, "so far, tab hidden"))
      }
      open(NN, nN, eN) {
        this.lastOpenedJoinMs = NN;
        const tN = {
          joinMs: NN,
          lateStart: eN,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, NN + dN - nN)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = tN, tN
      }
      setFirstView(NN, nN, eN) {
        NN.firstView = nN, clearTimeout(NN.timer);
        const tN = Math.min(nN.atMs + 2e4, NN.joinMs + dN);
        NN.timer = setTimeout(this.timedOut, Math.max(0, tN - eN))
      }
      addToWindow(NN, nN) {
        NN.frames++, NN.durationMs += nN.duration, NN.blockingMs += nN.blockingDuration, NN.scriptMs += (0, FN.p)(nN);
        for (const eN of nN.scripts) {
          const nN = RN(eN),
            tN = NN.keys.get(nN);
          void 0 !== tN ? (tN.ms += eN.duration, tN.count++) : NN.keys.size < 64 ? NN.keys.set(nN, {
            ms: eN.duration,
            count: 1,
            names: hN(eN)
          }) : NN.otherMs += eN.duration
        }
      }
      close() {
        this.deps.drain();
        const NN = this.window;
        null !== NN && (this.window = null, clearTimeout(NN.timer), this.logWindow(NN, null), this.loggedWindow = NN)
      }
      logLateFrame(NN, nN) {
        this.deps.log(`join late frame (window from ${Math.round(NN.joinMs)} ms): ${Math.round(nN.duration)} ms at ${Math.round(nN.startTime)} ms, blocking ${Math.round(nN.blockingDuration)}, script ${Math.round((0,FN.p)(nN))}`);
        const eN = [...nN.scripts].sort(((NN, nN) => nN.duration - NN.duration))[0];
        void 0 !== eN && this.deps.log(`join late s1 ${Math.round(eN.duration)} ms ${hN(eN)}`)
      }
      logWindow(NN, nN) {
        var eN;
        const tN = null !== (eN = NN.endedAtMs) && void 0 !== eN ? eN : performance.now(),
          ON = [null === NN.firstView ? "no first view yet" : `first view +${((NN.firstView.atMs-NN.joinMs)/1e3).toFixed(1)} s (${NN.firstView.anchor})`, `window ${((tN-NN.joinMs)/1e3).toFixed(1)} s`, `${NN.frames} frames ${Math.round(NN.durationMs)} ms, blocking ${Math.round(NN.blockingMs)}, script ${Math.round(NN.scriptMs)}`, `keys ${NN.keys.size} (other ${Math.round(NN.otherMs)} ms)`];
        null !== nN && ON.push(nN), this.deps.log(`join loafs${NN.lateStart?" (late start)":""}: ${ON.join(", ")}`);
        [...NN.keys.values()].sort(((NN, nN) => nN.ms - NN.ms)).slice(0, 5).forEach(((NN, nN) => {
          this.deps.log(`join s${nN+1} ${Math.round(NN.ms)} ms x${NN.count} ${NN.names}`)
        }))
      }
      logLongFrame(NN) {
        const nN = NN.startTime + NN.duration,
          eN = NN.renderStart > 0 ? nN - NN.renderStart : 0,
          tN = NN.styleAndLayoutStart > 0 ? nN - NN.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(NN.duration)} ms at ${Math.round(NN.startTime)} ms: blocking ${Math.round(NN.blockingDuration)}, script ${Math.round((0,FN.p)(NN))}, render ${Math.round(eN)}, style/layout ${Math.round(tN)}, ${NN.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...NN.scripts].sort(((NN, nN) => nN.duration - NN.duration)).slice(0, 3).forEach(((NN, nN) => {
          this.deps.log(`loaf s${nN+1} ${Math.round(NN.duration)} ms forced ${Math.round(NN.forcedStyleAndLayoutDuration)} ${hN(NN)}`)
        }))
      }
    }
    var gN = eN(1617);
    class JN {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = NN => {
          var nN;
          const eN = NN;
          this.add(eN.startTime, eN.duration, eN.blockingDuration, (0, FN.p)(eN)), null === (nN = this.listener) || void 0 === nN || nN.call(this, eN)
        }, this.onLongTask = NN => {
          this.add(NN.startTime, NN.duration, 0, 0)
        }, this.loafObserver = (0, gN.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, gN.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(NN) {
        this.listener = NN
      }
      drain() {
        var NN;
        null === (NN = this.loafObserver) || void 0 === NN || NN.takeRecords().forEach(this.onLongFrame)
      }
      add(NN, nN, eN, tN) {
        this.entries.set([NN, nN, eN, tN], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(NN, nN) {
        if (null === this.kind) return "long tasks n/a";
        let eN = 0,
          tN = 0,
          ON = 0,
          VN = 0;
        for (let KN = 0; KN < this.size; KN++) {
          const uN = 4 * KN,
            HN = this.entries[uN] + this.entries[uN + 1];
          HN > NN && HN <= nN + 2 && (eN++, tN += this.entries[uN + 1], ON += this.entries[uN + 2], VN += this.entries[uN + 3])
        }
        const uN = "loaf" === this.kind && eN > 0 ? ` (blocking ${ON.toFixed(0)}, script ${VN.toFixed(0)})` : "";
        return `${eN} ${this.kind} ${tN.toFixed(0)} ms${uN}`
      }
    }
    var iN = eN(37253);
    const wN = 1e4;

    function ZN(NN) {
      return Math.round(NN).toString()
    }

    function bN(NN, nN) {
      return NN < 0 ? "not yet" : NN < nN ? "before the join" : `+${((NN-nN)/1e3).toFixed(1)} s`
    }
    let GN = !1,
      sN = null;

    function cN(NN, nN, eN) {
      (0, HN.l)("frame", function(NN, nN, eN, tN, ON) {
        const VN = eN.textureMs - nN.textureMs,
          uN = eN.rasterMs - nN.rasterMs,
          KN = eN.encodeMs - nN.encodeMs,
          HN = eN.modelMs - nN.modelMs,
          FN = eN.pageDraws - nN.pageDraws,
          fN = eN.modelPageDraws - nN.modelPageDraws;
        return `icons ${NN} (${bN(ON,tN)}): page ${FN+fN} drawn (models ${fN}), ${ZN(VN+uN+KN+HN)} ms main thread (textures ${ZN(VN)}, raster ${ZN(uN)}, encode ${ZN(KN)}, models ${ZN(HN)}), longest piece ${ZN(eN.maxMs)} ms; worker ${eN.workerDraws-nN.workerDraws} drawn, asked ${bN(eN.workerAskedMs,tN)}, started ${bN(eN.workerStartedMs,tN)}`
      }(NN, nN, (0, iN.b)(), eN, performance.now()))
    }
    var oN = eN(11634),
      yN = eN(37258);
    const CN = 250,
      MN = 40,
      DN = 240,
      pN = "ChatInput";
    let vN = !1;

    function IN(NN) {
      let nN = 0;
      return eN => {
        nN >= NN || (nN++, (0, HN.l)("frame", `${eN}${nN===NN?" (last of these lines)":""}`))
      }
    }

    function SN() {
      if (vN) return;
      vN = !0;
      const NN = IN(MN),
        nN = IN(MN),
        eN = IN(DN);
      let tN = 0,
        ON = !1,
        uN = 0,
        KN = 0,
        HN = 0,
        FN = 0,
        fN = null;

      function rN() {
        null !== fN && (clearTimeout(fN), fN = null), 0 !== HN && (eN(`chat keys ${HN} in ${(0,VN.b)(performance.now()-FN)} ms from ${(0,VN.b)(FN)} ms`), HN = 0, KN++)
      }

      function dN() {
        let nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        tN = performance.now(), ON = !1, uN = 0, KN = 0, NN(`chat ${nN?"already open":"opened"} at ${(0,VN.b)(tN)} ms`)
      }(0, yN.h)((() => {
        (0, yN.c)() ? dN(): function() {
          rN();
          const NN = performance.now();
          nN(`chat closed (${ON?"sent":"not sent"}) at ${(0,VN.b)(NN)} ms: open ${(0,VN.b)(NN-tN)} ms, ${uN} keys in ${KN} batches`)
        }()
      })), (0, yN.j)((() => {
        (0, yN.c)() && (ON = !0)
      })), document.addEventListener("input", (NN => {
        (0, yN.c)() && NN.target instanceof HTMLElement && NN.target.classList.contains(pN) && (uN++, 0 === HN && (FN = performance.now(), fN = setTimeout(rN, CN)), HN++)
      }), {
        capture: !0,
        passive: !0
      }), (0, yN.c)() && dN(!0)
    }
    var kN = eN(37260);

    function UN(NN, nN) {
      return nN < 0 || NN < nN ? NN : NN - nN
    }
    class QN {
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
        }, this.lastMs = 0, this.hidden = new kN.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(NN) {
        this.source = NN
      }
      start(NN) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = NN
      }
      take(NN) {
        var nN;
        const eN = [];
        if (!0 === (null === (nN = this.source) || void 0 === nN ? void 0 : nN.call(this, this.now)) && (tN = this.now, ON = this.before, tN.chunksReceived !== ON.chunksReceived || tN.chunksCancelled !== ON.chunksCancelled || tN.chunksStored !== ON.chunksStored || tN.jobsSent !== ON.jobsSent || tN.jobsDone !== ON.jobsDone || tN.jobsInFlight !== ON.jobsInFlight || tN.workersLive !== ON.workersLive || tN.workersRetired !== ON.workersRetired)) {
          eN.push(function(NN, nN) {
            const eN = [`chunks +${UN(NN.chunksReceived,nN.chunksReceived)} got`, `+${UN(NN.chunksCancelled,nN.chunksCancelled)} cancelled`];
            NN.chunksStored >= 0 && eN.push(`${NN.chunksStored} stored`);
            const tN = `jobs +${UN(NN.jobsSent,nN.jobsSent)} sent, +${UN(NN.jobsDone,nN.jobsDone)} done, ${NN.jobsInFlight} in flight`;
            return `${eN.join(", ")}; ${tN}; workers ${NN.workersLive} live, ${NN.workersRetired} retired`
          }(this.now, this.before));
          const NN = this.before;
          this.before = this.now, this.now = NN
        }
        var tN, ON;
        const VN = this.hidden.totals(NN),
          uN = VN.changes - this.hiddenBefore.changes,
          KN = VN.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((uN > 0 || KN > 0) && (eN.push((0, kN.c)({
            changes: uN,
            hiddenMs: KN
          })), this.hiddenBefore = VN), 0 === eN.length) return null;
        const HN = `load ${Math.round((NN-this.lastMs)/1e3)}s: ${eN.join("; ")}`;
        return this.lastMs = NN, HN
      }
    }
    class lN {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(NN, nN, eN) {
        this.count++, "paced" === NN ? this.paced++ : "skipped" === NN && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = nN, this.longestAhead = eN)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const NN = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${NN} other, longest ${this.longest} in ${(0,VN.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const xN = 2e4,
      aN = 5e3,
      PN = 6e4,
      EN = 250,
      mN = 10,
      WN = 6e4,
      zN = 8192;

    function qN(NN) {
      return NN.mainMs = 0, NN.renderMs = 0, NN.ticks = 0, NN.tickMs = 0, NN.rafs = 0, NN.pendingBefore = -1, NN.pendingMax = -1, NN.pendingAfter = -1, NN
    }

    function AN() {
      return qN({})
    }
    class Nn {
      constructor() {
        this.intervals = new Float64Array(zN), this.totals = AN(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new lN, this.shown = 0, this.dropped = 0
      }
      reset() {
        qN(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function nn() {
      const NN = KN.d.get("openEverythingMenuName");
      return [null === NN ? null : uN.o[NN].toLowerCase(), KN.d.get("openInGameMenuName")].filter((NN => null !== NN)).join("+") || "none"
    }
    class en {
      constructor() {
        this.longTasks = new JN, this.loafScripts = function(NN, nN) {
          const eN = new YN({
            openMenus: nN,
            log: NN => {
              (0, HN.l)("frame", NN)
            },
            drain: () => {
              NN.drain()
            }
          });
          return "loaf" !== NN.kind || (NN.listen((NN => {
            eN.onEntry(NN)
          })), fN.k.subscribe("gameJoined", (() => {
            eN.joined(performance.now())
          })), fN.k.subscribe("gamePlayable", (() => {
            eN.playable(performance.now())
          })), (0, HN.x)((() => {
            eN.hide()
          })), eN.lateStart(performance.now())), eN
        }(this.longTasks, nn), this.summary = new Nn, this.current = AN(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = mN, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new QN, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (NN, nN, eN, ON, VN, uN) => {
          this.ahead = NN.headerWord(tN.F.Pacing) & tN.cb.AheadMask, this.frame(nN, eN, ON, VN, NN.headerWord(tN.F.RenderUs) / 1e3, NN.headerWord(tN.F.TicksRun), uN, NN.headerWord(tN.F.RenderPending))
        }, this.wasmPeekPaced = NN => {
          const nN = performance.now();
          this.frame(nN, nN, "paced", NN, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (NN, nN, eN) => {
          this.frame(NN, nN, "drawn", eN, nN - NN, 0, 0, -1)
        }, this.jsTick = NN => {
          this.current.mainMs += NN, this.current.ticks++, this.current.tickMs += NN
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const NN = performance.now();
          let nN = 0;
          for (const eN of this.waiting) {
            if (eN.dueMs > NN) {
              this.waiting[nN++] = eN;
              continue
            }
            const tN = [`long frame ${(0,VN.b)(eN.intervalMs)} ms ending at ${(0,VN.b)(eN.endMs)} ms: main ${(0,VN.b)(eN.mainMs)} (render ${(0,VN.b)(eN.renderMs)}, ${eN.ticks} ticks ${(0,VN.b)(eN.tickMs)}), outside ${(0,VN.b)(eN.intervalMs-eN.mainMs)}`, `${eN.rafs} rafs`];
            eN.pendingBefore >= 0 && tN.push(`pending ${eN.pendingBefore} -> ${eN.pendingAfter} (max ${eN.pendingMax})`), tN.push(this.longTasks.describe(eN.endMs - eN.intervalMs, eN.endMs)), (0, HN.l)("frame", tN.join("; "))
          }
          this.waiting.length = nN, nN > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - NN))
        }, this.flush = () => {
          this.flushTimer = null;
          const NN = performance.now(),
            nN = Math.round((NN - this.lastFlushMs) / 1e3);
          this.lastFlushMs = NN, this.scheduleFlush();
          if (this.logSummary(nN) || this.inGameSinceFlush) {
            const nN = this.loadLine.take(NN);
            null !== nN && (0, HN.l)("frame", nN)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(NN, nN) {
        var eN;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, HN.l)("frame", `start: ${NN} client, ${nN}, dpr ${window.devicePixelRatio}, long tasks ${null!==(eN=this.longTasks.kind)&&void 0!==eN?eN:"n/a"}; a summary each ${xN/1e3} s in game (${aN/1e3} s for the first ${PN/1e3} s), outliers over ${EN} ms`)
      }
      setLoadCounts(NN) {
        this.loadLine.setSource(NN)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const NN = performance.now() - this.startedMs < PN;
        this.flushTimer = setTimeout(this.flush, NN ? aN : xN)
      }
      frame(NN, nN, eN, tN, VN, uN, KN, HN) {
        if (!tN) return this.restart(), void(this.lastPending = HN);
        const FN = this.current;
        (0, ON.e)(eN) ? (this.lastDrawnStartMs >= 0 && (FN.pendingAfter = this.lastPending, this.closeInterval(NN - this.lastDrawnStartMs, NN)), this.lastDrawnStartMs = NN, qN(FN).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(eN, nN - this.lastDrawnStartMs, this.ahead), FN.mainMs += nN - NN, FN.renderMs += VN, FN.ticks += uN, FN.tickMs += KN, FN.pendingMax = Math.max(FN.pendingMax, HN), this.lastPending = HN, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, HN)
      }
      closeInterval(NN, nN) {
        const eN = this.summary,
          tN = this.current;
        eN.frames < zN && (eN.intervals[eN.frames] = NN), eN.frames++, eN.maxMs = Math.max(eN.maxMs, NN);
        const ON = eN.totals;
        ON.mainMs += tN.mainMs, ON.renderMs += tN.renderMs, ON.ticks += tN.ticks, ON.tickMs += tN.tickMs, ON.rafs += tN.rafs, NN > 50 && eN.slow++, NN > EN && this.outlier(NN, nN)
      }
      outlier(NN, nN) {
        const eN = Math.floor((nN - this.lastRefillMs) / WN);
        eN > 0 && (this.tokens = Math.min(mN, this.tokens + eN), this.lastRefillMs += eN * WN), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: nN,
          intervalMs: NN,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(NN) {
        const nN = this.summary,
          eN = nN.totals;
        if (0 === nN.frames) return nN.undrawn.count > 0 && (0, HN.l)("frame", `${NN}s: no frames drawn, ${nN.undrawn.describe()}; pending max ${eN.pendingMax}`), nN.undrawn.count > 0;
        const tN = nN.intervals.subarray(0, Math.min(nN.frames, zN)).sort(),
          ON = [`${nN.frames} frames, median ${(0,VN.b)((0,VN.c)(tN,.5))} p95 ${(0,VN.b)((0,VN.c)(tN,.95))} max ${(0,VN.b)(nN.maxMs)} ms, ${nN.slow} over 50, ${nN.shown+nN.dropped} over ${EN}`, `${eN.rafs} rafs, ${nN.undrawn.describe()}`, `main ${(0,VN.b)(eN.mainMs)} ms (render ${(0,VN.b)(eN.renderMs)}, ${eN.ticks} ticks ${(0,VN.b)(eN.tickMs)})`];
        return eN.pendingMax >= 0 && ON.push(`pending max ${eN.pendingMax}`), this.ahead >= 0 && ON.push(`${this.ahead} frames ahead`), ON.push(`outliers ${nN.shown} logged, ${nN.dropped} dropped`), this.loafScripts.dropped > 0 && ON.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, HN.l)("frame", `${NN}s: ${ON.join("; ")}`), !0
      }
    }
    let tn = null;

    function On(NN, nN) {
      return tn ??= new en, GN || (GN = !0, fN.k.subscribe("gameJoined", (() => {
        null !== sN && (clearTimeout(sN), sN = null)
      })), fN.k.subscribe("gamePlayable", (() => {
        const NN = (0, iN.c)();
        null !== NN ? (cN("at playable", NN.atJoin, NN.joinedMs), sN = setTimeout((() => {
          sN = null, cN(wN / 1e3 + " s after playable", NN.atJoin, NN.joinedMs)
        }), wN)) : (0, HN.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, oN.k)(), SN(), tn.start(NN, nN), tn
    }
  },
  11634: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => LN,
      f: () => dN,
      j: () => rN,
      k: () => fN
    });
    var tN = eN(27),
      ON = eN(11640),
      VN = eN(2892);
    const uN = 40;
    let KN = !1,
      HN = 0;

    function FN() {
      let NN = 0;
      return nN => {
        NN >= uN || (NN++, (0, VN.l)("frame", `${nN} at ${(0,ON.b)(performance.now())} ms${NN===uN?" (last of these lines)":""}`))
      }
    }

    function fN() {
      if (HN = 0, KN) return;
      KN = !0;
      const NN = FN();
      tN.k.subscribe("cameraZoomSet", (nN => {
        0 === HN && nN > 0 ? NN(`zoom left first person (to ${nN.toFixed(1)})`) : HN > 0 && 0 === nN && NN("zoom back to first person"), HN = nN
      }));
      const nN = FN(),
        eN = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [ON, VN] of Object.entries(eN)) tN.k.subscribe(ON, (() => {
        nN(`emote wheel asked for (${VN})`)
      }))
    }

    function rN(NN, nN, eN) {
      (0, VN.n)("frame") && (0, VN.l)("frame", `${NN} prewarm ${nN} after ${Math.round(eN)} ms, at ${(0,ON.b)(performance.now())} ms`)
    }

    function dN(NN, nN, eN) {
      (0, VN.n)("frame") && (0, VN.l)("frame", `emote wheel drawn closed (opacity ${eN}) ${NN} after ${Math.round(nN)} ms, at ${(0,ON.b)(performance.now())} ms`)
    }

    function LN() {
      (0, VN.n)("frame") && (0, VN.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ON.b)(performance.now())} ms`)
    }
  },
  37260: (NN, nN, eN) => {
    function tN(NN) {
      return `hidden ${NN.changes} changes, ${Math.round(NN.hiddenMs)} ms`
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    });
    class ON {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(NN) {
        this.changes++, document.hidden ? this.hiddenSinceMs = NN : this.hiddenSinceMs >= 0 && (this.hiddenMs += NN - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(NN) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? NN - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37253: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => BN,
      c: () => LN,
      g: () => fN,
      k: () => rN,
      n: () => HN,
      r: () => FN,
      u: () => KN
    });
    var tN = eN(2892),
      ON = eN(27);
    const VN = {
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

    function uN() {
      return (0, tN.n)("frame")
    }

    function KN(NN, nN) {
      if (!uN()) return nN();
      const eN = performance.now();
      try {
        return nN()
      } finally {
        const nN = performance.now() - eN;
        VN[NN] += nN, VN.maxMs = Math.max(VN.maxMs, nN)
      }
    }

    function HN(NN) {
      uN() && (NN ? VN.modelPageDraws++ : VN.pageDraws++)
    }

    function FN() {
      uN() && VN.workerDraws++
    }

    function fN() {
      uN() && VN.workerAskedMs < 0 && (VN.workerAskedMs = performance.now())
    }

    function rN() {
      uN() && VN.workerStartedMs < 0 && (VN.workerStartedMs = performance.now())
    }
    let dN = null;

    function LN() {
      return dN
    }

    function BN() {
      return {
        ...VN
      }
    }
    ON.k.subscribe("gameJoined", (() => {
      uN() && (VN.maxMs = 0, dN = {
        atJoin: BN(),
        joinedMs: performance.now()
      })
    }))
  },
  37248: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      g: () => tN
    });
    const tN = "bloxd-wasm-joined",
      ON = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);