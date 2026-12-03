export const id = 142;
export const ids = [142];
export const modules = {
  8238: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => QI,
      l: () => TI
    });
    var WI = sI(928);
    class QI extends Error {
      constructor(II) {
        super("The game server didn't answer in time"), this.leg = II, this.name = "SeatRequestTimedOut"
      }
    }
    const TI = new class {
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
        for (const II of this.waiting) II()
      }
      remove() {
        this.count--
      }
      whenSlow(II) {
        return this.count > 0 || II.aborted ? Promise.resolve(!II.aborted) : new Promise((RI => {
          const sI = () => {
            this.waiting.delete(sI), RI(!II.aborted)
          };
          this.waiting.add(sI), II.addEventListener("abort", sI, {
            once: !0
          })
        }))
      }
    };
    class eI {
      constructor(II) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new WI.e(45e3, II), this.slow = new WI.e(8e3, (() => {
          this.countedSlow = !0, TI.add()
        }))
      }
      restart() {
        TI.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), TI.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), TI.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, TI.remove())
      }
    }
  },
  38883: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => QI,
      f: () => TI,
      g: () => eI
    });
    const WI = 1024,
      QI = 1024 * WI;

    function TI(II) {
      return 2 ** Math.floor(Math.log2(Math.max(1, II / QI)))
    }

    function eI(II) {
      return (II / QI).toFixed(1)
    }
  },
  39156: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => MI,
      g: () => gI,
      h: () => eI,
      l: () => OI,
      m: () => lI,
      o: () => cI
    });
    var WI = sI(237);
    const QI = 32 * sI(38883).d,
      TI = 6144,
      eI = 4608,
      gI = 512,
      MI = function() {
        const II = cI(WI.i.maxChunkHorizAddDistance + 1, WI.i.maxChunkVertAddDistance + 1);
        let RI = II;
        for (; AI(RI) < II;) RI++;
        return RI
      }();

    function OI(II) {
      return Math.floor(QI * II / TI)
    }

    function lI(II) {
      const RI = AI(II);
      let sI = WI.i.maxChunkHorizAddDistance,
        QI = WI.i.maxChunkVertAddDistance;
      if (cI(sI + 1, QI + 1) <= RI) return null;
      for (; cI(sI + 1, QI + 1) > RI && (sI > 0 || QI > 0);) sI > QI ? sI-- : QI--;
      return {
        horizontal: sI,
        vertical: QI
      }
    }

    function AI(II) {
      return II - Math.floor(II / 6)
    }

    function cI(II, RI) {
      const sI = Math.max(II, RI);
      let WI = 0;
      for (let QI = -sI; QI <= sI; QI++)
        for (let TI = -sI; TI <= sI; TI++)
          for (let eI = -sI; eI <= sI; eI++) zI(II, RI, QI, TI, eI) && WI++;
      return WI
    }

    function zI(II, RI, sI, WI, QI) {
      const TI = sI * sI + QI * QI;
      return II === RI ? TI + WI * WI <= II * II : II > RI ? Math.abs(WI) <= RI && TI + WI * WI <= II * II : TI <= II * II && TI + WI * WI <= RI * RI
    }
  },
  39152: (II, RI, sI) => {
    sI.d(RI, {
      e: () => rI,
      i: () => GI,
      l: () => UI,
      o: () => YI,
      q: () => iI,
      u: () => fI,
      x: () => BI
    });
    var WI = sI(237),
      QI = sI(117),
      TI = sI(157),
      eI = sI(350),
      gI = sI(4697),
      MI = sI(5828),
      OI = sI(781),
      lI = sI(819),
      AI = sI(5833),
      cI = sI(5847),
      zI = sI(39156),
      JI = sI(39163),
      qI = sI(39172);
    const XI = 1048576,
      wI = 1024 * XI,
      EI = 400 * XI,
      kI = 147456,
      bI = .5,
      xI = 2048,
      SI = 1.5 * wI,
      HI = 768 * XI;

    function pI(II, RI) {
      const {
        os: sI,
        deviceMemory: WI
      } = II;
      if ("ios" === sI) switch ((0, eI.e)(II)) {
        case "ipad_m":
          return {
            footprintBytes: KI(zI.d, RI), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: HI, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: SI, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: HI, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof WI && Number.isFinite(WI) && WI > 0 ? {
        footprintBytes: WI * wI * bI,
        basis: `memory-${WI}`,
        namesLimit: !0
      } : "android" === sI ? {
        footprintBytes: HI,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: KI(zI.h, RI),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function vI(II) {
      var RI;
      return EI + (0, JI.g)(null !== (RI = II.jsFloor) && void 0 !== RI ? RI : null) - JI.f
    }

    function KI(II) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI) + II * kI
    }

    function rI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CI(),
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.siteUsed;
      if ("android" !== II.os || "mobileAndroid" === RI) return !0;
      const {
        footprintBytes: sI,
        basis: WI
      } = pI(II, vI(II));
      return "android" === WI || sI > 2 * wI
    }

    function dI(II, RI) {
      const sI = Math.min(II, KI(zI.d, RI));
      return RI + Math.max(0, sI - RI) / 2
    }

    function jI(II, RI, sI) {
      var QI, TI, eI, MI, OI;
      let lI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const JI = vI(II);
      let {
        footprintBytes: qI,
        basis: XI,
        namesLimit: wI
      } = pI(II, JI);
      sI && (qI = dI(qI, JI), XI += "+killed", wI = !0), null !== RI && KI(RI, JI) < qI && (qI = KI(RI, JI), XI += "+learned", wI = !0), XI += (0, cI.y)(null !== (QI = II.x32) && void 0 !== QI ? QI : null) + (0, AI.g)(null !== (TI = II.lowRam) && void 0 !== TI ? TI : null) + (0, gI.f)(null !== (eI = II.jsFloor) && void 0 !== eI ? eI : null), "fix" === II.x32 && KI(xI, JI) < qI && (qI = KI(xI, JI), wI = !0), lI && (qI = dI(qI, JI), XI += "+refused", wI = !0);
      const bI = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI;
          const sI = Math.floor((II - RI) / kI);
          return Math.min(zI.d, Math.max(zI.g, sI))
        }(qI, JI),
        SI = wI && bI < zI.d ? Math.min(bI, zI.e) : bI,
        HI = (0, zI.m)(SI);
      return {
        footprintBytes: qI,
        shedFootprintBytes: wI ? Math.max(qI, KI(SI, JI)) : null,
        chunkCap: SI,
        maxHorizDistance: null !== (MI = null === HI || void 0 === HI ? void 0 : HI.horizontal) && void 0 !== MI ? MI : WI.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (OI = null === HI || void 0 === HI ? void 0 : HI.vertical) && void 0 !== OI ? OI : WI.i.maxChunkVertAddDistance,
        basis: XI
      }
    }
    let nI = null,
      ZI = null,
      LI = null;

    function CI() {
      var II, RI, sI;
      return nI ??= {
        os: (0, QI.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, eI.f)()
      }, {
        ...nI,
        x32: null !== (II = (0, cI.x)()) && void 0 !== II ? II : void 0,
        lowRam: null !== (RI = (0, AI.e)()) && void 0 !== RI ? RI : void 0,
        jsFloor: null !== (sI = (0, gI.b)()) && void 0 !== sI ? sI : void 0
      }
    }

    function FI() {
      return jI(CI(), (0, MI.g)(), (0, OI.K)("wasm").length > 0, BI())
    }

    function iI() {
      return LI ??= (0, qI.q)(jI(CI(), null, !1, BI()).chunkCap), LI
    }
    const mI = "wasmMemoryRecord",
      VI = {
        halvedAt: null,
        reloadSpent: !1
      };

    function DI() {
      let II = null;
      try {
        var RI;
        II = JSON.parse(null !== (RI = (0, lI.m)((0, lI.u)(), mI)) && void 0 !== RI ? RI : "null")
      } catch {
        return VI
      }
      if ("object" !== typeof II || null === II) return VI;
      const {
        halvedAt: sI,
        reloadSpent: WI
      } = II;
      return {
        halvedAt: "number" === typeof sI && Number.isFinite(sI) ? sI : null,
        reloadSpent: !0 === WI
      }
    }

    function BI() {
      return null !== DI().halvedAt
    }

    function tI(II) {
      const RI = (0, lI.u)(),
        sI = JSON.stringify(II);
      try {
        null === RI || void 0 === RI || RI.setItem(mI, sI)
      } catch {
        return !1
      }
      return (0, lI.m)(RI, mI) === sI
    }

    function fI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const sI = DI();
      return null === sI.halvedAt ? tI({
        halvedAt: II,
        reloadSpent: RI
      }) ? (LI = null, ZI = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : sI.reloadSpent ? "spent" : tI({
        ...sI,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function YI() {
      return ZI ??= FI(), ZI
    }

    function UI() {
      var II;
      return (null !== (II = ZI) && void 0 !== II ? II : FI()).basis
    }

    function GI(II, RI) {
      return II.setChunkCap(RI.chunkCap)
    }
  },
  39163: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => eI,
      g: () => lI,
      j: () => OI
    });
    var WI = sI(38883);
    const QI = 216 * WI.d,
      TI = 92 * WI.c,
      eI = 64 * WI.d,
      gI = 136 * WI.d,
      MI = 16 * WI.d;

    function OI() {
      var II, RI;
      return null !== (II = null === (RI = performance.memory) || void 0 === RI ? void 0 : RI.pE) && void 0 !== II ? II : null
    }

    function lI(II) {
      return "floor" === II ? gI : eI
    }
    class AI {
      constructor(II, RI) {
        this.budgetBytes = II, this.reads = RI, this.estimate = null, this.shedAt = null
      }
      read(II) {
        var RI;
        const sI = this.reads.storedChunks(),
          WI = this.reads.gpuBytes(),
          eI = Math.max(null !== (RI = this.reads.jsHeapBytes()) && void 0 !== RI ? RI : 0, this.reads.jsHeapFloorBytes),
          gI = QI + II + eI + WI + sI * TI;
        this.estimate = {
          wasmBytes: II,
          jsHeapBytes: eI,
          gpuBytes: WI,
          storedChunks: sI,
          totalBytes: gI
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: II,
          budgetBytes: RI,
          shedAt: sI
        } = this;
        return !(null === II || null === RI || II.totalBytes < RI || null !== sI && II.totalBytes < sI + MI) && (this.shedAt = II.totalBytes, !0)
      }
      describe() {
        const {
          estimate: II,
          budgetBytes: RI
        } = this;
        return null === II ? null : `estimate ${(0,WI.g)(II.totalBytes)} MiB of budget ${null===RI?"none":(0,WI.g)(RI)}: wasm ${(0,WI.g)(II.wasmBytes)} js ${(0,WI.g)(II.jsHeapBytes)} gpu ${(0,WI.g)(II.gpuBytes)} chunks ${II.storedChunks}`
      }
      snapshot() {
        const {
          estimate: II,
          budgetBytes: RI
        } = this;
        return {
          ...null === II ? {} : {
            footprintMiB: Number((0, WI.g)(II.totalBytes)),
            footprintJsMiB: Number((0, WI.g)(II.jsHeapBytes)),
            gpuMiB: Number((0, WI.g)(II.gpuBytes)),
            storedChunks: II.storedChunks
          },
          footprintBudgetMiB: null === RI ? -1 : Number((0, WI.g)(RI))
        }
      }
    }
  },
  39172: (II, RI, sI) => {
    sI.d(RI, {
      A: () => cI,
      d: () => KI,
      h: () => xI,
      j: () => AI,
      n: () => SI,
      q: () => EI,
      s: () => pI,
      y: () => vI
    });
    var WI = sI(38883),
      QI = sI(39156);
    const TI = 64 * WI.c,
      eI = 40 * WI.d,
      gI = 36 * WI.d,
      MI = 20 * WI.d,
      OI = 2 * WI.d,
      lI = 5 * WI.d;

    function AI(II) {
      return "footprint" !== II && "gcPressure" !== II
    }

    function cI(II) {
      return AI(II) ? "wasm memory was refused" : "gcPressure" === II ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const zI = 2 * WI.d,
      JI = 4 * WI.d,
      qI = 35 * WI.d + zI + JI,
      XI = 6.5 * WI.d,
      wI = 132.5 * WI.c;

    function EI(II) {
      const RI = XI + (0, QI.l)(II) + II * wI;
      return Math.ceil((2 * qI + RI) / TI) * TI
    }
    EI(QI.d), WI.d, WI.d, WI.d;
    const kI = {
        targetBytes: eI,
        leastBytes: MI
      },
      bI = {
        targetBytes: gI,
        leastBytes: MI
      };

    function xI(II) {
      return {
        targetBytes: II,
        leastBytes: 0
      }
    }

    function SI(II) {
      return II >= QI.d ? kI : bI
    }
    const HI = 2 * TI;

    function pI(II, RI, sI) {
      return II + RI + HI > sI
    }
    const vI = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? II => {
        requestIdleCallback(II)
      } : null
    };
    class KI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vI;
        this.memory = II, this.readPeakStoredChunks = RI, this.onError = sI, this.clock = WI, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(II, RI, sI) {
        this.shedding = {
          shed: II,
          cA: RI,
          readDistanceInUse: sI
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(II) {
        this.footprint = II
      }
      setGcPressure(II) {
        this.gcPressure = {
          highEpisode: II,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(II) {
        this.ceilingBytes = II, this.call((() => {
          this.memory.setCeiling(II)
        }), void 0)
      }
      ceilingMayRefuse(II, RI) {
        var sI;
        return pI(this.memory.memoryBytes(), II, null !== (sI = this.ceilingBytes) && void 0 !== sI ? sI : RI)
      }
      reserveAtJoin(II) {
        let {
          targetBytes: RI,
          leastBytes: sI
        } = II;
        const WI = this.memory.memoryBytes(),
          QI = WI + sI,
          TI = Math.max(RI + (this.ballastOn() ? lI : 0), QI),
          eI = this.call((() => this.memory.reserveUpFront(TI) ? "target" : TI > QI && this.memory.reserveUpFront(QI) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== eI) {
          const II = "least" === eI ? `took ${QI} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${TI} bytes was refused at ${WI} bytes; ${II}`)
        }
        return this.joinReserveTaken = eI, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== eI && this.shedFor("joinReserve"), "none" !== eI
      }
      afterFrame() {
        if (this.stopped) return;
        const II = this.clock.now(),
          RI = null !== this.stepsHeldUntil && II >= this.stepsHeldUntil;
        if (RI && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && II >= this.ballastCheckAt && (this.takeBallast(II), this.stopped)) return;
        const sI = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          WI = RI && "now" === sI ? "none" : sI,
          {
            requestIdle: QI
          } = this.clock;
        "now" === WI || null !== this.pendingSince && II - this.pendingSince >= 500 ? this.step() : "idle" === WI && null === this.pendingSince && (null === QI ? this.step() : (this.pendingSince = II, QI((() => {
          null !== this.pendingSince && this.step()
        })))), II - this.statsAt >= 1e3 && (this.statsAt = II, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(II))
      }
      refreshStats() {
        this.call((() => {
          var II, RI;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (RI = this.shedding.readDistanceInUse()) && void 0 !== RI ? RI : this.distanceInUse);
          null === (II = this.footprint) || void 0 === II || II.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(II, RI) {
        this.noteWorker(`Mesh${II}`, RI)
      }
      meshWorkerGone(II) {
        this.workerGone(`Mesh${II}`)
      }
      noteWorldgen(II) {
        this.noteWorker("Worldgen", II)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(II, RI) {
        const sI = this.workers.get(II);
        null !== sI && void 0 !== sI && sI.gone && (this.replacedRefusals.reserves += sI.stats.reservesRefused, this.replacedRefusals.allocations += sI.stats.allocationsRefused), this.workers.set(II, {
          stats: RI,
          gone: !1
        })
      }
      workerGone(II) {
        const RI = this.workers.get(II);
        RI && (RI.gone = !0)
      }
      details() {
        var II, RI;
        const sI = this.memory.memoryBytes(),
          QI = {
            wasmMemoryNow: `${(0,WI.g)(sI)} MiB`,
            wasmMemoryMiB: String(Math.floor(sI / WI.d))
          };
        null !== this.joinReserveTaken && (QI.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (QI.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const TI = this.main;
        if (TI) {
          QI.wasmMemoryMain = rI(TI);
          const II = Math.max(0, TI.peakLiveBytes - this.ballastPeakBytes),
            RI = 0 === this.peakStoredChunks ? "-" : (II / this.peakStoredChunks / WI.c).toFixed(1);
          QI.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${RI} KiB`
        }
        for (const [WI, {
            stats: gI,
            gone: MI
          }] of this.workers) QI[`wasmMemory${WI}`] = rI(gI) + (MI ? " (gone)" : "");
        const eI = null !== (II = null === (RI = this.footprint) || void 0 === RI ? void 0 : RI.describe()) && void 0 !== II ? II : null;
        return null !== eI && (QI.wasmMemoryFootprint = eI), QI
      }
      pageKillSnapshot() {
        var II, RI, sI, QI, TI;
        let eI = (null !== (II = null === (RI = this.main) || void 0 === RI ? void 0 : RI.reservesRefused) && void 0 !== II ? II : 0) + this.replacedRefusals.reserves,
          gI = (null !== (sI = null === (QI = this.main) || void 0 === QI ? void 0 : QI.allocationsRefused) && void 0 !== sI ? sI : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: WI
          }
          of this.workers.values()) eI += WI.reservesRefused, gI += WI.allocationsRefused;
        return {
          wasmMainMiB: Number((0, WI.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, WI.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: eI,
          refusedAllocations: gI,
          sheds: this.sheds,
          ...null === (TI = this.footprint) || void 0 === TI ? void 0 : TI.snapshot()
        }
      }
      workersMemoryBytes() {
        let II = 0;
        for (const {
            stats: RI,
            gone: sI
          }
          of this.workers.values()) II += sI ? 0 : RI.memoryBytes;
        return II
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(II) {
        const RI = this.gcPressure;
        if (null === RI) return;
        if (null !== RI.nextAt || "undefined" !== typeof document && document.hidden || (RI.nextAt = II + 6e4), null === RI.nextAt || II < RI.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const sI = RI.highEpisode();
        null !== sI && sI !== RI.shedEpisode && (RI.shedEpisode = sI, RI.nextAt = II + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(OI)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(II) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = II + 1e3;
        const RI = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, RI)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(II) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${II}: frames grow on demand from here`)
      }
      shedFor(II) {
        const {
          shedding: RI
        } = this;
        if (null === RI) return;
        this.pendingSince = null;
        const sI = this.call((() => RI.shed(II)), null);
        if (this.stopped) return;
        if (null === sI) return void(AI(II) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = sI, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const WI = "gcPressure" === II ? ++this.gcSheds : this.sheds - this.gcSheds;
        RI.cA(II, WI, this.details())
      }
      call(II, RI) {
        if (this.stopped) return RI;
        try {
          return II()
        } catch (sI) {
          return this.stop(), this.onError(sI), RI
        }
      }
    }

    function rI(II) {
      const RI = (II, RI) => `${II}/${(0,WI.g)(RI)}`;
      return `memory ${(0,WI.g)(II.memoryBytes)} live ${(0,WI.g)(II.liveBytes)} peak ${(0,WI.g)(II.peakLiveBytes)} unused ${(0,WI.g)(II.unusedBytes)} ceiling ${(0,WI.g)(II.ceilingBytes)} MiB; grows upFront ${RI(II.grows.upFront,II.grownBytes.upFront)} ahead ${RI(II.grows.ahead,II.grownBytes.ahead)} inFrame ${RI(II.grows.onDemandInFrame,II.grownBytes.onDemandInFrame)} other ${RI(II.grows.onDemand,II.grownBytes.onDemand)}; refused reserves ${II.reservesRefused} allocations ${II.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);