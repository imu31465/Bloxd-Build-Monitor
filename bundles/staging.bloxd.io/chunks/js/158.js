export const id = 158;
export const ids = [158];
export const modules = {
  9267: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      d: () => HY,
      e: () => vY
    });
    var lY = bY(1180);
    class HY extends Error {
      constructor(YY) {
        super("The game server didn't answer in time"), this.leg = YY, this.name = "SeatRequestTimedOut"
      }
    }
    const vY = new class {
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
        for (const YY of this.waiting) YY()
      }
      remove() {
        this.count--
      }
      whenSlow(YY) {
        return this.count > 0 || YY.aborted ? Promise.resolve(!YY.aborted) : new Promise((QY => {
          const bY = () => {
            this.waiting.delete(bY), QY(!YY.aborted)
          };
          this.waiting.add(bY), YY.addEventListener("abort", bY, {
            once: !0
          })
        }))
      }
    };
    class qY {
      constructor(YY) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new lY.d(45e3, YY), this.slow = new lY.d(8e3, (() => {
          this.countedSlow = !0, vY.add()
        }))
      }
      restart() {
        vY.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), vY.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), vY.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, vY.remove())
      }
    }
  },
  40804: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      e: () => HY,
      f: () => vY
    });
    const lY = 1024,
      HY = 1024 * lY;

    function vY(YY) {
      return (YY / HY).toFixed(1)
    }
  },
  41043: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      g: () => VY,
      k: () => BY,
      m: () => qY,
      n: () => yY,
      o: () => pY
    });
    var lY = bY(912);
    const HY = 32 * bY(40804).e,
      vY = 6144,
      qY = 4608,
      BY = 512,
      VY = function() {
        const YY = fY(lY.f.maxChunkHorizAddDistance + 1, lY.f.maxChunkVertAddDistance + 1);
        let QY = YY;
        for (; ZY(QY) < YY;) QY++;
        return QY
      }();

    function yY(YY) {
      return Math.floor(HY * YY / vY)
    }

    function pY(YY) {
      const QY = ZY(YY);
      let bY = lY.f.maxChunkHorizAddDistance,
        HY = lY.f.maxChunkVertAddDistance;
      if (fY(bY + 1, HY + 1) <= QY) return null;
      for (; fY(bY + 1, HY + 1) > QY && (bY > 0 || HY > 0);) bY > HY ? bY-- : HY--;
      return {
        horizontal: bY,
        vertical: HY
      }
    }

    function ZY(YY) {
      return YY - Math.floor(YY / 6)
    }

    function fY(YY, QY) {
      const bY = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && QY >= 2 && YY >= 2.5,
        lY = Math.max(YY, QY);
      let HY = 0;
      for (let vY = -lY; vY <= lY; vY++)
        for (let qY = -lY; qY <= lY; qY++)
          for (let BY = -lY; BY <= lY; BY++) CY(YY, QY, vY, bY && 1 === Math.abs(qY) ? 0 : qY, BY) && HY++;
      return HY
    }

    function CY(YY, QY, bY, lY, HY) {
      const vY = bY * bY + HY * HY;
      return YY === QY ? vY + lY * lY <= YY * YY : YY > QY ? Math.abs(lY) <= QY && vY + lY * lY <= YY * YY : vY <= YY * YY && vY + lY * lY <= QY * QY
    }
  },
  41053: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => rY,
      g: () => AY,
      h: () => eY,
      k: () => mY,
      p: () => fY
    });
    var lY = bY(40804),
      HY = bY(41043);
    const vY = 64 * lY.c,
      qY = 40 * lY.e,
      BY = 36 * lY.e,
      VY = 20 * lY.e,
      yY = 2 * lY.e,
      pY = 5 * lY.e;

    function ZY(YY) {
      return "footprint" !== YY && "gcPressure" !== YY
    }

    function fY(YY) {
      return ZY(YY) ? "wasm memory was refused" : "gcPressure" === YY ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const CY = 2 * lY.e,
      oY = 4 * lY.e,
      FY = 35 * lY.e + CY + oY,
      xY = 6.5 * lY.e,
      KY = 132.5 * lY.c;

    function eY(YY) {
      const QY = xY + (0, HY.n)(YY) + YY * KY;
      return Math.ceil((2 * FY + QY) / vY) * vY
    }
    eY(HY.c), lY.e, lY.e, lY.e;
    const DY = {
        targetBytes: qY,
        leastBytes: VY
      },
      GY = {
        targetBytes: BY,
        leastBytes: VY
      };

    function AY(YY) {
      return YY >= HY.c ? DY : GY
    }
    const LY = 2 * vY;

    function mY(YY, QY, bY) {
      return YY + QY + LY > bY
    }
    const PY = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? YY => {
        requestIdleCallback(YY)
      } : null
    };
    class rY {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PY;
        this.memory = YY, this.readPeakStoredChunks = QY, this.onError = bY, this.clock = lY, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(YY, QY, bY) {
        this.shedding = {
          shed: YY,
          HZ: QY,
          readDistanceInUse: bY
        }
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(YY) {
        this.footprint = YY
      }
      setGcPressure(YY) {
        this.gcPressure = {
          highEpisode: YY,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(YY) {
        this.ceilingBytes = YY, this.call((() => {
          this.memory.setCeiling(YY)
        }), void 0)
      }
      ceilingMayRefuse(YY, QY) {
        var bY;
        return mY(this.memory.memoryBytes(), YY, null !== (bY = this.ceilingBytes) && void 0 !== bY ? bY : QY)
      }
      reserveAtJoin(YY) {
        let {
          targetBytes: QY,
          leastBytes: bY
        } = YY;
        const lY = this.memory.memoryBytes(),
          HY = lY + bY,
          vY = Math.max(QY + (this.ballastOn() ? pY : 0), HY),
          qY = this.call((() => this.memory.reserveUpFront(vY) ? "target" : vY > HY && this.memory.reserveUpFront(HY) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== qY) {
          const YY = "least" === qY ? `took ${HY} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${vY} bytes was refused at ${lY} bytes; ${YY}`)
        }
        return this.joinReserveTaken = qY, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== qY && this.shedFor("joinReserve"), "none" !== qY
      }
      afterFrame() {
        if (this.stopped) return;
        const YY = this.clock.now(),
          QY = null !== this.stepsHeldUntil && YY >= this.stepsHeldUntil;
        if (QY && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && YY >= this.ballastCheckAt && (this.takeBallast(YY), this.stopped)) return;
        const bY = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          lY = QY && "now" === bY ? "none" : bY,
          {
            requestIdle: HY
          } = this.clock;
        "now" === lY || null !== this.pendingSince && YY - this.pendingSince >= 500 ? this.step() : "idle" === lY && null === this.pendingSince && (null === HY ? this.step() : (this.pendingSince = YY, HY((() => {
          null !== this.pendingSince && this.step()
        })))), YY - this.statsAt >= 1e3 && (this.statsAt = YY, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(YY))
      }
      refreshStats() {
        this.call((() => {
          var YY, QY;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (QY = this.shedding.readDistanceInUse()) && void 0 !== QY ? QY : this.distanceInUse);
          null === (YY = this.footprint) || void 0 === YY || YY.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(YY, QY) {
        this.noteWorker(`Mesh${YY}`, QY)
      }
      meshWorkerGone(YY) {
        this.workerGone(`Mesh${YY}`)
      }
      noteWorldgen(YY) {
        this.noteWorker("Worldgen", YY)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(YY, QY) {
        const bY = this.workers.get(YY);
        null !== bY && void 0 !== bY && bY.gone && (this.replacedRefusals.reserves += bY.stats.reservesRefused, this.replacedRefusals.allocations += bY.stats.allocationsRefused), this.workers.set(YY, {
          stats: QY,
          gone: !1
        })
      }
      workerGone(YY) {
        const QY = this.workers.get(YY);
        QY && (QY.gone = !0)
      }
      details() {
        var YY, QY;
        const bY = this.memory.memoryBytes(),
          HY = {
            wasmMemoryNow: `${(0,lY.f)(bY)} MiB`,
            wasmMemoryMiB: String(Math.floor(bY / lY.e))
          };
        null !== this.joinReserveTaken && (HY.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (HY.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const vY = this.main;
        if (vY) {
          HY.wasmMemoryMain = jY(vY);
          const YY = Math.max(0, vY.peakLiveBytes - this.ballastPeakBytes),
            QY = 0 === this.peakStoredChunks ? "-" : (YY / this.peakStoredChunks / lY.c).toFixed(1);
          HY.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${QY} KiB`
        }
        for (const [lY, {
            stats: BY,
            gone: VY
          }] of this.workers) HY[`wasmMemory${lY}`] = jY(BY) + (VY ? " (gone)" : "");
        const qY = null !== (YY = null === (QY = this.footprint) || void 0 === QY ? void 0 : QY.describe()) && void 0 !== YY ? YY : null;
        return null !== qY && (HY.wasmMemoryFootprint = qY), HY
      }
      pageKillSnapshot() {
        var YY, QY, bY, HY, vY;
        let qY = (null !== (YY = null === (QY = this.main) || void 0 === QY ? void 0 : QY.reservesRefused) && void 0 !== YY ? YY : 0) + this.replacedRefusals.reserves,
          BY = (null !== (bY = null === (HY = this.main) || void 0 === HY ? void 0 : HY.allocationsRefused) && void 0 !== bY ? bY : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: lY
          }
          of this.workers.values()) qY += lY.reservesRefused, BY += lY.allocationsRefused;
        return {
          wasmMainMiB: Number((0, lY.f)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, lY.f)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: qY,
          refusedAllocations: BY,
          sheds: this.sheds,
          ...null === (vY = this.footprint) || void 0 === vY ? void 0 : vY.snapshot()
        }
      }
      workersMemoryBytes() {
        let YY = 0;
        for (const {
            stats: QY,
            gone: bY
          }
          of this.workers.values()) YY += bY ? 0 : QY.memoryBytes;
        return YY
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(YY) {
        const QY = this.gcPressure;
        if (null === QY) return;
        if (null !== QY.nextAt || "undefined" !== typeof document && document.hidden || (QY.nextAt = YY + 6e4), null === QY.nextAt || YY < QY.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const bY = QY.highEpisode();
        null !== bY && bY !== QY.shedEpisode && (QY.shedEpisode = bY, QY.nextAt = YY + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(yY)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(YY) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = YY + 1e3;
        const QY = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, QY)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(YY) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${YY}: frames grow on demand from here`)
      }
      shedFor(YY) {
        const {
          shedding: QY
        } = this;
        if (null === QY) return;
        this.pendingSince = null;
        const bY = this.call((() => QY.shed(YY)), null);
        if (this.stopped) return;
        if (null === bY) return void(ZY(YY) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = bY, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const lY = "gcPressure" === YY ? ++this.gcSheds : this.sheds - this.gcSheds;
        QY.HZ(YY, lY, this.details())
      }
      call(YY, QY) {
        if (this.stopped) return QY;
        try {
          return YY()
        } catch (bY) {
          return this.stop(), this.onError(bY), QY
        }
      }
    }

    function jY(YY) {
      const QY = (YY, QY) => `${YY}/${(0,lY.f)(QY)}`;
      return `memory ${(0,lY.f)(YY.memoryBytes)} live ${(0,lY.f)(YY.liveBytes)} peak ${(0,lY.f)(YY.peakLiveBytes)} unused ${(0,lY.f)(YY.unusedBytes)} ceiling ${(0,lY.f)(YY.ceilingBytes)} MiB; grows upFront ${QY(YY.grows.upFront,YY.grownBytes.upFront)} ahead ${QY(YY.grows.ahead,YY.grownBytes.ahead)} inFrame ${QY(YY.grows.onDemandInFrame,YY.grownBytes.onDemandInFrame)} other ${QY(YY.grows.onDemand,YY.grownBytes.onDemand)}; refused reserves ${YY.reservesRefused} allocations ${YY.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);