export const id = 172;
export const ids = [172];
export const modules = {
  9828: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => FU,
      f: () => OU
    });
    var nU = eU(1167);
    class FU extends Error {
      constructor(UU) {
        super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
      }
    }
    const OU = new class {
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
        for (const UU of this.waiting) UU()
      }
      remove() {
        this.count--
      }
      whenSlow(UU) {
        return this.count > 0 || UU.aborted ? Promise.resolve(!UU.aborted) : new Promise((jU => {
          const eU = () => {
            this.waiting.delete(eU), jU(!UU.aborted)
          };
          this.waiting.add(eU), UU.addEventListener("abort", eU, {
            once: !0
          })
        }))
      }
    };
    class pU {
      constructor(UU) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new nU.d(45e3, UU), this.slow = new nU.d(8e3, (() => {
          this.countedSlow = !0, OU.add()
        }))
      }
      restart() {
        OU.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), OU.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), OU.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, OU.remove())
      }
    }
  },
  41587: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => FU,
      i: () => OU
    });
    const nU = 1024,
      FU = 1024 * nU;

    function OU(UU) {
      return (UU / FU).toFixed(1)
    }
  },
  41872: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => TU,
      h: () => KU,
      k: () => pU,
      o: () => wU,
      q: () => qU
    });
    var nU = eU(938);
    const FU = 32 * eU(41587).g,
      OU = 6144,
      pU = 4608,
      KU = 512,
      TU = function() {
        const UU = AU(nU.g.maxChunkHorizAddDistance + 1, nU.g.maxChunkVertAddDistance + 1);
        let jU = UU;
        for (; uU(jU) < UU;) jU++;
        return jU
      }();

    function wU(UU) {
      return Math.floor(FU * UU / OU)
    }

    function qU(UU) {
      const jU = uU(UU);
      let eU = nU.g.maxChunkHorizAddDistance,
        FU = nU.g.maxChunkVertAddDistance;
      if (AU(eU + 1, FU + 1) <= jU) return null;
      for (; AU(eU + 1, FU + 1) > jU && (eU > 0 || FU > 0);) eU > FU ? eU-- : FU--;
      return {
        horizontal: eU,
        vertical: FU
      }
    }

    function uU(UU) {
      return UU - Math.floor(UU / 6)
    }

    function AU(UU, jU) {
      const eU = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && jU >= 2 && UU >= 2.5,
        nU = Math.max(UU, jU);
      let FU = 0;
      for (let OU = -nU; OU <= nU; OU++)
        for (let pU = -nU; pU <= nU; pU++)
          for (let KU = -nU; KU <= nU; KU++) lU(UU, jU, OU, eU && 1 === Math.abs(pU) ? 0 : pU, KU) && FU++;
      return FU
    }

    function lU(UU, jU, eU, nU, FU) {
      const OU = eU * eU + FU * FU;
      return UU === jU ? OU + nU * nU <= UU * UU : UU > jU ? Math.abs(nU) <= jU && OU + nU * nU <= UU * UU : OU <= UU * UU && OU + nU * nU <= jU * jU
    }
  },
  41884: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => NU,
      g: () => RU,
      i: () => tU,
      l: () => SU,
      r: () => lU
    });
    var nU = eU(41587),
      FU = eU(41872);
    const OU = 64 * nU.e,
      pU = 40 * nU.g,
      KU = 36 * nU.g,
      TU = 20 * nU.g,
      wU = 2 * nU.g,
      qU = 5 * nU.g,
      uU = 3 * nU.g;

    function AU(UU) {
      return "footprint" !== UU && "gcPressure" !== UU
    }

    function lU(UU) {
      return AU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const JU = 2 * nU.g,
      WU = 4 * nU.g,
      aU = 35 * nU.g + JU + WU,
      zU = 6.5 * nU.g,
      fU = 132.5 * nU.e;

    function tU(UU) {
      const jU = zU + (0, FU.o)(UU) + UU * fU;
      return Math.ceil((2 * aU + jU) / OU) * OU
    }
    tU(FU.b), nU.g, nU.g, nU.g;
    const HU = {
        targetBytes: pU,
        leastBytes: TU
      },
      DU = {
        targetBytes: KU,
        leastBytes: TU
      };

    function RU(UU) {
      return UU >= FU.b ? HU : DU
    }
    const LU = 2 * OU;

    function SU(UU, jU, eU) {
      return UU + jU + LU > eU
    }
    const cU = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? UU => {
        requestIdleCallback(UU)
      } : null
    };
    class NU {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cU;
        this.memory = UU, this.readPeakStoredChunks = jU, this.onError = eU, this.clock = nU, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(UU, jU, eU) {
        this.shedding = {
          shed: UU,
          Hu: jU,
          readDistanceInUse: eU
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
      setFootprint(UU) {
        this.footprint = UU
      }
      setGcPressure(UU) {
        this.gcPressure = {
          highEpisode: UU,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(UU) {
        this.ceilingBytes = UU, this.call((() => {
          this.memory.setCeiling(UU)
        }), void 0)
      }
      ceilingMayRefuse(UU, jU) {
        var eU;
        return SU(this.memory.memoryBytes(), UU, null !== (eU = this.ceilingBytes) && void 0 !== eU ? eU : jU)
      }
      reserveAtJoin(UU) {
        let {
          targetBytes: jU,
          leastBytes: eU
        } = UU;
        const nU = this.memory.memoryBytes(),
          FU = nU + eU,
          OU = Math.max(jU + (this.ballastOn() ? qU : 0), FU),
          pU = this.call((() => this.memory.reserveUpFront(OU) ? "target" : OU > FU && this.memory.reserveUpFront(FU) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== pU) {
          const UU = "least" === pU ? `took ${FU} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${OU} bytes was refused at ${nU} bytes; ${UU}`)
        }
        return this.joinReserveTaken = pU, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== pU && this.shedFor("joinReserve"), "none" !== pU
      }
      afterFrame() {
        if (this.stopped) return;
        const UU = this.clock.now(),
          jU = null !== this.stepsHeldUntil && UU >= this.stepsHeldUntil;
        if (jU && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && UU >= this.ballastCheckAt) {
          const jU = this.takeBallast(UU);
          if (this.stopped) return;
          if (0 === jU && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(UU), this.stopped)) return
        }
        const eU = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          nU = jU && "now" === eU ? "none" : eU,
          {
            requestIdle: FU
          } = this.clock;
        "now" === nU || null !== this.pendingSince && UU - this.pendingSince >= 500 ? this.step() : "idle" === nU && null === this.pendingSince && (null === FU ? this.step() : (this.pendingSince = UU, FU((() => {
          null !== this.pendingSince && this.step()
        })))), UU - this.statsAt >= 1e3 && (this.statsAt = UU, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(UU))
      }
      refreshStats() {
        this.call((() => {
          var UU, jU;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (jU = this.shedding.readDistanceInUse()) && void 0 !== jU ? jU : this.distanceInUse);
          null === (UU = this.footprint) || void 0 === UU || UU.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(UU, jU) {
        this.noteWorker(`Mesh${UU}`, jU)
      }
      meshWorkerGone(UU) {
        this.workerGone(`Mesh${UU}`)
      }
      noteWorldgen(UU) {
        this.noteWorker("Worldgen", UU)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(UU, jU) {
        const eU = this.workers.get(UU);
        null !== eU && void 0 !== eU && eU.gone && (this.replacedRefusals.reserves += eU.stats.reservesRefused, this.replacedRefusals.allocations += eU.stats.allocationsRefused), this.workers.set(UU, {
          stats: jU,
          gone: !1
        })
      }
      workerGone(UU) {
        const jU = this.workers.get(UU);
        jU && (jU.gone = !0)
      }
      details() {
        var UU, jU;
        const eU = this.memory.memoryBytes(),
          FU = {
            wasmMemoryNow: `${(0,nU.i)(eU)} MiB`,
            wasmMemoryMiB: String(Math.floor(eU / nU.g))
          };
        null !== this.joinReserveTaken && (FU.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (FU.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const OU = this.main;
        if (OU) {
          FU.wasmMemoryMain = XU(OU);
          const UU = Math.max(0, OU.peakLiveBytes - this.ballastPeakBytes),
            jU = 0 === this.peakStoredChunks ? "-" : (UU / this.peakStoredChunks / nU.e).toFixed(1);
          FU.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${jU} KiB`
        }
        for (const [nU, {
            stats: KU,
            gone: TU
          }] of this.workers) FU[`wasmMemory${nU}`] = XU(KU) + (TU ? " (gone)" : "");
        const pU = null !== (UU = null === (jU = this.footprint) || void 0 === jU ? void 0 : jU.describe()) && void 0 !== UU ? UU : null;
        return null !== pU && (FU.wasmMemoryFootprint = pU), FU
      }
      pageKillSnapshot() {
        var UU, jU, eU, FU, OU;
        let pU = (null !== (UU = null === (jU = this.main) || void 0 === jU ? void 0 : jU.reservesRefused) && void 0 !== UU ? UU : 0) + this.replacedRefusals.reserves,
          KU = (null !== (eU = null === (FU = this.main) || void 0 === FU ? void 0 : FU.allocationsRefused) && void 0 !== eU ? eU : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: nU
          }
          of this.workers.values()) pU += nU.reservesRefused, KU += nU.allocationsRefused;
        return {
          wasmMainMiB: Number((0, nU.i)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, nU.i)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: pU,
          refusedAllocations: KU,
          sheds: this.sheds,
          ...null === (OU = this.footprint) || void 0 === OU ? void 0 : OU.snapshot()
        }
      }
      workersMemoryBytes() {
        let UU = 0;
        for (const {
            stats: jU,
            gone: eU
          }
          of this.workers.values()) UU += eU ? 0 : jU.memoryBytes;
        return UU
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(UU) {
        const jU = this.gcPressure;
        if (null === jU) return;
        if (null !== jU.nextAt || "undefined" !== typeof document && document.hidden || (jU.nextAt = UU + 6e4), null === jU.nextAt || UU < jU.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const eU = jU.highEpisode();
        null !== eU && eU !== jU.shedEpisode && (jU.shedEpisode = eU, jU.nextAt = UU + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(wU, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(UU, jU) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(UU)), jU)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(UU) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = UU + 1e3;
        const jU = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, jU), jU
      }
      stepForBallast(UU) {
        const jU = this.reserveStep(uU, !1);
        this.stopped || (jU ? 0 !== this.takeBallast(UU) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(UU) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${UU}: frames grow on demand from here`)
      }
      shedFor(UU) {
        const {
          shedding: jU
        } = this;
        if (null === jU) return;
        this.pendingSince = null;
        const eU = this.call((() => jU.shed(UU)), null);
        if (this.stopped) return;
        if (null === eU) return void(AU(UU) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = eU, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const nU = "gcPressure" === UU ? ++this.gcSheds : this.sheds - this.gcSheds;
        jU.Hu(UU, nU, this.details())
      }
      call(UU, jU) {
        if (this.stopped) return jU;
        try {
          return UU()
        } catch (eU) {
          return this.stop(), this.onError(eU), jU
        }
      }
    }

    function XU(UU) {
      const jU = (UU, jU) => `${UU}/${(0,nU.i)(jU)}`;
      return `memory ${(0,nU.i)(UU.memoryBytes)} live ${(0,nU.i)(UU.liveBytes)} peak ${(0,nU.i)(UU.peakLiveBytes)} unused ${(0,nU.i)(UU.unusedBytes)} ceiling ${(0,nU.i)(UU.ceilingBytes)} MiB; grows upFront ${jU(UU.grows.upFront,UU.grownBytes.upFront)} ahead ${jU(UU.grows.ahead,UU.grownBytes.ahead)} inFrame ${jU(UU.grows.onDemandInFrame,UU.grownBytes.onDemandInFrame)} other ${jU(UU.grows.onDemand,UU.grownBytes.onDemand)}; refused reserves ${UU.reservesRefused} allocations ${UU.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);