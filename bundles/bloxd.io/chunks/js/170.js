export const id = 170;
export const ids = [170];
export const modules = {
  9423: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => Dw,
      k: () => uw
    });
    var Fw = Uw(1161);
    class Dw extends Error {
      constructor(ww) {
        super("The game server didn't answer in time"), this.leg = ww, this.name = "SeatRequestTimedOut"
      }
    }
    const uw = new class {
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
        for (const ww of this.waiting) ww()
      }
      remove() {
        this.count--
      }
      whenSlow(ww) {
        return this.count > 0 || ww.aborted ? Promise.resolve(!ww.aborted) : new Promise((Pw => {
          const Uw = () => {
            this.waiting.delete(Uw), Pw(!ww.aborted)
          };
          this.waiting.add(Uw), ww.addEventListener("abort", Uw, {
            once: !0
          })
        }))
      }
    };
    class jw {
      constructor(ww) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Fw.e(45e3, ww), this.slow = new Fw.e(8e3, (() => {
          this.countedSlow = !0, uw.add()
        }))
      }
      restart() {
        uw.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), uw.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), uw.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, uw.remove())
      }
    }
  },
  41112: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Dw,
      g: () => uw
    });
    const Fw = 1024,
      Dw = 1024 * Fw;

    function uw(ww) {
      return (ww / Dw).toFixed(1)
    }
  },
  41367: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      c: () => ow,
      e: () => pw,
      f: () => jw,
      g: () => Lw,
      i: () => Kw
    });
    var Fw = Uw(958);
    const Dw = 32 * Uw(41112).f,
      uw = 6144,
      jw = 4608,
      pw = 512,
      ow = function() {
        const ww = ew(Fw.h.maxChunkHorizAddDistance + 1, Fw.h.maxChunkVertAddDistance + 1);
        let Pw = ww;
        for (; tw(Pw) < ww;) Pw++;
        return Pw
      }();

    function Lw(ww) {
      return Math.floor(Dw * ww / uw)
    }

    function Kw(ww) {
      const Pw = tw(ww);
      let Uw = Fw.h.maxChunkHorizAddDistance,
        Dw = Fw.h.maxChunkVertAddDistance;
      if (ew(Uw + 1, Dw + 1) <= Pw) return null;
      for (; ew(Uw + 1, Dw + 1) > Pw && (Uw > 0 || Dw > 0);) Uw > Dw ? Uw-- : Dw--;
      return {
        horizontal: Uw,
        vertical: Dw
      }
    }

    function tw(ww) {
      return ww - Math.floor(ww / 6)
    }

    function ew(ww, Pw) {
      const Uw = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Pw >= 2 && ww >= 2.5,
        Fw = Math.max(ww, Pw);
      let Dw = 0;
      for (let uw = -Fw; uw <= Fw; uw++)
        for (let jw = -Fw; jw <= Fw; jw++)
          for (let pw = -Fw; pw <= Fw; pw++) Qw(ww, Pw, uw, Uw && 1 === Math.abs(jw) ? 0 : jw, pw) && Dw++;
      return Dw
    }

    function Qw(ww, Pw, Uw, Fw, Dw) {
      const uw = Uw * Uw + Dw * Dw;
      return ww === Pw ? uw + Fw * Fw <= ww * ww : ww > Pw ? Math.abs(Fw) <= Pw && uw + Fw * Fw <= ww * ww : uw <= ww * ww && uw + Fw * Fw <= Pw * Pw
    }
  },
  41380: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => qw,
      g: () => Aw,
      k: () => nw,
      o: () => dw,
      v: () => Qw
    });
    var Fw = Uw(41112),
      Dw = Uw(41367);
    const uw = 64 * Fw.e,
      jw = 40 * Fw.f,
      pw = 36 * Fw.f,
      ow = 20 * Fw.f,
      Lw = 2 * Fw.f,
      Kw = 5 * Fw.f,
      tw = 3 * Fw.f;

    function ew(ww) {
      return "footprint" !== ww && "gcPressure" !== ww
    }

    function Qw(ww) {
      return ew(ww) ? "wasm memory was refused" : "gcPressure" === ww ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const hw = 2 * Fw.f,
      Ew = 4 * Fw.f,
      Zw = 35 * Fw.f + hw + Ew,
      gw = 6.5 * Fw.f,
      Ww = 132.5 * Fw.e;

    function nw(ww) {
      const Pw = gw + (0, Dw.g)(ww) + ww * Ww;
      return Math.ceil((2 * Zw + Pw) / uw) * uw
    }
    nw(Dw.b), Fw.f, Fw.f, Fw.f;
    const sw = {
        targetBytes: jw,
        leastBytes: ow
      },
      aw = {
        targetBytes: pw,
        leastBytes: ow
      };

    function Aw(ww) {
      return ww >= Dw.b ? sw : aw
    }
    const lw = 2 * uw;

    function dw(ww, Pw, Uw) {
      return ww + Pw + lw > Uw
    }
    const Hw = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ww => {
        requestIdleCallback(ww)
      } : null
    };
    class qw {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hw;
        this.memory = ww, this.readPeakStoredChunks = Pw, this.onError = Uw, this.clock = Fw, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ww, Pw, Uw) {
        this.shedding = {
          shed: ww,
          Wt: Pw,
          readDistanceInUse: Uw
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
      setFootprint(ww) {
        this.footprint = ww
      }
      setGcPressure(ww) {
        this.gcPressure = {
          highEpisode: ww,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ww) {
        this.ceilingBytes = ww, this.call((() => {
          this.memory.setCeiling(ww)
        }), void 0)
      }
      ceilingMayRefuse(ww, Pw) {
        var Uw;
        return dw(this.memory.memoryBytes(), ww, null !== (Uw = this.ceilingBytes) && void 0 !== Uw ? Uw : Pw)
      }
      reserveAtJoin(ww) {
        let {
          targetBytes: Pw,
          leastBytes: Uw
        } = ww;
        const Fw = this.memory.memoryBytes(),
          Dw = Fw + Uw,
          uw = Math.max(Pw + (this.ballastOn() ? Kw : 0), Dw),
          jw = this.call((() => this.memory.reserveUpFront(uw) ? "target" : uw > Dw && this.memory.reserveUpFront(Dw) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== jw) {
          const ww = "least" === jw ? `took ${Dw} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${uw} bytes was refused at ${Fw} bytes; ${ww}`)
        }
        return this.joinReserveTaken = jw, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== jw && this.shedFor("joinReserve"), "none" !== jw
      }
      afterFrame() {
        if (this.stopped) return;
        const ww = this.clock.now(),
          Pw = null !== this.stepsHeldUntil && ww >= this.stepsHeldUntil;
        if (Pw && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ww >= this.ballastCheckAt) {
          const Pw = this.takeBallast(ww);
          if (this.stopped) return;
          if (0 === Pw && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ww), this.stopped)) return
        }
        const Uw = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Fw = Pw && "now" === Uw ? "none" : Uw,
          {
            requestIdle: Dw
          } = this.clock;
        "now" === Fw || null !== this.pendingSince && ww - this.pendingSince >= 500 ? this.step() : "idle" === Fw && null === this.pendingSince && (null === Dw ? this.step() : (this.pendingSince = ww, Dw((() => {
          null !== this.pendingSince && this.step()
        })))), ww - this.statsAt >= 1e3 && (this.statsAt = ww, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ww))
      }
      refreshStats() {
        this.call((() => {
          var ww, Pw;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Pw = this.shedding.readDistanceInUse()) && void 0 !== Pw ? Pw : this.distanceInUse);
          null === (ww = this.footprint) || void 0 === ww || ww.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ww, Pw) {
        this.noteWorker(`Mesh${ww}`, Pw)
      }
      meshWorkerGone(ww) {
        this.workerGone(`Mesh${ww}`)
      }
      noteWorldgen(ww) {
        this.noteWorker("Worldgen", ww)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ww, Pw) {
        const Uw = this.workers.get(ww);
        null !== Uw && void 0 !== Uw && Uw.gone && (this.replacedRefusals.reserves += Uw.stats.reservesRefused, this.replacedRefusals.allocations += Uw.stats.allocationsRefused), this.workers.set(ww, {
          stats: Pw,
          gone: !1
        })
      }
      workerGone(ww) {
        const Pw = this.workers.get(ww);
        Pw && (Pw.gone = !0)
      }
      details() {
        var ww, Pw;
        const Uw = this.memory.memoryBytes(),
          Dw = {
            wasmMemoryNow: `${(0,Fw.g)(Uw)} MiB`,
            wasmMemoryMiB: String(Math.floor(Uw / Fw.f))
          };
        null !== this.joinReserveTaken && (Dw.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Dw.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const uw = this.main;
        if (uw) {
          Dw.wasmMemoryMain = Mw(uw);
          const ww = Math.max(0, uw.peakLiveBytes - this.ballastPeakBytes),
            Pw = 0 === this.peakStoredChunks ? "-" : (ww / this.peakStoredChunks / Fw.e).toFixed(1);
          Dw.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Pw} KiB`
        }
        for (const [Fw, {
            stats: pw,
            gone: ow
          }] of this.workers) Dw[`wasmMemory${Fw}`] = Mw(pw) + (ow ? " (gone)" : "");
        const jw = null !== (ww = null === (Pw = this.footprint) || void 0 === Pw ? void 0 : Pw.describe()) && void 0 !== ww ? ww : null;
        return null !== jw && (Dw.wasmMemoryFootprint = jw), Dw
      }
      pageKillSnapshot() {
        var ww, Pw, Uw, Dw, uw;
        let jw = (null !== (ww = null === (Pw = this.main) || void 0 === Pw ? void 0 : Pw.reservesRefused) && void 0 !== ww ? ww : 0) + this.replacedRefusals.reserves,
          pw = (null !== (Uw = null === (Dw = this.main) || void 0 === Dw ? void 0 : Dw.allocationsRefused) && void 0 !== Uw ? Uw : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Fw
          }
          of this.workers.values()) jw += Fw.reservesRefused, pw += Fw.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Fw.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Fw.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: jw,
          refusedAllocations: pw,
          sheds: this.sheds,
          ...null === (uw = this.footprint) || void 0 === uw ? void 0 : uw.snapshot()
        }
      }
      workersMemoryBytes() {
        let ww = 0;
        for (const {
            stats: Pw,
            gone: Uw
          }
          of this.workers.values()) ww += Uw ? 0 : Pw.memoryBytes;
        return ww
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ww) {
        const Pw = this.gcPressure;
        if (null === Pw) return;
        if (null !== Pw.nextAt || "undefined" !== typeof document && document.hidden || (Pw.nextAt = ww + 6e4), null === Pw.nextAt || ww < Pw.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Uw = Pw.highEpisode();
        null !== Uw && Uw !== Pw.shedEpisode && (Pw.shedEpisode = Uw, Pw.nextAt = ww + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Lw, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(ww, Pw) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ww)), Pw)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ww) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = ww + 1e3;
        const Pw = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Pw), Pw
      }
      stepForBallast(ww) {
        const Pw = this.reserveStep(tw, !1);
        this.stopped || (Pw ? 0 !== this.takeBallast(ww) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ww) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ww}: frames grow on demand from here`)
      }
      shedFor(ww) {
        const {
          shedding: Pw
        } = this;
        if (null === Pw) return;
        this.pendingSince = null;
        const Uw = this.call((() => Pw.shed(ww)), null);
        if (this.stopped) return;
        if (null === Uw) return void(ew(ww) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Uw, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Fw = "gcPressure" === ww ? ++this.gcSheds : this.sheds - this.gcSheds;
        Pw.Wt(ww, Fw, this.details())
      }
      call(ww, Pw) {
        if (this.stopped) return Pw;
        try {
          return ww()
        } catch (Uw) {
          return this.stop(), this.onError(Uw), Pw
        }
      }
    }

    function Mw(ww) {
      const Pw = (ww, Pw) => `${ww}/${(0,Fw.g)(Pw)}`;
      return `memory ${(0,Fw.g)(ww.memoryBytes)} live ${(0,Fw.g)(ww.liveBytes)} peak ${(0,Fw.g)(ww.peakLiveBytes)} unused ${(0,Fw.g)(ww.unusedBytes)} ceiling ${(0,Fw.g)(ww.ceilingBytes)} MiB; grows upFront ${Pw(ww.grows.upFront,ww.grownBytes.upFront)} ahead ${Pw(ww.grows.ahead,ww.grownBytes.ahead)} inFrame ${Pw(ww.grows.onDemandInFrame,ww.grownBytes.onDemandInFrame)} other ${Pw(ww.grows.onDemand,ww.grownBytes.onDemand)}; refused reserves ${ww.reservesRefused} allocations ${ww.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);