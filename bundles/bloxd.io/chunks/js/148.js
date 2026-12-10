export const id = 148;
export const ids = [148];
export const modules = {
  8963: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      f: () => ON,
      i: () => VN
    });
    var tN = eN(1211);
    class ON extends Error {
      constructor(NN) {
        super("The game server didn't answer in time"), this.leg = NN, this.name = "SeatRequestTimedOut"
      }
    }
    const VN = new class {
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
        for (const NN of this.waiting) NN()
      }
      remove() {
        this.count--
      }
      whenSlow(NN) {
        return this.count > 0 || NN.aborted ? Promise.resolve(!NN.aborted) : new Promise((nN => {
          const eN = () => {
            this.waiting.delete(eN), nN(!NN.aborted)
          };
          this.waiting.add(eN), NN.addEventListener("abort", eN, {
            once: !0
          })
        }))
      }
    };
    class uN {
      constructor(NN) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new tN.c(45e3, NN), this.slow = new tN.c(8e3, (() => {
          this.countedSlow = !0, VN.add()
        }))
      }
      restart() {
        VN.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), VN.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), VN.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, VN.remove())
      }
    }
  },
  39648: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      d: () => ON,
      g: () => VN,
      k: () => uN
    });
    const tN = 1024,
      ON = 1024 * tN;

    function VN(NN) {
      return 2 ** Math.floor(Math.log2(Math.max(1, NN / ON)))
    }

    function uN(NN) {
      return (NN / ON).toFixed(1)
    }
  },
  39976: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => HN,
      f: () => KN,
      g: () => uN,
      i: () => FN,
      l: () => fN,
      n: () => dN
    });
    var tN = eN(888);
    const ON = 32 * eN(39648).d,
      VN = 6144,
      uN = 4608,
      KN = 512,
      HN = function() {
        const NN = dN(tN.d.maxChunkHorizAddDistance + 1, tN.d.maxChunkVertAddDistance + 1);
        let nN = NN;
        for (; rN(nN) < NN;) nN++;
        return nN
      }();

    function FN(NN) {
      return Math.floor(ON * NN / VN)
    }

    function fN(NN) {
      const nN = rN(NN);
      let eN = tN.d.maxChunkHorizAddDistance,
        ON = tN.d.maxChunkVertAddDistance;
      if (dN(eN + 1, ON + 1) <= nN) return null;
      for (; dN(eN + 1, ON + 1) > nN && (eN > 0 || ON > 0);) eN > ON ? eN-- : ON--;
      return {
        horizontal: eN,
        vertical: ON
      }
    }

    function rN(NN) {
      return NN - Math.floor(NN / 6)
    }

    function dN(NN, nN) {
      const eN = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && nN >= 2 && NN >= 2.5,
        tN = Math.max(NN, nN);
      let ON = 0;
      for (let VN = -tN; VN <= tN; VN++)
        for (let uN = -tN; uN <= tN; uN++)
          for (let KN = -tN; KN <= tN; KN++) LN(NN, nN, VN, eN && 1 === Math.abs(uN) ? 0 : uN, KN) && ON++;
      return ON
    }

    function LN(NN, nN, eN, tN, ON) {
      const VN = eN * eN + ON * ON;
      return NN === nN ? VN + tN * tN <= NN * NN : NN > nN ? Math.abs(tN) <= nN && VN + tN * tN <= NN * NN : VN <= NN * NN && VN + tN * tN <= nN * nN
    }
  },
  39967: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => cN,
      g: () => EN,
      h: () => PN,
      i: () => aN,
      m: () => IN,
      n: () => xN,
      p: () => QN
    });
    var tN = eN(888),
      ON = eN(125),
      VN = eN(817),
      uN = eN(954),
      KN = eN(5472),
      HN = eN(6312),
      FN = eN(1069),
      fN = eN(1089),
      rN = eN(6321),
      dN = eN(2895),
      LN = eN(6327),
      BN = eN(39976),
      jN = eN(39980),
      TN = eN(39989);
    const hN = 1048576,
      RN = 1024 * hN,
      XN = 400 * hN,
      YN = 147456,
      gN = .5,
      JN = 2048,
      iN = 1.5 * RN,
      wN = 768 * hN,
      ZN = 560 * hN;

    function bN(NN, nN) {
      const {
        os: eN,
        deviceMemory: tN
      } = NN;
      if (NN.oldIosLowMem) return {
        footprintBytes: ZN,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === eN) switch ((0, uN.d)(NN)) {
        case "ipad_m":
          return {
            footprintBytes: sN(BN.d, nN), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: wN, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: iN, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: wN, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof tN && Number.isFinite(tN) && tN > 0 ? {
        footprintBytes: tN * RN * gN,
        basis: `memory-${tN}`,
        namesLimit: !0
      } : "android" === eN ? {
        footprintBytes: wN,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: sN(BN.g, nN),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function GN(NN) {
      var nN;
      return XN + (0, jN.h)(null !== (nN = NN.jsFloor) && void 0 !== nN ? nN : null) - jN.e
    }

    function sN(NN) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XN) + NN * YN
    }

    function cN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pN(),
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN.siteUsed;
      if ("android" !== NN.os || "mobileAndroid" === nN) return !0;
      const {
        footprintBytes: eN,
        basis: tN
      } = bN(NN, GN(NN));
      return "android" === tN || eN > 2 * RN
    }

    function oN(NN, nN) {
      const eN = Math.min(NN, sN(BN.d, nN));
      return nN + Math.max(0, eN - nN) / 2
    }

    function yN(NN, nN, eN) {
      var ON, VN, uN, HN, FN;
      let fN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const dN = GN(NN);
      let {
        footprintBytes: jN,
        basis: TN,
        namesLimit: hN
      } = bN(NN, dN);
      eN && (jN = oN(jN, dN), TN += "+killed", hN = !0), null !== nN && sN(nN, dN) < jN && (jN = sN(nN, dN), TN += "+learned", hN = !0), TN += (0, LN.x)(null !== (ON = NN.x32) && void 0 !== ON ? ON : null) + (0, rN.k)(null !== (VN = NN.lowRam) && void 0 !== VN ? VN : null) + (0, KN.g)(null !== (uN = NN.jsFloor) && void 0 !== uN ? uN : null), "fix" === NN.x32 && sN(JN, dN) < jN && (jN = sN(JN, dN), hN = !0), fN && (jN = oN(jN, dN), TN += "+refused", hN = !0);
      const RN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XN;
          const eN = Math.floor((NN - nN) / YN);
          return Math.min(BN.d, Math.max(BN.f, eN))
        }(jN, dN),
        gN = hN && RN < BN.d ? Math.min(RN, BN.e) : RN,
        iN = (0, BN.l)(gN);
      return {
        footprintBytes: jN,
        shedFootprintBytes: hN ? Math.max(jN, sN(gN, dN)) : null,
        chunkCap: gN,
        maxHorizDistance: null !== (HN = null === iN || void 0 === iN ? void 0 : iN.horizontal) && void 0 !== HN ? HN : tN.d.maxChunkHorizAddDistance,
        maxVertDistance: null !== (FN = null === iN || void 0 === iN ? void 0 : iN.vertical) && void 0 !== FN ? FN : tN.d.maxChunkVertAddDistance,
        basis: TN
      }
    }
    let CN = null,
      MN = null,
      DN = null;

    function pN() {
      var NN, nN, eN;
      return CN ??= {
        os: (0, ON.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, uN.e)(),
        oldIosLowMem: (0, dN.d)()
      }, {
        ...CN,
        x32: null !== (NN = (0, LN.v)()) && void 0 !== NN ? NN : void 0,
        lowRam: null !== (nN = (0, rN.i)()) && void 0 !== nN ? nN : void 0,
        jsFloor: null !== (eN = (0, KN.e)()) && void 0 !== eN ? eN : void 0
      }
    }

    function vN() {
      return yN(pN(), (0, HN.c)(), (0, FN.M)("wasm").length > 0, QN())
    }

    function IN() {
      return DN ??= (0, TN.l)(yN(pN(), null, !1, QN()).chunkCap), DN
    }
    const SN = "wasmMemoryRecord",
      kN = {
        halvedAt: null,
        reloadSpent: !1
      };

    function UN() {
      let NN = null;
      try {
        var nN;
        NN = JSON.parse(null !== (nN = (0, fN.f)((0, fN.m)(), SN)) && void 0 !== nN ? nN : "null")
      } catch {
        return kN
      }
      if ("object" !== typeof NN || null === NN) return kN;
      const {
        halvedAt: eN,
        reloadSpent: tN
      } = NN;
      return {
        halvedAt: "number" === typeof eN && Number.isFinite(eN) ? eN : null,
        reloadSpent: !0 === tN
      }
    }

    function QN() {
      return null !== UN().halvedAt
    }

    function lN(NN) {
      const nN = (0, fN.m)(),
        eN = JSON.stringify(NN);
      try {
        null === nN || void 0 === nN || nN.setItem(SN, eN)
      } catch {
        return !1
      }
      return (0, fN.f)(nN, SN) === eN
    }

    function xN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eN = UN();
      return null === eN.halvedAt ? lN({
        halvedAt: NN,
        reloadSpent: nN
      }) ? (DN = null, MN = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : eN.reloadSpent ? "spent" : lN({
        ...eN,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function aN() {
      return MN ??= vN(), MN
    }

    function PN() {
      var NN;
      return (null !== (NN = MN) && void 0 !== NN ? NN : vN()).basis
    }

    function EN(NN, nN) {
      return NN.setChunkCap(nN.chunkCap)
    }
  },
  39980: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => rN,
      e: () => uN,
      h: () => fN,
      l: () => FN
    });
    var tN = eN(39648);
    const ON = 216 * tN.d,
      VN = 92 * tN.c,
      uN = 64 * tN.d,
      KN = 136 * tN.d,
      HN = 16 * tN.d;

    function FN() {
      var NN, nN;
      return null !== (NN = null === (nN = performance.memory) || void 0 === nN ? void 0 : nN.RY) && void 0 !== NN ? NN : null
    }

    function fN(NN) {
      return "floor" === NN ? KN : uN
    }
    class rN {
      constructor(NN, nN) {
        this.budgetBytes = NN, this.reads = nN, this.estimate = null, this.shedAt = null
      }
      read(NN) {
        var nN;
        const eN = this.reads.storedChunks(),
          tN = this.reads.gpuBytes(),
          uN = Math.max(null !== (nN = this.reads.jsHeapBytes()) && void 0 !== nN ? nN : 0, this.reads.jsHeapFloorBytes),
          KN = ON + NN + uN + tN + eN * VN;
        this.estimate = {
          wasmBytes: NN,
          jsHeapBytes: uN,
          gpuBytes: tN,
          storedChunks: eN,
          totalBytes: KN
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: NN,
          budgetBytes: nN,
          shedAt: eN
        } = this;
        return !(null === NN || null === nN || NN.totalBytes < nN || null !== eN && NN.totalBytes < eN + HN) && (this.shedAt = NN.totalBytes, !0)
      }
      describe() {
        const {
          estimate: NN,
          budgetBytes: nN
        } = this;
        return null === NN ? null : `estimate ${(0,tN.k)(NN.totalBytes)} MiB of budget ${null===nN?"none":(0,tN.k)(nN)}: wasm ${(0,tN.k)(NN.wasmBytes)} js ${(0,tN.k)(NN.jsHeapBytes)} gpu ${(0,tN.k)(NN.gpuBytes)} chunks ${NN.storedChunks}`
      }
      snapshot() {
        const {
          estimate: NN,
          budgetBytes: nN
        } = this;
        return {
          ...null === NN ? {} : {
            footprintMiB: Number((0, tN.k)(NN.totalBytes)),
            footprintJsMiB: Number((0, tN.k)(NN.jsHeapBytes)),
            gpuMiB: Number((0, tN.k)(NN.gpuBytes)),
            storedChunks: NN.storedChunks
          },
          footprintBudgetMiB: null === nN ? -1 : Number((0, tN.k)(nN))
        }
      }
    }
  },
  39989: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => bN,
      h: () => gN,
      j: () => rN,
      k: () => JN,
      l: () => RN,
      n: () => wN,
      p: () => ZN,
      q: () => dN
    });
    var tN = eN(39648),
      ON = eN(39976);
    const VN = 64 * tN.c,
      uN = 40 * tN.d,
      KN = 36 * tN.d,
      HN = 20 * tN.d,
      FN = 2 * tN.d,
      fN = 5 * tN.d;

    function rN(NN) {
      return "footprint" !== NN && "gcPressure" !== NN
    }

    function dN(NN) {
      return rN(NN) ? "wasm memory was refused" : "gcPressure" === NN ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const LN = 2 * tN.d,
      BN = 4 * tN.d,
      jN = 35 * tN.d + LN + BN,
      TN = 6.5 * tN.d,
      hN = 132.5 * tN.c;

    function RN(NN) {
      const nN = TN + (0, ON.i)(NN) + NN * hN;
      return Math.ceil((2 * jN + nN) / VN) * VN
    }
    RN(ON.d), tN.d, tN.d, tN.d;
    const XN = {
        targetBytes: uN,
        leastBytes: HN
      },
      YN = {
        targetBytes: KN,
        leastBytes: HN
      };

    function gN(NN) {
      return {
        targetBytes: NN,
        leastBytes: 0
      }
    }

    function JN(NN) {
      return NN >= ON.d ? XN : YN
    }
    const iN = 2 * VN;

    function wN(NN, nN, eN) {
      return NN + nN + iN > eN
    }
    const ZN = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? NN => {
        requestIdleCallback(NN)
      } : null
    };
    class bN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZN;
        this.memory = NN, this.readPeakStoredChunks = nN, this.onError = eN, this.clock = tN, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(NN, nN, eN) {
        this.shedding = {
          shed: NN,
          Yr: nN,
          readDistanceInUse: eN
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(NN) {
        this.footprint = NN
      }
      setGcPressure(NN) {
        this.gcPressure = {
          highEpisode: NN,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(NN) {
        this.ceilingBytes = NN, this.call((() => {
          this.memory.setCeiling(NN)
        }), void 0)
      }
      ceilingMayRefuse(NN, nN) {
        var eN;
        return wN(this.memory.memoryBytes(), NN, null !== (eN = this.ceilingBytes) && void 0 !== eN ? eN : nN)
      }
      reserveAtJoin(NN) {
        let {
          targetBytes: nN,
          leastBytes: eN
        } = NN;
        const tN = this.memory.memoryBytes(),
          ON = tN + eN,
          VN = Math.max(nN + (this.ballastOn() ? fN : 0), ON),
          uN = this.call((() => this.memory.reserveUpFront(VN) ? "target" : VN > ON && this.memory.reserveUpFront(ON) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== uN) {
          const NN = "least" === uN ? `took ${ON} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${VN} bytes was refused at ${tN} bytes; ${NN}`)
        }
        return this.joinReserveTaken = uN, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== uN && this.shedFor("joinReserve"), "none" !== uN
      }
      afterFrame() {
        if (this.stopped) return;
        const NN = this.clock.now(),
          nN = null !== this.stepsHeldUntil && NN >= this.stepsHeldUntil;
        if (nN && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && NN >= this.ballastCheckAt && (this.takeBallast(NN), this.stopped)) return;
        const eN = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          tN = nN && "now" === eN ? "none" : eN,
          {
            requestIdle: ON
          } = this.clock;
        "now" === tN || null !== this.pendingSince && NN - this.pendingSince >= 500 ? this.step() : "idle" === tN && null === this.pendingSince && (null === ON ? this.step() : (this.pendingSince = NN, ON((() => {
          null !== this.pendingSince && this.step()
        })))), NN - this.statsAt >= 1e3 && (this.statsAt = NN, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(NN))
      }
      refreshStats() {
        this.call((() => {
          var NN, nN;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (nN = this.shedding.readDistanceInUse()) && void 0 !== nN ? nN : this.distanceInUse);
          null === (NN = this.footprint) || void 0 === NN || NN.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(NN, nN) {
        this.noteWorker(`Mesh${NN}`, nN)
      }
      meshWorkerGone(NN) {
        this.workerGone(`Mesh${NN}`)
      }
      noteWorldgen(NN) {
        this.noteWorker("Worldgen", NN)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(NN, nN) {
        const eN = this.workers.get(NN);
        null !== eN && void 0 !== eN && eN.gone && (this.replacedRefusals.reserves += eN.stats.reservesRefused, this.replacedRefusals.allocations += eN.stats.allocationsRefused), this.workers.set(NN, {
          stats: nN,
          gone: !1
        })
      }
      workerGone(NN) {
        const nN = this.workers.get(NN);
        nN && (nN.gone = !0)
      }
      details() {
        var NN, nN;
        const eN = this.memory.memoryBytes(),
          ON = {
            wasmMemoryNow: `${(0,tN.k)(eN)} MiB`,
            wasmMemoryMiB: String(Math.floor(eN / tN.d))
          };
        null !== this.joinReserveTaken && (ON.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (ON.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const VN = this.main;
        if (VN) {
          ON.wasmMemoryMain = GN(VN);
          const NN = Math.max(0, VN.peakLiveBytes - this.ballastPeakBytes),
            nN = 0 === this.peakStoredChunks ? "-" : (NN / this.peakStoredChunks / tN.c).toFixed(1);
          ON.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${nN} KiB`
        }
        for (const [tN, {
            stats: KN,
            gone: HN
          }] of this.workers) ON[`wasmMemory${tN}`] = GN(KN) + (HN ? " (gone)" : "");
        const uN = null !== (NN = null === (nN = this.footprint) || void 0 === nN ? void 0 : nN.describe()) && void 0 !== NN ? NN : null;
        return null !== uN && (ON.wasmMemoryFootprint = uN), ON
      }
      pageKillSnapshot() {
        var NN, nN, eN, ON, VN;
        let uN = (null !== (NN = null === (nN = this.main) || void 0 === nN ? void 0 : nN.reservesRefused) && void 0 !== NN ? NN : 0) + this.replacedRefusals.reserves,
          KN = (null !== (eN = null === (ON = this.main) || void 0 === ON ? void 0 : ON.allocationsRefused) && void 0 !== eN ? eN : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: tN
          }
          of this.workers.values()) uN += tN.reservesRefused, KN += tN.allocationsRefused;
        return {
          wasmMainMiB: Number((0, tN.k)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, tN.k)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: uN,
          refusedAllocations: KN,
          sheds: this.sheds,
          ...null === (VN = this.footprint) || void 0 === VN ? void 0 : VN.snapshot()
        }
      }
      workersMemoryBytes() {
        let NN = 0;
        for (const {
            stats: nN,
            gone: eN
          }
          of this.workers.values()) NN += eN ? 0 : nN.memoryBytes;
        return NN
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(NN) {
        const nN = this.gcPressure;
        if (null === nN) return;
        if (null !== nN.nextAt || "undefined" !== typeof document && document.hidden || (nN.nextAt = NN + 6e4), null === nN.nextAt || NN < nN.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const eN = nN.highEpisode();
        null !== eN && eN !== nN.shedEpisode && (nN.shedEpisode = eN, nN.nextAt = NN + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(FN)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(NN) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = NN + 1e3;
        const nN = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, nN)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(NN) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${NN}: frames grow on demand from here`)
      }
      shedFor(NN) {
        const {
          shedding: nN
        } = this;
        if (null === nN) return;
        this.pendingSince = null;
        const eN = this.call((() => nN.shed(NN)), null);
        if (this.stopped) return;
        if (null === eN) return void(rN(NN) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = eN, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const tN = "gcPressure" === NN ? ++this.gcSheds : this.sheds - this.gcSheds;
        nN.Yr(NN, tN, this.details())
      }
      call(NN, nN) {
        if (this.stopped) return nN;
        try {
          return NN()
        } catch (eN) {
          return this.stop(), this.onError(eN), nN
        }
      }
    }

    function GN(NN) {
      const nN = (NN, nN) => `${NN}/${(0,tN.k)(nN)}`;
      return `memory ${(0,tN.k)(NN.memoryBytes)} live ${(0,tN.k)(NN.liveBytes)} peak ${(0,tN.k)(NN.peakLiveBytes)} unused ${(0,tN.k)(NN.unusedBytes)} ceiling ${(0,tN.k)(NN.ceilingBytes)} MiB; grows upFront ${nN(NN.grows.upFront,NN.grownBytes.upFront)} ahead ${nN(NN.grows.ahead,NN.grownBytes.ahead)} inFrame ${nN(NN.grows.onDemandInFrame,NN.grownBytes.onDemandInFrame)} other ${nN(NN.grows.onDemand,NN.grownBytes.onDemand)}; refused reserves ${NN.reservesRefused} allocations ${NN.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);