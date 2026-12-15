export const id = 167;
export const ids = [167];
export const modules = {
  9311: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      g: () => sD,
      k: () => UD
    });
    var kD = FD(1104);
    class sD extends Error {
      constructor(DD) {
        super("The game server didn't answer in time"), this.leg = DD, this.name = "SeatRequestTimedOut"
      }
    }
    const UD = new class {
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
        for (const DD of this.waiting) DD()
      }
      remove() {
        this.count--
      }
      whenSlow(DD) {
        return this.count > 0 || DD.aborted ? Promise.resolve(!DD.aborted) : new Promise((JD => {
          const FD = () => {
            this.waiting.delete(FD), JD(!DD.aborted)
          };
          this.waiting.add(FD), DD.addEventListener("abort", FD, {
            once: !0
          })
        }))
      }
    };
    class xD {
      constructor(DD) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kD.b(45e3, DD), this.slow = new kD.b(8e3, (() => {
          this.countedSlow = !0, UD.add()
        }))
      }
      restart() {
        UD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), UD.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), UD.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, UD.remove())
      }
    }
  },
  41153: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      f: () => sD,
      i: () => UD
    });
    const kD = 1024,
      sD = 1024 * kD;

    function UD(DD) {
      return (DD / sD).toFixed(1)
    }
  },
  41453: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      e: () => uD,
      i: () => dD,
      l: () => xD,
      p: () => pD,
      r: () => zD
    });
    var kD = FD(870);
    const sD = 32 * FD(41153).f,
      UD = 6144,
      xD = 4608,
      dD = 512,
      uD = function() {
        const DD = tD(kD.g.maxChunkHorizAddDistance + 1, kD.g.maxChunkVertAddDistance + 1);
        let JD = DD;
        for (; jD(JD) < DD;) JD++;
        return JD
      }();

    function pD(DD) {
      return Math.floor(sD * DD / UD)
    }

    function zD(DD) {
      const JD = jD(DD);
      let FD = kD.g.maxChunkHorizAddDistance,
        sD = kD.g.maxChunkVertAddDistance;
      if (tD(FD + 1, sD + 1) <= JD) return null;
      for (; tD(FD + 1, sD + 1) > JD && (FD > 0 || sD > 0);) FD > sD ? FD-- : sD--;
      return {
        horizontal: FD,
        vertical: sD
      }
    }

    function jD(DD) {
      return DD - Math.floor(DD / 6)
    }

    function tD(DD, JD) {
      const FD = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && JD >= 2 && DD >= 2.5,
        kD = Math.max(DD, JD);
      let sD = 0;
      for (let UD = -kD; UD <= kD; UD++)
        for (let xD = -kD; xD <= kD; xD++)
          for (let dD = -kD; dD <= kD; dD++) eD(DD, JD, UD, FD && 1 === Math.abs(xD) ? 0 : xD, dD) && sD++;
      return sD
    }

    function eD(DD, JD, FD, kD, sD) {
      const UD = FD * FD + sD * sD;
      return DD === JD ? UD + kD * kD <= DD * DD : DD > JD ? Math.abs(kD) <= JD && UD + kD * kD <= DD * DD : UD <= DD * DD && UD + kD * kD <= JD * JD
    }
  },
  41463: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => cD,
      k: () => fD,
      m: () => BD,
      q: () => qD,
      w: () => tD
    });
    var kD = FD(41153),
      sD = FD(41453);
    const UD = 64 * kD.c,
      xD = 40 * kD.f,
      dD = 36 * kD.f,
      uD = 20 * kD.f,
      pD = 2 * kD.f,
      zD = 5 * kD.f;

    function jD(DD) {
      return "footprint" !== DD && "gcPressure" !== DD
    }

    function tD(DD) {
      return jD(DD) ? "wasm memory was refused" : "gcPressure" === DD ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const eD = 2 * kD.f,
      yD = 4 * kD.f,
      hD = 35 * kD.f + eD + yD,
      rD = 6.5 * kD.f,
      GD = 132.5 * kD.c;

    function BD(DD) {
      const JD = rD + (0, sD.p)(DD) + DD * GD;
      return Math.ceil((2 * hD + JD) / UD) * UD
    }
    BD(sD.c), kD.f, kD.f, kD.f;
    const LD = {
        targetBytes: xD,
        leastBytes: uD
      },
      SD = {
        targetBytes: dD,
        leastBytes: uD
      };

    function fD(DD) {
      return DD >= sD.c ? LD : SD
    }
    const nD = 2 * UD;

    function qD(DD, JD, FD) {
      return DD + JD + nD > FD
    }
    const ID = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? DD => {
        requestIdleCallback(DD)
      } : null
    };
    class cD {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ID;
        this.memory = DD, this.readPeakStoredChunks = JD, this.onError = FD, this.clock = kD, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(DD, JD, FD) {
        this.shedding = {
          shed: DD,
          Bj: JD,
          readDistanceInUse: FD
        }
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(DD) {
        this.footprint = DD
      }
      setGcPressure(DD) {
        this.gcPressure = {
          highEpisode: DD,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(DD) {
        this.ceilingBytes = DD, this.call((() => {
          this.memory.setCeiling(DD)
        }), void 0)
      }
      ceilingMayRefuse(DD, JD) {
        var FD;
        return qD(this.memory.memoryBytes(), DD, null !== (FD = this.ceilingBytes) && void 0 !== FD ? FD : JD)
      }
      reserveAtJoin(DD) {
        let {
          targetBytes: JD,
          leastBytes: FD
        } = DD;
        const kD = this.memory.memoryBytes(),
          sD = kD + FD,
          UD = Math.max(JD + (this.ballastOn() ? zD : 0), sD),
          xD = this.call((() => this.memory.reserveUpFront(UD) ? "target" : UD > sD && this.memory.reserveUpFront(sD) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== xD) {
          const DD = "least" === xD ? `took ${sD} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${UD} bytes was refused at ${kD} bytes; ${DD}`)
        }
        return this.joinReserveTaken = xD, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== xD && this.shedFor("joinReserve"), "none" !== xD
      }
      afterFrame() {
        if (this.stopped) return;
        const DD = this.clock.now(),
          JD = null !== this.stepsHeldUntil && DD >= this.stepsHeldUntil;
        if (JD && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && DD >= this.ballastCheckAt && (this.takeBallast(DD), this.stopped)) return;
        const FD = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          kD = JD && "now" === FD ? "none" : FD,
          {
            requestIdle: sD
          } = this.clock;
        "now" === kD || null !== this.pendingSince && DD - this.pendingSince >= 500 ? this.step() : "idle" === kD && null === this.pendingSince && (null === sD ? this.step() : (this.pendingSince = DD, sD((() => {
          null !== this.pendingSince && this.step()
        })))), DD - this.statsAt >= 1e3 && (this.statsAt = DD, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(DD))
      }
      refreshStats() {
        this.call((() => {
          var DD, JD;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (JD = this.shedding.readDistanceInUse()) && void 0 !== JD ? JD : this.distanceInUse);
          null === (DD = this.footprint) || void 0 === DD || DD.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(DD, JD) {
        this.noteWorker(`Mesh${DD}`, JD)
      }
      meshWorkerGone(DD) {
        this.workerGone(`Mesh${DD}`)
      }
      noteWorldgen(DD) {
        this.noteWorker("Worldgen", DD)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(DD, JD) {
        const FD = this.workers.get(DD);
        null !== FD && void 0 !== FD && FD.gone && (this.replacedRefusals.reserves += FD.stats.reservesRefused, this.replacedRefusals.allocations += FD.stats.allocationsRefused), this.workers.set(DD, {
          stats: JD,
          gone: !1
        })
      }
      workerGone(DD) {
        const JD = this.workers.get(DD);
        JD && (JD.gone = !0)
      }
      details() {
        var DD, JD;
        const FD = this.memory.memoryBytes(),
          sD = {
            wasmMemoryNow: `${(0,kD.i)(FD)} MiB`,
            wasmMemoryMiB: String(Math.floor(FD / kD.f))
          };
        null !== this.joinReserveTaken && (sD.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sD.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const UD = this.main;
        if (UD) {
          sD.wasmMemoryMain = CD(UD);
          const DD = Math.max(0, UD.peakLiveBytes - this.ballastPeakBytes),
            JD = 0 === this.peakStoredChunks ? "-" : (DD / this.peakStoredChunks / kD.c).toFixed(1);
          sD.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${JD} KiB`
        }
        for (const [kD, {
            stats: dD,
            gone: uD
          }] of this.workers) sD[`wasmMemory${kD}`] = CD(dD) + (uD ? " (gone)" : "");
        const xD = null !== (DD = null === (JD = this.footprint) || void 0 === JD ? void 0 : JD.describe()) && void 0 !== DD ? DD : null;
        return null !== xD && (sD.wasmMemoryFootprint = xD), sD
      }
      pageKillSnapshot() {
        var DD, JD, FD, sD, UD;
        let xD = (null !== (DD = null === (JD = this.main) || void 0 === JD ? void 0 : JD.reservesRefused) && void 0 !== DD ? DD : 0) + this.replacedRefusals.reserves,
          dD = (null !== (FD = null === (sD = this.main) || void 0 === sD ? void 0 : sD.allocationsRefused) && void 0 !== FD ? FD : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: kD
          }
          of this.workers.values()) xD += kD.reservesRefused, dD += kD.allocationsRefused;
        return {
          wasmMainMiB: Number((0, kD.i)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, kD.i)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: xD,
          refusedAllocations: dD,
          sheds: this.sheds,
          ...null === (UD = this.footprint) || void 0 === UD ? void 0 : UD.snapshot()
        }
      }
      workersMemoryBytes() {
        let DD = 0;
        for (const {
            stats: JD,
            gone: FD
          }
          of this.workers.values()) DD += FD ? 0 : JD.memoryBytes;
        return DD
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(DD) {
        const JD = this.gcPressure;
        if (null === JD) return;
        if (null !== JD.nextAt || "undefined" !== typeof document && document.hidden || (JD.nextAt = DD + 6e4), null === JD.nextAt || DD < JD.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const FD = JD.highEpisode();
        null !== FD && FD !== JD.shedEpisode && (JD.shedEpisode = FD, JD.nextAt = DD + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(pD)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(DD) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = DD + 1e3;
        const JD = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, JD)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(DD) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${DD}: frames grow on demand from here`)
      }
      shedFor(DD) {
        const {
          shedding: JD
        } = this;
        if (null === JD) return;
        this.pendingSince = null;
        const FD = this.call((() => JD.shed(DD)), null);
        if (this.stopped) return;
        if (null === FD) return void(jD(DD) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = FD, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const kD = "gcPressure" === DD ? ++this.gcSheds : this.sheds - this.gcSheds;
        JD.Bj(DD, kD, this.details())
      }
      call(DD, JD) {
        if (this.stopped) return JD;
        try {
          return DD()
        } catch (FD) {
          return this.stop(), this.onError(FD), JD
        }
      }
    }

    function CD(DD) {
      const JD = (DD, JD) => `${DD}/${(0,kD.i)(JD)}`;
      return `memory ${(0,kD.i)(DD.memoryBytes)} live ${(0,kD.i)(DD.liveBytes)} peak ${(0,kD.i)(DD.peakLiveBytes)} unused ${(0,kD.i)(DD.unusedBytes)} ceiling ${(0,kD.i)(DD.ceilingBytes)} MiB; grows upFront ${JD(DD.grows.upFront,DD.grownBytes.upFront)} ahead ${JD(DD.grows.ahead,DD.grownBytes.ahead)} inFrame ${JD(DD.grows.onDemandInFrame,DD.grownBytes.onDemandInFrame)} other ${JD(DD.grows.onDemand,DD.grownBytes.onDemand)}; refused reserves ${DD.reservesRefused} allocations ${DD.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);