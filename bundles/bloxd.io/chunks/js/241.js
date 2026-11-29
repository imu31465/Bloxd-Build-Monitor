export const id = 241;
export const ids = [241];
export const modules = {
  38010: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => aX,
      k: () => nX
    });
    var fX = CX(1837);
    class aX extends Error {
      constructor(XX) {
        super("The game server didn't answer in time"), this.leg = XX, this.name = "SeatRequestTimedOut"
      }
    }
    const nX = new class {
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
        for (const XX of this.waiting) XX()
      }
      remove() {
        this.count--
      }
      whenSlow(XX) {
        return this.count > 0 || XX.aborted ? Promise.resolve(!XX.aborted) : new Promise((RX => {
          const CX = () => {
            this.waiting.delete(CX), RX(!XX.aborted)
          };
          this.waiting.add(CX), XX.addEventListener("abort", CX, {
            once: !0
          })
        }))
      }
    };
    class AX {
      constructor(XX) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new fX.e(45e3, XX), this.slow = new fX.e(8e3, (() => {
          this.countedSlow = !0, nX.add()
        }))
      }
      restart() {
        nX.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), nX.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), nX.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, nX.remove())
      }
    }
  },
  37558: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      h: () => aX,
      l: () => nX,
      m: () => AX
    });
    const fX = 1024,
      aX = 1024 * fX;

    function nX(XX) {
      return 2 ** Math.floor(Math.log2(Math.max(1, XX / aX)))
    }

    function AX(XX) {
      return (XX / aX).toFixed(1)
    }
  },
  37994: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      h: () => iX,
      k: () => oX,
      n: () => AX,
      r: () => LX,
      v: () => cX,
      x: () => hX
    });
    var fX = CX(210);
    const aX = 32 * CX(37558).h,
      nX = 6144,
      AX = 4608,
      oX = 512,
      iX = function() {
        const XX = hX(fX.d.maxChunkHorizAddDistance + 1, fX.d.maxChunkVertAddDistance + 1);
        let RX = XX;
        for (; dX(RX) < XX;) RX++;
        return RX
      }();

    function LX(XX) {
      return Math.floor(aX * XX / nX)
    }

    function cX(XX) {
      const RX = dX(XX);
      let CX = fX.d.maxChunkHorizAddDistance,
        aX = fX.d.maxChunkVertAddDistance;
      if (hX(CX + 1, aX + 1) <= RX) return null;
      for (; hX(CX + 1, aX + 1) > RX && (CX > 0 || aX > 0);) CX > aX ? CX-- : aX--;
      return {
        horizontal: CX,
        vertical: aX
      }
    }

    function dX(XX) {
      return XX - Math.floor(XX / 6)
    }

    function hX(XX, RX) {
      const CX = Math.max(XX, RX);
      let fX = 0;
      for (let aX = -CX; aX <= CX; aX++)
        for (let nX = -CX; nX <= CX; nX++)
          for (let AX = -CX; AX <= CX; AX++) PX(XX, RX, aX, nX, AX) && fX++;
      return fX
    }

    function PX(XX, RX, CX, fX, aX) {
      const nX = CX * CX + aX * aX;
      return XX === RX ? nX + fX * fX <= XX * XX : XX > RX ? Math.abs(fX) <= RX && nX + fX * fX <= XX * XX : nX <= XX * XX && nX + fX * fX <= RX * RX
    }
  },
  37991: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => WX,
      c: () => YX,
      f: () => lX,
      j: () => qX,
      k: () => FX,
      o: () => KX,
      q: () => mX
    });
    var fX = CX(210),
      aX = CX(104),
      nX = CX(148),
      AX = CX(326),
      oX = CX(5049),
      iX = CX(713),
      LX = CX(740),
      cX = CX(5052),
      dX = CX(5063),
      hX = CX(37994),
      PX = CX(38001);
    const GX = 1048576,
      NX = 1024 * GX,
      eX = 400 * GX,
      bX = 147456,
      QX = .5,
      TX = 2048,
      uX = 1.5 * NX,
      jX = 768 * GX;

    function SX(XX) {
      const {
        os: RX,
        deviceMemory: CX
      } = XX;
      if ("ios" === RX) switch ((0, AX.d)(XX)) {
        case "ipad_m":
          return {
            footprintBytes: zX(hX.d), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: jX, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: uX, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: jX, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof CX && Number.isFinite(CX) && CX > 0 ? {
        footprintBytes: CX * NX * QX,
        basis: `memory-${CX}`,
        namesLimit: !0
      } : "android" === RX ? {
        footprintBytes: jX,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: zX(hX.n),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function zX(XX) {
      return eX + XX * bX
    }

    function WX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MX(),
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX.siteUsed;
      if ("android" !== XX.os || "mobileAndroid" === RX) return !0;
      const {
        footprintBytes: CX,
        basis: fX
      } = SX(XX);
      return "android" === fX || CX > 2 * NX
    }

    function ZX(XX) {
      const RX = Math.min(XX, zX(hX.d));
      return eX + Math.max(0, RX - eX) / 2
    }

    function JX(XX, RX, CX) {
      var aX, nX, AX, oX;
      let iX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        {
          footprintBytes: LX,
          basis: PX,
          namesLimit: GX
        } = SX(XX);
      CX && (LX = ZX(LX), PX += "+killed", GX = !0), null !== RX && zX(RX) < LX && (LX = zX(RX), PX += "+learned", GX = !0), PX += (0, dX.B)(null !== (aX = XX.x32) && void 0 !== aX ? aX : null) + (0, cX.i)(null !== (nX = XX.lowRam) && void 0 !== nX ? nX : null), "fix" === XX.x32 && zX(TX) < LX && (LX = zX(TX), GX = !0), iX && (LX = ZX(LX), PX += "+refused", GX = !0);
      const NX = function(XX) {
          const RX = Math.floor((XX - eX) / bX);
          return Math.min(hX.d, Math.max(hX.k, RX))
        }(LX),
        QX = GX && NX < hX.d ? Math.min(NX, hX.h) : NX,
        uX = (0, hX.v)(QX);
      return {
        footprintBytes: LX,
        shedFootprintBytes: GX ? Math.max(LX, zX(QX)) : null,
        chunkCap: QX,
        maxHorizDistance: null !== (AX = null === uX || void 0 === uX ? void 0 : uX.horizontal) && void 0 !== AX ? AX : fX.d.maxChunkHorizAddDistance,
        maxVertDistance: null !== (oX = null === uX || void 0 === uX ? void 0 : uX.vertical) && void 0 !== oX ? oX : fX.d.maxChunkVertAddDistance,
        basis: PX
      }
    }
    let pX = null,
      BX = null,
      VX = null;

    function MX() {
      var XX, RX;
      return pX ??= {
        os: (0, aX.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, AX.f)()
      }, {
        ...pX,
        x32: null !== (XX = (0, dX.A)()) && void 0 !== XX ? XX : void 0,
        lowRam: null !== (RX = (0, cX.h)()) && void 0 !== RX ? RX : void 0
      }
    }

    function UX() {
      return JX(MX(), (0, oX.e)(), (0, iX.U)("wasm").length > 0, mX())
    }

    function FX() {
      return VX ??= (0, PX.k)(JX(MX(), null, !1, mX()).chunkCap), VX
    }
    const xX = "wasmMemoryRecord",
      yX = {
        halvedAt: null,
        reloadSpent: !1
      };

    function kX() {
      let XX = null;
      try {
        var RX;
        XX = JSON.parse(null !== (RX = (0, LX.k)((0, LX.q)(), xX)) && void 0 !== RX ? RX : "null")
      } catch {
        return yX
      }
      if ("object" !== typeof XX || null === XX) return yX;
      const {
        halvedAt: CX,
        reloadSpent: fX
      } = XX;
      return {
        halvedAt: "number" === typeof CX && Number.isFinite(CX) ? CX : null,
        reloadSpent: !0 === fX
      }
    }

    function mX() {
      return null !== kX().halvedAt
    }

    function vX(XX) {
      const RX = (0, LX.q)(),
        CX = JSON.stringify(XX);
      try {
        null === RX || void 0 === RX || RX.setItem(xX, CX)
      } catch {
        return !1
      }
      return (0, LX.k)(RX, xX) === CX
    }

    function KX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const CX = kX();
      return null === CX.halvedAt ? vX({
        halvedAt: XX,
        reloadSpent: RX
      }) ? (VX = null, BX = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : CX.reloadSpent ? "spent" : vX({
        ...CX,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function qX() {
      return BX ??= UX(), BX
    }

    function lX() {
      var XX;
      return (null !== (XX = BX) && void 0 !== XX ? XX : UX()).basis
    }

    function YX(XX, RX) {
      return XX.setChunkCap(RX.chunkCap)
    }
  },
  38001: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => JX,
      g: () => jX,
      h: () => dX,
      i: () => SX,
      k: () => QX,
      l: () => WX,
      p: () => ZX,
      t: () => hX
    });
    var fX = CX(37558),
      aX = CX(37994);
    const nX = 64 * fX.d,
      AX = 40 * fX.h,
      oX = 36 * fX.h,
      iX = 20 * fX.h,
      LX = 2 * fX.h,
      cX = 5 * fX.h;

    function dX(XX) {
      return "footprint" !== XX && "gcPressure" !== XX
    }

    function hX(XX) {
      return dX(XX) ? "wasm memory was refused" : "gcPressure" === XX ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const PX = 2 * fX.h,
      GX = 4 * fX.h,
      NX = 35 * fX.h + PX + GX,
      eX = 6.5 * fX.h,
      bX = 132.5 * fX.d;

    function QX(XX) {
      const RX = eX + (0, aX.r)(XX) + XX * bX;
      return Math.ceil((2 * NX + RX) / nX) * nX
    }
    QX(aX.d), fX.h, fX.h, fX.h;
    const TX = {
        targetBytes: AX,
        leastBytes: iX
      },
      uX = {
        targetBytes: oX,
        leastBytes: iX
      };

    function jX(XX) {
      return {
        targetBytes: XX,
        leastBytes: 0
      }
    }

    function SX(XX) {
      return XX >= aX.d ? TX : uX
    }
    const zX = 2 * nX;

    function WX(XX, RX, CX) {
      return XX + RX + zX > CX
    }
    const ZX = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? XX => {
        requestIdleCallback(XX)
      } : null
    };
    class JX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZX;
        this.memory = XX, this.readPeakStoredChunks = RX, this.onError = CX, this.clock = fX, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(XX, RX, CX) {
        this.shedding = {
          shed: XX,
          Wd: RX,
          readDistanceInUse: CX
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(XX) {
        this.footprint = XX
      }
      setGcPressure(XX) {
        this.gcPressure = {
          highEpisode: XX,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(XX) {
        this.ceilingBytes = XX, this.call((() => {
          this.memory.setCeiling(XX)
        }), void 0)
      }
      ceilingMayRefuse(XX, RX) {
        var CX;
        return WX(this.memory.memoryBytes(), XX, null !== (CX = this.ceilingBytes) && void 0 !== CX ? CX : RX)
      }
      reserveAtJoin(XX) {
        let {
          targetBytes: RX,
          leastBytes: CX
        } = XX;
        const fX = this.memory.memoryBytes(),
          aX = fX + CX,
          nX = Math.max(RX + (this.ballastOn() ? cX : 0), aX),
          AX = this.call((() => this.memory.reserveUpFront(nX) ? "target" : nX > aX && this.memory.reserveUpFront(aX) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== AX) {
          const XX = "least" === AX ? `took ${aX} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${nX} bytes was refused at ${fX} bytes; ${XX}`)
        }
        return this.joinReserveTaken = AX, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== AX && this.shedFor("joinReserve"), "none" !== AX
      }
      afterFrame() {
        if (this.stopped) return;
        const XX = this.clock.now(),
          RX = null !== this.stepsHeldUntil && XX >= this.stepsHeldUntil;
        if (RX && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && XX >= this.ballastCheckAt && (this.takeBallast(XX), this.stopped)) return;
        const CX = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          fX = RX && "now" === CX ? "none" : CX,
          {
            requestIdle: aX
          } = this.clock;
        "now" === fX || null !== this.pendingSince && XX - this.pendingSince >= 500 ? this.step() : "idle" === fX && null === this.pendingSince && (null === aX ? this.step() : (this.pendingSince = XX, aX((() => {
          null !== this.pendingSince && this.step()
        })))), XX - this.statsAt >= 1e3 && (this.statsAt = XX, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(XX))
      }
      refreshStats() {
        this.call((() => {
          var XX, RX;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (RX = this.shedding.readDistanceInUse()) && void 0 !== RX ? RX : this.distanceInUse);
          null === (XX = this.footprint) || void 0 === XX || XX.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(XX, RX) {
        this.noteWorker(`Mesh${XX}`, RX)
      }
      meshWorkerGone(XX) {
        this.workerGone(`Mesh${XX}`)
      }
      noteWorldgen(XX) {
        this.noteWorker("Worldgen", XX)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(XX, RX) {
        const CX = this.workers.get(XX);
        null !== CX && void 0 !== CX && CX.gone && (this.replacedRefusals.reserves += CX.stats.reservesRefused, this.replacedRefusals.allocations += CX.stats.allocationsRefused), this.workers.set(XX, {
          stats: RX,
          gone: !1
        })
      }
      workerGone(XX) {
        const RX = this.workers.get(XX);
        RX && (RX.gone = !0)
      }
      details() {
        var XX, RX;
        const CX = this.memory.memoryBytes(),
          aX = {
            wasmMemoryNow: `${(0,fX.m)(CX)} MiB`,
            wasmMemoryMiB: String(Math.floor(CX / fX.h))
          };
        null !== this.joinReserveTaken && (aX.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (aX.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const nX = this.main;
        if (nX) {
          aX.wasmMemoryMain = pX(nX);
          const XX = Math.max(0, nX.peakLiveBytes - this.ballastPeakBytes),
            RX = 0 === this.peakStoredChunks ? "-" : (XX / this.peakStoredChunks / fX.d).toFixed(1);
          aX.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${RX} KiB`
        }
        for (const [fX, {
            stats: oX,
            gone: iX
          }] of this.workers) aX[`wasmMemory${fX}`] = pX(oX) + (iX ? " (gone)" : "");
        const AX = null !== (XX = null === (RX = this.footprint) || void 0 === RX ? void 0 : RX.describe()) && void 0 !== XX ? XX : null;
        return null !== AX && (aX.wasmMemoryFootprint = AX), aX
      }
      pageKillSnapshot() {
        var XX, RX, CX, aX, nX;
        let AX = (null !== (XX = null === (RX = this.main) || void 0 === RX ? void 0 : RX.reservesRefused) && void 0 !== XX ? XX : 0) + this.replacedRefusals.reserves,
          oX = (null !== (CX = null === (aX = this.main) || void 0 === aX ? void 0 : aX.allocationsRefused) && void 0 !== CX ? CX : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: fX
          }
          of this.workers.values()) AX += fX.reservesRefused, oX += fX.allocationsRefused;
        return {
          wasmMainMiB: Number((0, fX.m)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, fX.m)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: AX,
          refusedAllocations: oX,
          sheds: this.sheds,
          ...null === (nX = this.footprint) || void 0 === nX ? void 0 : nX.snapshot()
        }
      }
      workersMemoryBytes() {
        let XX = 0;
        for (const {
            stats: RX,
            gone: CX
          }
          of this.workers.values()) XX += CX ? 0 : RX.memoryBytes;
        return XX
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(XX) {
        const RX = this.gcPressure;
        if (null === RX) return;
        if (null !== RX.nextAt || "undefined" !== typeof document && document.hidden || (RX.nextAt = XX + 6e4), null === RX.nextAt || XX < RX.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const CX = RX.highEpisode();
        null !== CX && CX !== RX.shedEpisode && (RX.shedEpisode = CX, RX.nextAt = XX + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(LX)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(XX) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = XX + 1e3;
        const RX = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, RX)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(XX) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${XX}: frames grow on demand from here`)
      }
      shedFor(XX) {
        const {
          shedding: RX
        } = this;
        if (null === RX) return;
        this.pendingSince = null;
        const CX = this.call((() => RX.shed(XX)), null);
        if (this.stopped) return;
        if (null === CX) return void(dX(XX) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = CX, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const fX = "gcPressure" === XX ? ++this.gcSheds : this.sheds - this.gcSheds;
        RX.Wd(XX, fX, this.details())
      }
      call(XX, RX) {
        if (this.stopped) return RX;
        try {
          return XX()
        } catch (CX) {
          return this.stop(), this.onError(CX), RX
        }
      }
    }

    function pX(XX) {
      const RX = (XX, RX) => `${XX}/${(0,fX.m)(RX)}`;
      return `memory ${(0,fX.m)(XX.memoryBytes)} live ${(0,fX.m)(XX.liveBytes)} peak ${(0,fX.m)(XX.peakLiveBytes)} unused ${(0,fX.m)(XX.unusedBytes)} ceiling ${(0,fX.m)(XX.ceilingBytes)} MiB; grows upFront ${RX(XX.grows.upFront,XX.grownBytes.upFront)} ahead ${RX(XX.grows.ahead,XX.grownBytes.ahead)} inFrame ${RX(XX.grows.onDemandInFrame,XX.grownBytes.onDemandInFrame)} other ${RX(XX.grows.onDemand,XX.grownBytes.onDemand)}; refused reserves ${XX.reservesRefused} allocations ${XX.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);