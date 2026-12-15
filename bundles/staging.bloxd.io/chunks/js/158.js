export const id = 158;
export const ids = [158];
export const modules = {
  8980: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      e: () => LO,
      h: () => zO
    });
    var kO = EO(1056);
    class LO extends Error {
      constructor(OO) {
        super("The game server didn't answer in time"), this.leg = OO, this.name = "SeatRequestTimedOut"
      }
    }
    const zO = new class {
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
        for (const OO of this.waiting) OO()
      }
      remove() {
        this.count--
      }
      whenSlow(OO) {
        return this.count > 0 || OO.aborted ? Promise.resolve(!OO.aborted) : new Promise((yO => {
          const EO = () => {
            this.waiting.delete(EO), yO(!OO.aborted)
          };
          this.waiting.add(EO), OO.addEventListener("abort", EO, {
            once: !0
          })
        }))
      }
    };
    class nO {
      constructor(OO) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kO.e(45e3, OO), this.slow = new kO.e(8e3, (() => {
          this.countedSlow = !0, zO.add()
        }))
      }
      restart() {
        zO.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), zO.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), zO.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, zO.remove())
      }
    }
  },
  40436: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO,
      i: () => LO,
      m: () => zO
    });
    const kO = 1024,
      LO = 1024 * kO;

    function zO(OO) {
      return (OO / LO).toFixed(1)
    }
  },
  40699: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      e: () => BO,
      g: () => dO,
      i: () => nO,
      m: () => HO,
      p: () => QO
    });
    var kO = EO(809);
    const LO = 32 * EO(40436).i,
      zO = 6144,
      nO = 4608,
      dO = 512,
      BO = function() {
        const OO = VO(kO.i.maxChunkHorizAddDistance + 1, kO.i.maxChunkVertAddDistance + 1);
        let yO = OO;
        for (; hO(yO) < OO;) yO++;
        return yO
      }();

    function HO(OO) {
      return Math.floor(LO * OO / zO)
    }

    function QO(OO) {
      const yO = hO(OO);
      let EO = kO.i.maxChunkHorizAddDistance,
        LO = kO.i.maxChunkVertAddDistance;
      if (VO(EO + 1, LO + 1) <= yO) return null;
      for (; VO(EO + 1, LO + 1) > yO && (EO > 0 || LO > 0);) EO > LO ? EO-- : LO--;
      return {
        horizontal: EO,
        vertical: LO
      }
    }

    function hO(OO) {
      return OO - Math.floor(OO / 6)
    }

    function VO(OO, yO) {
      const EO = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && yO >= 2 && OO >= 2.5,
        kO = Math.max(OO, yO);
      let LO = 0;
      for (let zO = -kO; zO <= kO; zO++)
        for (let nO = -kO; nO <= kO; nO++)
          for (let dO = -kO; dO <= kO; dO++) tO(OO, yO, zO, EO && 1 === Math.abs(nO) ? 0 : nO, dO) && LO++;
      return LO
    }

    function tO(OO, yO, EO, kO, LO) {
      const zO = EO * EO + LO * LO;
      return OO === yO ? zO + kO * kO <= OO * OO : OO > yO ? Math.abs(kO) <= yO && zO + kO * kO <= OO * OO : zO <= OO * OO && zO + kO * kO <= yO * yO
    }
  },
  40714: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => ZO,
      g: () => cO,
      h: () => UO,
      i: () => fO,
      n: () => VO
    });
    var kO = EO(40436),
      LO = EO(40699);
    const zO = 64 * kO.e,
      nO = 40 * kO.i,
      dO = 36 * kO.i,
      BO = 20 * kO.i,
      HO = 2 * kO.i,
      QO = 5 * kO.i;

    function hO(OO) {
      return "footprint" !== OO && "gcPressure" !== OO
    }

    function VO(OO) {
      return hO(OO) ? "wasm memory was refused" : "gcPressure" === OO ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const tO = 2 * kO.i,
      gO = 4 * kO.i,
      wO = 35 * kO.i + tO + gO,
      bO = 6.5 * kO.i,
      DO = 132.5 * kO.e;

    function UO(OO) {
      const yO = bO + (0, LO.m)(OO) + OO * DO;
      return Math.ceil((2 * wO + yO) / zO) * zO
    }
    UO(LO.c), kO.i, kO.i, kO.i;
    const RO = {
        targetBytes: nO,
        leastBytes: BO
      },
      KO = {
        targetBytes: dO,
        leastBytes: BO
      };

    function cO(OO) {
      return OO >= LO.c ? RO : KO
    }
    const FO = 2 * zO;

    function fO(OO, yO, EO) {
      return OO + yO + FO > EO
    }
    const GO = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? OO => {
        requestIdleCallback(OO)
      } : null
    };
    class ZO {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GO;
        this.memory = OO, this.readPeakStoredChunks = yO, this.onError = EO, this.clock = kO, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(OO, yO, EO) {
        this.shedding = {
          shed: OO,
          Dh: yO,
          readDistanceInUse: EO
        }
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(OO) {
        this.footprint = OO
      }
      setGcPressure(OO) {
        this.gcPressure = {
          highEpisode: OO,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(OO) {
        this.ceilingBytes = OO, this.call((() => {
          this.memory.setCeiling(OO)
        }), void 0)
      }
      ceilingMayRefuse(OO, yO) {
        var EO;
        return fO(this.memory.memoryBytes(), OO, null !== (EO = this.ceilingBytes) && void 0 !== EO ? EO : yO)
      }
      reserveAtJoin(OO) {
        let {
          targetBytes: yO,
          leastBytes: EO
        } = OO;
        const kO = this.memory.memoryBytes(),
          LO = kO + EO,
          zO = Math.max(yO + (this.ballastOn() ? QO : 0), LO),
          nO = this.call((() => this.memory.reserveUpFront(zO) ? "target" : zO > LO && this.memory.reserveUpFront(LO) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== nO) {
          const OO = "least" === nO ? `took ${LO} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${zO} bytes was refused at ${kO} bytes; ${OO}`)
        }
        return this.joinReserveTaken = nO, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== nO && this.shedFor("joinReserve"), "none" !== nO
      }
      afterFrame() {
        if (this.stopped) return;
        const OO = this.clock.now(),
          yO = null !== this.stepsHeldUntil && OO >= this.stepsHeldUntil;
        if (yO && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && OO >= this.ballastCheckAt && (this.takeBallast(OO), this.stopped)) return;
        const EO = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          kO = yO && "now" === EO ? "none" : EO,
          {
            requestIdle: LO
          } = this.clock;
        "now" === kO || null !== this.pendingSince && OO - this.pendingSince >= 500 ? this.step() : "idle" === kO && null === this.pendingSince && (null === LO ? this.step() : (this.pendingSince = OO, LO((() => {
          null !== this.pendingSince && this.step()
        })))), OO - this.statsAt >= 1e3 && (this.statsAt = OO, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(OO))
      }
      refreshStats() {
        this.call((() => {
          var OO, yO;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (yO = this.shedding.readDistanceInUse()) && void 0 !== yO ? yO : this.distanceInUse);
          null === (OO = this.footprint) || void 0 === OO || OO.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(OO, yO) {
        this.noteWorker(`Mesh${OO}`, yO)
      }
      meshWorkerGone(OO) {
        this.workerGone(`Mesh${OO}`)
      }
      noteWorldgen(OO) {
        this.noteWorker("Worldgen", OO)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(OO, yO) {
        const EO = this.workers.get(OO);
        null !== EO && void 0 !== EO && EO.gone && (this.replacedRefusals.reserves += EO.stats.reservesRefused, this.replacedRefusals.allocations += EO.stats.allocationsRefused), this.workers.set(OO, {
          stats: yO,
          gone: !1
        })
      }
      workerGone(OO) {
        const yO = this.workers.get(OO);
        yO && (yO.gone = !0)
      }
      details() {
        var OO, yO;
        const EO = this.memory.memoryBytes(),
          LO = {
            wasmMemoryNow: `${(0,kO.m)(EO)} MiB`,
            wasmMemoryMiB: String(Math.floor(EO / kO.i))
          };
        null !== this.joinReserveTaken && (LO.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (LO.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const zO = this.main;
        if (zO) {
          LO.wasmMemoryMain = vO(zO);
          const OO = Math.max(0, zO.peakLiveBytes - this.ballastPeakBytes),
            yO = 0 === this.peakStoredChunks ? "-" : (OO / this.peakStoredChunks / kO.e).toFixed(1);
          LO.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${yO} KiB`
        }
        for (const [kO, {
            stats: dO,
            gone: BO
          }] of this.workers) LO[`wasmMemory${kO}`] = vO(dO) + (BO ? " (gone)" : "");
        const nO = null !== (OO = null === (yO = this.footprint) || void 0 === yO ? void 0 : yO.describe()) && void 0 !== OO ? OO : null;
        return null !== nO && (LO.wasmMemoryFootprint = nO), LO
      }
      pageKillSnapshot() {
        var OO, yO, EO, LO, zO;
        let nO = (null !== (OO = null === (yO = this.main) || void 0 === yO ? void 0 : yO.reservesRefused) && void 0 !== OO ? OO : 0) + this.replacedRefusals.reserves,
          dO = (null !== (EO = null === (LO = this.main) || void 0 === LO ? void 0 : LO.allocationsRefused) && void 0 !== EO ? EO : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: kO
          }
          of this.workers.values()) nO += kO.reservesRefused, dO += kO.allocationsRefused;
        return {
          wasmMainMiB: Number((0, kO.m)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, kO.m)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: nO,
          refusedAllocations: dO,
          sheds: this.sheds,
          ...null === (zO = this.footprint) || void 0 === zO ? void 0 : zO.snapshot()
        }
      }
      workersMemoryBytes() {
        let OO = 0;
        for (const {
            stats: yO,
            gone: EO
          }
          of this.workers.values()) OO += EO ? 0 : yO.memoryBytes;
        return OO
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(OO) {
        const yO = this.gcPressure;
        if (null === yO) return;
        if (null !== yO.nextAt || "undefined" !== typeof document && document.hidden || (yO.nextAt = OO + 6e4), null === yO.nextAt || OO < yO.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const EO = yO.highEpisode();
        null !== EO && EO !== yO.shedEpisode && (yO.shedEpisode = EO, yO.nextAt = OO + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(HO)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(OO) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = OO + 1e3;
        const yO = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, yO)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(OO) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${OO}: frames grow on demand from here`)
      }
      shedFor(OO) {
        const {
          shedding: yO
        } = this;
        if (null === yO) return;
        this.pendingSince = null;
        const EO = this.call((() => yO.shed(OO)), null);
        if (this.stopped) return;
        if (null === EO) return void(hO(OO) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = EO, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const kO = "gcPressure" === OO ? ++this.gcSheds : this.sheds - this.gcSheds;
        yO.Dh(OO, kO, this.details())
      }
      call(OO, yO) {
        if (this.stopped) return yO;
        try {
          return OO()
        } catch (EO) {
          return this.stop(), this.onError(EO), yO
        }
      }
    }

    function vO(OO) {
      const yO = (OO, yO) => `${OO}/${(0,kO.m)(yO)}`;
      return `memory ${(0,kO.m)(OO.memoryBytes)} live ${(0,kO.m)(OO.liveBytes)} peak ${(0,kO.m)(OO.peakLiveBytes)} unused ${(0,kO.m)(OO.unusedBytes)} ceiling ${(0,kO.m)(OO.ceilingBytes)} MiB; grows upFront ${yO(OO.grows.upFront,OO.grownBytes.upFront)} ahead ${yO(OO.grows.ahead,OO.grownBytes.ahead)} inFrame ${yO(OO.grows.onDemandInFrame,OO.grownBytes.onDemandInFrame)} other ${yO(OO.grows.onDemand,OO.grownBytes.onDemand)}; refused reserves ${OO.reservesRefused} allocations ${OO.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);