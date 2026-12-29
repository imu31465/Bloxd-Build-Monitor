export const id = 172;
export const ids = [172];
export const modules = {
  10385: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      e: () => Sk,
      h: () => Tk
    });
    var Xk = Ck(1152);
    class Sk extends Error {
      constructor(kk) {
        super("The game server didn't answer in time"), this.leg = kk, this.name = "SeatRequestTimedOut"
      }
    }
    const Tk = new class {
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
        for (const kk of this.waiting) kk()
      }
      remove() {
        this.count--
      }
      whenSlow(kk) {
        return this.count > 0 || kk.aborted ? Promise.resolve(!kk.aborted) : new Promise((ek => {
          const Ck = () => {
            this.waiting.delete(Ck), ek(!kk.aborted)
          };
          this.waiting.add(Ck), kk.addEventListener("abort", Ck, {
            once: !0
          })
        }))
      }
    };
    class wk {
      constructor(kk) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Xk.b(45e3, kk), this.slow = new Xk.b(8e3, (() => {
          this.countedSlow = !0, Tk.add()
        }))
      }
      restart() {
        Tk.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Tk.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Tk.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Tk.remove())
      }
    }
  },
  42493: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      h: () => Gk,
      j: () => ik,
      n: () => wk,
      q: () => Vk,
      u: () => Yk
    });
    var Xk = Ck(900);
    const Sk = 32 * Ck(42255).g,
      Tk = 6144,
      wk = 4608,
      ik = 512,
      Gk = function() {
        const kk = uk(Xk.k.maxChunkHorizAddDistance + 1, Xk.k.maxChunkVertAddDistance + 1);
        let ek = kk;
        for (; dk(ek) < kk;) ek++;
        return ek
      }();

    function Vk(kk) {
      return Math.floor(Sk * kk / Tk)
    }

    function Yk(kk) {
      const ek = dk(kk);
      let Ck = Xk.k.maxChunkHorizAddDistance,
        Sk = Xk.k.maxChunkVertAddDistance;
      if (uk(Ck + 1, Sk + 1) <= ek) return null;
      for (; uk(Ck + 1, Sk + 1) > ek && (Ck > 0 || Sk > 0);) Ck > Sk ? Ck-- : Sk--;
      return {
        horizontal: Ck,
        vertical: Sk
      }
    }

    function dk(kk) {
      return kk - Math.floor(kk / 6)
    }

    function uk(kk, ek) {
      const Ck = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ek >= 2 && kk >= 2.5,
        Xk = Math.max(kk, ek);
      let Sk = 0;
      for (let Tk = -Xk; Tk <= Xk; Tk++)
        for (let wk = -Xk; wk <= Xk; wk++)
          for (let ik = -Xk; ik <= Xk; ik++) Kk(kk, ek, Tk, Ck && 1 === Math.abs(wk) ? 0 : wk, ik) && Sk++;
      return Sk
    }

    function Kk(kk, ek, Ck, Xk, Sk) {
      const Tk = Ck * Ck + Sk * Sk;
      return kk === ek ? Tk + Xk * Xk <= kk * kk : kk > ek ? Math.abs(Xk) <= ek && Tk + Xk * Xk <= kk * kk : Tk <= kk * kk && Tk + Xk * Xk <= ek * ek
    }
  },
  42508: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => fk,
      h: () => Rk,
      j: () => Ak,
      n: () => pk,
      s: () => Kk
    });
    var Xk = Ck(42255),
      Sk = Ck(42493);
    const Tk = 64 * Xk.d,
      wk = 40 * Xk.g,
      ik = 36 * Xk.g,
      Gk = 20 * Xk.g,
      Vk = 2 * Xk.g,
      Yk = 5 * Xk.g,
      dk = 3 * Xk.g;

    function uk(kk) {
      return "footprint" !== kk && "gcPressure" !== kk
    }

    function Kk(kk) {
      return uk(kk) ? "wasm memory was refused" : "gcPressure" === kk ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Qk = 2 * Xk.g,
      Jk = 4 * Xk.g,
      Pk = 35 * Xk.g + Qk + Jk,
      xk = 6.5 * Xk.g,
      ck = 132.5 * Xk.d;

    function Ak(kk) {
      const ek = xk + (0, Sk.q)(kk) + kk * ck;
      return Math.ceil((2 * Pk + ek) / Tk) * Tk
    }
    Ak(Sk.d), Xk.g, Xk.g, Xk.g, Xk.g, Xk.g;
    const yk = {
        targetBytes: wk,
        leastBytes: Gk
      },
      Uk = {
        targetBytes: ik,
        leastBytes: Gk
      };

    function Rk(kk) {
      return kk >= Sk.d ? yk : Uk
    }
    const lk = 2 * Tk;

    function pk(kk, ek, Ck) {
      return kk + ek + lk > Ck
    }
    const nk = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? kk => {
        requestIdleCallback(kk)
      } : null
    };
    class fk {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nk;
        this.memory = kk, this.readPeakStoredChunks = ek, this.onError = Ck, this.clock = Xk, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(kk, ek, Ck) {
        this.shedding = {
          shed: kk,
          report: ek,
          readDistanceInUse: Ck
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
      setFootprint(kk) {
        this.footprint = kk
      }
      setGcPressure(kk) {
        this.gcPressure = {
          highEpisode: kk,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(kk) {
        this.ceilingBytes = kk, this.call((() => {
          this.memory.setCeiling(kk)
        }), void 0)
      }
      ceilingMayRefuse(kk, ek) {
        var Ck;
        return pk(this.memory.memoryBytes(), kk, null !== (Ck = this.ceilingBytes) && void 0 !== Ck ? Ck : ek)
      }
      reserveAtJoin(kk) {
        let {
          targetBytes: ek,
          leastBytes: Ck
        } = kk;
        const Xk = this.memory.memoryBytes(),
          Sk = Xk + Ck,
          Tk = Math.max(ek + (this.ballastOn() ? Yk : 0), Sk),
          wk = this.call((() => this.memory.reserveUpFront(Tk) ? "target" : Tk > Sk && this.memory.reserveUpFront(Sk) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== wk) {
          const kk = "least" === wk ? `took ${Sk} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Tk} bytes was refused at ${Xk} bytes; ${kk}`)
        }
        return this.joinReserveTaken = wk, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== wk && this.shedFor("joinReserve"), "none" !== wk
      }
      afterFrame() {
        if (this.stopped) return;
        const kk = this.clock.now(),
          ek = null !== this.stepsHeldUntil && kk >= this.stepsHeldUntil;
        if (ek && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && kk >= this.ballastCheckAt) {
          const ek = this.takeBallast(kk);
          if (this.stopped) return;
          if (0 === ek && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(kk), this.stopped)) return
        }
        const Ck = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Xk = ek && "now" === Ck ? "none" : Ck,
          {
            requestIdle: Sk
          } = this.clock;
        "now" === Xk || null !== this.pendingSince && kk - this.pendingSince >= 500 ? this.step() : "idle" === Xk && null === this.pendingSince && (null === Sk ? this.step() : (this.pendingSince = kk, Sk((() => {
          null !== this.pendingSince && this.step()
        })))), kk - this.statsAt >= 1e3 && (this.statsAt = kk, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(kk))
      }
      refreshStats() {
        this.call((() => {
          var kk, ek;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (ek = this.shedding.readDistanceInUse()) && void 0 !== ek ? ek : this.distanceInUse);
          null === (kk = this.footprint) || void 0 === kk || kk.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(kk, ek) {
        this.noteWorker(`Mesh${kk}`, ek)
      }
      meshWorkerGone(kk) {
        this.workerGone(`Mesh${kk}`)
      }
      noteWorldgen(kk) {
        this.noteWorker("Worldgen", kk)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(kk, ek) {
        const Ck = this.workers.get(kk);
        null !== Ck && void 0 !== Ck && Ck.gone && (this.replacedRefusals.reserves += Ck.stats.reservesRefused, this.replacedRefusals.allocations += Ck.stats.allocationsRefused), this.workers.set(kk, {
          stats: ek,
          gone: !1
        })
      }
      workerGone(kk) {
        const ek = this.workers.get(kk);
        ek && (ek.gone = !0)
      }
      details() {
        var kk, ek;
        const Ck = this.memory.memoryBytes(),
          Sk = {
            wasmMemoryNow: `${(0,Xk.j)(Ck)} MiB`,
            wasmMemoryMiB: String(Math.floor(Ck / Xk.g))
          };
        null !== this.joinReserveTaken && (Sk.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Sk.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Tk = this.main;
        if (Tk) {
          Sk.wasmMemoryMain = Zk(Tk);
          const kk = Math.max(0, Tk.peakLiveBytes - this.ballastPeakBytes),
            ek = 0 === this.peakStoredChunks ? "-" : (kk / this.peakStoredChunks / Xk.d).toFixed(1);
          Sk.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${ek} KiB`
        }
        for (const [Xk, {
            stats: ik,
            gone: Gk
          }] of this.workers) Sk[`wasmMemory${Xk}`] = Zk(ik) + (Gk ? " (gone)" : "");
        const wk = null !== (kk = null === (ek = this.footprint) || void 0 === ek ? void 0 : ek.describe()) && void 0 !== kk ? kk : null;
        return null !== wk && (Sk.wasmMemoryFootprint = wk), Sk
      }
      pageKillSnapshot() {
        var kk, ek, Ck, Sk, Tk;
        let wk = (null !== (kk = null === (ek = this.main) || void 0 === ek ? void 0 : ek.reservesRefused) && void 0 !== kk ? kk : 0) + this.replacedRefusals.reserves,
          ik = (null !== (Ck = null === (Sk = this.main) || void 0 === Sk ? void 0 : Sk.allocationsRefused) && void 0 !== Ck ? Ck : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Xk
          }
          of this.workers.values()) wk += Xk.reservesRefused, ik += Xk.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Xk.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Xk.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: wk,
          refusedAllocations: ik,
          sheds: this.sheds,
          ...null === (Tk = this.footprint) || void 0 === Tk ? void 0 : Tk.snapshot()
        }
      }
      workersMemoryBytes() {
        let kk = 0;
        for (const {
            stats: ek,
            gone: Ck
          }
          of this.workers.values()) kk += Ck ? 0 : ek.memoryBytes;
        return kk
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(kk) {
        const ek = this.gcPressure;
        if (null === ek) return;
        if (null !== ek.nextAt || "undefined" !== typeof document && document.hidden || (ek.nextAt = kk + 6e4), null === ek.nextAt || kk < ek.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Ck = ek.highEpisode();
        null !== Ck && Ck !== ek.shedEpisode && (ek.shedEpisode = Ck, ek.nextAt = kk + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Vk, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(kk, ek) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(kk)), ek)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(kk) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = kk + 1e3;
        const ek = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, ek), ek
      }
      stepForBallast(kk) {
        const ek = this.reserveStep(dk, !1);
        this.stopped || (ek ? 0 !== this.takeBallast(kk) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(kk) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${kk}: frames grow on demand from here`)
      }
      shedFor(kk) {
        const {
          shedding: ek
        } = this;
        if (null === ek) return;
        this.pendingSince = null;
        const Ck = this.call((() => ek.shed(kk)), null);
        if (this.stopped) return;
        if (null === Ck) return void(uk(kk) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Ck, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Xk = "gcPressure" === kk ? ++this.gcSheds : this.sheds - this.gcSheds;
        ek.report(kk, Xk, this.details())
      }
      call(kk, ek) {
        if (this.stopped) return ek;
        try {
          return kk()
        } catch (Ck) {
          return this.stop(), this.onError(Ck), ek
        }
      }
    }

    function Zk(kk) {
      const ek = (kk, ek) => `${kk}/${(0,Xk.j)(ek)}`;
      return `memory ${(0,Xk.j)(kk.memoryBytes)} live ${(0,Xk.j)(kk.liveBytes)} peak ${(0,Xk.j)(kk.peakLiveBytes)} unused ${(0,Xk.j)(kk.unusedBytes)} ceiling ${(0,Xk.j)(kk.ceilingBytes)} MiB; grows upFront ${ek(kk.grows.upFront,kk.grownBytes.upFront)} ahead ${ek(kk.grows.ahead,kk.grownBytes.ahead)} inFrame ${ek(kk.grows.onDemandInFrame,kk.grownBytes.onDemandInFrame)} other ${ek(kk.grows.onDemand,kk.grownBytes.onDemand)}; refused reserves ${kk.reservesRefused} allocations ${kk.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);