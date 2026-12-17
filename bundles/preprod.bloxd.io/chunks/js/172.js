export const id = 172;
export const ids = [172];
export const modules = {
  9472: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      g: () => SO,
      k: () => HO
    });
    var TO = MO(1093);
    class SO extends Error {
      constructor(OO) {
        super("The game server didn't answer in time"), this.leg = OO, this.name = "SeatRequestTimedOut"
      }
    }
    const HO = new class {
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
        return this.count > 0 || OO.aborted ? Promise.resolve(!OO.aborted) : new Promise((DO => {
          const MO = () => {
            this.waiting.delete(MO), DO(!OO.aborted)
          };
          this.waiting.add(MO), OO.addEventListener("abort", MO, {
            once: !0
          })
        }))
      }
    };
    class IO {
      constructor(OO) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new TO.c(45e3, OO), this.slow = new TO.c(8e3, (() => {
          this.countedSlow = !0, HO.add()
        }))
      }
      restart() {
        HO.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), HO.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), HO.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, HO.remove())
      }
    }
  },
  41160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => SO,
      f: () => HO
    });
    const TO = 1024,
      SO = 1024 * TO;

    function HO(OO) {
      return (OO / SO).toFixed(1)
    }
  },
  41434: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      e: () => kO,
      h: () => uO,
      k: () => IO,
      n: () => aO,
      q: () => QO
    });
    var TO = MO(861);
    const SO = 32 * MO(41160).d,
      HO = 6144,
      IO = 4608,
      uO = 512,
      kO = function() {
        const OO = gO(TO.g.maxChunkHorizAddDistance + 1, TO.g.maxChunkVertAddDistance + 1);
        let DO = OO;
        for (; LO(DO) < OO;) DO++;
        return DO
      }();

    function aO(OO) {
      return Math.floor(SO * OO / HO)
    }

    function QO(OO) {
      const DO = LO(OO);
      let MO = TO.g.maxChunkHorizAddDistance,
        SO = TO.g.maxChunkVertAddDistance;
      if (gO(MO + 1, SO + 1) <= DO) return null;
      for (; gO(MO + 1, SO + 1) > DO && (MO > 0 || SO > 0);) MO > SO ? MO-- : SO--;
      return {
        horizontal: MO,
        vertical: SO
      }
    }

    function LO(OO) {
      return OO - Math.floor(OO / 6)
    }

    function gO(OO, DO) {
      const MO = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && DO >= 2 && OO >= 2.5,
        TO = Math.max(OO, DO);
      let SO = 0;
      for (let HO = -TO; HO <= TO; HO++)
        for (let IO = -TO; IO <= TO; IO++)
          for (let uO = -TO; uO <= TO; uO++) zO(OO, DO, HO, MO && 1 === Math.abs(IO) ? 0 : IO, uO) && SO++;
      return SO
    }

    function zO(OO, DO, MO, TO, SO) {
      const HO = MO * MO + SO * SO;
      return OO === DO ? HO + TO * TO <= OO * OO : OO > DO ? Math.abs(TO) <= DO && HO + TO * TO <= OO * OO : HO <= OO * OO && HO + TO * TO <= DO * DO
    }
  },
  41446: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => RO,
      f: () => KO,
      g: () => wO,
      k: () => sO,
      p: () => zO
    });
    var TO = MO(41160),
      SO = MO(41434);
    const HO = 64 * TO.c,
      IO = 40 * TO.d,
      uO = 36 * TO.d,
      kO = 20 * TO.d,
      aO = 2 * TO.d,
      QO = 5 * TO.d,
      LO = 3 * TO.d;

    function gO(OO) {
      return "footprint" !== OO && "gcPressure" !== OO
    }

    function zO(OO) {
      return gO(OO) ? "wasm memory was refused" : "gcPressure" === OO ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const EO = 2 * TO.d,
      PO = 4 * TO.d,
      xO = 35 * TO.d + EO + PO,
      XO = 6.5 * TO.d,
      pO = 132.5 * TO.c;

    function wO(OO) {
      const DO = XO + (0, SO.n)(OO) + OO * pO;
      return Math.ceil((2 * xO + DO) / HO) * HO
    }
    wO(SO.d), TO.d, TO.d, TO.d;
    const CO = {
        targetBytes: IO,
        leastBytes: kO
      },
      ZO = {
        targetBytes: uO,
        leastBytes: kO
      };

    function KO(OO) {
      return OO >= SO.d ? CO : ZO
    }
    const UO = 2 * HO;

    function sO(OO, DO, MO) {
      return OO + DO + UO > MO
    }
    const AO = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? OO => {
        requestIdleCallback(OO)
      } : null
    };
    class RO {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AO;
        this.memory = OO, this.readPeakStoredChunks = DO, this.onError = MO, this.clock = TO, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(OO, DO, MO) {
        this.shedding = {
          shed: OO,
          xL: DO,
          readDistanceInUse: MO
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
      ceilingMayRefuse(OO, DO) {
        var MO;
        return sO(this.memory.memoryBytes(), OO, null !== (MO = this.ceilingBytes) && void 0 !== MO ? MO : DO)
      }
      reserveAtJoin(OO) {
        let {
          targetBytes: DO,
          leastBytes: MO
        } = OO;
        const TO = this.memory.memoryBytes(),
          SO = TO + MO,
          HO = Math.max(DO + (this.ballastOn() ? QO : 0), SO),
          IO = this.call((() => this.memory.reserveUpFront(HO) ? "target" : HO > SO && this.memory.reserveUpFront(SO) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== IO) {
          const OO = "least" === IO ? `took ${SO} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${HO} bytes was refused at ${TO} bytes; ${OO}`)
        }
        return this.joinReserveTaken = IO, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== IO && this.shedFor("joinReserve"), "none" !== IO
      }
      afterFrame() {
        if (this.stopped) return;
        const OO = this.clock.now(),
          DO = null !== this.stepsHeldUntil && OO >= this.stepsHeldUntil;
        if (DO && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && OO >= this.ballastCheckAt) {
          const DO = this.takeBallast(OO);
          if (this.stopped) return;
          if (0 === DO && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(OO), this.stopped)) return
        }
        const MO = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          TO = DO && "now" === MO ? "none" : MO,
          {
            requestIdle: SO
          } = this.clock;
        "now" === TO || null !== this.pendingSince && OO - this.pendingSince >= 500 ? this.step() : "idle" === TO && null === this.pendingSince && (null === SO ? this.step() : (this.pendingSince = OO, SO((() => {
          null !== this.pendingSince && this.step()
        })))), OO - this.statsAt >= 1e3 && (this.statsAt = OO, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(OO))
      }
      refreshStats() {
        this.call((() => {
          var OO, DO;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (DO = this.shedding.readDistanceInUse()) && void 0 !== DO ? DO : this.distanceInUse);
          null === (OO = this.footprint) || void 0 === OO || OO.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(OO, DO) {
        this.noteWorker(`Mesh${OO}`, DO)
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
      noteWorker(OO, DO) {
        const MO = this.workers.get(OO);
        null !== MO && void 0 !== MO && MO.gone && (this.replacedRefusals.reserves += MO.stats.reservesRefused, this.replacedRefusals.allocations += MO.stats.allocationsRefused), this.workers.set(OO, {
          stats: DO,
          gone: !1
        })
      }
      workerGone(OO) {
        const DO = this.workers.get(OO);
        DO && (DO.gone = !0)
      }
      details() {
        var OO, DO;
        const MO = this.memory.memoryBytes(),
          SO = {
            wasmMemoryNow: `${(0,TO.f)(MO)} MiB`,
            wasmMemoryMiB: String(Math.floor(MO / TO.d))
          };
        null !== this.joinReserveTaken && (SO.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (SO.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const HO = this.main;
        if (HO) {
          SO.wasmMemoryMain = jO(HO);
          const OO = Math.max(0, HO.peakLiveBytes - this.ballastPeakBytes),
            DO = 0 === this.peakStoredChunks ? "-" : (OO / this.peakStoredChunks / TO.c).toFixed(1);
          SO.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${DO} KiB`
        }
        for (const [TO, {
            stats: uO,
            gone: kO
          }] of this.workers) SO[`wasmMemory${TO}`] = jO(uO) + (kO ? " (gone)" : "");
        const IO = null !== (OO = null === (DO = this.footprint) || void 0 === DO ? void 0 : DO.describe()) && void 0 !== OO ? OO : null;
        return null !== IO && (SO.wasmMemoryFootprint = IO), SO
      }
      pageKillSnapshot() {
        var OO, DO, MO, SO, HO;
        let IO = (null !== (OO = null === (DO = this.main) || void 0 === DO ? void 0 : DO.reservesRefused) && void 0 !== OO ? OO : 0) + this.replacedRefusals.reserves,
          uO = (null !== (MO = null === (SO = this.main) || void 0 === SO ? void 0 : SO.allocationsRefused) && void 0 !== MO ? MO : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: TO
          }
          of this.workers.values()) IO += TO.reservesRefused, uO += TO.allocationsRefused;
        return {
          wasmMainMiB: Number((0, TO.f)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, TO.f)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: IO,
          refusedAllocations: uO,
          sheds: this.sheds,
          ...null === (HO = this.footprint) || void 0 === HO ? void 0 : HO.snapshot()
        }
      }
      workersMemoryBytes() {
        let OO = 0;
        for (const {
            stats: DO,
            gone: MO
          }
          of this.workers.values()) OO += MO ? 0 : DO.memoryBytes;
        return OO
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(OO) {
        const DO = this.gcPressure;
        if (null === DO) return;
        if (null !== DO.nextAt || "undefined" !== typeof document && document.hidden || (DO.nextAt = OO + 6e4), null === DO.nextAt || OO < DO.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const MO = DO.highEpisode();
        null !== MO && MO !== DO.shedEpisode && (DO.shedEpisode = MO, DO.nextAt = OO + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(aO, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(OO, DO) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(OO)), DO)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(OO) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = OO + 1e3;
        const DO = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, DO), DO
      }
      stepForBallast(OO) {
        const DO = this.reserveStep(LO, !1);
        this.stopped || (DO ? 0 !== this.takeBallast(OO) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(OO) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${OO}: frames grow on demand from here`)
      }
      shedFor(OO) {
        const {
          shedding: DO
        } = this;
        if (null === DO) return;
        this.pendingSince = null;
        const MO = this.call((() => DO.shed(OO)), null);
        if (this.stopped) return;
        if (null === MO) return void(gO(OO) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = MO, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const TO = "gcPressure" === OO ? ++this.gcSheds : this.sheds - this.gcSheds;
        DO.xL(OO, TO, this.details())
      }
      call(OO, DO) {
        if (this.stopped) return DO;
        try {
          return OO()
        } catch (MO) {
          return this.stop(), this.onError(MO), DO
        }
      }
    }

    function jO(OO) {
      const DO = (OO, DO) => `${OO}/${(0,TO.f)(DO)}`;
      return `memory ${(0,TO.f)(OO.memoryBytes)} live ${(0,TO.f)(OO.liveBytes)} peak ${(0,TO.f)(OO.peakLiveBytes)} unused ${(0,TO.f)(OO.unusedBytes)} ceiling ${(0,TO.f)(OO.ceilingBytes)} MiB; grows upFront ${DO(OO.grows.upFront,OO.grownBytes.upFront)} ahead ${DO(OO.grows.ahead,OO.grownBytes.ahead)} inFrame ${DO(OO.grows.onDemandInFrame,OO.grownBytes.onDemandInFrame)} other ${DO(OO.grows.onDemand,OO.grownBytes.onDemand)}; refused reserves ${OO.reservesRefused} allocations ${OO.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);