export const id = 157;
export const ids = [157];
export const modules = {
  8851: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      f: () => yT,
      h: () => rT
    });
    var dT = NT(1118);
    class yT extends Error {
      constructor(TT) {
        super("The game server didn't answer in time"), this.leg = TT, this.name = "SeatRequestTimedOut"
      }
    }
    const rT = new class {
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
        for (const TT of this.waiting) TT()
      }
      remove() {
        this.count--
      }
      whenSlow(TT) {
        return this.count > 0 || TT.aborted ? Promise.resolve(!TT.aborted) : new Promise((wT => {
          const NT = () => {
            this.waiting.delete(NT), wT(!TT.aborted)
          };
          this.waiting.add(NT), TT.addEventListener("abort", NT, {
            once: !0
          })
        }))
      }
    };
    class xT {
      constructor(TT) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new dT.e(45e3, TT), this.slow = new dT.e(8e3, (() => {
          this.countedSlow = !0, rT.add()
        }))
      }
      restart() {
        rT.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), rT.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), rT.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, rT.remove())
      }
    }
  },
  39539: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT,
      h: () => yT,
      i: () => rT
    });
    const dT = 1024,
      yT = 1024 * dT;

    function rT(TT) {
      return (TT / yT).toFixed(1)
    }
  },
  39801: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => GT,
      i: () => YT,
      m: () => xT,
      n: () => oT,
      p: () => VT
    });
    var dT = NT(884);
    const yT = 32 * NT(39539).h,
      rT = 6144,
      xT = 4608,
      YT = 512,
      GT = function() {
        const TT = mT(dT.e.maxChunkHorizAddDistance + 1, dT.e.maxChunkVertAddDistance + 1);
        let wT = TT;
        for (; hT(wT) < TT;) wT++;
        return wT
      }();

    function oT(TT) {
      return Math.floor(yT * TT / rT)
    }

    function VT(TT) {
      const wT = hT(TT);
      let NT = dT.e.maxChunkHorizAddDistance,
        yT = dT.e.maxChunkVertAddDistance;
      if (mT(NT + 1, yT + 1) <= wT) return null;
      for (; mT(NT + 1, yT + 1) > wT && (NT > 0 || yT > 0);) NT > yT ? NT-- : yT--;
      return {
        horizontal: NT,
        vertical: yT
      }
    }

    function hT(TT) {
      return TT - Math.floor(TT / 6)
    }

    function mT(TT, wT) {
      const NT = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && wT >= 2 && TT >= 2.5,
        dT = Math.max(TT, wT);
      let yT = 0;
      for (let rT = -dT; rT <= dT; rT++)
        for (let xT = -dT; xT <= dT; xT++)
          for (let YT = -dT; YT <= dT; YT++) WT(TT, wT, rT, NT && 1 === Math.abs(xT) ? 0 : xT, YT) && yT++;
      return yT
    }

    function WT(TT, wT, NT, dT, yT) {
      const rT = NT * NT + yT * yT;
      return TT === wT ? rT + dT * dT <= TT * TT : TT > wT ? Math.abs(dT) <= wT && rT + dT * dT <= TT * TT : rT <= TT * TT && rT + dT * dT <= wT * wT
    }
  },
  39811: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => UT,
      k: () => uT,
      n: () => AT,
      q: () => kT,
      t: () => mT
    });
    var dT = NT(39539),
      yT = NT(39801);
    const rT = 64 * dT.d,
      xT = 40 * dT.h,
      YT = 36 * dT.h,
      GT = 20 * dT.h,
      oT = 2 * dT.h,
      VT = 5 * dT.h;

    function hT(TT) {
      return "footprint" !== TT && "gcPressure" !== TT
    }

    function mT(TT) {
      return hT(TT) ? "wasm memory was refused" : "gcPressure" === TT ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const WT = 2 * dT.h,
      BT = 4 * dT.h,
      FT = 35 * dT.h + WT + BT,
      RT = 6.5 * dT.h,
      ST = 132.5 * dT.d;

    function AT(TT) {
      const wT = RT + (0, yT.n)(TT) + TT * ST;
      return Math.ceil((2 * FT + wT) / rT) * rT
    }
    AT(yT.e), dT.h, dT.h, dT.h;
    const DT = {
        targetBytes: xT,
        leastBytes: GT
      },
      MT = {
        targetBytes: YT,
        leastBytes: GT
      };

    function uT(TT) {
      return TT >= yT.e ? DT : MT
    }
    const fT = 2 * rT;

    function kT(TT, wT, NT) {
      return TT + wT + fT > NT
    }
    const XT = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? TT => {
        requestIdleCallback(TT)
      } : null
    };
    class UT {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XT;
        this.memory = TT, this.readPeakStoredChunks = wT, this.onError = NT, this.clock = dT, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(TT, wT, NT) {
        this.shedding = {
          shed: TT,
          Kh: wT,
          readDistanceInUse: NT
        }
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(TT) {
        this.footprint = TT
      }
      setGcPressure(TT) {
        this.gcPressure = {
          highEpisode: TT,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(TT) {
        this.ceilingBytes = TT, this.call((() => {
          this.memory.setCeiling(TT)
        }), void 0)
      }
      ceilingMayRefuse(TT, wT) {
        var NT;
        return kT(this.memory.memoryBytes(), TT, null !== (NT = this.ceilingBytes) && void 0 !== NT ? NT : wT)
      }
      reserveAtJoin(TT) {
        let {
          targetBytes: wT,
          leastBytes: NT
        } = TT;
        const dT = this.memory.memoryBytes(),
          yT = dT + NT,
          rT = Math.max(wT + (this.ballastOn() ? VT : 0), yT),
          xT = this.call((() => this.memory.reserveUpFront(rT) ? "target" : rT > yT && this.memory.reserveUpFront(yT) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== xT) {
          const TT = "least" === xT ? `took ${yT} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${rT} bytes was refused at ${dT} bytes; ${TT}`)
        }
        return this.joinReserveTaken = xT, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== xT && this.shedFor("joinReserve"), "none" !== xT
      }
      afterFrame() {
        if (this.stopped) return;
        const TT = this.clock.now(),
          wT = null !== this.stepsHeldUntil && TT >= this.stepsHeldUntil;
        if (wT && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && TT >= this.ballastCheckAt && (this.takeBallast(TT), this.stopped)) return;
        const NT = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          dT = wT && "now" === NT ? "none" : NT,
          {
            requestIdle: yT
          } = this.clock;
        "now" === dT || null !== this.pendingSince && TT - this.pendingSince >= 500 ? this.step() : "idle" === dT && null === this.pendingSince && (null === yT ? this.step() : (this.pendingSince = TT, yT((() => {
          null !== this.pendingSince && this.step()
        })))), TT - this.statsAt >= 1e3 && (this.statsAt = TT, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(TT))
      }
      refreshStats() {
        this.call((() => {
          var TT, wT;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (wT = this.shedding.readDistanceInUse()) && void 0 !== wT ? wT : this.distanceInUse);
          null === (TT = this.footprint) || void 0 === TT || TT.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(TT, wT) {
        this.noteWorker(`Mesh${TT}`, wT)
      }
      meshWorkerGone(TT) {
        this.workerGone(`Mesh${TT}`)
      }
      noteWorldgen(TT) {
        this.noteWorker("Worldgen", TT)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(TT, wT) {
        const NT = this.workers.get(TT);
        null !== NT && void 0 !== NT && NT.gone && (this.replacedRefusals.reserves += NT.stats.reservesRefused, this.replacedRefusals.allocations += NT.stats.allocationsRefused), this.workers.set(TT, {
          stats: wT,
          gone: !1
        })
      }
      workerGone(TT) {
        const wT = this.workers.get(TT);
        wT && (wT.gone = !0)
      }
      details() {
        var TT, wT;
        const NT = this.memory.memoryBytes(),
          yT = {
            wasmMemoryNow: `${(0,dT.i)(NT)} MiB`,
            wasmMemoryMiB: String(Math.floor(NT / dT.h))
          };
        null !== this.joinReserveTaken && (yT.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (yT.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const rT = this.main;
        if (rT) {
          yT.wasmMemoryMain = lT(rT);
          const TT = Math.max(0, rT.peakLiveBytes - this.ballastPeakBytes),
            wT = 0 === this.peakStoredChunks ? "-" : (TT / this.peakStoredChunks / dT.d).toFixed(1);
          yT.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${wT} KiB`
        }
        for (const [dT, {
            stats: YT,
            gone: GT
          }] of this.workers) yT[`wasmMemory${dT}`] = lT(YT) + (GT ? " (gone)" : "");
        const xT = null !== (TT = null === (wT = this.footprint) || void 0 === wT ? void 0 : wT.describe()) && void 0 !== TT ? TT : null;
        return null !== xT && (yT.wasmMemoryFootprint = xT), yT
      }
      pageKillSnapshot() {
        var TT, wT, NT, yT, rT;
        let xT = (null !== (TT = null === (wT = this.main) || void 0 === wT ? void 0 : wT.reservesRefused) && void 0 !== TT ? TT : 0) + this.replacedRefusals.reserves,
          YT = (null !== (NT = null === (yT = this.main) || void 0 === yT ? void 0 : yT.allocationsRefused) && void 0 !== NT ? NT : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: dT
          }
          of this.workers.values()) xT += dT.reservesRefused, YT += dT.allocationsRefused;
        return {
          wasmMainMiB: Number((0, dT.i)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, dT.i)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: xT,
          refusedAllocations: YT,
          sheds: this.sheds,
          ...null === (rT = this.footprint) || void 0 === rT ? void 0 : rT.snapshot()
        }
      }
      workersMemoryBytes() {
        let TT = 0;
        for (const {
            stats: wT,
            gone: NT
          }
          of this.workers.values()) TT += NT ? 0 : wT.memoryBytes;
        return TT
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(TT) {
        const wT = this.gcPressure;
        if (null === wT) return;
        if (null !== wT.nextAt || "undefined" !== typeof document && document.hidden || (wT.nextAt = TT + 6e4), null === wT.nextAt || TT < wT.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const NT = wT.highEpisode();
        null !== NT && NT !== wT.shedEpisode && (wT.shedEpisode = NT, wT.nextAt = TT + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(oT)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(TT) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = TT + 1e3;
        const wT = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, wT)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(TT) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${TT}: frames grow on demand from here`)
      }
      shedFor(TT) {
        const {
          shedding: wT
        } = this;
        if (null === wT) return;
        this.pendingSince = null;
        const NT = this.call((() => wT.shed(TT)), null);
        if (this.stopped) return;
        if (null === NT) return void(hT(TT) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = NT, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const dT = "gcPressure" === TT ? ++this.gcSheds : this.sheds - this.gcSheds;
        wT.Kh(TT, dT, this.details())
      }
      call(TT, wT) {
        if (this.stopped) return wT;
        try {
          return TT()
        } catch (NT) {
          return this.stop(), this.onError(NT), wT
        }
      }
    }

    function lT(TT) {
      const wT = (TT, wT) => `${TT}/${(0,dT.i)(wT)}`;
      return `memory ${(0,dT.i)(TT.memoryBytes)} live ${(0,dT.i)(TT.liveBytes)} peak ${(0,dT.i)(TT.peakLiveBytes)} unused ${(0,dT.i)(TT.unusedBytes)} ceiling ${(0,dT.i)(TT.ceilingBytes)} MiB; grows upFront ${wT(TT.grows.upFront,TT.grownBytes.upFront)} ahead ${wT(TT.grows.ahead,TT.grownBytes.ahead)} inFrame ${wT(TT.grows.onDemandInFrame,TT.grownBytes.onDemandInFrame)} other ${wT(TT.grows.onDemand,TT.grownBytes.onDemand)}; refused reserves ${TT.reservesRefused} allocations ${TT.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);