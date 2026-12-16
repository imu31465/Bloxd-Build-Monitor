export const id = 170;
export const ids = [170];
export const modules = {
  9666: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => rI,
      g: () => mI
    });
    var pI = iI(1169);
    class rI extends Error {
      constructor(II) {
        super("The game server didn't answer in time"), this.leg = II, this.name = "SeatRequestTimedOut"
      }
    }
    const mI = new class {
      constructor() {
        this.count = 0, this.answers = 0, this.waiting = new Set
      }
      get answered() {
        return this.answers
      }
      answer() {
        this.answers++
      }
      add() {
        this.count++;
        for (const II of this.waiting) II()
      }
      remove() {
        this.count--
      }
      whenSlow(II) {
        return this.count > 0 || II.aborted ? Promise.resolve(!II.aborted) : new Promise((JI => {
          const iI = () => {
            this.waiting.delete(iI), JI(!II.aborted)
          };
          this.waiting.add(iI), II.addEventListener("abort", iI, {
            once: !0
          })
        }))
      }
    };
    class EI {
      constructor(II) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new pI.c(45e3, II), this.slow = new pI.c(8e3, (() => {
          this.countedSlow = !0, mI.add()
        }))
      }
      restart() {
        mI.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), mI.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), mI.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, mI.remove())
      }
    }
  },
  41565: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      f: () => rI,
      j: () => mI
    });
    const pI = 1024,
      rI = 1024 * pI;

    function mI(II) {
      return (II / rI).toFixed(1)
    }
  },
  41842: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => wI,
      i: () => gI,
      j: () => EI,
      k: () => MI,
      m: () => uI
    });
    var pI = iI(955);
    const rI = 32 * iI(41565).f,
      mI = 6144,
      EI = 4608,
      gI = 512,
      wI = function() {
        const II = kI(pI.g.maxChunkHorizAddDistance + 1, pI.g.maxChunkVertAddDistance + 1);
        let JI = II;
        for (; xI(JI) < II;) JI++;
        return JI
      }();

    function MI(II) {
      return Math.floor(rI * II / mI)
    }

    function uI(II) {
      const JI = xI(II);
      let iI = pI.g.maxChunkHorizAddDistance,
        rI = pI.g.maxChunkVertAddDistance;
      if (kI(iI + 1, rI + 1) <= JI) return null;
      for (; kI(iI + 1, rI + 1) > JI && (iI > 0 || rI > 0);) iI > rI ? iI-- : rI--;
      return {
        horizontal: iI,
        vertical: rI
      }
    }

    function xI(II) {
      return II - Math.floor(II / 6)
    }

    function kI(II, JI) {
      const iI = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && JI >= 2 && II >= 2.5,
        pI = Math.max(II, JI);
      let rI = 0;
      for (let mI = -pI; mI <= pI; mI++)
        for (let EI = -pI; EI <= pI; EI++)
          for (let gI = -pI; gI <= pI; gI++) eI(II, JI, mI, iI && 1 === Math.abs(EI) ? 0 : EI, gI) && rI++;
      return rI
    }

    function eI(II, JI, iI, pI, rI) {
      const mI = iI * iI + rI * rI;
      return II === JI ? mI + pI * pI <= II * II : II > JI ? Math.abs(pI) <= JI && mI + pI * pI <= II * II : mI <= II * II && mI + pI * pI <= JI * JI
    }
  },
  41854: (II, JI, iI) => {
    iI.d(JI, {
      c: () => CI,
      i: () => KI,
      l: () => qI,
      n: () => cI,
      t: () => eI
    });
    var pI = iI(41565),
      rI = iI(41842);
    const mI = 64 * pI.d,
      EI = 40 * pI.f,
      gI = 36 * pI.f,
      wI = 20 * pI.f,
      MI = 2 * pI.f,
      uI = 5 * pI.f,
      xI = 3 * pI.f;

    function kI(II) {
      return "footprint" !== II && "gcPressure" !== II
    }

    function eI(II) {
      return kI(II) ? "wasm memory was refused" : "gcPressure" === II ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const PI = 2 * pI.f,
      DI = 4 * pI.f,
      LI = 35 * pI.f + PI + DI,
      XI = 6.5 * pI.f,
      HI = 132.5 * pI.d;

    function qI(II) {
      const JI = XI + (0, rI.k)(II) + II * HI;
      return Math.ceil((2 * LI + JI) / mI) * mI
    }
    qI(rI.d), pI.f, pI.f, pI.f;
    const hI = {
        targetBytes: EI,
        leastBytes: wI
      },
      ZI = {
        targetBytes: gI,
        leastBytes: wI
      };

    function KI(II) {
      return II >= rI.d ? hI : ZI
    }
    const yI = 2 * mI;

    function cI(II, JI, iI) {
      return II + JI + yI > iI
    }
    const nI = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? II => {
        requestIdleCallback(II)
      } : null
    };
    class CI {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nI;
        this.memory = II, this.readPeakStoredChunks = JI, this.onError = iI, this.clock = pI, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(II, JI, iI) {
        this.shedding = {
          shed: II,
          qx: JI,
          readDistanceInUse: iI
        }
      }
      setShedUntilBallast() {
        this.shedUntilBallast = !0
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(II) {
        this.footprint = II
      }
      setGcPressure(II) {
        this.gcPressure = {
          highEpisode: II,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(II) {
        this.ceilingBytes = II, this.call((() => {
          this.memory.setCeiling(II)
        }), void 0)
      }
      ceilingMayRefuse(II, JI) {
        var iI;
        return cI(this.memory.memoryBytes(), II, null !== (iI = this.ceilingBytes) && void 0 !== iI ? iI : JI)
      }
      reserveAtJoin(II) {
        let {
          targetBytes: JI,
          leastBytes: iI
        } = II;
        const pI = this.memory.memoryBytes(),
          rI = pI + iI,
          mI = Math.max(JI + (this.ballastOn() ? uI : 0), rI),
          EI = this.call((() => this.memory.reserveUpFront(mI) ? "target" : mI > rI && this.memory.reserveUpFront(rI) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== EI) {
          const II = "least" === EI ? `took ${rI} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${mI} bytes was refused at ${pI} bytes; ${II}`)
        }
        return this.joinReserveTaken = EI, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== EI && this.shedFor("joinReserve"), "none" !== EI
      }
      afterFrame() {
        if (this.stopped) return;
        const II = this.clock.now(),
          JI = null !== this.stepsHeldUntil && II >= this.stepsHeldUntil;
        if (JI && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && II >= this.ballastCheckAt) {
          const JI = this.takeBallast(II);
          if (this.stopped) return;
          if (0 === JI && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(II), this.stopped)) return
        }
        const iI = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          pI = JI && "now" === iI ? "none" : iI,
          {
            requestIdle: rI
          } = this.clock;
        "now" === pI || null !== this.pendingSince && II - this.pendingSince >= 500 ? this.step() : "idle" === pI && null === this.pendingSince && (null === rI ? this.step() : (this.pendingSince = II, rI((() => {
          null !== this.pendingSince && this.step()
        })))), II - this.statsAt >= 1e3 && (this.statsAt = II, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(II))
      }
      refreshStats() {
        this.call((() => {
          var II, JI;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (JI = this.shedding.readDistanceInUse()) && void 0 !== JI ? JI : this.distanceInUse);
          null === (II = this.footprint) || void 0 === II || II.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(II, JI) {
        this.noteWorker(`Mesh${II}`, JI)
      }
      meshWorkerGone(II) {
        this.workerGone(`Mesh${II}`)
      }
      noteWorldgen(II) {
        this.noteWorker("Worldgen", II)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(II, JI) {
        const iI = this.workers.get(II);
        null !== iI && void 0 !== iI && iI.gone && (this.replacedRefusals.reserves += iI.stats.reservesRefused, this.replacedRefusals.allocations += iI.stats.allocationsRefused), this.workers.set(II, {
          stats: JI,
          gone: !1
        })
      }
      workerGone(II) {
        const JI = this.workers.get(II);
        JI && (JI.gone = !0)
      }
      details() {
        var II, JI;
        const iI = this.memory.memoryBytes(),
          rI = {
            wasmMemoryNow: `${(0,pI.j)(iI)} MiB`,
            wasmMemoryMiB: String(Math.floor(iI / pI.f))
          };
        null !== this.joinReserveTaken && (rI.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (rI.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const mI = this.main;
        if (mI) {
          rI.wasmMemoryMain = FI(mI);
          const II = Math.max(0, mI.peakLiveBytes - this.ballastPeakBytes),
            JI = 0 === this.peakStoredChunks ? "-" : (II / this.peakStoredChunks / pI.d).toFixed(1);
          rI.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${JI} KiB`
        }
        for (const [pI, {
            stats: gI,
            gone: wI
          }] of this.workers) rI[`wasmMemory${pI}`] = FI(gI) + (wI ? " (gone)" : "");
        const EI = null !== (II = null === (JI = this.footprint) || void 0 === JI ? void 0 : JI.describe()) && void 0 !== II ? II : null;
        return null !== EI && (rI.wasmMemoryFootprint = EI), rI
      }
      pageKillSnapshot() {
        var II, JI, iI, rI, mI;
        let EI = (null !== (II = null === (JI = this.main) || void 0 === JI ? void 0 : JI.reservesRefused) && void 0 !== II ? II : 0) + this.replacedRefusals.reserves,
          gI = (null !== (iI = null === (rI = this.main) || void 0 === rI ? void 0 : rI.allocationsRefused) && void 0 !== iI ? iI : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: pI
          }
          of this.workers.values()) EI += pI.reservesRefused, gI += pI.allocationsRefused;
        return {
          wasmMainMiB: Number((0, pI.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, pI.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: EI,
          refusedAllocations: gI,
          sheds: this.sheds,
          ...null === (mI = this.footprint) || void 0 === mI ? void 0 : mI.snapshot()
        }
      }
      workersMemoryBytes() {
        let II = 0;
        for (const {
            stats: JI,
            gone: iI
          }
          of this.workers.values()) II += iI ? 0 : JI.memoryBytes;
        return II
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(II) {
        const JI = this.gcPressure;
        if (null === JI) return;
        if (null !== JI.nextAt || "undefined" !== typeof document && document.hidden || (JI.nextAt = II + 6e4), null === JI.nextAt || II < JI.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const iI = JI.highEpisode();
        null !== iI && iI !== JI.shedEpisode && (JI.shedEpisode = iI, JI.nextAt = II + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(MI, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(II, JI) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(II)), JI)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(II) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = II + 1e3;
        const JI = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, JI), JI
      }
      stepForBallast(II) {
        const JI = this.reserveStep(xI, !1);
        this.stopped || (JI ? 0 !== this.takeBallast(II) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(II) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${II}: frames grow on demand from here`)
      }
      shedFor(II) {
        const {
          shedding: JI
        } = this;
        if (null === JI) return;
        this.pendingSince = null;
        const iI = this.call((() => JI.shed(II)), null);
        if (this.stopped) return;
        if (null === iI) return void(kI(II) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = iI, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const pI = "gcPressure" === II ? ++this.gcSheds : this.sheds - this.gcSheds;
        JI.qx(II, pI, this.details())
      }
      call(II, JI) {
        if (this.stopped) return JI;
        try {
          return II()
        } catch (iI) {
          return this.stop(), this.onError(iI), JI
        }
      }
    }

    function FI(II) {
      const JI = (II, JI) => `${II}/${(0,pI.j)(JI)}`;
      return `memory ${(0,pI.j)(II.memoryBytes)} live ${(0,pI.j)(II.liveBytes)} peak ${(0,pI.j)(II.peakLiveBytes)} unused ${(0,pI.j)(II.unusedBytes)} ceiling ${(0,pI.j)(II.ceilingBytes)} MiB; grows upFront ${JI(II.grows.upFront,II.grownBytes.upFront)} ahead ${JI(II.grows.ahead,II.grownBytes.ahead)} inFrame ${JI(II.grows.onDemandInFrame,II.grownBytes.onDemandInFrame)} other ${JI(II.grows.onDemand,II.grownBytes.onDemand)}; refused reserves ${II.reservesRefused} allocations ${II.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);