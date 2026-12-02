export const id = 138;
export const ids = [138];
export const modules = {
  7962: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      h: () => pV,
      j: () => fV
    });
    var tV = PV(873);
    class pV extends Error {
      constructor(VV) {
        super("The game server didn't answer in time"), this.leg = VV, this.name = "SeatRequestTimedOut"
      }
    }
    const fV = new class {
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
        for (const VV of this.waiting) VV()
      }
      remove() {
        this.count--
      }
      whenSlow(VV) {
        return this.count > 0 || VV.aborted ? Promise.resolve(!VV.aborted) : new Promise((XV => {
          const PV = () => {
            this.waiting.delete(PV), XV(!VV.aborted)
          };
          this.waiting.add(PV), VV.addEventListener("abort", PV, {
            once: !0
          })
        }))
      }
    };
    class IV {
      constructor(VV) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new tV.b(45e3, VV), this.slow = new tV.b(8e3, (() => {
          this.countedSlow = !0, fV.add()
        }))
      }
      restart() {
        fV.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), fV.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), fV.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, fV.remove())
      }
    }
  },
  38710: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => pV,
      h: () => fV,
      l: () => IV
    });
    const tV = 1024,
      pV = 1024 * tV;

    function fV(VV) {
      return 2 ** Math.floor(Math.log2(Math.max(1, VV / pV)))
    }

    function IV(VV) {
      return (VV / pV).toFixed(1)
    }
  },
  38972: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => gV,
      h: () => SV,
      i: () => IV,
      k: () => jV,
      n: () => ZV,
      o: () => bV
    });
    var tV = PV(219);
    const pV = 32 * PV(38710).g,
      fV = 6144,
      IV = 4608,
      SV = 512,
      gV = function() {
        const VV = bV(tV.e.maxChunkHorizAddDistance + 1, tV.e.maxChunkVertAddDistance + 1);
        let XV = VV;
        for (; cV(XV) < VV;) XV++;
        return XV
      }();

    function jV(VV) {
      return Math.floor(pV * VV / fV)
    }

    function ZV(VV) {
      const XV = cV(VV);
      let PV = tV.e.maxChunkHorizAddDistance,
        pV = tV.e.maxChunkVertAddDistance;
      if (bV(PV + 1, pV + 1) <= XV) return null;
      for (; bV(PV + 1, pV + 1) > XV && (PV > 0 || pV > 0);) PV > pV ? PV-- : pV--;
      return {
        horizontal: PV,
        vertical: pV
      }
    }

    function cV(VV) {
      return VV - Math.floor(VV / 6)
    }

    function bV(VV, XV) {
      const PV = Math.max(VV, XV);
      let tV = 0;
      for (let pV = -PV; pV <= PV; pV++)
        for (let fV = -PV; fV <= PV; fV++)
          for (let IV = -PV; IV <= PV; IV++) kV(VV, XV, pV, fV, IV) && tV++;
      return tV
    }

    function kV(VV, XV, PV, tV, pV) {
      const fV = PV * PV + pV * pV;
      return VV === XV ? fV + tV * tV <= VV * VV : VV > XV ? Math.abs(tV) <= XV && fV + tV * tV <= VV * VV : fV <= VV * VV && fV + tV * tV <= XV * XV
    }
  },
  38967: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => KV,
      h: () => NV,
      k: () => JV,
      o: () => GV,
      p: () => vV,
      s: () => qV,
      t: () => oV
    });
    var tV = PV(219),
      pV = PV(112),
      fV = PV(146),
      IV = PV(328),
      SV = PV(4607),
      gV = PV(5647),
      jV = PV(706),
      ZV = PV(740),
      cV = PV(5650),
      bV = PV(5661),
      kV = PV(38972),
      LV = PV(38975),
      TV = PV(38982);
    const wV = 1048576,
      nV = 1024 * wV,
      eV = 400 * wV,
      sV = 147456,
      YV = .5,
      UV = 2048,
      CV = 1.5 * nV,
      lV = 768 * wV;

    function EV(VV, XV) {
      const {
        os: PV,
        deviceMemory: tV
      } = VV;
      if ("ios" === PV) switch ((0, IV.d)(VV)) {
        case "ipad_m":
          return {
            footprintBytes: FV(kV.c, XV), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: lV, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: CV, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: lV, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof tV && Number.isFinite(tV) && tV > 0 ? {
        footprintBytes: tV * nV * YV,
        basis: `memory-${tV}`,
        namesLimit: !0
      } : "android" === PV ? {
        footprintBytes: lV,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: FV(kV.i, XV),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function OV(VV) {
      var XV;
      return eV + (0, LV.i)(null !== (XV = VV.jsFloor) && void 0 !== XV ? XV : null) - LV.h
    }

    function FV(VV) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eV) + VV * sV
    }

    function KV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zV(),
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.siteUsed;
      if ("android" !== VV.os || "mobileAndroid" === XV) return !0;
      const {
        footprintBytes: PV,
        basis: tV
      } = EV(VV, OV(VV));
      return "android" === tV || PV > 2 * nV
    }

    function rV(VV, XV) {
      const PV = Math.min(VV, FV(kV.c, XV));
      return XV + Math.max(0, PV - XV) / 2
    }

    function WV(VV, XV, PV) {
      var pV, fV, IV, gV, jV;
      let ZV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const LV = OV(VV);
      let {
        footprintBytes: TV,
        basis: wV,
        namesLimit: nV
      } = EV(VV, LV);
      PV && (TV = rV(TV, LV), wV += "+killed", nV = !0), null !== XV && FV(XV, LV) < TV && (TV = FV(XV, LV), wV += "+learned", nV = !0), wV += (0, bV.H)(null !== (pV = VV.x32) && void 0 !== pV ? pV : null) + (0, cV.l)(null !== (fV = VV.lowRam) && void 0 !== fV ? fV : null) + (0, SV.f)(null !== (IV = VV.jsFloor) && void 0 !== IV ? IV : null), "fix" === VV.x32 && FV(UV, LV) < TV && (TV = FV(UV, LV), nV = !0), ZV && (TV = rV(TV, LV), wV += "+refused", nV = !0);
      const YV = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eV;
          const PV = Math.floor((VV - XV) / sV);
          return Math.min(kV.c, Math.max(kV.h, PV))
        }(TV, LV),
        CV = nV && YV < kV.c ? Math.min(YV, kV.e) : YV,
        lV = (0, kV.n)(CV);
      return {
        footprintBytes: TV,
        shedFootprintBytes: nV ? Math.max(TV, FV(CV, LV)) : null,
        chunkCap: CV,
        maxHorizDistance: null !== (gV = null === lV || void 0 === lV ? void 0 : lV.horizontal) && void 0 !== gV ? gV : tV.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (jV = null === lV || void 0 === lV ? void 0 : lV.vertical) && void 0 !== jV ? jV : tV.e.maxChunkVertAddDistance,
        basis: wV
      }
    }
    let dV = null,
      aV = null,
      iV = null;

    function zV() {
      var VV, XV, PV;
      return dV ??= {
        os: (0, pV.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, IV.e)()
      }, {
        ...dV,
        x32: null !== (VV = (0, bV.D)()) && void 0 !== VV ? VV : void 0,
        lowRam: null !== (XV = (0, cV.h)()) && void 0 !== XV ? XV : void 0,
        jsFloor: null !== (PV = (0, SV.b)()) && void 0 !== PV ? PV : void 0
      }
    }

    function uV() {
      return WV(zV(), (0, gV.f)(), (0, jV.K)("wasm").length > 0, oV())
    }

    function vV() {
      return iV ??= (0, TV.r)(WV(zV(), null, !1, oV()).chunkCap), iV
    }
    const DV = "wasmMemoryRecord",
      BV = {
        halvedAt: null,
        reloadSpent: !1
      };

    function QV() {
      let VV = null;
      try {
        var XV;
        VV = JSON.parse(null !== (XV = (0, ZV.n)((0, ZV.r)(), DV)) && void 0 !== XV ? XV : "null")
      } catch {
        return BV
      }
      if ("object" !== typeof VV || null === VV) return BV;
      const {
        halvedAt: PV,
        reloadSpent: tV
      } = VV;
      return {
        halvedAt: "number" === typeof PV && Number.isFinite(PV) ? PV : null,
        reloadSpent: !0 === tV
      }
    }

    function oV() {
      return null !== QV().halvedAt
    }

    function hV(VV) {
      const XV = (0, ZV.r)(),
        PV = JSON.stringify(VV);
      try {
        null === XV || void 0 === XV || XV.setItem(DV, PV)
      } catch {
        return !1
      }
      return (0, ZV.n)(XV, DV) === PV
    }

    function qV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const PV = QV();
      return null === PV.halvedAt ? hV({
        halvedAt: VV,
        reloadSpent: XV
      }) ? (iV = null, aV = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : PV.reloadSpent ? "spent" : hV({
        ...PV,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function GV() {
      return aV ??= uV(), aV
    }

    function JV() {
      var VV;
      return (null !== (VV = aV) && void 0 !== VV ? VV : uV()).basis
    }

    function NV(VV, XV) {
      return VV.setChunkCap(XV.chunkCap)
    }
  },
  38975: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      h: () => IV,
      i: () => ZV,
      k: () => jV
    });
    var tV = PV(38710);
    const pV = 216 * tV.g,
      fV = 92 * tV.e,
      IV = 64 * tV.g,
      SV = 136 * tV.g,
      gV = 16 * tV.g;

    function jV() {
      var VV, XV;
      return null !== (VV = null === (XV = performance.memory) || void 0 === XV ? void 0 : XV.hY) && void 0 !== VV ? VV : null
    }

    function ZV(VV) {
      return "floor" === VV ? SV : IV
    }
    class cV {
      constructor(VV, XV) {
        this.budgetBytes = VV, this.reads = XV, this.estimate = null, this.shedAt = null
      }
      read(VV) {
        var XV;
        const PV = this.reads.storedChunks(),
          tV = this.reads.gpuBytes(),
          IV = Math.max(null !== (XV = this.reads.jsHeapBytes()) && void 0 !== XV ? XV : 0, this.reads.jsHeapFloorBytes),
          SV = pV + VV + IV + tV + PV * fV;
        this.estimate = {
          wasmBytes: VV,
          jsHeapBytes: IV,
          gpuBytes: tV,
          storedChunks: PV,
          totalBytes: SV
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: VV,
          budgetBytes: XV,
          shedAt: PV
        } = this;
        return !(null === VV || null === XV || VV.totalBytes < XV || null !== PV && VV.totalBytes < PV + gV) && (this.shedAt = VV.totalBytes, !0)
      }
      describe() {
        const {
          estimate: VV,
          budgetBytes: XV
        } = this;
        return null === VV ? null : `estimate ${(0,tV.l)(VV.totalBytes)} MiB of budget ${null===XV?"none":(0,tV.l)(XV)}: wasm ${(0,tV.l)(VV.wasmBytes)} js ${(0,tV.l)(VV.jsHeapBytes)} gpu ${(0,tV.l)(VV.gpuBytes)} chunks ${VV.storedChunks}`
      }
      snapshot() {
        const {
          estimate: VV,
          budgetBytes: XV
        } = this;
        return {
          ...null === VV ? {} : {
            footprintMiB: Number((0, tV.l)(VV.totalBytes)),
            footprintJsMiB: Number((0, tV.l)(VV.jsHeapBytes)),
            gpuMiB: Number((0, tV.l)(VV.gpuBytes)),
            storedChunks: VV.storedChunks
          },
          footprintBudgetMiB: null === XV ? -1 : Number((0, tV.l)(XV))
        }
      }
    }
  },
  38982: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => OV,
      C: () => bV,
      d: () => FV,
      j: () => UV,
      l: () => cV,
      p: () => CV,
      r: () => eV,
      v: () => EV
    });
    var tV = PV(38710),
      pV = PV(38972);
    const fV = 64 * tV.e,
      IV = 40 * tV.g,
      SV = 36 * tV.g,
      gV = 20 * tV.g,
      jV = 2 * tV.g,
      ZV = 5 * tV.g;

    function cV(VV) {
      return "footprint" !== VV && "gcPressure" !== VV
    }

    function bV(VV) {
      return cV(VV) ? "wasm memory was refused" : "gcPressure" === VV ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const kV = 2 * tV.g,
      LV = 4 * tV.g,
      TV = 35 * tV.g + kV + LV,
      wV = 6.5 * tV.g,
      nV = 132.5 * tV.e;

    function eV(VV) {
      const XV = wV + (0, pV.k)(VV) + VV * nV;
      return Math.ceil((2 * TV + XV) / fV) * fV
    }
    eV(pV.c), tV.g, tV.g, tV.g;
    const sV = {
        targetBytes: IV,
        leastBytes: gV
      },
      YV = {
        targetBytes: SV,
        leastBytes: gV
      };

    function UV(VV) {
      return {
        targetBytes: VV,
        leastBytes: 0
      }
    }

    function CV(VV) {
      return VV >= pV.c ? sV : YV
    }
    const lV = 2 * fV;

    function EV(VV, XV, PV) {
      return VV + XV + lV > PV
    }
    const OV = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? VV => {
        requestIdleCallback(VV)
      } : null
    };
    class FV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OV;
        this.memory = VV, this.readPeakStoredChunks = XV, this.onError = PV, this.clock = tV, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(VV, XV, PV) {
        this.shedding = {
          shed: VV,
          gc: XV,
          readDistanceInUse: PV
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(VV) {
        this.footprint = VV
      }
      setGcPressure(VV) {
        this.gcPressure = {
          highEpisode: VV,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(VV) {
        this.ceilingBytes = VV, this.call((() => {
          this.memory.setCeiling(VV)
        }), void 0)
      }
      ceilingMayRefuse(VV, XV) {
        var PV;
        return EV(this.memory.memoryBytes(), VV, null !== (PV = this.ceilingBytes) && void 0 !== PV ? PV : XV)
      }
      reserveAtJoin(VV) {
        let {
          targetBytes: XV,
          leastBytes: PV
        } = VV;
        const tV = this.memory.memoryBytes(),
          pV = tV + PV,
          fV = Math.max(XV + (this.ballastOn() ? ZV : 0), pV),
          IV = this.call((() => this.memory.reserveUpFront(fV) ? "target" : fV > pV && this.memory.reserveUpFront(pV) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== IV) {
          const VV = "least" === IV ? `took ${pV} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${fV} bytes was refused at ${tV} bytes; ${VV}`)
        }
        return this.joinReserveTaken = IV, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== IV && this.shedFor("joinReserve"), "none" !== IV
      }
      afterFrame() {
        if (this.stopped) return;
        const VV = this.clock.now(),
          XV = null !== this.stepsHeldUntil && VV >= this.stepsHeldUntil;
        if (XV && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && VV >= this.ballastCheckAt && (this.takeBallast(VV), this.stopped)) return;
        const PV = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          tV = XV && "now" === PV ? "none" : PV,
          {
            requestIdle: pV
          } = this.clock;
        "now" === tV || null !== this.pendingSince && VV - this.pendingSince >= 500 ? this.step() : "idle" === tV && null === this.pendingSince && (null === pV ? this.step() : (this.pendingSince = VV, pV((() => {
          null !== this.pendingSince && this.step()
        })))), VV - this.statsAt >= 1e3 && (this.statsAt = VV, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(VV))
      }
      refreshStats() {
        this.call((() => {
          var VV, XV;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (XV = this.shedding.readDistanceInUse()) && void 0 !== XV ? XV : this.distanceInUse);
          null === (VV = this.footprint) || void 0 === VV || VV.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(VV, XV) {
        this.noteWorker(`Mesh${VV}`, XV)
      }
      meshWorkerGone(VV) {
        this.workerGone(`Mesh${VV}`)
      }
      noteWorldgen(VV) {
        this.noteWorker("Worldgen", VV)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(VV, XV) {
        const PV = this.workers.get(VV);
        null !== PV && void 0 !== PV && PV.gone && (this.replacedRefusals.reserves += PV.stats.reservesRefused, this.replacedRefusals.allocations += PV.stats.allocationsRefused), this.workers.set(VV, {
          stats: XV,
          gone: !1
        })
      }
      workerGone(VV) {
        const XV = this.workers.get(VV);
        XV && (XV.gone = !0)
      }
      details() {
        var VV, XV;
        const PV = this.memory.memoryBytes(),
          pV = {
            wasmMemoryNow: `${(0,tV.l)(PV)} MiB`,
            wasmMemoryMiB: String(Math.floor(PV / tV.g))
          };
        null !== this.joinReserveTaken && (pV.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (pV.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const fV = this.main;
        if (fV) {
          pV.wasmMemoryMain = KV(fV);
          const VV = Math.max(0, fV.peakLiveBytes - this.ballastPeakBytes),
            XV = 0 === this.peakStoredChunks ? "-" : (VV / this.peakStoredChunks / tV.e).toFixed(1);
          pV.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${XV} KiB`
        }
        for (const [tV, {
            stats: SV,
            gone: gV
          }] of this.workers) pV[`wasmMemory${tV}`] = KV(SV) + (gV ? " (gone)" : "");
        const IV = null !== (VV = null === (XV = this.footprint) || void 0 === XV ? void 0 : XV.describe()) && void 0 !== VV ? VV : null;
        return null !== IV && (pV.wasmMemoryFootprint = IV), pV
      }
      pageKillSnapshot() {
        var VV, XV, PV, pV, fV;
        let IV = (null !== (VV = null === (XV = this.main) || void 0 === XV ? void 0 : XV.reservesRefused) && void 0 !== VV ? VV : 0) + this.replacedRefusals.reserves,
          SV = (null !== (PV = null === (pV = this.main) || void 0 === pV ? void 0 : pV.allocationsRefused) && void 0 !== PV ? PV : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: tV
          }
          of this.workers.values()) IV += tV.reservesRefused, SV += tV.allocationsRefused;
        return {
          wasmMainMiB: Number((0, tV.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, tV.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: IV,
          refusedAllocations: SV,
          sheds: this.sheds,
          ...null === (fV = this.footprint) || void 0 === fV ? void 0 : fV.snapshot()
        }
      }
      workersMemoryBytes() {
        let VV = 0;
        for (const {
            stats: XV,
            gone: PV
          }
          of this.workers.values()) VV += PV ? 0 : XV.memoryBytes;
        return VV
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(VV) {
        const XV = this.gcPressure;
        if (null === XV) return;
        if (null !== XV.nextAt || "undefined" !== typeof document && document.hidden || (XV.nextAt = VV + 6e4), null === XV.nextAt || VV < XV.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const PV = XV.highEpisode();
        null !== PV && PV !== XV.shedEpisode && (XV.shedEpisode = PV, XV.nextAt = VV + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(jV)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(VV) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = VV + 1e3;
        const XV = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, XV)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(VV) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${VV}: frames grow on demand from here`)
      }
      shedFor(VV) {
        const {
          shedding: XV
        } = this;
        if (null === XV) return;
        this.pendingSince = null;
        const PV = this.call((() => XV.shed(VV)), null);
        if (this.stopped) return;
        if (null === PV) return void(cV(VV) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = PV, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const tV = "gcPressure" === VV ? ++this.gcSheds : this.sheds - this.gcSheds;
        XV.gc(VV, tV, this.details())
      }
      call(VV, XV) {
        if (this.stopped) return XV;
        try {
          return VV()
        } catch (PV) {
          return this.stop(), this.onError(PV), XV
        }
      }
    }

    function KV(VV) {
      const XV = (VV, XV) => `${VV}/${(0,tV.l)(XV)}`;
      return `memory ${(0,tV.l)(VV.memoryBytes)} live ${(0,tV.l)(VV.liveBytes)} peak ${(0,tV.l)(VV.peakLiveBytes)} unused ${(0,tV.l)(VV.unusedBytes)} ceiling ${(0,tV.l)(VV.ceilingBytes)} MiB; grows upFront ${XV(VV.grows.upFront,VV.grownBytes.upFront)} ahead ${XV(VV.grows.ahead,VV.grownBytes.ahead)} inFrame ${XV(VV.grows.onDemandInFrame,VV.grownBytes.onDemandInFrame)} other ${XV(VV.grows.onDemand,VV.grownBytes.onDemand)}; refused reserves ${VV.reservesRefused} allocations ${VV.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);