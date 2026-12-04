export const id = 142;
export const ids = [142];
export const modules = {
  8304: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      g: () => sF,
      j: () => AF
    });
    var KF = IF(1180);
    class sF extends Error {
      constructor(FF) {
        super("The game server didn't answer in time"), this.leg = FF, this.name = "SeatRequestTimedOut"
      }
    }
    const AF = new class {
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
        for (const FF of this.waiting) FF()
      }
      remove() {
        this.count--
      }
      whenSlow(FF) {
        return this.count > 0 || FF.aborted ? Promise.resolve(!FF.aborted) : new Promise((cF => {
          const IF = () => {
            this.waiting.delete(IF), cF(!FF.aborted)
          };
          this.waiting.add(IF), FF.addEventListener("abort", IF, {
            once: !0
          })
        }))
      }
    };
    class uF {
      constructor(FF) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new KF.c(45e3, FF), this.slow = new KF.c(8e3, (() => {
          this.countedSlow = !0, AF.add()
        }))
      }
      restart() {
        AF.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), AF.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), AF.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, AF.remove())
      }
    }
  },
  38743: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => sF,
      k: () => AF,
      l: () => uF
    });
    const KF = 1024,
      sF = 1024 * KF;

    function AF(FF) {
      return 2 ** Math.floor(Math.log2(Math.max(1, FF / sF)))
    }

    function uF(FF) {
      return (FF / sF).toFixed(1)
    }
  },
  39002: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => bF,
      h: () => iF,
      k: () => uF,
      m: () => oF,
      q: () => rF,
      u: () => kF
    });
    var KF = IF(879);
    const sF = 32 * IF(38743).g,
      AF = 6144,
      uF = 4608,
      iF = 512,
      bF = function() {
        const FF = kF(KF.g.maxChunkHorizAddDistance + 1, KF.g.maxChunkVertAddDistance + 1);
        let cF = FF;
        for (; GF(cF) < FF;) cF++;
        return cF
      }();

    function oF(FF) {
      return Math.floor(sF * FF / AF)
    }

    function rF(FF) {
      const cF = GF(FF);
      let IF = KF.g.maxChunkHorizAddDistance,
        sF = KF.g.maxChunkVertAddDistance;
      if (kF(IF + 1, sF + 1) <= cF) return null;
      for (; kF(IF + 1, sF + 1) > cF && (IF > 0 || sF > 0);) IF > sF ? IF-- : sF--;
      return {
        horizontal: IF,
        vertical: sF
      }
    }

    function GF(FF) {
      return FF - Math.floor(FF / 6)
    }

    function kF(FF, cF) {
      const IF = Math.max(FF, cF);
      let KF = 0;
      for (let sF = -IF; sF <= IF; sF++)
        for (let AF = -IF; AF <= IF; AF++)
          for (let uF = -IF; uF <= IF; uF++) QF(FF, cF, sF, AF, uF) && KF++;
      return KF
    }

    function QF(FF, cF, IF, KF, sF) {
      const AF = IF * IF + sF * sF;
      return FF === cF ? AF + KF * KF <= FF * FF : FF > cF ? Math.abs(KF) <= cF && AF + KF * KF <= FF * FF : AF <= FF * FF && AF + KF * KF <= cF * cF
    }
  },
  38993: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => LF,
      g: () => ZF,
      h: () => nF,
      i: () => mF,
      k: () => XF,
      m: () => hF,
      n: () => OF
    });
    var KF = IF(879),
      sF = IF(120),
      AF = IF(810),
      uF = IF(949),
      iF = IF(4631),
      bF = IF(5674),
      oF = IF(1041),
      rF = IF(1064),
      GF = IF(5678),
      kF = IF(5685),
      QF = IF(39002),
      YF = IF(39009),
      zF = IF(39012);
    const BF = 1048576,
      JF = 1024 * BF,
      SF = 400 * BF,
      VF = 147456,
      tF = .5,
      RF = 2048,
      pF = 1.5 * JF,
      fF = 768 * BF;

    function MF(FF, cF) {
      const {
        os: IF,
        deviceMemory: KF
      } = FF;
      if ("ios" === IF) switch ((0, uF.e)(FF)) {
        case "ipad_m":
          return {
            footprintBytes: DF(QF.c, cF), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: fF, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: pF, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: fF, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof KF && Number.isFinite(KF) && KF > 0 ? {
        footprintBytes: KF * JF * tF,
        basis: `memory-${KF}`,
        namesLimit: !0
      } : "android" === IF ? {
        footprintBytes: fF,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: DF(QF.k, cF),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function eF(FF) {
      var cF;
      return SF + (0, YF.j)(null !== (cF = FF.jsFloor) && void 0 !== cF ? cF : null) - YF.f
    }

    function DF(FF) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SF) + FF * VF
    }

    function LF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TF(),
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.siteUsed;
      if ("android" !== FF.os || "mobileAndroid" === cF) return !0;
      const {
        footprintBytes: IF,
        basis: KF
      } = MF(FF, eF(FF));
      return "android" === KF || IF > 2 * JF
    }

    function CF(FF, cF) {
      const IF = Math.min(FF, DF(QF.c, cF));
      return cF + Math.max(0, IF - cF) / 2
    }

    function xF(FF, cF, IF) {
      var sF, AF, uF, bF, oF;
      let rF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const YF = eF(FF);
      let {
        footprintBytes: zF,
        basis: BF,
        namesLimit: JF
      } = MF(FF, YF);
      IF && (zF = CF(zF, YF), BF += "+killed", JF = !0), null !== cF && DF(cF, YF) < zF && (zF = DF(cF, YF), BF += "+learned", JF = !0), BF += (0, kF.B)(null !== (sF = FF.x32) && void 0 !== sF ? sF : null) + (0, GF.i)(null !== (AF = FF.lowRam) && void 0 !== AF ? AF : null) + (0, iF.g)(null !== (uF = FF.jsFloor) && void 0 !== uF ? uF : null), "fix" === FF.x32 && DF(RF, YF) < zF && (zF = DF(RF, YF), JF = !0), rF && (zF = CF(zF, YF), BF += "+refused", JF = !0);
      const tF = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SF;
          const IF = Math.floor((FF - cF) / VF);
          return Math.min(QF.c, Math.max(QF.h, IF))
        }(zF, YF),
        pF = JF && tF < QF.c ? Math.min(tF, QF.f) : tF,
        fF = (0, QF.q)(pF);
      return {
        footprintBytes: zF,
        shedFootprintBytes: JF ? Math.max(zF, DF(pF, YF)) : null,
        chunkCap: pF,
        maxHorizDistance: null !== (bF = null === fF || void 0 === fF ? void 0 : fF.horizontal) && void 0 !== bF ? bF : KF.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (oF = null === fF || void 0 === fF ? void 0 : fF.vertical) && void 0 !== oF ? oF : KF.g.maxChunkVertAddDistance,
        basis: BF
      }
    }
    let aF = null,
      qF = null,
      PF = null;

    function TF() {
      var FF, cF, IF;
      return aF ??= {
        os: (0, sF.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, uF.i)()
      }, {
        ...aF,
        x32: null !== (FF = (0, kF.z)()) && void 0 !== FF ? FF : void 0,
        lowRam: null !== (cF = (0, GF.g)()) && void 0 !== cF ? cF : void 0,
        jsFloor: null !== (IF = (0, iF.e)()) && void 0 !== IF ? IF : void 0
      }
    }

    function dF() {
      return xF(TF(), (0, bF.i)(), (0, oF.N)("wasm").length > 0, OF())
    }

    function XF() {
      return PF ??= (0, zF.n)(xF(TF(), null, !1, OF()).chunkCap), PF
    }
    const yF = "wasmMemoryRecord",
      lF = {
        halvedAt: null,
        reloadSpent: !1
      };

    function HF() {
      let FF = null;
      try {
        var cF;
        FF = JSON.parse(null !== (cF = (0, rF.k)((0, rF.r)(), yF)) && void 0 !== cF ? cF : "null")
      } catch {
        return lF
      }
      if ("object" !== typeof FF || null === FF) return lF;
      const {
        halvedAt: IF,
        reloadSpent: KF
      } = FF;
      return {
        halvedAt: "number" === typeof IF && Number.isFinite(IF) ? IF : null,
        reloadSpent: !0 === KF
      }
    }

    function OF() {
      return null !== HF().halvedAt
    }

    function UF(FF) {
      const cF = (0, rF.r)(),
        IF = JSON.stringify(FF);
      try {
        null === cF || void 0 === cF || cF.setItem(yF, IF)
      } catch {
        return !1
      }
      return (0, rF.k)(cF, yF) === IF
    }

    function hF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const IF = HF();
      return null === IF.halvedAt ? UF({
        halvedAt: FF,
        reloadSpent: cF
      }) ? (PF = null, qF = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : IF.reloadSpent ? "spent" : UF({
        ...IF,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function mF() {
      return qF ??= dF(), qF
    }

    function nF() {
      var FF;
      return (null !== (FF = qF) && void 0 !== FF ? FF : dF()).basis
    }

    function ZF(FF, cF) {
      return FF.setChunkCap(cF.chunkCap)
    }
  },
  39009: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => GF,
      f: () => uF,
      j: () => rF,
      l: () => oF
    });
    var KF = IF(38743);
    const sF = 216 * KF.g,
      AF = 92 * KF.d,
      uF = 64 * KF.g,
      iF = 136 * KF.g,
      bF = 16 * KF.g;

    function oF() {
      var FF, cF;
      return null !== (FF = null === (cF = performance.memory) || void 0 === cF ? void 0 : cF.KV) && void 0 !== FF ? FF : null
    }

    function rF(FF) {
      return "floor" === FF ? iF : uF
    }
    class GF {
      constructor(FF, cF) {
        this.budgetBytes = FF, this.reads = cF, this.estimate = null, this.shedAt = null
      }
      read(FF) {
        var cF;
        const IF = this.reads.storedChunks(),
          KF = this.reads.gpuBytes(),
          uF = Math.max(null !== (cF = this.reads.jsHeapBytes()) && void 0 !== cF ? cF : 0, this.reads.jsHeapFloorBytes),
          iF = sF + FF + uF + KF + IF * AF;
        this.estimate = {
          wasmBytes: FF,
          jsHeapBytes: uF,
          gpuBytes: KF,
          storedChunks: IF,
          totalBytes: iF
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: FF,
          budgetBytes: cF,
          shedAt: IF
        } = this;
        return !(null === FF || null === cF || FF.totalBytes < cF || null !== IF && FF.totalBytes < IF + bF) && (this.shedAt = FF.totalBytes, !0)
      }
      describe() {
        const {
          estimate: FF,
          budgetBytes: cF
        } = this;
        return null === FF ? null : `estimate ${(0,KF.l)(FF.totalBytes)} MiB of budget ${null===cF?"none":(0,KF.l)(cF)}: wasm ${(0,KF.l)(FF.wasmBytes)} js ${(0,KF.l)(FF.jsHeapBytes)} gpu ${(0,KF.l)(FF.gpuBytes)} chunks ${FF.storedChunks}`
      }
      snapshot() {
        const {
          estimate: FF,
          budgetBytes: cF
        } = this;
        return {
          ...null === FF ? {} : {
            footprintMiB: Number((0, KF.l)(FF.totalBytes)),
            footprintJsMiB: Number((0, KF.l)(FF.jsHeapBytes)),
            gpuMiB: Number((0, KF.l)(FF.gpuBytes)),
            storedChunks: FF.storedChunks
          },
          footprintBudgetMiB: null === cF ? -1 : Number((0, KF.l)(cF))
        }
      }
    }
  },
  39012: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => DF,
      i: () => RF,
      j: () => GF,
      m: () => pF,
      n: () => SF,
      o: () => MF,
      s: () => eF,
      v: () => kF
    });
    var KF = IF(38743),
      sF = IF(39002);
    const AF = 64 * KF.d,
      uF = 40 * KF.g,
      iF = 36 * KF.g,
      bF = 20 * KF.g,
      oF = 2 * KF.g,
      rF = 5 * KF.g;

    function GF(FF) {
      return "footprint" !== FF && "gcPressure" !== FF
    }

    function kF(FF) {
      return GF(FF) ? "wasm memory was refused" : "gcPressure" === FF ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const QF = 2 * KF.g,
      YF = 4 * KF.g,
      zF = 35 * KF.g + QF + YF,
      BF = 6.5 * KF.g,
      JF = 132.5 * KF.d;

    function SF(FF) {
      const cF = BF + (0, sF.m)(FF) + FF * JF;
      return Math.ceil((2 * zF + cF) / AF) * AF
    }
    SF(sF.c), KF.g, KF.g, KF.g;
    const VF = {
        targetBytes: uF,
        leastBytes: bF
      },
      tF = {
        targetBytes: iF,
        leastBytes: bF
      };

    function RF(FF) {
      return {
        targetBytes: FF,
        leastBytes: 0
      }
    }

    function pF(FF) {
      return FF >= sF.c ? VF : tF
    }
    const fF = 2 * AF;

    function MF(FF, cF, IF) {
      return FF + cF + fF > IF
    }
    const eF = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? FF => {
        requestIdleCallback(FF)
      } : null
    };
    class DF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eF;
        this.memory = FF, this.readPeakStoredChunks = cF, this.onError = IF, this.clock = KF, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(FF, cF, IF) {
        this.shedding = {
          shed: FF,
          MG: cF,
          readDistanceInUse: IF
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(FF) {
        this.footprint = FF
      }
      setGcPressure(FF) {
        this.gcPressure = {
          highEpisode: FF,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(FF) {
        this.ceilingBytes = FF, this.call((() => {
          this.memory.setCeiling(FF)
        }), void 0)
      }
      ceilingMayRefuse(FF, cF) {
        var IF;
        return MF(this.memory.memoryBytes(), FF, null !== (IF = this.ceilingBytes) && void 0 !== IF ? IF : cF)
      }
      reserveAtJoin(FF) {
        let {
          targetBytes: cF,
          leastBytes: IF
        } = FF;
        const KF = this.memory.memoryBytes(),
          sF = KF + IF,
          AF = Math.max(cF + (this.ballastOn() ? rF : 0), sF),
          uF = this.call((() => this.memory.reserveUpFront(AF) ? "target" : AF > sF && this.memory.reserveUpFront(sF) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== uF) {
          const FF = "least" === uF ? `took ${sF} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${AF} bytes was refused at ${KF} bytes; ${FF}`)
        }
        return this.joinReserveTaken = uF, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== uF && this.shedFor("joinReserve"), "none" !== uF
      }
      afterFrame() {
        if (this.stopped) return;
        const FF = this.clock.now(),
          cF = null !== this.stepsHeldUntil && FF >= this.stepsHeldUntil;
        if (cF && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && FF >= this.ballastCheckAt && (this.takeBallast(FF), this.stopped)) return;
        const IF = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          KF = cF && "now" === IF ? "none" : IF,
          {
            requestIdle: sF
          } = this.clock;
        "now" === KF || null !== this.pendingSince && FF - this.pendingSince >= 500 ? this.step() : "idle" === KF && null === this.pendingSince && (null === sF ? this.step() : (this.pendingSince = FF, sF((() => {
          null !== this.pendingSince && this.step()
        })))), FF - this.statsAt >= 1e3 && (this.statsAt = FF, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(FF))
      }
      refreshStats() {
        this.call((() => {
          var FF, cF;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (cF = this.shedding.readDistanceInUse()) && void 0 !== cF ? cF : this.distanceInUse);
          null === (FF = this.footprint) || void 0 === FF || FF.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(FF, cF) {
        this.noteWorker(`Mesh${FF}`, cF)
      }
      meshWorkerGone(FF) {
        this.workerGone(`Mesh${FF}`)
      }
      noteWorldgen(FF) {
        this.noteWorker("Worldgen", FF)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(FF, cF) {
        const IF = this.workers.get(FF);
        null !== IF && void 0 !== IF && IF.gone && (this.replacedRefusals.reserves += IF.stats.reservesRefused, this.replacedRefusals.allocations += IF.stats.allocationsRefused), this.workers.set(FF, {
          stats: cF,
          gone: !1
        })
      }
      workerGone(FF) {
        const cF = this.workers.get(FF);
        cF && (cF.gone = !0)
      }
      details() {
        var FF, cF;
        const IF = this.memory.memoryBytes(),
          sF = {
            wasmMemoryNow: `${(0,KF.l)(IF)} MiB`,
            wasmMemoryMiB: String(Math.floor(IF / KF.g))
          };
        null !== this.joinReserveTaken && (sF.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sF.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const AF = this.main;
        if (AF) {
          sF.wasmMemoryMain = LF(AF);
          const FF = Math.max(0, AF.peakLiveBytes - this.ballastPeakBytes),
            cF = 0 === this.peakStoredChunks ? "-" : (FF / this.peakStoredChunks / KF.d).toFixed(1);
          sF.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${cF} KiB`
        }
        for (const [KF, {
            stats: iF,
            gone: bF
          }] of this.workers) sF[`wasmMemory${KF}`] = LF(iF) + (bF ? " (gone)" : "");
        const uF = null !== (FF = null === (cF = this.footprint) || void 0 === cF ? void 0 : cF.describe()) && void 0 !== FF ? FF : null;
        return null !== uF && (sF.wasmMemoryFootprint = uF), sF
      }
      pageKillSnapshot() {
        var FF, cF, IF, sF, AF;
        let uF = (null !== (FF = null === (cF = this.main) || void 0 === cF ? void 0 : cF.reservesRefused) && void 0 !== FF ? FF : 0) + this.replacedRefusals.reserves,
          iF = (null !== (IF = null === (sF = this.main) || void 0 === sF ? void 0 : sF.allocationsRefused) && void 0 !== IF ? IF : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: KF
          }
          of this.workers.values()) uF += KF.reservesRefused, iF += KF.allocationsRefused;
        return {
          wasmMainMiB: Number((0, KF.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, KF.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: uF,
          refusedAllocations: iF,
          sheds: this.sheds,
          ...null === (AF = this.footprint) || void 0 === AF ? void 0 : AF.snapshot()
        }
      }
      workersMemoryBytes() {
        let FF = 0;
        for (const {
            stats: cF,
            gone: IF
          }
          of this.workers.values()) FF += IF ? 0 : cF.memoryBytes;
        return FF
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(FF) {
        const cF = this.gcPressure;
        if (null === cF) return;
        if (null !== cF.nextAt || "undefined" !== typeof document && document.hidden || (cF.nextAt = FF + 6e4), null === cF.nextAt || FF < cF.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const IF = cF.highEpisode();
        null !== IF && IF !== cF.shedEpisode && (cF.shedEpisode = IF, cF.nextAt = FF + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(oF)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(FF) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = FF + 1e3;
        const cF = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, cF)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(FF) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${FF}: frames grow on demand from here`)
      }
      shedFor(FF) {
        const {
          shedding: cF
        } = this;
        if (null === cF) return;
        this.pendingSince = null;
        const IF = this.call((() => cF.shed(FF)), null);
        if (this.stopped) return;
        if (null === IF) return void(GF(FF) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = IF, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const KF = "gcPressure" === FF ? ++this.gcSheds : this.sheds - this.gcSheds;
        cF.MG(FF, KF, this.details())
      }
      call(FF, cF) {
        if (this.stopped) return cF;
        try {
          return FF()
        } catch (IF) {
          return this.stop(), this.onError(IF), cF
        }
      }
    }

    function LF(FF) {
      const cF = (FF, cF) => `${FF}/${(0,KF.l)(cF)}`;
      return `memory ${(0,KF.l)(FF.memoryBytes)} live ${(0,KF.l)(FF.liveBytes)} peak ${(0,KF.l)(FF.peakLiveBytes)} unused ${(0,KF.l)(FF.unusedBytes)} ceiling ${(0,KF.l)(FF.ceilingBytes)} MiB; grows upFront ${cF(FF.grows.upFront,FF.grownBytes.upFront)} ahead ${cF(FF.grows.ahead,FF.grownBytes.ahead)} inFrame ${cF(FF.grows.onDemandInFrame,FF.grownBytes.onDemandInFrame)} other ${cF(FF.grows.onDemand,FF.grownBytes.onDemand)}; refused reserves ${FF.reservesRefused} allocations ${FF.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);