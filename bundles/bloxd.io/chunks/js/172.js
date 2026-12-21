export const id = 172;
export const ids = [172];
export const modules = {
  9562: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      e: () => Yk,
      g: () => Qk
    });
    var rk = jk(1163);
    class Yk extends Error {
      constructor(kk) {
        super("The game server didn't answer in time"), this.leg = kk, this.name = "SeatRequestTimedOut"
      }
    }
    const Qk = new class {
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
        return this.count > 0 || kk.aborted ? Promise.resolve(!kk.aborted) : new Promise((Rk => {
          const jk = () => {
            this.waiting.delete(jk), Rk(!kk.aborted)
          };
          this.waiting.add(jk), kk.addEventListener("abort", jk, {
            once: !0
          })
        }))
      }
    };
    class wk {
      constructor(kk) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new rk.d(45e3, kk), this.slow = new rk.d(8e3, (() => {
          this.countedSlow = !0, Qk.add()
        }))
      }
      restart() {
        Qk.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Qk.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Qk.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Qk.remove())
      }
    }
  },
  41349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => Yk,
      f: () => Qk
    });
    const rk = 1024,
      Yk = 1024 * rk;

    function Qk(kk) {
      return (kk / Yk).toFixed(1)
    }
  },
  41625: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      i: () => ck,
      k: () => Tk,
      o: () => wk,
      s: () => yk,
      t: () => Uk
    });
    var rk = jk(933);
    const Yk = 32 * jk(41349).d,
      Qk = 6144,
      wk = 4608,
      Tk = 512,
      ck = function() {
        const kk = Ck(rk.e.maxChunkHorizAddDistance + 1, rk.e.maxChunkVertAddDistance + 1);
        let Rk = kk;
        for (; Ak(Rk) < kk;) Rk++;
        return Rk
      }();

    function yk(kk) {
      return Math.floor(Yk * kk / Qk)
    }

    function Uk(kk) {
      const Rk = Ak(kk);
      let jk = rk.e.maxChunkHorizAddDistance,
        Yk = rk.e.maxChunkVertAddDistance;
      if (Ck(jk + 1, Yk + 1) <= Rk) return null;
      for (; Ck(jk + 1, Yk + 1) > Rk && (jk > 0 || Yk > 0);) jk > Yk ? jk-- : Yk--;
      return {
        horizontal: jk,
        vertical: Yk
      }
    }

    function Ak(kk) {
      return kk - Math.floor(kk / 6)
    }

    function Ck(kk, Rk) {
      const jk = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Rk >= 2 && kk >= 2.5,
        rk = Math.max(kk, Rk);
      let Yk = 0;
      for (let Qk = -rk; Qk <= rk; Qk++)
        for (let wk = -rk; wk <= rk; wk++)
          for (let Tk = -rk; Tk <= rk; Tk++) Ek(kk, Rk, Qk, jk && 1 === Math.abs(wk) ? 0 : wk, Tk) && Yk++;
      return Yk
    }

    function Ek(kk, Rk, jk, rk, Yk) {
      const Qk = jk * jk + Yk * Yk;
      return kk === Rk ? Qk + rk * rk <= kk * kk : kk > Rk ? Math.abs(rk) <= Rk && Qk + rk * rk <= kk * kk : Qk <= kk * kk && Qk + rk * rk <= Rk * Rk
    }
  },
  41631: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ak,
      i: () => Sk,
      l: () => Ik,
      m: () => nk,
      p: () => Ek
    });
    var rk = jk(41349),
      Yk = jk(41625);
    const Qk = 64 * rk.b,
      wk = 40 * rk.d,
      Tk = 36 * rk.d,
      ck = 20 * rk.d,
      yk = 2 * rk.d,
      Uk = 5 * rk.d,
      Ak = 3 * rk.d;

    function Ck(kk) {
      return "footprint" !== kk && "gcPressure" !== kk
    }

    function Ek(kk) {
      return Ck(kk) ? "wasm memory was refused" : "gcPressure" === kk ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Gk = 2 * rk.d,
      Lk = 4 * rk.d,
      Dk = 35 * rk.d + Gk + Lk,
      bk = 6.5 * rk.d,
      Bk = 132.5 * rk.b;

    function Ik(kk) {
      const Rk = bk + (0, Yk.s)(kk) + kk * Bk;
      return Math.ceil((2 * Dk + Rk) / Qk) * Qk
    }
    Ik(Yk.e), rk.d, rk.d, rk.d;
    const dk = {
        targetBytes: wk,
        leastBytes: ck
      },
      lk = {
        targetBytes: Tk,
        leastBytes: ck
      };

    function Sk(kk) {
      return kk >= Yk.e ? dk : lk
    }
    const qk = 2 * Qk;

    function nk(kk, Rk, jk) {
      return kk + Rk + qk > jk
    }
    const Kk = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? kk => {
        requestIdleCallback(kk)
      } : null
    };
    class ak {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk;
        this.memory = kk, this.readPeakStoredChunks = Rk, this.onError = jk, this.clock = rk, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(kk, Rk, jk) {
        this.shedding = {
          shed: kk,
          lA: Rk,
          readDistanceInUse: jk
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
      ceilingMayRefuse(kk, Rk) {
        var jk;
        return nk(this.memory.memoryBytes(), kk, null !== (jk = this.ceilingBytes) && void 0 !== jk ? jk : Rk)
      }
      reserveAtJoin(kk) {
        let {
          targetBytes: Rk,
          leastBytes: jk
        } = kk;
        const rk = this.memory.memoryBytes(),
          Yk = rk + jk,
          Qk = Math.max(Rk + (this.ballastOn() ? Uk : 0), Yk),
          wk = this.call((() => this.memory.reserveUpFront(Qk) ? "target" : Qk > Yk && this.memory.reserveUpFront(Yk) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== wk) {
          const kk = "least" === wk ? `took ${Yk} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Qk} bytes was refused at ${rk} bytes; ${kk}`)
        }
        return this.joinReserveTaken = wk, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== wk && this.shedFor("joinReserve"), "none" !== wk
      }
      afterFrame() {
        if (this.stopped) return;
        const kk = this.clock.now(),
          Rk = null !== this.stepsHeldUntil && kk >= this.stepsHeldUntil;
        if (Rk && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && kk >= this.ballastCheckAt) {
          const Rk = this.takeBallast(kk);
          if (this.stopped) return;
          if (0 === Rk && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(kk), this.stopped)) return
        }
        const jk = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          rk = Rk && "now" === jk ? "none" : jk,
          {
            requestIdle: Yk
          } = this.clock;
        "now" === rk || null !== this.pendingSince && kk - this.pendingSince >= 500 ? this.step() : "idle" === rk && null === this.pendingSince && (null === Yk ? this.step() : (this.pendingSince = kk, Yk((() => {
          null !== this.pendingSince && this.step()
        })))), kk - this.statsAt >= 1e3 && (this.statsAt = kk, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(kk))
      }
      refreshStats() {
        this.call((() => {
          var kk, Rk;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Rk = this.shedding.readDistanceInUse()) && void 0 !== Rk ? Rk : this.distanceInUse);
          null === (kk = this.footprint) || void 0 === kk || kk.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(kk, Rk) {
        this.noteWorker(`Mesh${kk}`, Rk)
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
      noteWorker(kk, Rk) {
        const jk = this.workers.get(kk);
        null !== jk && void 0 !== jk && jk.gone && (this.replacedRefusals.reserves += jk.stats.reservesRefused, this.replacedRefusals.allocations += jk.stats.allocationsRefused), this.workers.set(kk, {
          stats: Rk,
          gone: !1
        })
      }
      workerGone(kk) {
        const Rk = this.workers.get(kk);
        Rk && (Rk.gone = !0)
      }
      details() {
        var kk, Rk;
        const jk = this.memory.memoryBytes(),
          Yk = {
            wasmMemoryNow: `${(0,rk.f)(jk)} MiB`,
            wasmMemoryMiB: String(Math.floor(jk / rk.d))
          };
        null !== this.joinReserveTaken && (Yk.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Yk.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Qk = this.main;
        if (Qk) {
          Yk.wasmMemoryMain = pk(Qk);
          const kk = Math.max(0, Qk.peakLiveBytes - this.ballastPeakBytes),
            Rk = 0 === this.peakStoredChunks ? "-" : (kk / this.peakStoredChunks / rk.b).toFixed(1);
          Yk.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Rk} KiB`
        }
        for (const [rk, {
            stats: Tk,
            gone: ck
          }] of this.workers) Yk[`wasmMemory${rk}`] = pk(Tk) + (ck ? " (gone)" : "");
        const wk = null !== (kk = null === (Rk = this.footprint) || void 0 === Rk ? void 0 : Rk.describe()) && void 0 !== kk ? kk : null;
        return null !== wk && (Yk.wasmMemoryFootprint = wk), Yk
      }
      pageKillSnapshot() {
        var kk, Rk, jk, Yk, Qk;
        let wk = (null !== (kk = null === (Rk = this.main) || void 0 === Rk ? void 0 : Rk.reservesRefused) && void 0 !== kk ? kk : 0) + this.replacedRefusals.reserves,
          Tk = (null !== (jk = null === (Yk = this.main) || void 0 === Yk ? void 0 : Yk.allocationsRefused) && void 0 !== jk ? jk : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: rk
          }
          of this.workers.values()) wk += rk.reservesRefused, Tk += rk.allocationsRefused;
        return {
          wasmMainMiB: Number((0, rk.f)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, rk.f)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: wk,
          refusedAllocations: Tk,
          sheds: this.sheds,
          ...null === (Qk = this.footprint) || void 0 === Qk ? void 0 : Qk.snapshot()
        }
      }
      workersMemoryBytes() {
        let kk = 0;
        for (const {
            stats: Rk,
            gone: jk
          }
          of this.workers.values()) kk += jk ? 0 : Rk.memoryBytes;
        return kk
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(kk) {
        const Rk = this.gcPressure;
        if (null === Rk) return;
        if (null !== Rk.nextAt || "undefined" !== typeof document && document.hidden || (Rk.nextAt = kk + 6e4), null === Rk.nextAt || kk < Rk.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const jk = Rk.highEpisode();
        null !== jk && jk !== Rk.shedEpisode && (Rk.shedEpisode = jk, Rk.nextAt = kk + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(yk, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(kk, Rk) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(kk)), Rk)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(kk) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = kk + 1e3;
        const Rk = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Rk), Rk
      }
      stepForBallast(kk) {
        const Rk = this.reserveStep(Ak, !1);
        this.stopped || (Rk ? 0 !== this.takeBallast(kk) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(kk) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${kk}: frames grow on demand from here`)
      }
      shedFor(kk) {
        const {
          shedding: Rk
        } = this;
        if (null === Rk) return;
        this.pendingSince = null;
        const jk = this.call((() => Rk.shed(kk)), null);
        if (this.stopped) return;
        if (null === jk) return void(Ck(kk) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = jk, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const rk = "gcPressure" === kk ? ++this.gcSheds : this.sheds - this.gcSheds;
        Rk.lA(kk, rk, this.details())
      }
      call(kk, Rk) {
        if (this.stopped) return Rk;
        try {
          return kk()
        } catch (jk) {
          return this.stop(), this.onError(jk), Rk
        }
      }
    }

    function pk(kk) {
      const Rk = (kk, Rk) => `${kk}/${(0,rk.f)(Rk)}`;
      return `memory ${(0,rk.f)(kk.memoryBytes)} live ${(0,rk.f)(kk.liveBytes)} peak ${(0,rk.f)(kk.peakLiveBytes)} unused ${(0,rk.f)(kk.unusedBytes)} ceiling ${(0,rk.f)(kk.ceilingBytes)} MiB; grows upFront ${Rk(kk.grows.upFront,kk.grownBytes.upFront)} ahead ${Rk(kk.grows.ahead,kk.grownBytes.ahead)} inFrame ${Rk(kk.grows.onDemandInFrame,kk.grownBytes.onDemandInFrame)} other ${Rk(kk.grows.onDemand,kk.grownBytes.onDemand)}; refused reserves ${kk.reservesRefused} allocations ${kk.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);