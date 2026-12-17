export const id = 45;
export const ids = [45];
export const modules = {
  39101: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => AU,
      g: () => qU,
      k: () => KU,
      o: () => uU,
      s: () => pU
    });
    var nU = eU(2427);
    let FU = !1;
    const OU = [];

    function pU(UU) {
      if (UU !== FU) {
        FU = UU;
        for (const UU of OU) UU()
      }
    }

    function KU(UU) {
      OU.push(UU)
    }

    function TU() {
      return FU
    }
    const wU = [];

    function qU() {
      for (const UU of wU) UU()
    }

    function uU(UU) {
      wU.push(UU)
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return FU || (0, nU.isTextEntry)(UU)
    }
  },
  13028: (UU, jU, eU) => {
    function nU(UU, jU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(jU * UU.length))]
    }

    function FU(UU) {
      return UU.toFixed(1)
    }
    eU.d(jU, {
      c: () => FU,
      d: () => nU
    })
  },
  39080: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      FIRST_SUMMARIES_FOR_MS: () => bU,
      FIRST_SUMMARY_MS: () => sU,
      FrameDebugLog: () => nj,
      OUTLIER_BURST: () => xU,
      OUTLIER_MS: () => MU,
      OUTLIER_REFILL_MS: () => vU,
      SUMMARY_MS: () => kU,
      startFrameDebug: () => Oj
    });
    var nU = eU(7970),
      FU = eU(7955),
      OU = eU(13028),
      pU = eU(1731),
      KU = eU(7835),
      TU = eU(1424),
      wU = eU(1414),
      qU = eU(1747),
      uU = eU(22),
      AU = eU(39088);
    const lU = 9e4;

    function JU(UU) {
      requestAnimationFrame((() => {
        setTimeout(UU, 0)
      }))
    }

    function WU(UU) {
      return performance.getEntriesByName(UU, "mark").map((UU => UU.startTime))
    }

    function aU(UU) {
      return function(UU) {
        if (UU.length <= 70) return UU;
        const jU = Math.floor(33.5);
        return `${UU.slice(0,jU)}...${UU.slice(UU.length-(67-jU))}`
      }(UU.replace(/^https?:\/\//, ""))
    }

    function zU(UU) {
      return {
        source: (0, qU.t)(UU.sourceURL, 1 / 0),
        invoker: (0, qU.n)(UU.invoker, UU.invokerType, 1 / 0)
      }
    }

    function fU(UU) {
      const {
        source: jU,
        invoker: eU
      } = zU(UU), nU = [UU.invokerType || "-"];
      eU !== jU && nU.push(aU(eU)), nU.push(`src ${""===jU?"-":aU(jU)}`), UU.sourceCharPosition >= 0 && nU.push(`@${UU.sourceCharPosition}`);
      const FU = (0, qU.k)(UU.sourceFunctionName).slice(0, 70);
      return "" !== FU && nU.push(`fn ${FU}`), nU.join(" ")
    }

    function tU(UU) {
      const {
        source: jU,
        invoker: eU
      } = zU(UU);
      return [UU.invokerType, eU, jU, UU.sourceFunctionName, UU.sourceCharPosition].join("\n")
    }

    function HU(UU, jU) {
      const eU = jU.startTime + jU.duration;
      return eU > UU.joinMs && eU <= UU.untilMs && (null === UU.endedAtMs || jU.startTime <= UU.endedAtMs)
    }
    class DU {
      constructor(UU) {
        var jU, eU;
        this.deps = UU, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const UU = this.window;
          if (null === UU) return;
          UU.endedAtMs = performance.now();
          const jU = () => {
            this.window === UU && this.close()
          };
          UU.timer = setTimeout(jU, 15e3), this.afterNextFrame(jU)
        }, this.marks = null !== (jU = UU.marks) && void 0 !== jU ? jU : WU, this.afterNextFrame = null !== (eU = UU.afterNextFrame) && void 0 !== eU ? eU : JU
      }
      onEntry(UU) {
        const jU = UU.startTime + UU.duration,
          eU = this.window,
          nU = this.cutWindow,
          FU = this.loggedWindow;
        if (null !== nU && HU(nU, UU) ? this.addToWindow(nU, UU) : null !== eU && HU(eU, UU) ? this.addToWindow(eU, UU) : null !== FU && HU(FU, UU) && FU.lateFrames < 3 && (FU.lateFrames++, this.logLateFrame(FU, UU)), Math.max(UU.blockingDuration, (0, qU.s)(UU)) < 1e3) return;
        const OU = this.marks(AU.c)[0];
        void 0 === OU || jU <= OU || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(UU)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(UU) {
        var jU;
        const eU = null !== (jU = this.marks(AU.c).at(-1)) && void 0 !== jU ? jU : UU;
        if (eU === this.lastOpenedJoinMs) return;
        const nU = this.window;
        this.open(eU, UU, !1), null !== nU && (clearTimeout(nU.timer), nU.untilMs = eU, this.cutWindow = nU, this.deps.drain(), this.cutWindow = null, this.logWindow(nU, "cut by join"))
      }
      playable(UU) {
        const jU = this.window;
        if (null === jU || null !== jU.firstView || null !== jU.endedAtMs) return;
        const eU = this.marks(AU.b).at(-1);
        this.setFirstView(jU, void 0 !== eU && eU > jU.joinMs ? {
          atMs: eU,
          anchor: "mark"
        } : {
          atMs: UU,
          anchor: "playable event"
        }, UU)
      }
      lateStart(UU) {
        const jU = this.marks(AU.c).at(-1);
        if (void 0 === jU || jU === this.lastOpenedJoinMs || UU - jU >= lU) return;
        const eU = this.open(jU, UU, !0),
          nU = this.marks(AU.b).at(-1);
        void 0 !== nU && nU > jU && this.setFirstView(eU, {
          atMs: nU,
          anchor: "mark"
        }, UU)
      }
      hide() {
        const UU = this.window;
        null === UU || UU.hiddenLogged || (UU.hiddenLogged = !0, this.deps.drain(), this.logWindow(UU, "so far, tab hidden"))
      }
      open(UU, jU, eU) {
        this.lastOpenedJoinMs = UU;
        const nU = {
          joinMs: UU,
          lateStart: eU,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, UU + lU - jU)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = nU, nU
      }
      setFirstView(UU, jU, eU) {
        UU.firstView = jU, clearTimeout(UU.timer);
        const nU = Math.min(jU.atMs + 2e4, UU.joinMs + lU);
        UU.timer = setTimeout(this.timedOut, Math.max(0, nU - eU))
      }
      addToWindow(UU, jU) {
        UU.frames++, UU.durationMs += jU.duration, UU.blockingMs += jU.blockingDuration, UU.scriptMs += (0, qU.s)(jU);
        for (const eU of jU.scripts) {
          const jU = tU(eU),
            nU = UU.keys.get(jU);
          void 0 !== nU ? (nU.ms += eU.duration, nU.count++) : UU.keys.size < 64 ? UU.keys.set(jU, {
            ms: eU.duration,
            count: 1,
            names: fU(eU)
          }) : UU.otherMs += eU.duration
        }
      }
      close() {
        this.deps.drain();
        const UU = this.window;
        null !== UU && (this.window = null, clearTimeout(UU.timer), this.logWindow(UU, null), this.loggedWindow = UU)
      }
      logLateFrame(UU, jU) {
        this.deps.log(`join late frame (window from ${Math.round(UU.joinMs)} ms): ${Math.round(jU.duration)} ms at ${Math.round(jU.startTime)} ms, blocking ${Math.round(jU.blockingDuration)}, script ${Math.round((0,qU.s)(jU))}`);
        const eU = [...jU.scripts].sort(((UU, jU) => jU.duration - UU.duration))[0];
        void 0 !== eU && this.deps.log(`join late s1 ${Math.round(eU.duration)} ms ${fU(eU)}`)
      }
      logWindow(UU, jU) {
        var eU;
        const nU = null !== (eU = UU.endedAtMs) && void 0 !== eU ? eU : performance.now(),
          FU = [null === UU.firstView ? "no first view yet" : `first view +${((UU.firstView.atMs-UU.joinMs)/1e3).toFixed(1)} s (${UU.firstView.anchor})`, `window ${((nU-UU.joinMs)/1e3).toFixed(1)} s`, `${UU.frames} frames ${Math.round(UU.durationMs)} ms, blocking ${Math.round(UU.blockingMs)}, script ${Math.round(UU.scriptMs)}`, `keys ${UU.keys.size} (other ${Math.round(UU.otherMs)} ms)`];
        null !== jU && FU.push(jU), this.deps.log(`join loafs${UU.lateStart?" (late start)":""}: ${FU.join(", ")}`);
        [...UU.keys.values()].sort(((UU, jU) => jU.ms - UU.ms)).slice(0, 5).forEach(((UU, jU) => {
          this.deps.log(`join s${jU+1} ${Math.round(UU.ms)} ms x${UU.count} ${UU.names}`)
        }))
      }
      logLongFrame(UU) {
        const jU = UU.startTime + UU.duration,
          eU = UU.renderStart > 0 ? jU - UU.renderStart : 0,
          nU = UU.styleAndLayoutStart > 0 ? jU - UU.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(UU.duration)} ms at ${Math.round(UU.startTime)} ms: blocking ${Math.round(UU.blockingDuration)}, script ${Math.round((0,qU.s)(UU))}, render ${Math.round(eU)}, style/layout ${Math.round(nU)}, ${UU.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...UU.scripts].sort(((UU, jU) => jU.duration - UU.duration)).slice(0, 3).forEach(((UU, jU) => {
          this.deps.log(`loaf s${jU+1} ${Math.round(UU.duration)} ms forced ${Math.round(UU.forcedStyleAndLayoutDuration)} ${fU(UU)}`)
        }))
      }
    }
    var RU = eU(1752);
    class LU {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = UU => {
          var jU;
          const eU = UU;
          this.add(eU.startTime, eU.duration, eU.blockingDuration, (0, qU.s)(eU)), null === (jU = this.listener) || void 0 === jU || jU.call(this, eU)
        }, this.onLongTask = UU => {
          this.add(UU.startTime, UU.duration, 0, 0)
        }, this.loafObserver = (0, RU.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, RU.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(UU) {
        this.listener = UU
      }
      drain() {
        var UU;
        null === (UU = this.loafObserver) || void 0 === UU || UU.takeRecords().forEach(this.onLongFrame)
      }
      add(UU, jU, eU, nU) {
        this.entries.set([UU, jU, eU, nU], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(UU, jU) {
        if (null === this.kind) return "long tasks n/a";
        let eU = 0,
          nU = 0,
          FU = 0,
          OU = 0;
        for (let KU = 0; KU < this.size; KU++) {
          const pU = 4 * KU,
            TU = this.entries[pU] + this.entries[pU + 1];
          TU > UU && TU <= jU + 2 && (eU++, nU += this.entries[pU + 1], FU += this.entries[pU + 2], OU += this.entries[pU + 3])
        }
        const pU = "loaf" === this.kind && eU > 0 ? ` (blocking ${FU.toFixed(0)}, script ${OU.toFixed(0)})` : "";
        return `${eU} ${this.kind} ${nU.toFixed(0)} ms${pU}`
      }
    }
    var SU = eU(39093);
    const cU = 1e4;

    function NU(UU) {
      return Math.round(UU).toString()
    }

    function XU(UU, jU) {
      return UU < 0 ? "not yet" : UU < jU ? "before the join" : `+${((UU-jU)/1e3).toFixed(1)} s`
    }
    let oU = !1,
      EU = null;

    function BU(UU, jU, eU) {
      (0, pU.h)("frame", function(UU, jU, eU, nU, FU) {
        const OU = eU.textureMs - jU.textureMs,
          pU = eU.rasterMs - jU.rasterMs,
          KU = eU.encodeMs - jU.encodeMs,
          TU = eU.modelMs - jU.modelMs,
          wU = eU.pageDraws - jU.pageDraws,
          qU = eU.modelPageDraws - jU.modelPageDraws;
        return `icons ${UU} (${XU(FU,nU)}): page ${wU+qU} drawn (models ${qU}), ${NU(OU+pU+KU+TU)} ms main thread (textures ${NU(OU)}, raster ${NU(pU)}, encode ${NU(KU)}, models ${NU(TU)}), longest piece ${NU(eU.maxMs)} ms; worker ${eU.workerDraws-jU.workerDraws} drawn, asked ${XU(eU.workerAskedMs,nU)}, started ${XU(eU.workerStartedMs,nU)}`
      }(UU, jU, (0, SU.d)(), eU, performance.now()))
    }
    var ZU = eU(13018),
      rU = eU(39101);
    const YU = 250,
      IU = 40,
      GU = 240,
      hU = "ChatInput";
    let VU = !1;

    function yU(UU) {
      let jU = 0;
      return eU => {
        jU >= UU || (jU++, (0, pU.h)("frame", `${eU}${jU===UU?" (last of these lines)":""}`))
      }
    }

    function iU() {
      if (VU) return;
      VU = !0;
      const UU = yU(IU),
        jU = yU(IU),
        eU = yU(GU);
      let nU = 0,
        FU = !1,
        pU = 0,
        KU = 0,
        TU = 0,
        wU = 0,
        qU = null;

      function uU() {
        null !== qU && (clearTimeout(qU), qU = null), 0 !== TU && (eU(`chat keys ${TU} in ${(0,OU.c)(performance.now()-wU)} ms from ${(0,OU.c)(wU)} ms`), TU = 0, KU++)
      }

      function AU() {
        let jU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        nU = performance.now(), FU = !1, pU = 0, KU = 0, UU(`chat ${jU?"already open":"opened"} at ${(0,OU.c)(nU)} ms`)
      }(0, rU.k)((() => {
        (0, rU.b)() ? AU(): function() {
          uU();
          const UU = performance.now();
          jU(`chat closed (${FU?"sent":"not sent"}) at ${(0,OU.c)(UU)} ms: open ${(0,OU.c)(UU-nU)} ms, ${pU} keys in ${KU} batches`)
        }()
      })), (0, rU.o)((() => {
        (0, rU.b)() && (FU = !0)
      })), document.addEventListener("input", (UU => {
        (0, rU.b)() && UU.target instanceof HTMLElement && UU.target.classList.contains(hU) && (pU++, 0 === TU && (wU = performance.now(), qU = setTimeout(uU, YU)), TU++)
      }), {
        capture: !0,
        passive: !0
      }), (0, rU.b)() && AU(!0)
    }
    var gU = eU(39104);

    function QU(UU, jU) {
      return jU < 0 || UU < jU ? UU : UU - jU
    }
    class CU {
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
        }, this.lastMs = 0, this.hidden = new gU.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(UU) {
        this.source = UU
      }
      start(UU) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = UU
      }
      take(UU) {
        var jU;
        const eU = [];
        if (!0 === (null === (jU = this.source) || void 0 === jU ? void 0 : jU.call(this, this.now)) && (nU = this.now, FU = this.before, nU.chunksReceived !== FU.chunksReceived || nU.chunksCancelled !== FU.chunksCancelled || nU.chunksStored !== FU.chunksStored || nU.jobsSent !== FU.jobsSent || nU.jobsDone !== FU.jobsDone || nU.jobsInFlight !== FU.jobsInFlight || nU.workersLive !== FU.workersLive || nU.workersRetired !== FU.workersRetired)) {
          eU.push(function(UU, jU) {
            const eU = [`chunks +${QU(UU.chunksReceived,jU.chunksReceived)} got`, `+${QU(UU.chunksCancelled,jU.chunksCancelled)} cancelled`];
            UU.chunksStored >= 0 && eU.push(`${UU.chunksStored} stored`);
            const nU = `jobs +${QU(UU.jobsSent,jU.jobsSent)} sent, +${QU(UU.jobsDone,jU.jobsDone)} done, ${UU.jobsInFlight} in flight`;
            return `${eU.join(", ")}; ${nU}; workers ${UU.workersLive} live, ${UU.workersRetired} retired`
          }(this.now, this.before));
          const UU = this.before;
          this.before = this.now, this.now = UU
        }
        var nU, FU;
        const OU = this.hidden.totals(UU),
          pU = OU.changes - this.hiddenBefore.changes,
          KU = OU.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((pU > 0 || KU > 0) && (eU.push((0, gU.g)({
            changes: pU,
            hiddenMs: KU
          })), this.hiddenBefore = OU), 0 === eU.length) return null;
        const TU = `load ${Math.round((UU-this.lastMs)/1e3)}s: ${eU.join("; ")}`;
        return this.lastMs = UU, TU
      }
    }
    class mU {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(UU, jU, eU) {
        this.count++, "paced" === UU ? this.paced++ : "skipped" === UU && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = jU, this.longestAhead = eU)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const UU = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${UU} other, longest ${this.longest} in ${(0,OU.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const kU = 2e4,
      sU = 5e3,
      bU = 6e4,
      MU = 250,
      xU = 10,
      vU = 6e4,
      PU = 8192;

    function dU(UU) {
      return UU.mainMs = 0, UU.renderMs = 0, UU.ticks = 0, UU.tickMs = 0, UU.rafs = 0, UU.pendingBefore = -1, UU.pendingMax = -1, UU.pendingAfter = -1, UU
    }

    function Uj() {
      return dU({})
    }
    class jj {
      constructor() {
        this.intervals = new Float64Array(PU), this.totals = Uj(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new mU, this.shown = 0, this.dropped = 0
      }
      reset() {
        dU(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function ej() {
      var UU, jU;
      const eU = wU.d.stack();
      return [null !== (UU = null === (jU = (0, KU.f)(eU)) || void 0 === jU ? void 0 : jU.toLowerCase()) && void 0 !== UU ? UU : null, (0, TU.n)(eU)].filter((UU => null !== UU)).join("+") || "none"
    }
    class nj {
      constructor() {
        this.longTasks = new LU, this.loafScripts = function(UU, jU) {
          const eU = new DU({
            openMenus: jU,
            log: UU => {
              (0, pU.h)("frame", UU)
            },
            drain: () => {
              UU.drain()
            }
          });
          return "loaf" !== UU.kind || (UU.listen((UU => {
            eU.onEntry(UU)
          })), uU.m.subscribe("gameJoined", (() => {
            eU.joined(performance.now())
          })), uU.m.subscribe("gamePlayable", (() => {
            eU.playable(performance.now())
          })), (0, pU.s)((() => {
            eU.hide()
          })), eU.lateStart(performance.now())), eU
        }(this.longTasks, ej), this.summary = new jj, this.current = Uj(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = xU, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new CU, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (UU, jU, eU, FU, OU, pU) => {
          this.ahead = UU.headerWord(nU.N.Pacing) & nU.bb.AheadMask, this.frame(jU, eU, FU, OU, UU.headerWord(nU.N.RenderUs) / 1e3, UU.headerWord(nU.N.TicksRun), pU, UU.headerWord(nU.N.RenderPending))
        }, this.wasmPeekPaced = UU => {
          const jU = performance.now();
          this.frame(jU, jU, "paced", UU, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (UU, jU, eU) => {
          this.frame(UU, jU, "drawn", eU, jU - UU, 0, 0, -1)
        }, this.jsTick = UU => {
          this.current.mainMs += UU, this.current.ticks++, this.current.tickMs += UU
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const UU = performance.now();
          let jU = 0;
          for (const eU of this.waiting) {
            if (eU.dueMs > UU) {
              this.waiting[jU++] = eU;
              continue
            }
            const nU = [`long frame ${(0,OU.c)(eU.intervalMs)} ms ending at ${(0,OU.c)(eU.endMs)} ms: main ${(0,OU.c)(eU.mainMs)} (render ${(0,OU.c)(eU.renderMs)}, ${eU.ticks} ticks ${(0,OU.c)(eU.tickMs)}), outside ${(0,OU.c)(eU.intervalMs-eU.mainMs)}`, `${eU.rafs} rafs`];
            eU.pendingBefore >= 0 && nU.push(`pending ${eU.pendingBefore} -> ${eU.pendingAfter} (max ${eU.pendingMax})`), nU.push(this.longTasks.describe(eU.endMs - eU.intervalMs, eU.endMs)), (0, pU.h)("frame", nU.join("; "))
          }
          this.waiting.length = jU, jU > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - UU))
        }, this.flush = () => {
          this.flushTimer = null;
          const UU = performance.now(),
            jU = Math.round((UU - this.lastFlushMs) / 1e3);
          this.lastFlushMs = UU, this.scheduleFlush();
          if (this.logSummary(jU) || this.inGameSinceFlush) {
            const jU = this.loadLine.take(UU);
            null !== jU && (0, pU.h)("frame", jU)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(UU, jU) {
        var eU;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, pU.h)("frame", `start: ${UU} client, ${jU}, dpr ${window.devicePixelRatio}, long tasks ${null!==(eU=this.longTasks.kind)&&void 0!==eU?eU:"n/a"}; a summary each ${kU/1e3} s in game (${sU/1e3} s for the first ${bU/1e3} s), outliers over ${MU} ms`)
      }
      setLoadCounts(UU) {
        this.loadLine.setSource(UU)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const UU = performance.now() - this.startedMs < bU;
        this.flushTimer = setTimeout(this.flush, UU ? sU : kU)
      }
      frame(UU, jU, eU, nU, OU, pU, KU, TU) {
        if (!nU) return this.restart(), void(this.lastPending = TU);
        const wU = this.current;
        (0, FU.d)(eU) ? (this.lastDrawnStartMs >= 0 && (wU.pendingAfter = this.lastPending, this.closeInterval(UU - this.lastDrawnStartMs, UU)), this.lastDrawnStartMs = UU, dU(wU).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(eU, jU - this.lastDrawnStartMs, this.ahead), wU.mainMs += jU - UU, wU.renderMs += OU, wU.ticks += pU, wU.tickMs += KU, wU.pendingMax = Math.max(wU.pendingMax, TU), this.lastPending = TU, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, TU)
      }
      closeInterval(UU, jU) {
        const eU = this.summary,
          nU = this.current;
        eU.frames < PU && (eU.intervals[eU.frames] = UU), eU.frames++, eU.maxMs = Math.max(eU.maxMs, UU), (0, ZU.x)(UU);
        const FU = eU.totals;
        FU.mainMs += nU.mainMs, FU.renderMs += nU.renderMs, FU.ticks += nU.ticks, FU.tickMs += nU.tickMs, FU.rafs += nU.rafs, UU > 50 && eU.slow++, UU > MU && this.outlier(UU, jU)
      }
      outlier(UU, jU) {
        const eU = Math.floor((jU - this.lastRefillMs) / vU);
        eU > 0 && (this.tokens = Math.min(xU, this.tokens + eU), this.lastRefillMs += eU * vU), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: jU,
          intervalMs: UU,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(UU) {
        const jU = this.summary,
          eU = jU.totals;
        if (0 === jU.frames) return jU.undrawn.count > 0 && (0, pU.h)("frame", `${UU}s: no frames drawn, ${jU.undrawn.describe()}; pending max ${eU.pendingMax}`), jU.undrawn.count > 0;
        const nU = jU.intervals.subarray(0, Math.min(jU.frames, PU)).sort(),
          FU = [`${jU.frames} frames, median ${(0,OU.c)((0,OU.d)(nU,.5))} p95 ${(0,OU.c)((0,OU.d)(nU,.95))} max ${(0,OU.c)(jU.maxMs)} ms, ${jU.slow} over 50, ${jU.shown+jU.dropped} over ${MU}`, `${eU.rafs} rafs, ${jU.undrawn.describe()}`, `main ${(0,OU.c)(eU.mainMs)} ms (render ${(0,OU.c)(eU.renderMs)}, ${eU.ticks} ticks ${(0,OU.c)(eU.tickMs)})`];
        return eU.pendingMax >= 0 && FU.push(`pending max ${eU.pendingMax}`), this.ahead >= 0 && FU.push(`${this.ahead} frames ahead`), FU.push(`outliers ${jU.shown} logged, ${jU.dropped} dropped`), this.loafScripts.dropped > 0 && FU.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, pU.h)("frame", `${UU}s: ${FU.join("; ")}`), !0
      }
    }
    let Fj = null;

    function Oj(UU, jU) {
      return Fj ??= new nj, (0, ZU.J)(jU.split(",", 1)[0]), oU || (oU = !0, uU.m.subscribe("gameJoined", (() => {
        null !== EU && (clearTimeout(EU), EU = null)
      })), uU.m.subscribe("gamePlayable", (() => {
        const UU = (0, SU.f)();
        null !== UU ? (BU("at playable", UU.atJoin, UU.joinedMs), EU = setTimeout((() => {
          EU = null, BU(cU / 1e3 + " s after playable", UU.atJoin, UU.joinedMs)
        }), cU)) : (0, pU.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, ZU.L)(), iU(), Fj.start(UU, jU), Fj
    }
  },
  13018: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => tU,
      G: () => JU,
      J: () => EU,
      L: () => lU,
      e: () => aU,
      i: () => WU,
      l: () => HU,
      p: () => IU,
      r: () => zU,
      u: () => ZU,
      v: () => YU,
      x: () => SU,
      z: () => fU
    });
    var nU = eU(22),
      FU = eU(13024),
      OU = eU(13028),
      pU = eU(1731);
    const KU = 40;
    let TU = !1,
      wU = null,
      qU = null,
      uU = 0;

    function AU() {
      let UU = 0;
      return jU => {
        UU >= KU || (UU++, (0, pU.h)("frame", `${jU} at ${(0,OU.c)(performance.now())} ms${UU===KU?" (last of these lines)":""}`))
      }
    }

    function lU() {
      if (uU = 0, TU) return;
      TU = !0, document.hidden && (wU = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (wU = performance.now(), qU = null) : qU = performance.now()
      }));
      const UU = AU();
      nU.m.subscribe("cameraZoomSet", (jU => {
        0 === uU && jU > 0 ? UU(`zoom left first person (to ${jU.toFixed(1)})`) : uU > 0 && 0 === jU && UU("zoom back to first person"), uU = jU
      }));
      const jU = AU(),
        eU = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [FU, OU] of Object.entries(eU)) nU.m.subscribe(FU, (() => {
        jU(`emote wheel asked for (${OU})`)
      }))
    }

    function JU(UU, jU, eU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `${UU} prewarm ${jU} after ${Math.round(eU)} ms, at ${(0,OU.c)(performance.now())} ms`)
    }

    function WU(UU, jU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `chat effect prewarm scope ${UU}, worn in the room: [${jU.join(", ")}], at ${(0,OU.c)(performance.now())} ms`)
    }

    function aU(UU, jU, eU) {
      if ((0, pU.k)("frame")) {
        const nU = "menu" === eU ? "for the menu's tiles" : "for a player present";
        (0, pU.h)("frame", `chat effect prewarm drew ${UU} ${nU} after ${Math.round(jU)} ms, at ${(0,OU.c)(performance.now())} ms`)
      }
    }

    function zU(UU, jU, eU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `emote wheel drawn closed (opacity ${eU}) ${UU} after ${Math.round(jU)} ms, at ${(0,OU.c)(performance.now())} ms`)
    }

    function fU(UU, jU, eU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `join wait prewarm ${UU} ${jU} after ${Math.round(eU)} ms, at ${(0,OU.c)(performance.now())} ms`)
    }

    function tU(UU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `join wait prewarm off (${UU}), at ${(0,OU.c)(performance.now())} ms`)
    }

    function HU() {
      (0, pU.k)("frame") && (0, pU.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,OU.c)(performance.now())} ms`)
    }
    const DU = 1e3,
      RU = 5e3,
      LU = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function SU(UU) {
      var jU;
      LU.watching && (LU.frames++, LU.longestMs = Math.max(LU.longestMs, UU), null !== (jU = XU) && void 0 !== jU && jU.tailOver && rU())
    }
    let cU = "unknown",
      NU = null,
      XU = null,
      oU = 0;

    function EU(UU) {
      cU = UU
    }

    function BU(UU) {
      return UU.join(",")
    }

    function ZU(UU, jU) {
      NU = {
        atMs: performance.now(),
        by: UU,
        slots: BU(jU)
      }
    }

    function rU() {
      var UU;
      const jU = XU;
      if (null === jU) return;
      XU = null, null !== jU.timer && clearTimeout(jU.timer);
      const {
        longestMs: eU,
        frames: nU
      } = LU;
      LU.watching = !1;
      const FU = performance.now(),
        TU = null !== (UU = jU.closedMs) && void 0 !== UU ? UU : FU,
        wU = `to ${Math.round(FU-TU)} ms after its close ${Math.round(TU-jU.openedMs)} ms in`,
        qU = 0 === nU ? "no drawn frames counted" : `longest frame ${(0,OU.c)(eU)} ms of ${nU}`;
      oU++, (0, pU.h)("frame", `${jU.text}; ${qU} ${wU}${oU===KU?" (last of these lines)":""}`)
    }

    function YU(UU, jU, eU) {
      if (null !== XU && null === XU.closedMs) return;
      if (rU(), !(0, pU.k)("frame") || oU >= KU) return;
      const nU = performance.now(),
        TU = (0, FU.b)(),
        uU = [`emote wheel opened (${UU}) at ${(0,OU.c)(nU)} ms`];
      null === NU ? uU.push("never drawn before", null === TU ? "no render loss" : "a render loss before") : uU.push(`last drawn ${Math.round(nU-NU.atMs)} ms before (${NU.by})`, NU.slots === BU(jU) ? "slots same" : "slots changed", null !== TU && TU >= NU.atMs ? "a render loss since" : "no render loss since"), uU.push(eU ? "face drawn afresh" : "face same", function(UU) {
        return null === wU ? "page not hidden since the frame topic started" : null === qU ? `page hidden ${Math.round(UU-wU)} ms before, not shown since` : `page last hidden ${Math.round(UU-wU)} ms before (for ${Math.round(qU-wU)} ms)`
      }(nU), `backend ${cU}`), XU = {
        openedMs: nU,
        closedMs: null,
        tailOver: !1,
        text: uU.join(", "),
        timer: null
      }, LU.longestMs = 0, LU.frames = 0, LU.watching = !0
    }

    function IU(UU) {
      ZU("open", UU);
      const jU = XU;
      null !== jU && null === jU.closedMs && (jU.closedMs = performance.now(), jU.timer = setTimeout((() => {
        jU.tailOver = !0, jU.timer = setTimeout(rU, RU)
      }), DU))
    }
  },
  7835: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => wU,
      j: () => lU
    });
    var nU = eU(2436),
      FU = eU(1424);
    const OU = 300,
      pU = 2e3,
      KU = 500,
      TU = 40;

    function wU(UU) {
      const jU = UU.findLast((UU => "dialog" !== UU.kind));
      return void 0 === jU ? null : (0, FU.m)(jU)
    }

    function qU(UU) {
      const jU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, TU);
      return "" === jU ? "-" : jU
    }

    function uU(UU) {
      return UU ? "1" : "0"
    }

    function AU(UU) {
      const jU = new Map;
      let eU = 0,
        nU = UU.everythingMenu(),
        FU = UU.inGameMenu(),
        TU = "inventory" === FU && UU.chestOpen(),
        wU = null,
        AU = !1;
      const lU = nU => {
        UU.defer((() => {
          (jU => {
            if (!AU) {
              if (eU === OU) return AU = !0, void UU.log(`menu line cap reached: ${OU} lines logged this page load`);
              eU++, UU.log(jU)
            }
          })(`${nU} ${function(UU,jU){const eU=[...UU].filter((UU=>{let[,eU]=UU;return jU-eU<=pU})).sort(((UU,jU)=>jU[1]-UU[1])).map((UU=>{let[eU,nU]=UU;return`
            $ {
              eU
            }: $ {
              Math.max(0, Math.round(jU - nU))
            }
            `}));return eU.length>0?`
            recent = $ {
              eU.join(",")
            }
            `:"via=programmatic"}(jU,UU.now())} ${(()=>{const jU=UU.page();return`locked=${uU(jU.locked)} hidden=${uU(jU.hidden)} focus=${uU(jU.focused)}`})()}`)
        }))
      };
      return {
        signal: eU => {
          jU.set(eU, UU.now())
        },
        everythingMenuChanged: UU => {
          const jU = nU;
          nU = UU, null === jU && null !== UU ? lU(`menu open name=${qU(UU)}`) : null !== jU && null === UU && lU(`menu close name=${qU(jU)}`)
        },
        inGameMenuChanged: jU => {
          const eU = FU;
          if (FU = jU, "inventory" === jU) return void(TU = UU.chestOpen() || null !== wU && UU.now() - wU <= KU);
          const nU = "inventory" === eU && (TU || UU.chestOpen());
          TU = !1, nU && lU(`chest close to=${qU(jU)} menu=${qU(UU.everythingMenu())} alive=${uU(UU.alive())}`)
        },
        chestToggled: eU => {
          if (!eU) return void jU.set("serverClose", UU.now());
          wU = UU.now();
          lU(`chest open again=${uU("inventory"===FU)}`)
        }
      }
    }

    function lU(UU) {
      return "Escape" === UU.key ? "escape" : (0, nU.g)(UU.target) ? null : "Tab" === UU.key ? "tab" : "key"
    }
  },
  39104: (UU, jU, eU) => {
    function nU(UU) {
      return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
    }
    eU.d(jU, {
      d: () => FU,
      g: () => nU
    });
    class FU {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(UU) {
        this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(UU) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  39093: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => JU,
      f: () => lU,
      g: () => qU,
      j: () => uU,
      l: () => TU,
      m: () => wU,
      p: () => KU
    });
    var nU = eU(1731),
      FU = eU(22);
    const OU = {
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

    function pU() {
      return (0, nU.k)("frame")
    }

    function KU(UU, jU) {
      if (!pU()) return jU();
      const eU = performance.now();
      try {
        return jU()
      } finally {
        const jU = performance.now() - eU;
        OU[UU] += jU, OU.maxMs = Math.max(OU.maxMs, jU)
      }
    }

    function TU(UU) {
      pU() && (UU ? OU.modelPageDraws++ : OU.pageDraws++)
    }

    function wU() {
      pU() && OU.workerDraws++
    }

    function qU() {
      pU() && OU.workerAskedMs < 0 && (OU.workerAskedMs = performance.now())
    }

    function uU() {
      pU() && OU.workerStartedMs < 0 && (OU.workerStartedMs = performance.now())
    }
    let AU = null;

    function lU() {
      return AU
    }

    function JU() {
      return {
        ...OU
      }
    }
    FU.m.subscribe("gameJoined", (() => {
      pU() && (OU.maxMs = 0, AU = {
        atJoin: JU(),
        joinedMs: performance.now()
      })
    }))
  },
  13024: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      c: () => FU
    });
    let nU = null;

    function FU() {
      nU = performance.now()
    }

    function OU() {
      return nU
    }
  },
  39088: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      c: () => nU
    });
    const nU = "bloxd-wasm-joined",
      FU = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);