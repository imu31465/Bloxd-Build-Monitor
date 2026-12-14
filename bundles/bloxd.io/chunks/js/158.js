export const id = 158;
export const ids = [158];
export const modules = {
  9091: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      g: () => Tp,
      h: () => zp
    });
    var Zp = gp(1190);
    class Tp extends Error {
      constructor(pp) {
        super("The game server didn't answer in time"), this.leg = pp, this.name = "SeatRequestTimedOut"
      }
    }
    const zp = new class {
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
        for (const pp of this.waiting) pp()
      }
      remove() {
        this.count--
      }
      whenSlow(pp) {
        return this.count > 0 || pp.aborted ? Promise.resolve(!pp.aborted) : new Promise((op => {
          const gp = () => {
            this.waiting.delete(gp), op(!pp.aborted)
          };
          this.waiting.add(gp), pp.addEventListener("abort", gp, {
            once: !0
          })
        }))
      }
    };
    class Op {
      constructor(pp) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Zp.b(45e3, pp), this.slow = new Zp.b(8e3, (() => {
          this.countedSlow = !0, zp.add()
        }))
      }
      restart() {
        zp.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), zp.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), zp.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, zp.remove())
      }
    }
  },
  40561: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      f: () => Tp,
      j: () => zp
    });
    const Zp = 1024,
      Tp = 1024 * Zp;

    function zp(pp) {
      return (pp / Tp).toFixed(1)
    }
  },
  40835: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      f: () => ap,
      g: () => Dp,
      h: () => Op,
      j: () => Bp,
      m: () => Ip
    });
    var Zp = gp(937);
    const Tp = 32 * gp(40561).f,
      zp = 6144,
      Op = 4608,
      Dp = 512,
      ap = function() {
        const pp = bp(Zp.e.maxChunkHorizAddDistance + 1, Zp.e.maxChunkVertAddDistance + 1);
        let op = pp;
        for (; lp(op) < pp;) op++;
        return op
      }();

    function Bp(pp) {
      return Math.floor(Tp * pp / zp)
    }

    function Ip(pp) {
      const op = lp(pp);
      let gp = Zp.e.maxChunkHorizAddDistance,
        Tp = Zp.e.maxChunkVertAddDistance;
      if (bp(gp + 1, Tp + 1) <= op) return null;
      for (; bp(gp + 1, Tp + 1) > op && (gp > 0 || Tp > 0);) gp > Tp ? gp-- : Tp--;
      return {
        horizontal: gp,
        vertical: Tp
      }
    }

    function lp(pp) {
      return pp - Math.floor(pp / 6)
    }

    function bp(pp, op) {
      const gp = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && op >= 2 && pp >= 2.5,
        Zp = Math.max(pp, op);
      let Tp = 0;
      for (let zp = -Zp; zp <= Zp; zp++)
        for (let Op = -Zp; Op <= Zp; Op++)
          for (let Dp = -Zp; Dp <= Zp; Dp++) jp(pp, op, zp, gp && 1 === Math.abs(Op) ? 0 : Op, Dp) && Tp++;
      return Tp
    }

    function jp(pp, op, gp, Zp, Tp) {
      const zp = gp * gp + Tp * Tp;
      return pp === op ? zp + Zp * Zp <= pp * pp : pp > op ? Math.abs(Zp) <= op && zp + Zp * Zp <= pp * pp : zp <= pp * pp && zp + Zp * Zp <= op * op
    }
  },
  40843: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ap,
      k: () => vp,
      n: () => rp,
      r: () => Rp,
      w: () => bp
    });
    var Zp = gp(40561),
      Tp = gp(40835);
    const zp = 64 * Zp.c,
      Op = 40 * Zp.f,
      Dp = 36 * Zp.f,
      ap = 20 * Zp.f,
      Bp = 2 * Zp.f,
      Ip = 5 * Zp.f;

    function lp(pp) {
      return "footprint" !== pp && "gcPressure" !== pp
    }

    function bp(pp) {
      return lp(pp) ? "wasm memory was refused" : "gcPressure" === pp ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const jp = 2 * Zp.f,
      qp = 4 * Zp.f,
      Cp = 35 * Zp.f + jp + qp,
      ip = 6.5 * Zp.f,
      Up = 132.5 * Zp.c;

    function rp(pp) {
      const op = ip + (0, Tp.j)(pp) + pp * Up;
      return Math.ceil((2 * Cp + op) / zp) * zp
    }
    rp(Tp.e), Zp.f, Zp.f, Zp.f;
    const dp = {
        targetBytes: Op,
        leastBytes: ap
      },
      Vp = {
        targetBytes: Dp,
        leastBytes: ap
      };

    function vp(pp) {
      return pp >= Tp.e ? dp : Vp
    }
    const Sp = 2 * zp;

    function Rp(pp, op, gp) {
      return pp + op + Sp > gp
    }
    const Fp = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? pp => {
        requestIdleCallback(pp)
      } : null
    };
    class Ap {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fp;
        this.memory = pp, this.readPeakStoredChunks = op, this.onError = gp, this.clock = Zp, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(pp, op, gp) {
        this.shedding = {
          shed: pp,
          bl: op,
          readDistanceInUse: gp
        }
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(pp) {
        this.footprint = pp
      }
      setGcPressure(pp) {
        this.gcPressure = {
          highEpisode: pp,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(pp) {
        this.ceilingBytes = pp, this.call((() => {
          this.memory.setCeiling(pp)
        }), void 0)
      }
      ceilingMayRefuse(pp, op) {
        var gp;
        return Rp(this.memory.memoryBytes(), pp, null !== (gp = this.ceilingBytes) && void 0 !== gp ? gp : op)
      }
      reserveAtJoin(pp) {
        let {
          targetBytes: op,
          leastBytes: gp
        } = pp;
        const Zp = this.memory.memoryBytes(),
          Tp = Zp + gp,
          zp = Math.max(op + (this.ballastOn() ? Ip : 0), Tp),
          Op = this.call((() => this.memory.reserveUpFront(zp) ? "target" : zp > Tp && this.memory.reserveUpFront(Tp) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Op) {
          const pp = "least" === Op ? `took ${Tp} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${zp} bytes was refused at ${Zp} bytes; ${pp}`)
        }
        return this.joinReserveTaken = Op, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Op && this.shedFor("joinReserve"), "none" !== Op
      }
      afterFrame() {
        if (this.stopped) return;
        const pp = this.clock.now(),
          op = null !== this.stepsHeldUntil && pp >= this.stepsHeldUntil;
        if (op && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && pp >= this.ballastCheckAt && (this.takeBallast(pp), this.stopped)) return;
        const gp = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Zp = op && "now" === gp ? "none" : gp,
          {
            requestIdle: Tp
          } = this.clock;
        "now" === Zp || null !== this.pendingSince && pp - this.pendingSince >= 500 ? this.step() : "idle" === Zp && null === this.pendingSince && (null === Tp ? this.step() : (this.pendingSince = pp, Tp((() => {
          null !== this.pendingSince && this.step()
        })))), pp - this.statsAt >= 1e3 && (this.statsAt = pp, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(pp))
      }
      refreshStats() {
        this.call((() => {
          var pp, op;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (op = this.shedding.readDistanceInUse()) && void 0 !== op ? op : this.distanceInUse);
          null === (pp = this.footprint) || void 0 === pp || pp.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(pp, op) {
        this.noteWorker(`Mesh${pp}`, op)
      }
      meshWorkerGone(pp) {
        this.workerGone(`Mesh${pp}`)
      }
      noteWorldgen(pp) {
        this.noteWorker("Worldgen", pp)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(pp, op) {
        const gp = this.workers.get(pp);
        null !== gp && void 0 !== gp && gp.gone && (this.replacedRefusals.reserves += gp.stats.reservesRefused, this.replacedRefusals.allocations += gp.stats.allocationsRefused), this.workers.set(pp, {
          stats: op,
          gone: !1
        })
      }
      workerGone(pp) {
        const op = this.workers.get(pp);
        op && (op.gone = !0)
      }
      details() {
        var pp, op;
        const gp = this.memory.memoryBytes(),
          Tp = {
            wasmMemoryNow: `${(0,Zp.j)(gp)} MiB`,
            wasmMemoryMiB: String(Math.floor(gp / Zp.f))
          };
        null !== this.joinReserveTaken && (Tp.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Tp.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const zp = this.main;
        if (zp) {
          Tp.wasmMemoryMain = yp(zp);
          const pp = Math.max(0, zp.peakLiveBytes - this.ballastPeakBytes),
            op = 0 === this.peakStoredChunks ? "-" : (pp / this.peakStoredChunks / Zp.c).toFixed(1);
          Tp.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${op} KiB`
        }
        for (const [Zp, {
            stats: Dp,
            gone: ap
          }] of this.workers) Tp[`wasmMemory${Zp}`] = yp(Dp) + (ap ? " (gone)" : "");
        const Op = null !== (pp = null === (op = this.footprint) || void 0 === op ? void 0 : op.describe()) && void 0 !== pp ? pp : null;
        return null !== Op && (Tp.wasmMemoryFootprint = Op), Tp
      }
      pageKillSnapshot() {
        var pp, op, gp, Tp, zp;
        let Op = (null !== (pp = null === (op = this.main) || void 0 === op ? void 0 : op.reservesRefused) && void 0 !== pp ? pp : 0) + this.replacedRefusals.reserves,
          Dp = (null !== (gp = null === (Tp = this.main) || void 0 === Tp ? void 0 : Tp.allocationsRefused) && void 0 !== gp ? gp : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Zp
          }
          of this.workers.values()) Op += Zp.reservesRefused, Dp += Zp.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Zp.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Zp.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Op,
          refusedAllocations: Dp,
          sheds: this.sheds,
          ...null === (zp = this.footprint) || void 0 === zp ? void 0 : zp.snapshot()
        }
      }
      workersMemoryBytes() {
        let pp = 0;
        for (const {
            stats: op,
            gone: gp
          }
          of this.workers.values()) pp += gp ? 0 : op.memoryBytes;
        return pp
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(pp) {
        const op = this.gcPressure;
        if (null === op) return;
        if (null !== op.nextAt || "undefined" !== typeof document && document.hidden || (op.nextAt = pp + 6e4), null === op.nextAt || pp < op.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const gp = op.highEpisode();
        null !== gp && gp !== op.shedEpisode && (op.shedEpisode = gp, op.nextAt = pp + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(Bp)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(pp) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = pp + 1e3;
        const op = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, op)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(pp) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${pp}: frames grow on demand from here`)
      }
      shedFor(pp) {
        const {
          shedding: op
        } = this;
        if (null === op) return;
        this.pendingSince = null;
        const gp = this.call((() => op.shed(pp)), null);
        if (this.stopped) return;
        if (null === gp) return void(lp(pp) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = gp, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Zp = "gcPressure" === pp ? ++this.gcSheds : this.sheds - this.gcSheds;
        op.bl(pp, Zp, this.details())
      }
      call(pp, op) {
        if (this.stopped) return op;
        try {
          return pp()
        } catch (gp) {
          return this.stop(), this.onError(gp), op
        }
      }
    }

    function yp(pp) {
      const op = (pp, op) => `${pp}/${(0,Zp.j)(op)}`;
      return `memory ${(0,Zp.j)(pp.memoryBytes)} live ${(0,Zp.j)(pp.liveBytes)} peak ${(0,Zp.j)(pp.peakLiveBytes)} unused ${(0,Zp.j)(pp.unusedBytes)} ceiling ${(0,Zp.j)(pp.ceilingBytes)} MiB; grows upFront ${op(pp.grows.upFront,pp.grownBytes.upFront)} ahead ${op(pp.grows.ahead,pp.grownBytes.ahead)} inFrame ${op(pp.grows.onDemandInFrame,pp.grownBytes.onDemandInFrame)} other ${op(pp.grows.onDemand,pp.grownBytes.onDemand)}; refused reserves ${pp.reservesRefused} allocations ${pp.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);