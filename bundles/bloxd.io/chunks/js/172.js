export const id = 172;
export const ids = [172];
export const modules = {
  9605: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      d: () => qe,
      e: () => ye
    });
    var Me = Ne(1136);
    class qe extends Error {
      constructor(ee) {
        super("The game server didn't answer in time"), this.leg = ee, this.name = "SeatRequestTimedOut"
      }
    }
    const ye = new class {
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
        for (const ee of this.waiting) ee()
      }
      remove() {
        this.count--
      }
      whenSlow(ee) {
        return this.count > 0 || ee.aborted ? Promise.resolve(!ee.aborted) : new Promise((Pe => {
          const Ne = () => {
            this.waiting.delete(Ne), Pe(!ee.aborted)
          };
          this.waiting.add(Ne), ee.addEventListener("abort", Ne, {
            once: !0
          })
        }))
      }
    };
    class Ye {
      constructor(ee) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Me.d(45e3, ee), this.slow = new Me.d(8e3, (() => {
          this.countedSlow = !0, ye.add()
        }))
      }
      restart() {
        ye.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), ye.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), ye.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, ye.remove())
      }
    }
  },
  41098: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => qe,
      f: () => ye
    });
    const Me = 1024,
      qe = 1024 * Me;

    function ye(ee) {
      return (ee / qe).toFixed(1)
    }
  },
  41382: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => le,
      l: () => te,
      m: () => Ye,
      q: () => se,
      t: () => Qe
    });
    var Me = Ne(923);
    const qe = 32 * Ne(41098).d,
      ye = 6144,
      Ye = 4608,
      te = 512,
      le = function() {
        const ee = Re(Me.d.maxChunkHorizAddDistance + 1, Me.d.maxChunkVertAddDistance + 1);
        let Pe = ee;
        for (; xe(Pe) < ee;) Pe++;
        return Pe
      }();

    function se(ee) {
      return Math.floor(qe * ee / ye)
    }

    function Qe(ee) {
      const Pe = xe(ee);
      let Ne = Me.d.maxChunkHorizAddDistance,
        qe = Me.d.maxChunkVertAddDistance;
      if (Re(Ne + 1, qe + 1) <= Pe) return null;
      for (; Re(Ne + 1, qe + 1) > Pe && (Ne > 0 || qe > 0);) Ne > qe ? Ne-- : qe--;
      return {
        horizontal: Ne,
        vertical: qe
      }
    }

    function xe(ee) {
      return ee - Math.floor(ee / 6)
    }

    function Re(ee, Pe) {
      const Ne = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Pe >= 2 && ee >= 2.5,
        Me = Math.max(ee, Pe);
      let qe = 0;
      for (let ye = -Me; ye <= Me; ye++)
        for (let Ye = -Me; Ye <= Me; Ye++)
          for (let te = -Me; te <= Me; te++) Le(ee, Pe, ye, Ne && 1 === Math.abs(Ye) ? 0 : Ye, te) && qe++;
      return qe
    }

    function Le(ee, Pe, Ne, Me, qe) {
      const ye = Ne * Ne + qe * qe;
      return ee === Pe ? ye + Me * Me <= ee * ee : ee > Pe ? Math.abs(Me) <= Pe && ye + Me * Me <= ee * ee : ye <= ee * ee && ye + Me * Me <= Pe * Pe
    }
  },
  41396: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ze,
      k: () => Se,
      m: () => de,
      q: () => je,
      v: () => Le
    });
    var Me = Ne(41098),
      qe = Ne(41382);
    const ye = 64 * Me.b,
      Ye = 40 * Me.d,
      te = 36 * Me.d,
      le = 20 * Me.d,
      se = 2 * Me.d,
      Qe = 5 * Me.d,
      xe = 3 * Me.d;

    function Re(ee) {
      return "footprint" !== ee && "gcPressure" !== ee
    }

    function Le(ee) {
      return Re(ee) ? "wasm memory was refused" : "gcPressure" === ee ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const me = 2 * Me.d,
      he = 4 * Me.d,
      ue = 35 * Me.d + me + he,
      He = 6.5 * Me.d,
      Xe = 132.5 * Me.b;

    function de(ee) {
      const Pe = He + (0, qe.q)(ee) + ee * Xe;
      return Math.ceil((2 * ue + Pe) / ye) * ye
    }
    de(qe.e), Me.d, Me.d, Me.d;
    const Ve = {
        targetBytes: Ye,
        leastBytes: le
      },
      Fe = {
        targetBytes: te,
        leastBytes: le
      };

    function Se(ee) {
      return ee >= qe.e ? Ve : Fe
    }
    const Ze = 2 * ye;

    function je(ee, Pe, Ne) {
      return ee + Pe + Ze > Ne
    }
    const Ke = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ee => {
        requestIdleCallback(ee)
      } : null
    };
    class ze {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ke;
        this.memory = ee, this.readPeakStoredChunks = Pe, this.onError = Ne, this.clock = Me, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ee, Pe, Ne) {
        this.shedding = {
          shed: ee,
          Tx: Pe,
          readDistanceInUse: Ne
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
      setFootprint(ee) {
        this.footprint = ee
      }
      setGcPressure(ee) {
        this.gcPressure = {
          highEpisode: ee,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ee) {
        this.ceilingBytes = ee, this.call((() => {
          this.memory.setCeiling(ee)
        }), void 0)
      }
      ceilingMayRefuse(ee, Pe) {
        var Ne;
        return je(this.memory.memoryBytes(), ee, null !== (Ne = this.ceilingBytes) && void 0 !== Ne ? Ne : Pe)
      }
      reserveAtJoin(ee) {
        let {
          targetBytes: Pe,
          leastBytes: Ne
        } = ee;
        const Me = this.memory.memoryBytes(),
          qe = Me + Ne,
          ye = Math.max(Pe + (this.ballastOn() ? Qe : 0), qe),
          Ye = this.call((() => this.memory.reserveUpFront(ye) ? "target" : ye > qe && this.memory.reserveUpFront(qe) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Ye) {
          const ee = "least" === Ye ? `took ${qe} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${ye} bytes was refused at ${Me} bytes; ${ee}`)
        }
        return this.joinReserveTaken = Ye, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ye && this.shedFor("joinReserve"), "none" !== Ye
      }
      afterFrame() {
        if (this.stopped) return;
        const ee = this.clock.now(),
          Pe = null !== this.stepsHeldUntil && ee >= this.stepsHeldUntil;
        if (Pe && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ee >= this.ballastCheckAt) {
          const Pe = this.takeBallast(ee);
          if (this.stopped) return;
          if (0 === Pe && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ee), this.stopped)) return
        }
        const Ne = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Me = Pe && "now" === Ne ? "none" : Ne,
          {
            requestIdle: qe
          } = this.clock;
        "now" === Me || null !== this.pendingSince && ee - this.pendingSince >= 500 ? this.step() : "idle" === Me && null === this.pendingSince && (null === qe ? this.step() : (this.pendingSince = ee, qe((() => {
          null !== this.pendingSince && this.step()
        })))), ee - this.statsAt >= 1e3 && (this.statsAt = ee, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ee))
      }
      refreshStats() {
        this.call((() => {
          var ee, Pe;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Pe = this.shedding.readDistanceInUse()) && void 0 !== Pe ? Pe : this.distanceInUse);
          null === (ee = this.footprint) || void 0 === ee || ee.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ee, Pe) {
        this.noteWorker(`Mesh${ee}`, Pe)
      }
      meshWorkerGone(ee) {
        this.workerGone(`Mesh${ee}`)
      }
      noteWorldgen(ee) {
        this.noteWorker("Worldgen", ee)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ee, Pe) {
        const Ne = this.workers.get(ee);
        null !== Ne && void 0 !== Ne && Ne.gone && (this.replacedRefusals.reserves += Ne.stats.reservesRefused, this.replacedRefusals.allocations += Ne.stats.allocationsRefused), this.workers.set(ee, {
          stats: Pe,
          gone: !1
        })
      }
      workerGone(ee) {
        const Pe = this.workers.get(ee);
        Pe && (Pe.gone = !0)
      }
      details() {
        var ee, Pe;
        const Ne = this.memory.memoryBytes(),
          qe = {
            wasmMemoryNow: `${(0,Me.f)(Ne)} MiB`,
            wasmMemoryMiB: String(Math.floor(Ne / Me.d))
          };
        null !== this.joinReserveTaken && (qe.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (qe.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const ye = this.main;
        if (ye) {
          qe.wasmMemoryMain = We(ye);
          const ee = Math.max(0, ye.peakLiveBytes - this.ballastPeakBytes),
            Pe = 0 === this.peakStoredChunks ? "-" : (ee / this.peakStoredChunks / Me.b).toFixed(1);
          qe.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Pe} KiB`
        }
        for (const [Me, {
            stats: te,
            gone: le
          }] of this.workers) qe[`wasmMemory${Me}`] = We(te) + (le ? " (gone)" : "");
        const Ye = null !== (ee = null === (Pe = this.footprint) || void 0 === Pe ? void 0 : Pe.describe()) && void 0 !== ee ? ee : null;
        return null !== Ye && (qe.wasmMemoryFootprint = Ye), qe
      }
      pageKillSnapshot() {
        var ee, Pe, Ne, qe, ye;
        let Ye = (null !== (ee = null === (Pe = this.main) || void 0 === Pe ? void 0 : Pe.reservesRefused) && void 0 !== ee ? ee : 0) + this.replacedRefusals.reserves,
          te = (null !== (Ne = null === (qe = this.main) || void 0 === qe ? void 0 : qe.allocationsRefused) && void 0 !== Ne ? Ne : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Me
          }
          of this.workers.values()) Ye += Me.reservesRefused, te += Me.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Me.f)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Me.f)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Ye,
          refusedAllocations: te,
          sheds: this.sheds,
          ...null === (ye = this.footprint) || void 0 === ye ? void 0 : ye.snapshot()
        }
      }
      workersMemoryBytes() {
        let ee = 0;
        for (const {
            stats: Pe,
            gone: Ne
          }
          of this.workers.values()) ee += Ne ? 0 : Pe.memoryBytes;
        return ee
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ee) {
        const Pe = this.gcPressure;
        if (null === Pe) return;
        if (null !== Pe.nextAt || "undefined" !== typeof document && document.hidden || (Pe.nextAt = ee + 6e4), null === Pe.nextAt || ee < Pe.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Ne = Pe.highEpisode();
        null !== Ne && Ne !== Pe.shedEpisode && (Pe.shedEpisode = Ne, Pe.nextAt = ee + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(se, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(ee, Pe) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ee)), Pe)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ee) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = ee + 1e3;
        const Pe = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Pe), Pe
      }
      stepForBallast(ee) {
        const Pe = this.reserveStep(xe, !1);
        this.stopped || (Pe ? 0 !== this.takeBallast(ee) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ee) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ee}: frames grow on demand from here`)
      }
      shedFor(ee) {
        const {
          shedding: Pe
        } = this;
        if (null === Pe) return;
        this.pendingSince = null;
        const Ne = this.call((() => Pe.shed(ee)), null);
        if (this.stopped) return;
        if (null === Ne) return void(Re(ee) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Ne, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Me = "gcPressure" === ee ? ++this.gcSheds : this.sheds - this.gcSheds;
        Pe.Tx(ee, Me, this.details())
      }
      call(ee, Pe) {
        if (this.stopped) return Pe;
        try {
          return ee()
        } catch (Ne) {
          return this.stop(), this.onError(Ne), Pe
        }
      }
    }

    function We(ee) {
      const Pe = (ee, Pe) => `${ee}/${(0,Me.f)(Pe)}`;
      return `memory ${(0,Me.f)(ee.memoryBytes)} live ${(0,Me.f)(ee.liveBytes)} peak ${(0,Me.f)(ee.peakLiveBytes)} unused ${(0,Me.f)(ee.unusedBytes)} ceiling ${(0,Me.f)(ee.ceilingBytes)} MiB; grows upFront ${Pe(ee.grows.upFront,ee.grownBytes.upFront)} ahead ${Pe(ee.grows.ahead,ee.grownBytes.ahead)} inFrame ${Pe(ee.grows.onDemandInFrame,ee.grownBytes.onDemandInFrame)} other ${Pe(ee.grows.onDemand,ee.grownBytes.onDemand)}; refused reserves ${ee.reservesRefused} allocations ${ee.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);