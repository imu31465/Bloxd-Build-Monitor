export const id = 142;
export const ids = [142];
export const modules = {
  8166: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => aU,
      l: () => gU
    });
    var tU = FU(888);
    class aU extends Error {
      constructor(UU) {
        super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
      }
    }
    const gU = new class {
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
        for (const UU of this.waiting) UU()
      }
      remove() {
        this.count--
      }
      whenSlow(UU) {
        return this.count > 0 || UU.aborted ? Promise.resolve(!UU.aborted) : new Promise((uU => {
          const FU = () => {
            this.waiting.delete(FU), uU(!UU.aborted)
          };
          this.waiting.add(FU), UU.addEventListener("abort", FU, {
            once: !0
          })
        }))
      }
    };
    class pU {
      constructor(UU) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new tU.b(45e3, UU), this.slow = new tU.b(8e3, (() => {
          this.countedSlow = !0, gU.add()
        }))
      }
      restart() {
        gU.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), gU.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), gU.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, gU.remove())
      }
    }
  },
  39021: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      h: () => aU,
      i: () => gU,
      j: () => pU
    });
    const tU = 1024,
      aU = 1024 * tU;

    function gU(UU) {
      return 2 ** Math.floor(Math.log2(Math.max(1, UU / aU)))
    }

    function pU(UU) {
      return (UU / aU).toFixed(1)
    }
  },
  39293: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => NU,
      g: () => nU,
      j: () => pU,
      k: () => dU,
      n: () => AU,
      o: () => WU
    });
    var tU = FU(221);
    const aU = 32 * FU(39021).h,
      gU = 6144,
      pU = 4608,
      nU = 512,
      NU = function() {
        const UU = WU(tU.e.maxChunkHorizAddDistance + 1, tU.e.maxChunkVertAddDistance + 1);
        let uU = UU;
        for (; oU(uU) < UU;) uU++;
        return uU
      }();

    function dU(UU) {
      return Math.floor(aU * UU / gU)
    }

    function AU(UU) {
      const uU = oU(UU);
      let FU = tU.e.maxChunkHorizAddDistance,
        aU = tU.e.maxChunkVertAddDistance;
      if (WU(FU + 1, aU + 1) <= uU) return null;
      for (; WU(FU + 1, aU + 1) > uU && (FU > 0 || aU > 0);) FU > aU ? FU-- : aU--;
      return {
        horizontal: FU,
        vertical: aU
      }
    }

    function oU(UU) {
      return UU - Math.floor(UU / 6)
    }

    function WU(UU, uU) {
      const FU = Math.max(UU, uU);
      let tU = 0;
      for (let aU = -FU; aU <= FU; aU++)
        for (let gU = -FU; gU <= FU; gU++)
          for (let pU = -FU; pU <= FU; pU++) KU(UU, uU, aU, gU, pU) && tU++;
      return tU
    }

    function KU(UU, uU, FU, tU, aU) {
      const gU = FU * FU + aU * aU;
      return UU === uU ? gU + tU * tU <= UU * UU : UU > uU ? Math.abs(tU) <= uU && gU + tU * tU <= UU * UU : gU <= UU * UU && gU + tU * tU <= uU * uU
    }
  },
  39287: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => yU,
      d: () => OU,
      f: () => lU,
      i: () => fU,
      k: () => rU,
      o: () => RU,
      p: () => MU
    });
    var tU = FU(221),
      aU = FU(101),
      gU = FU(147),
      pU = FU(318),
      nU = FU(4804),
      NU = FU(5873),
      dU = FU(757),
      AU = FU(778),
      oU = FU(5882),
      WU = FU(5891),
      KU = FU(39293),
      xU = FU(39297),
      LU = FU(39301);
    const eU = 1048576,
      bU = 1024 * eU,
      qU = 400 * eU,
      CU = 147456,
      vU = .5,
      iU = 2048,
      sU = 1.5 * bU,
      GU = 768 * eU;

    function PU(UU, uU) {
      const {
        os: FU,
        deviceMemory: tU
      } = UU;
      if ("ios" === FU) switch ((0, pU.e)(UU)) {
        case "ipad_m":
          return {
            footprintBytes: EU(KU.b, uU), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: GU, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: sU, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: GU, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof tU && Number.isFinite(tU) && tU > 0 ? {
        footprintBytes: tU * bU * vU,
        basis: `memory-${tU}`,
        namesLimit: !0
      } : "android" === FU ? {
        footprintBytes: GU,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: EU(KU.j, uU),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function hU(UU) {
      var uU;
      return qU + (0, xU.j)(null !== (uU = UU.jsFloor) && void 0 !== uU ? uU : null) - xU.f
    }

    function EU(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU) + UU * CU
    }

    function yU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jU(),
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gU.siteUsed;
      if ("android" !== UU.os || "mobileAndroid" === uU) return !0;
      const {
        footprintBytes: FU,
        basis: tU
      } = PU(UU, hU(UU));
      return "android" === tU || FU > 2 * bU
    }

    function cU(UU, uU) {
      const FU = Math.min(UU, EU(KU.b, uU));
      return uU + Math.max(0, FU - uU) / 2
    }

    function zU(UU, uU, FU) {
      var aU, gU, pU, NU, dU;
      let AU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const xU = hU(UU);
      let {
        footprintBytes: LU,
        basis: eU,
        namesLimit: bU
      } = PU(UU, xU);
      FU && (LU = cU(LU, xU), eU += "+killed", bU = !0), null !== uU && EU(uU, xU) < LU && (LU = EU(uU, xU), eU += "+learned", bU = !0), eU += (0, WU.x)(null !== (aU = UU.x32) && void 0 !== aU ? aU : null) + (0, oU.h)(null !== (gU = UU.lowRam) && void 0 !== gU ? gU : null) + (0, nU.e)(null !== (pU = UU.jsFloor) && void 0 !== pU ? pU : null), "fix" === UU.x32 && EU(iU, xU) < LU && (LU = EU(iU, xU), bU = !0), AU && (LU = cU(LU, xU), eU += "+refused", bU = !0);
      const vU = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU;
          const FU = Math.floor((UU - uU) / CU);
          return Math.min(KU.b, Math.max(KU.g, FU))
        }(LU, xU),
        sU = bU && vU < KU.b ? Math.min(vU, KU.e) : vU,
        GU = (0, KU.n)(sU);
      return {
        footprintBytes: LU,
        shedFootprintBytes: bU ? Math.max(LU, EU(sU, xU)) : null,
        chunkCap: sU,
        maxHorizDistance: null !== (NU = null === GU || void 0 === GU ? void 0 : GU.horizontal) && void 0 !== NU ? NU : tU.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (dU = null === GU || void 0 === GU ? void 0 : GU.vertical) && void 0 !== dU ? dU : tU.e.maxChunkVertAddDistance,
        basis: eU
      }
    }
    let JU = null,
      SU = null,
      ZU = null;

    function jU() {
      var UU, uU, FU;
      return JU ??= {
        os: (0, aU.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, pU.g)()
      }, {
        ...JU,
        x32: null !== (UU = (0, WU.w)()) && void 0 !== UU ? UU : void 0,
        lowRam: null !== (uU = (0, oU.e)()) && void 0 !== uU ? uU : void 0,
        jsFloor: null !== (FU = (0, nU.b)()) && void 0 !== FU ? FU : void 0
      }
    }

    function QU() {
      return zU(jU(), (0, NU.h)(), (0, dU.P)("wasm").length > 0, MU())
    }

    function rU() {
      return ZU ??= (0, LU.s)(zU(jU(), null, !1, MU()).chunkCap), ZU
    }
    const IU = "wasmMemoryRecord",
      kU = {
        halvedAt: null,
        reloadSpent: !1
      };

    function BU() {
      let UU = null;
      try {
        var uU;
        UU = JSON.parse(null !== (uU = (0, AU.m)((0, AU.t)(), IU)) && void 0 !== uU ? uU : "null")
      } catch {
        return kU
      }
      if ("object" !== typeof UU || null === UU) return kU;
      const {
        halvedAt: FU,
        reloadSpent: tU
      } = UU;
      return {
        halvedAt: "number" === typeof FU && Number.isFinite(FU) ? FU : null,
        reloadSpent: !0 === tU
      }
    }

    function MU() {
      return null !== BU().halvedAt
    }

    function XU(UU) {
      const uU = (0, AU.t)(),
        FU = JSON.stringify(UU);
      try {
        null === uU || void 0 === uU || uU.setItem(IU, FU)
      } catch {
        return !1
      }
      return (0, AU.m)(uU, IU) === FU
    }

    function RU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const FU = BU();
      return null === FU.halvedAt ? XU({
        halvedAt: UU,
        reloadSpent: uU
      }) ? (ZU = null, SU = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : FU.reloadSpent ? "spent" : XU({
        ...FU,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function fU() {
      return SU ??= QU(), SU
    }

    function lU() {
      var UU;
      return (null !== (UU = SU) && void 0 !== UU ? UU : QU()).basis
    }

    function OU(UU, uU) {
      return UU.setChunkCap(uU.chunkCap)
    }
  },
  39297: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU,
      f: () => pU,
      j: () => AU,
      k: () => dU
    });
    var tU = FU(39021);
    const aU = 216 * tU.h,
      gU = 92 * tU.e,
      pU = 64 * tU.h,
      nU = 136 * tU.h,
      NU = 16 * tU.h;

    function dU() {
      var UU, uU;
      return null !== (UU = null === (uU = performance.memory) || void 0 === uU ? void 0 : uU.pC) && void 0 !== UU ? UU : null
    }

    function AU(UU) {
      return "floor" === UU ? nU : pU
    }
    class oU {
      constructor(UU, uU) {
        this.budgetBytes = UU, this.reads = uU, this.estimate = null, this.shedAt = null
      }
      read(UU) {
        var uU;
        const FU = this.reads.storedChunks(),
          tU = this.reads.gpuBytes(),
          pU = Math.max(null !== (uU = this.reads.jsHeapBytes()) && void 0 !== uU ? uU : 0, this.reads.jsHeapFloorBytes),
          nU = aU + UU + pU + tU + FU * gU;
        this.estimate = {
          wasmBytes: UU,
          jsHeapBytes: pU,
          gpuBytes: tU,
          storedChunks: FU,
          totalBytes: nU
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: UU,
          budgetBytes: uU,
          shedAt: FU
        } = this;
        return !(null === UU || null === uU || UU.totalBytes < uU || null !== FU && UU.totalBytes < FU + NU) && (this.shedAt = UU.totalBytes, !0)
      }
      describe() {
        const {
          estimate: UU,
          budgetBytes: uU
        } = this;
        return null === UU ? null : `estimate ${(0,tU.j)(UU.totalBytes)} MiB of budget ${null===uU?"none":(0,tU.j)(uU)}: wasm ${(0,tU.j)(UU.wasmBytes)} js ${(0,tU.j)(UU.jsHeapBytes)} gpu ${(0,tU.j)(UU.gpuBytes)} chunks ${UU.storedChunks}`
      }
      snapshot() {
        const {
          estimate: UU,
          budgetBytes: uU
        } = this;
        return {
          ...null === UU ? {} : {
            footprintMiB: Number((0, tU.j)(UU.totalBytes)),
            footprintJsMiB: Number((0, tU.j)(UU.jsHeapBytes)),
            gpuMiB: Number((0, tU.j)(UU.gpuBytes)),
            storedChunks: UU.storedChunks
          },
          footprintBudgetMiB: null === uU ? -1 : Number((0, tU.j)(uU))
        }
      }
    }
  },
  39301: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => hU,
      C: () => WU,
      c: () => EU,
      h: () => iU,
      k: () => oU,
      o: () => sU,
      s: () => qU,
      t: () => PU
    });
    var tU = FU(39021),
      aU = FU(39293);
    const gU = 64 * tU.e,
      pU = 40 * tU.h,
      nU = 36 * tU.h,
      NU = 20 * tU.h,
      dU = 2 * tU.h,
      AU = 5 * tU.h;

    function oU(UU) {
      return "footprint" !== UU && "gcPressure" !== UU
    }

    function WU(UU) {
      return oU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const KU = 2 * tU.h,
      xU = 4 * tU.h,
      LU = 35 * tU.h + KU + xU,
      eU = 6.5 * tU.h,
      bU = 132.5 * tU.e;

    function qU(UU) {
      const uU = eU + (0, aU.k)(UU) + UU * bU;
      return Math.ceil((2 * LU + uU) / gU) * gU
    }
    qU(aU.b), tU.h, tU.h, tU.h;
    const CU = {
        targetBytes: pU,
        leastBytes: NU
      },
      vU = {
        targetBytes: nU,
        leastBytes: NU
      };

    function iU(UU) {
      return {
        targetBytes: UU,
        leastBytes: 0
      }
    }

    function sU(UU) {
      return UU >= aU.b ? CU : vU
    }
    const GU = 2 * gU;

    function PU(UU, uU, FU) {
      return UU + uU + GU > FU
    }
    const hU = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? UU => {
        requestIdleCallback(UU)
      } : null
    };
    class EU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hU;
        this.memory = UU, this.readPeakStoredChunks = uU, this.onError = FU, this.clock = tU, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(UU, uU, FU) {
        this.shedding = {
          shed: UU,
          bo: uU,
          readDistanceInUse: FU
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(UU) {
        this.footprint = UU
      }
      setGcPressure(UU) {
        this.gcPressure = {
          highEpisode: UU,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(UU) {
        this.ceilingBytes = UU, this.call((() => {
          this.memory.setCeiling(UU)
        }), void 0)
      }
      ceilingMayRefuse(UU, uU) {
        var FU;
        return PU(this.memory.memoryBytes(), UU, null !== (FU = this.ceilingBytes) && void 0 !== FU ? FU : uU)
      }
      reserveAtJoin(UU) {
        let {
          targetBytes: uU,
          leastBytes: FU
        } = UU;
        const tU = this.memory.memoryBytes(),
          aU = tU + FU,
          gU = Math.max(uU + (this.ballastOn() ? AU : 0), aU),
          pU = this.call((() => this.memory.reserveUpFront(gU) ? "target" : gU > aU && this.memory.reserveUpFront(aU) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== pU) {
          const UU = "least" === pU ? `took ${aU} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${gU} bytes was refused at ${tU} bytes; ${UU}`)
        }
        return this.joinReserveTaken = pU, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== pU && this.shedFor("joinReserve"), "none" !== pU
      }
      afterFrame() {
        if (this.stopped) return;
        const UU = this.clock.now(),
          uU = null !== this.stepsHeldUntil && UU >= this.stepsHeldUntil;
        if (uU && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && UU >= this.ballastCheckAt && (this.takeBallast(UU), this.stopped)) return;
        const FU = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          tU = uU && "now" === FU ? "none" : FU,
          {
            requestIdle: aU
          } = this.clock;
        "now" === tU || null !== this.pendingSince && UU - this.pendingSince >= 500 ? this.step() : "idle" === tU && null === this.pendingSince && (null === aU ? this.step() : (this.pendingSince = UU, aU((() => {
          null !== this.pendingSince && this.step()
        })))), UU - this.statsAt >= 1e3 && (this.statsAt = UU, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(UU))
      }
      refreshStats() {
        this.call((() => {
          var UU, uU;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (uU = this.shedding.readDistanceInUse()) && void 0 !== uU ? uU : this.distanceInUse);
          null === (UU = this.footprint) || void 0 === UU || UU.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(UU, uU) {
        this.noteWorker(`Mesh${UU}`, uU)
      }
      meshWorkerGone(UU) {
        this.workerGone(`Mesh${UU}`)
      }
      noteWorldgen(UU) {
        this.noteWorker("Worldgen", UU)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(UU, uU) {
        const FU = this.workers.get(UU);
        null !== FU && void 0 !== FU && FU.gone && (this.replacedRefusals.reserves += FU.stats.reservesRefused, this.replacedRefusals.allocations += FU.stats.allocationsRefused), this.workers.set(UU, {
          stats: uU,
          gone: !1
        })
      }
      workerGone(UU) {
        const uU = this.workers.get(UU);
        uU && (uU.gone = !0)
      }
      details() {
        var UU, uU;
        const FU = this.memory.memoryBytes(),
          aU = {
            wasmMemoryNow: `${(0,tU.j)(FU)} MiB`,
            wasmMemoryMiB: String(Math.floor(FU / tU.h))
          };
        null !== this.joinReserveTaken && (aU.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (aU.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const gU = this.main;
        if (gU) {
          aU.wasmMemoryMain = yU(gU);
          const UU = Math.max(0, gU.peakLiveBytes - this.ballastPeakBytes),
            uU = 0 === this.peakStoredChunks ? "-" : (UU / this.peakStoredChunks / tU.e).toFixed(1);
          aU.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${uU} KiB`
        }
        for (const [tU, {
            stats: nU,
            gone: NU
          }] of this.workers) aU[`wasmMemory${tU}`] = yU(nU) + (NU ? " (gone)" : "");
        const pU = null !== (UU = null === (uU = this.footprint) || void 0 === uU ? void 0 : uU.describe()) && void 0 !== UU ? UU : null;
        return null !== pU && (aU.wasmMemoryFootprint = pU), aU
      }
      pageKillSnapshot() {
        var UU, uU, FU, aU, gU;
        let pU = (null !== (UU = null === (uU = this.main) || void 0 === uU ? void 0 : uU.reservesRefused) && void 0 !== UU ? UU : 0) + this.replacedRefusals.reserves,
          nU = (null !== (FU = null === (aU = this.main) || void 0 === aU ? void 0 : aU.allocationsRefused) && void 0 !== FU ? FU : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: tU
          }
          of this.workers.values()) pU += tU.reservesRefused, nU += tU.allocationsRefused;
        return {
          wasmMainMiB: Number((0, tU.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, tU.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: pU,
          refusedAllocations: nU,
          sheds: this.sheds,
          ...null === (gU = this.footprint) || void 0 === gU ? void 0 : gU.snapshot()
        }
      }
      workersMemoryBytes() {
        let UU = 0;
        for (const {
            stats: uU,
            gone: FU
          }
          of this.workers.values()) UU += FU ? 0 : uU.memoryBytes;
        return UU
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(UU) {
        const uU = this.gcPressure;
        if (null === uU) return;
        if (null !== uU.nextAt || "undefined" !== typeof document && document.hidden || (uU.nextAt = UU + 6e4), null === uU.nextAt || UU < uU.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const FU = uU.highEpisode();
        null !== FU && FU !== uU.shedEpisode && (uU.shedEpisode = FU, uU.nextAt = UU + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(dU)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(UU) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = UU + 1e3;
        const uU = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, uU)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(UU) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${UU}: frames grow on demand from here`)
      }
      shedFor(UU) {
        const {
          shedding: uU
        } = this;
        if (null === uU) return;
        this.pendingSince = null;
        const FU = this.call((() => uU.shed(UU)), null);
        if (this.stopped) return;
        if (null === FU) return void(oU(UU) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = FU, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const tU = "gcPressure" === UU ? ++this.gcSheds : this.sheds - this.gcSheds;
        uU.bo(UU, tU, this.details())
      }
      call(UU, uU) {
        if (this.stopped) return uU;
        try {
          return UU()
        } catch (FU) {
          return this.stop(), this.onError(FU), uU
        }
      }
    }

    function yU(UU) {
      const uU = (UU, uU) => `${UU}/${(0,tU.j)(uU)}`;
      return `memory ${(0,tU.j)(UU.memoryBytes)} live ${(0,tU.j)(UU.liveBytes)} peak ${(0,tU.j)(UU.peakLiveBytes)} unused ${(0,tU.j)(UU.unusedBytes)} ceiling ${(0,tU.j)(UU.ceilingBytes)} MiB; grows upFront ${uU(UU.grows.upFront,UU.grownBytes.upFront)} ahead ${uU(UU.grows.ahead,UU.grownBytes.ahead)} inFrame ${uU(UU.grows.onDemandInFrame,UU.grownBytes.onDemandInFrame)} other ${uU(UU.grows.onDemand,UU.grownBytes.onDemand)}; refused reserves ${UU.reservesRefused} allocations ${UU.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);