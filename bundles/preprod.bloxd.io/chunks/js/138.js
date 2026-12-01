export const id = 138;
export const ids = [138];
export const modules = {
  7786: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => oF,
      i: () => vF
    });
    var HF = pF(1897);
    class oF extends Error {
      constructor(FF) {
        super("The game server didn't answer in time"), this.leg = FF, this.name = "SeatRequestTimedOut"
      }
    }
    const vF = new class {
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
        return this.count > 0 || FF.aborted ? Promise.resolve(!FF.aborted) : new Promise((jF => {
          const pF = () => {
            this.waiting.delete(pF), jF(!FF.aborted)
          };
          this.waiting.add(pF), FF.addEventListener("abort", pF, {
            once: !0
          })
        }))
      }
    };
    class WF {
      constructor(FF) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new HF.b(45e3, FF), this.slow = new HF.b(8e3, (() => {
          this.countedSlow = !0, vF.add()
        }))
      }
      restart() {
        vF.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), vF.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), vF.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, vF.remove())
      }
    }
  },
  38251: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => oF,
      h: () => vF,
      l: () => WF
    });
    const HF = 1024,
      oF = 1024 * HF;

    function vF(FF) {
      return 2 ** Math.floor(Math.log2(Math.max(1, FF / oF)))
    }

    function WF(FF) {
      return (FF / oF).toFixed(1)
    }
  },
  38497: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => KF,
      j: () => tF,
      l: () => WF,
      p: () => zF,
      q: () => CF,
      r: () => gF
    });
    var HF = pF(182);
    const oF = 32 * pF(38251).g,
      vF = 6144,
      WF = 4608,
      tF = 512,
      KF = function() {
        const FF = gF(HF.i.maxChunkHorizAddDistance + 1, HF.i.maxChunkVertAddDistance + 1);
        let jF = FF;
        for (; qF(jF) < FF;) jF++;
        return jF
      }();

    function zF(FF) {
      return Math.floor(oF * FF / vF)
    }

    function CF(FF) {
      const jF = qF(FF);
      let pF = HF.i.maxChunkHorizAddDistance,
        oF = HF.i.maxChunkVertAddDistance;
      if (gF(pF + 1, oF + 1) <= jF) return null;
      for (; gF(pF + 1, oF + 1) > jF && (pF > 0 || oF > 0);) pF > oF ? pF-- : oF--;
      return {
        horizontal: pF,
        vertical: oF
      }
    }

    function qF(FF) {
      return FF - Math.floor(FF / 6)
    }

    function gF(FF, jF) {
      const pF = Math.max(FF, jF);
      let HF = 0;
      for (let oF = -pF; oF <= pF; oF++)
        for (let vF = -pF; vF <= pF; vF++)
          for (let WF = -pF; WF <= pF; WF++) iF(FF, jF, oF, vF, WF) && HF++;
      return HF
    }

    function iF(FF, jF, pF, HF, oF) {
      const vF = pF * pF + oF * oF;
      return FF === jF ? vF + HF * HF <= FF * FF : FF > jF ? Math.abs(HF) <= jF && vF + HF * HF <= FF * FF : vF <= FF * FF && vF + HF * HF <= jF * jF
    }
  },
  38493: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => mF,
      e: () => SF,
      h: () => GF,
      i: () => eF,
      j: () => VF,
      k: () => UF,
      m: () => BF
    });
    var HF = pF(182),
      oF = pF(84),
      vF = pF(121),
      WF = pF(282),
      tF = pF(4294),
      KF = pF(5497),
      zF = pF(697),
      CF = pF(731),
      qF = pF(5506),
      gF = pF(5517),
      iF = pF(38497),
      lF = pF(38504),
      sF = pF(38506);
    const ZF = 1048576,
      yF = 1024 * ZF,
      JF = 400 * ZF,
      RF = 147456,
      DF = .5,
      hF = 2048,
      bF = 1.5 * yF,
      OF = 768 * ZF;

    function YF(FF, jF) {
      const {
        os: pF,
        deviceMemory: HF
      } = FF;
      if ("ios" === pF) switch ((0, WF.f)(FF)) {
        case "ipad_m":
          return {
            footprintBytes: QF(iF.d, jF), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: OF, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: bF, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: OF, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof HF && Number.isFinite(HF) && HF > 0 ? {
        footprintBytes: HF * yF * DF,
        basis: `memory-${HF}`,
        namesLimit: !0
      } : "android" === pF ? {
        footprintBytes: OF,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: QF(iF.l, jF),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function XF(FF) {
      var jF;
      return JF + (0, lF.f)(null !== (jF = FF.jsFloor) && void 0 !== jF ? jF : null) - lF.c
    }

    function QF(FF) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JF) + FF * RF
    }

    function mF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fF(),
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vF.siteUsed;
      if ("android" !== FF.os || "mobileAndroid" === jF) return !0;
      const {
        footprintBytes: pF,
        basis: HF
      } = YF(FF, XF(FF));
      return "android" === HF || pF > 2 * yF
    }

    function IF(FF, jF) {
      const pF = Math.min(FF, QF(iF.d, jF));
      return jF + Math.max(0, pF - jF) / 2
    }

    function MF(FF, jF, pF) {
      var oF, vF, WF, KF, zF;
      let CF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const lF = XF(FF);
      let {
        footprintBytes: sF,
        basis: ZF,
        namesLimit: yF
      } = YF(FF, lF);
      pF && (sF = IF(sF, lF), ZF += "+killed", yF = !0), null !== jF && QF(jF, lF) < sF && (sF = QF(jF, lF), ZF += "+learned", yF = !0), ZF += (0, gF.D)(null !== (oF = FF.x32) && void 0 !== oF ? oF : null) + (0, qF.i)(null !== (vF = FF.lowRam) && void 0 !== vF ? vF : null) + (0, tF.d)(null !== (WF = FF.jsFloor) && void 0 !== WF ? WF : null), "fix" === FF.x32 && QF(hF, lF) < sF && (sF = QF(hF, lF), yF = !0), CF && (sF = IF(sF, lF), ZF += "+refused", yF = !0);
      const DF = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JF;
          const pF = Math.floor((FF - jF) / RF);
          return Math.min(iF.d, Math.max(iF.j, pF))
        }(sF, lF),
        bF = yF && DF < iF.d ? Math.min(DF, iF.g) : DF,
        OF = (0, iF.q)(bF);
      return {
        footprintBytes: sF,
        shedFootprintBytes: yF ? Math.max(sF, QF(bF, lF)) : null,
        chunkCap: bF,
        maxHorizDistance: null !== (KF = null === OF || void 0 === OF ? void 0 : OF.horizontal) && void 0 !== KF ? KF : HF.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (zF = null === OF || void 0 === OF ? void 0 : OF.vertical) && void 0 !== zF ? zF : HF.i.maxChunkVertAddDistance,
        basis: ZF
      }
    }
    let TF = null,
      LF = null,
      xF = null;

    function fF() {
      var FF, jF, pF;
      return TF ??= {
        os: (0, oF.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, WF.h)()
      }, {
        ...TF,
        x32: null !== (FF = (0, gF.A)()) && void 0 !== FF ? FF : void 0,
        lowRam: null !== (jF = (0, qF.e)()) && void 0 !== jF ? jF : void 0,
        jsFloor: null !== (pF = (0, tF.c)()) && void 0 !== pF ? pF : void 0
      }
    }

    function aF() {
      return MF(fF(), (0, KF.c)(), (0, zF.I)("wasm").length > 0, BF())
    }

    function VF() {
      return xF ??= (0, sF.p)(MF(fF(), null, !1, BF()).chunkCap), xF
    }
    const EF = "wasmMemoryRecord",
      dF = {
        halvedAt: null,
        reloadSpent: !1
      };

    function nF() {
      let FF = null;
      try {
        var jF;
        FF = JSON.parse(null !== (jF = (0, CF.m)((0, CF.t)(), EF)) && void 0 !== jF ? jF : "null")
      } catch {
        return dF
      }
      if ("object" !== typeof FF || null === FF) return dF;
      const {
        halvedAt: pF,
        reloadSpent: HF
      } = FF;
      return {
        halvedAt: "number" === typeof pF && Number.isFinite(pF) ? pF : null,
        reloadSpent: !0 === HF
      }
    }

    function BF() {
      return null !== nF().halvedAt
    }

    function AF(FF) {
      const jF = (0, CF.t)(),
        pF = JSON.stringify(FF);
      try {
        null === jF || void 0 === jF || jF.setItem(EF, pF)
      } catch {
        return !1
      }
      return (0, CF.m)(jF, EF) === pF
    }

    function UF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const pF = nF();
      return null === pF.halvedAt ? AF({
        halvedAt: FF,
        reloadSpent: jF
      }) ? (xF = null, LF = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : pF.reloadSpent ? "spent" : AF({
        ...pF,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function eF() {
      return LF ??= aF(), LF
    }

    function GF() {
      var FF;
      return (null !== (FF = LF) && void 0 !== FF ? FF : aF()).basis
    }

    function SF(FF, jF) {
      return FF.setChunkCap(jF.chunkCap)
    }
  },
  38504: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF,
      c: () => WF,
      f: () => CF,
      i: () => zF
    });
    var HF = pF(38251);
    const oF = 216 * HF.g,
      vF = 92 * HF.d,
      WF = 64 * HF.g,
      tF = 136 * HF.g,
      KF = 16 * HF.g;

    function zF() {
      var FF, jF;
      return null !== (FF = null === (jF = performance.memory) || void 0 === jF ? void 0 : jF.iJ) && void 0 !== FF ? FF : null
    }

    function CF(FF) {
      return "floor" === FF ? tF : WF
    }
    class qF {
      constructor(FF, jF) {
        this.budgetBytes = FF, this.reads = jF, this.estimate = null, this.shedAt = null
      }
      read(FF) {
        var jF;
        const pF = this.reads.storedChunks(),
          HF = this.reads.gpuBytes(),
          WF = Math.max(null !== (jF = this.reads.jsHeapBytes()) && void 0 !== jF ? jF : 0, this.reads.jsHeapFloorBytes),
          tF = oF + FF + WF + HF + pF * vF;
        this.estimate = {
          wasmBytes: FF,
          jsHeapBytes: WF,
          gpuBytes: HF,
          storedChunks: pF,
          totalBytes: tF
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: FF,
          budgetBytes: jF,
          shedAt: pF
        } = this;
        return !(null === FF || null === jF || FF.totalBytes < jF || null !== pF && FF.totalBytes < pF + KF) && (this.shedAt = FF.totalBytes, !0)
      }
      describe() {
        const {
          estimate: FF,
          budgetBytes: jF
        } = this;
        return null === FF ? null : `estimate ${(0,HF.l)(FF.totalBytes)} MiB of budget ${null===jF?"none":(0,HF.l)(jF)}: wasm ${(0,HF.l)(FF.wasmBytes)} js ${(0,HF.l)(FF.jsHeapBytes)} gpu ${(0,HF.l)(FF.gpuBytes)} chunks ${FF.storedChunks}`
      }
      snapshot() {
        const {
          estimate: FF,
          budgetBytes: jF
        } = this;
        return {
          ...null === FF ? {} : {
            footprintMiB: Number((0, HF.l)(FF.totalBytes)),
            footprintJsMiB: Number((0, HF.l)(FF.jsHeapBytes)),
            gpuMiB: Number((0, HF.l)(FF.gpuBytes)),
            storedChunks: FF.storedChunks
          },
          footprintBudgetMiB: null === jF ? -1 : Number((0, HF.l)(jF))
        }
      }
    }
  },
  38506: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => gF,
      c: () => QF,
      h: () => hF,
      i: () => qF,
      m: () => bF,
      p: () => JF,
      r: () => YF,
      x: () => XF
    });
    var HF = pF(38251),
      oF = pF(38497);
    const vF = 64 * HF.d,
      WF = 40 * HF.g,
      tF = 36 * HF.g,
      KF = 20 * HF.g,
      zF = 2 * HF.g,
      CF = 5 * HF.g;

    function qF(FF) {
      return "footprint" !== FF && "gcPressure" !== FF
    }

    function gF(FF) {
      return qF(FF) ? "wasm memory was refused" : "gcPressure" === FF ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const iF = 2 * HF.g,
      lF = 4 * HF.g,
      sF = 35 * HF.g + iF + lF,
      ZF = 6.5 * HF.g,
      yF = 132.5 * HF.d;

    function JF(FF) {
      const jF = ZF + (0, oF.p)(FF) + FF * yF;
      return Math.ceil((2 * sF + jF) / vF) * vF
    }
    JF(oF.d), HF.g, HF.g, HF.g;
    const RF = {
        targetBytes: WF,
        leastBytes: KF
      },
      DF = {
        targetBytes: tF,
        leastBytes: KF
      };

    function hF(FF) {
      return {
        targetBytes: FF,
        leastBytes: 0
      }
    }

    function bF(FF) {
      return FF >= oF.d ? RF : DF
    }
    const OF = 2 * vF;

    function YF(FF, jF, pF) {
      return FF + jF + OF > pF
    }
    const XF = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? FF => {
        requestIdleCallback(FF)
      } : null
    };
    class QF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XF;
        this.memory = FF, this.readPeakStoredChunks = jF, this.onError = pF, this.clock = HF, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(FF, jF, pF) {
        this.shedding = {
          shed: FF,
          qq: jF,
          readDistanceInUse: pF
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
      ceilingMayRefuse(FF, jF) {
        var pF;
        return YF(this.memory.memoryBytes(), FF, null !== (pF = this.ceilingBytes) && void 0 !== pF ? pF : jF)
      }
      reserveAtJoin(FF) {
        let {
          targetBytes: jF,
          leastBytes: pF
        } = FF;
        const HF = this.memory.memoryBytes(),
          oF = HF + pF,
          vF = Math.max(jF + (this.ballastOn() ? CF : 0), oF),
          WF = this.call((() => this.memory.reserveUpFront(vF) ? "target" : vF > oF && this.memory.reserveUpFront(oF) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== WF) {
          const FF = "least" === WF ? `took ${oF} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${vF} bytes was refused at ${HF} bytes; ${FF}`)
        }
        return this.joinReserveTaken = WF, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== WF && this.shedFor("joinReserve"), "none" !== WF
      }
      afterFrame() {
        if (this.stopped) return;
        const FF = this.clock.now(),
          jF = null !== this.stepsHeldUntil && FF >= this.stepsHeldUntil;
        if (jF && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && FF >= this.ballastCheckAt && (this.takeBallast(FF), this.stopped)) return;
        const pF = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          HF = jF && "now" === pF ? "none" : pF,
          {
            requestIdle: oF
          } = this.clock;
        "now" === HF || null !== this.pendingSince && FF - this.pendingSince >= 500 ? this.step() : "idle" === HF && null === this.pendingSince && (null === oF ? this.step() : (this.pendingSince = FF, oF((() => {
          null !== this.pendingSince && this.step()
        })))), FF - this.statsAt >= 1e3 && (this.statsAt = FF, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(FF))
      }
      refreshStats() {
        this.call((() => {
          var FF, jF;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (jF = this.shedding.readDistanceInUse()) && void 0 !== jF ? jF : this.distanceInUse);
          null === (FF = this.footprint) || void 0 === FF || FF.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(FF, jF) {
        this.noteWorker(`Mesh${FF}`, jF)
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
      noteWorker(FF, jF) {
        const pF = this.workers.get(FF);
        null !== pF && void 0 !== pF && pF.gone && (this.replacedRefusals.reserves += pF.stats.reservesRefused, this.replacedRefusals.allocations += pF.stats.allocationsRefused), this.workers.set(FF, {
          stats: jF,
          gone: !1
        })
      }
      workerGone(FF) {
        const jF = this.workers.get(FF);
        jF && (jF.gone = !0)
      }
      details() {
        var FF, jF;
        const pF = this.memory.memoryBytes(),
          oF = {
            wasmMemoryNow: `${(0,HF.l)(pF)} MiB`,
            wasmMemoryMiB: String(Math.floor(pF / HF.g))
          };
        null !== this.joinReserveTaken && (oF.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (oF.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const vF = this.main;
        if (vF) {
          oF.wasmMemoryMain = mF(vF);
          const FF = Math.max(0, vF.peakLiveBytes - this.ballastPeakBytes),
            jF = 0 === this.peakStoredChunks ? "-" : (FF / this.peakStoredChunks / HF.d).toFixed(1);
          oF.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${jF} KiB`
        }
        for (const [HF, {
            stats: tF,
            gone: KF
          }] of this.workers) oF[`wasmMemory${HF}`] = mF(tF) + (KF ? " (gone)" : "");
        const WF = null !== (FF = null === (jF = this.footprint) || void 0 === jF ? void 0 : jF.describe()) && void 0 !== FF ? FF : null;
        return null !== WF && (oF.wasmMemoryFootprint = WF), oF
      }
      pageKillSnapshot() {
        var FF, jF, pF, oF, vF;
        let WF = (null !== (FF = null === (jF = this.main) || void 0 === jF ? void 0 : jF.reservesRefused) && void 0 !== FF ? FF : 0) + this.replacedRefusals.reserves,
          tF = (null !== (pF = null === (oF = this.main) || void 0 === oF ? void 0 : oF.allocationsRefused) && void 0 !== pF ? pF : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: HF
          }
          of this.workers.values()) WF += HF.reservesRefused, tF += HF.allocationsRefused;
        return {
          wasmMainMiB: Number((0, HF.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, HF.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: WF,
          refusedAllocations: tF,
          sheds: this.sheds,
          ...null === (vF = this.footprint) || void 0 === vF ? void 0 : vF.snapshot()
        }
      }
      workersMemoryBytes() {
        let FF = 0;
        for (const {
            stats: jF,
            gone: pF
          }
          of this.workers.values()) FF += pF ? 0 : jF.memoryBytes;
        return FF
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(FF) {
        const jF = this.gcPressure;
        if (null === jF) return;
        if (null !== jF.nextAt || "undefined" !== typeof document && document.hidden || (jF.nextAt = FF + 6e4), null === jF.nextAt || FF < jF.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const pF = jF.highEpisode();
        null !== pF && pF !== jF.shedEpisode && (jF.shedEpisode = pF, jF.nextAt = FF + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(zF)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(FF) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = FF + 1e3;
        const jF = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, jF)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(FF) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${FF}: frames grow on demand from here`)
      }
      shedFor(FF) {
        const {
          shedding: jF
        } = this;
        if (null === jF) return;
        this.pendingSince = null;
        const pF = this.call((() => jF.shed(FF)), null);
        if (this.stopped) return;
        if (null === pF) return void(qF(FF) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = pF, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const HF = "gcPressure" === FF ? ++this.gcSheds : this.sheds - this.gcSheds;
        jF.qq(FF, HF, this.details())
      }
      call(FF, jF) {
        if (this.stopped) return jF;
        try {
          return FF()
        } catch (pF) {
          return this.stop(), this.onError(pF), jF
        }
      }
    }

    function mF(FF) {
      const jF = (FF, jF) => `${FF}/${(0,HF.l)(jF)}`;
      return `memory ${(0,HF.l)(FF.memoryBytes)} live ${(0,HF.l)(FF.liveBytes)} peak ${(0,HF.l)(FF.peakLiveBytes)} unused ${(0,HF.l)(FF.unusedBytes)} ceiling ${(0,HF.l)(FF.ceilingBytes)} MiB; grows upFront ${jF(FF.grows.upFront,FF.grownBytes.upFront)} ahead ${jF(FF.grows.ahead,FF.grownBytes.ahead)} inFrame ${jF(FF.grows.onDemandInFrame,FF.grownBytes.onDemandInFrame)} other ${jF(FF.grows.onDemand,FF.grownBytes.onDemand)}; refused reserves ${FF.reservesRefused} allocations ${FF.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);