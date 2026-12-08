export const id = 148;
export const ids = [148];
export const modules = {
  8550: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      e: () => fP,
      f: () => sP
    });
    var AP = RP(1205);
    class fP extends Error {
      constructor(PP) {
        super("The game server didn't answer in time"), this.leg = PP, this.name = "SeatRequestTimedOut"
      }
    }
    const sP = new class {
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
        for (const PP of this.waiting) PP()
      }
      remove() {
        this.count--
      }
      whenSlow(PP) {
        return this.count > 0 || PP.aborted ? Promise.resolve(!PP.aborted) : new Promise((JP => {
          const RP = () => {
            this.waiting.delete(RP), JP(!PP.aborted)
          };
          this.waiting.add(RP), PP.addEventListener("abort", RP, {
            once: !0
          })
        }))
      }
    };
    class SP {
      constructor(PP) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new AP.d(45e3, PP), this.slow = new AP.d(8e3, (() => {
          this.countedSlow = !0, sP.add()
        }))
      }
      restart() {
        sP.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), sP.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), sP.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, sP.remove())
      }
    }
  },
  39411: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      h: () => fP,
      k: () => sP,
      o: () => SP
    });
    const AP = 1024,
      fP = 1024 * AP;

    function sP(PP) {
      return 2 ** Math.floor(Math.log2(Math.max(1, PP / fP)))
    }

    function SP(PP) {
      return (PP / fP).toFixed(1)
    }
  },
  39699: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => lP,
      j: () => GP,
      m: () => SP,
      p: () => wP,
      r: () => IP,
      u: () => jP
    });
    var AP = RP(898);
    const fP = 32 * RP(39411).h,
      sP = 6144,
      SP = 4608,
      GP = 512,
      lP = function() {
        const PP = jP(AP.d.maxChunkHorizAddDistance + 1, AP.d.maxChunkVertAddDistance + 1);
        let JP = PP;
        for (; gP(JP) < PP;) JP++;
        return JP
      }();

    function wP(PP) {
      return Math.floor(fP * PP / sP)
    }

    function IP(PP) {
      const JP = gP(PP);
      let RP = AP.d.maxChunkHorizAddDistance,
        fP = AP.d.maxChunkVertAddDistance;
      if (jP(RP + 1, fP + 1) <= JP) return null;
      for (; jP(RP + 1, fP + 1) > JP && (RP > 0 || fP > 0);) RP > fP ? RP-- : fP--;
      return {
        horizontal: RP,
        vertical: fP
      }
    }

    function gP(PP) {
      return PP - Math.floor(PP / 6)
    }

    function jP(PP, JP) {
      const RP = Math.max(PP, JP);
      let AP = 0;
      for (let fP = -RP; fP <= RP; fP++)
        for (let sP = -RP; sP <= RP; sP++)
          for (let SP = -RP; SP <= RP; SP++) vP(PP, JP, fP, sP, SP) && AP++;
      return AP
    }

    function vP(PP, JP, RP, AP, fP) {
      const sP = RP * RP + fP * fP;
      return PP === JP ? sP + AP * AP <= PP * PP : PP > JP ? Math.abs(AP) <= JP && sP + AP * AP <= PP * PP : sP <= PP * PP && sP + AP * AP <= JP * JP
    }
  },
  39691: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => mP,
      g: () => UP,
      h: () => MP,
      i: () => CP,
      l: () => kP,
      n: () => QP,
      r: () => KP
    });
    var AP = RP(898),
      fP = RP(115),
      sP = RP(832),
      SP = RP(970),
      GP = RP(5176),
      lP = RP(5978),
      wP = RP(1059),
      IP = RP(1086),
      gP = RP(5986),
      jP = RP(4495),
      vP = RP(5993),
      yP = RP(39699),
      zP = RP(39706),
      pP = RP(39714);
    const xP = 1048576,
      LP = 1024 * xP,
      HP = 400 * xP,
      ZP = 147456,
      nP = .5,
      DP = 2048,
      TP = 1.5 * LP,
      hP = 768 * xP,
      aP = 560 * xP;

    function YP(PP, JP) {
      const {
        os: RP,
        deviceMemory: AP
      } = PP;
      if (PP.oldIosLowMem) return {
        footprintBytes: aP,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === RP) switch ((0, SP.f)(PP)) {
        case "ipad_m":
          return {
            footprintBytes: WP(yP.c, JP), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: hP, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: TP, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: hP, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof AP && Number.isFinite(AP) && AP > 0 ? {
        footprintBytes: AP * LP * nP,
        basis: `memory-${AP}`,
        namesLimit: !0
      } : "android" === RP ? {
        footprintBytes: hP,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: WP(yP.m, JP),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function iP(PP) {
      var JP;
      return HP + (0, zP.k)(null !== (JP = PP.jsFloor) && void 0 !== JP ? JP : null) - zP.h
    }

    function WP(PP) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP) + PP * ZP
    }

    function mP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cP(),
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.siteUsed;
      if ("android" !== PP.os || "mobileAndroid" === JP) return !0;
      const {
        footprintBytes: RP,
        basis: AP
      } = YP(PP, iP(PP));
      return "android" === AP || RP > 2 * LP
    }

    function OP(PP, JP) {
      const RP = Math.min(PP, WP(yP.c, JP));
      return JP + Math.max(0, RP - JP) / 2
    }

    function rP(PP, JP, RP) {
      var fP, sP, SP, lP, wP;
      let IP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const jP = iP(PP);
      let {
        footprintBytes: zP,
        basis: pP,
        namesLimit: xP
      } = YP(PP, jP);
      RP && (zP = OP(zP, jP), pP += "+killed", xP = !0), null !== JP && WP(JP, jP) < zP && (zP = WP(JP, jP), pP += "+learned", xP = !0), pP += (0, vP.A)(null !== (fP = PP.x32) && void 0 !== fP ? fP : null) + (0, gP.f)(null !== (sP = PP.lowRam) && void 0 !== sP ? sP : null) + (0, GP.h)(null !== (SP = PP.jsFloor) && void 0 !== SP ? SP : null), "fix" === PP.x32 && WP(DP, jP) < zP && (zP = WP(DP, jP), xP = !0), IP && (zP = OP(zP, jP), pP += "+refused", xP = !0);
      const LP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP;
          const RP = Math.floor((PP - JP) / ZP);
          return Math.min(yP.c, Math.max(yP.j, RP))
        }(zP, jP),
        nP = xP && LP < yP.c ? Math.min(LP, yP.f) : LP,
        TP = (0, yP.r)(nP);
      return {
        footprintBytes: zP,
        shedFootprintBytes: xP ? Math.max(zP, WP(nP, jP)) : null,
        chunkCap: nP,
        maxHorizDistance: null !== (lP = null === TP || void 0 === TP ? void 0 : TP.horizontal) && void 0 !== lP ? lP : AP.d.maxChunkHorizAddDistance,
        maxVertDistance: null !== (wP = null === TP || void 0 === TP ? void 0 : TP.vertical) && void 0 !== wP ? wP : AP.d.maxChunkVertAddDistance,
        basis: pP
      }
    }
    let XP = null,
      oP = null,
      NP = null;

    function cP() {
      var PP, JP, RP;
      return XP ??= {
        os: (0, fP.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, SP.g)(),
        oldIosLowMem: (0, jP.d)()
      }, {
        ...XP,
        x32: null !== (PP = (0, vP.y)()) && void 0 !== PP ? PP : void 0,
        lowRam: null !== (JP = (0, gP.e)()) && void 0 !== JP ? JP : void 0,
        jsFloor: null !== (RP = (0, GP.d)()) && void 0 !== RP ? RP : void 0
      }
    }

    function FP() {
      return rP(cP(), (0, lP.f)(), (0, wP.E)("wasm").length > 0, KP())
    }

    function kP() {
      return NP ??= (0, pP.s)(rP(cP(), null, !1, KP()).chunkCap), NP
    }
    const qP = "wasmMemoryRecord",
      eP = {
        halvedAt: null,
        reloadSpent: !1
      };

    function dP() {
      let PP = null;
      try {
        var JP;
        PP = JSON.parse(null !== (JP = (0, IP.p)((0, IP.x)(), qP)) && void 0 !== JP ? JP : "null")
      } catch {
        return eP
      }
      if ("object" !== typeof PP || null === PP) return eP;
      const {
        halvedAt: RP,
        reloadSpent: AP
      } = PP;
      return {
        halvedAt: "number" === typeof RP && Number.isFinite(RP) ? RP : null,
        reloadSpent: !0 === AP
      }
    }

    function KP() {
      return null !== dP().halvedAt
    }

    function BP(PP) {
      const JP = (0, IP.x)(),
        RP = JSON.stringify(PP);
      try {
        null === JP || void 0 === JP || JP.setItem(qP, RP)
      } catch {
        return !1
      }
      return (0, IP.p)(JP, qP) === RP
    }

    function QP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const RP = dP();
      return null === RP.halvedAt ? BP({
        halvedAt: PP,
        reloadSpent: JP
      }) ? (NP = null, oP = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : RP.reloadSpent ? "spent" : BP({
        ...RP,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function CP() {
      return oP ??= FP(), oP
    }

    function MP() {
      var PP;
      return (null !== (PP = oP) && void 0 !== PP ? PP : FP()).basis
    }

    function UP(PP, JP) {
      return PP.setChunkCap(JP.chunkCap)
    }
  },
  39706: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      h: () => SP,
      k: () => IP,
      m: () => wP
    });
    var AP = RP(39411);
    const fP = 216 * AP.h,
      sP = 92 * AP.e,
      SP = 64 * AP.h,
      GP = 136 * AP.h,
      lP = 16 * AP.h;

    function wP() {
      var PP, JP;
      return null !== (PP = null === (JP = performance.memory) || void 0 === JP ? void 0 : JP.IH) && void 0 !== PP ? PP : null
    }

    function IP(PP) {
      return "floor" === PP ? GP : SP
    }
    class gP {
      constructor(PP, JP) {
        this.budgetBytes = PP, this.reads = JP, this.estimate = null, this.shedAt = null
      }
      read(PP) {
        var JP;
        const RP = this.reads.storedChunks(),
          AP = this.reads.gpuBytes(),
          SP = Math.max(null !== (JP = this.reads.jsHeapBytes()) && void 0 !== JP ? JP : 0, this.reads.jsHeapFloorBytes),
          GP = fP + PP + SP + AP + RP * sP;
        this.estimate = {
          wasmBytes: PP,
          jsHeapBytes: SP,
          gpuBytes: AP,
          storedChunks: RP,
          totalBytes: GP
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: PP,
          budgetBytes: JP,
          shedAt: RP
        } = this;
        return !(null === PP || null === JP || PP.totalBytes < JP || null !== RP && PP.totalBytes < RP + lP) && (this.shedAt = PP.totalBytes, !0)
      }
      describe() {
        const {
          estimate: PP,
          budgetBytes: JP
        } = this;
        return null === PP ? null : `estimate ${(0,AP.o)(PP.totalBytes)} MiB of budget ${null===JP?"none":(0,AP.o)(JP)}: wasm ${(0,AP.o)(PP.wasmBytes)} js ${(0,AP.o)(PP.jsHeapBytes)} gpu ${(0,AP.o)(PP.gpuBytes)} chunks ${PP.storedChunks}`
      }
      snapshot() {
        const {
          estimate: PP,
          budgetBytes: JP
        } = this;
        return {
          ...null === PP ? {} : {
            footprintMiB: Number((0, AP.o)(PP.totalBytes)),
            footprintJsMiB: Number((0, AP.o)(PP.jsHeapBytes)),
            gpuMiB: Number((0, AP.o)(PP.gpuBytes)),
            storedChunks: PP.storedChunks
          },
          footprintBudgetMiB: null === JP ? -1 : Number((0, AP.o)(JP))
        }
      }
    }
  },
  39714: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => jP,
      d: () => YP,
      j: () => nP,
      m: () => gP,
      q: () => DP,
      s: () => LP,
      t: () => hP,
      z: () => aP
    });
    var AP = RP(39411),
      fP = RP(39699);
    const sP = 64 * AP.e,
      SP = 40 * AP.h,
      GP = 36 * AP.h,
      lP = 20 * AP.h,
      wP = 2 * AP.h,
      IP = 5 * AP.h;

    function gP(PP) {
      return "footprint" !== PP && "gcPressure" !== PP
    }

    function jP(PP) {
      return gP(PP) ? "wasm memory was refused" : "gcPressure" === PP ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const vP = 2 * AP.h,
      yP = 4 * AP.h,
      zP = 35 * AP.h + vP + yP,
      pP = 6.5 * AP.h,
      xP = 132.5 * AP.e;

    function LP(PP) {
      const JP = pP + (0, fP.p)(PP) + PP * xP;
      return Math.ceil((2 * zP + JP) / sP) * sP
    }
    LP(fP.c), AP.h, AP.h, AP.h;
    const HP = {
        targetBytes: SP,
        leastBytes: lP
      },
      ZP = {
        targetBytes: GP,
        leastBytes: lP
      };

    function nP(PP) {
      return {
        targetBytes: PP,
        leastBytes: 0
      }
    }

    function DP(PP) {
      return PP >= fP.c ? HP : ZP
    }
    const TP = 2 * sP;

    function hP(PP, JP, RP) {
      return PP + JP + TP > RP
    }
    const aP = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? PP => {
        requestIdleCallback(PP)
      } : null
    };
    class YP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aP;
        this.memory = PP, this.readPeakStoredChunks = JP, this.onError = RP, this.clock = AP, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(PP, JP, RP) {
        this.shedding = {
          shed: PP,
          xg: JP,
          readDistanceInUse: RP
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(PP) {
        this.footprint = PP
      }
      setGcPressure(PP) {
        this.gcPressure = {
          highEpisode: PP,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(PP) {
        this.ceilingBytes = PP, this.call((() => {
          this.memory.setCeiling(PP)
        }), void 0)
      }
      ceilingMayRefuse(PP, JP) {
        var RP;
        return hP(this.memory.memoryBytes(), PP, null !== (RP = this.ceilingBytes) && void 0 !== RP ? RP : JP)
      }
      reserveAtJoin(PP) {
        let {
          targetBytes: JP,
          leastBytes: RP
        } = PP;
        const AP = this.memory.memoryBytes(),
          fP = AP + RP,
          sP = Math.max(JP + (this.ballastOn() ? IP : 0), fP),
          SP = this.call((() => this.memory.reserveUpFront(sP) ? "target" : sP > fP && this.memory.reserveUpFront(fP) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== SP) {
          const PP = "least" === SP ? `took ${fP} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${sP} bytes was refused at ${AP} bytes; ${PP}`)
        }
        return this.joinReserveTaken = SP, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== SP && this.shedFor("joinReserve"), "none" !== SP
      }
      afterFrame() {
        if (this.stopped) return;
        const PP = this.clock.now(),
          JP = null !== this.stepsHeldUntil && PP >= this.stepsHeldUntil;
        if (JP && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && PP >= this.ballastCheckAt && (this.takeBallast(PP), this.stopped)) return;
        const RP = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          AP = JP && "now" === RP ? "none" : RP,
          {
            requestIdle: fP
          } = this.clock;
        "now" === AP || null !== this.pendingSince && PP - this.pendingSince >= 500 ? this.step() : "idle" === AP && null === this.pendingSince && (null === fP ? this.step() : (this.pendingSince = PP, fP((() => {
          null !== this.pendingSince && this.step()
        })))), PP - this.statsAt >= 1e3 && (this.statsAt = PP, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(PP))
      }
      refreshStats() {
        this.call((() => {
          var PP, JP;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (JP = this.shedding.readDistanceInUse()) && void 0 !== JP ? JP : this.distanceInUse);
          null === (PP = this.footprint) || void 0 === PP || PP.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(PP, JP) {
        this.noteWorker(`Mesh${PP}`, JP)
      }
      meshWorkerGone(PP) {
        this.workerGone(`Mesh${PP}`)
      }
      noteWorldgen(PP) {
        this.noteWorker("Worldgen", PP)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(PP, JP) {
        const RP = this.workers.get(PP);
        null !== RP && void 0 !== RP && RP.gone && (this.replacedRefusals.reserves += RP.stats.reservesRefused, this.replacedRefusals.allocations += RP.stats.allocationsRefused), this.workers.set(PP, {
          stats: JP,
          gone: !1
        })
      }
      workerGone(PP) {
        const JP = this.workers.get(PP);
        JP && (JP.gone = !0)
      }
      details() {
        var PP, JP;
        const RP = this.memory.memoryBytes(),
          fP = {
            wasmMemoryNow: `${(0,AP.o)(RP)} MiB`,
            wasmMemoryMiB: String(Math.floor(RP / AP.h))
          };
        null !== this.joinReserveTaken && (fP.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (fP.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const sP = this.main;
        if (sP) {
          fP.wasmMemoryMain = iP(sP);
          const PP = Math.max(0, sP.peakLiveBytes - this.ballastPeakBytes),
            JP = 0 === this.peakStoredChunks ? "-" : (PP / this.peakStoredChunks / AP.e).toFixed(1);
          fP.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${JP} KiB`
        }
        for (const [AP, {
            stats: GP,
            gone: lP
          }] of this.workers) fP[`wasmMemory${AP}`] = iP(GP) + (lP ? " (gone)" : "");
        const SP = null !== (PP = null === (JP = this.footprint) || void 0 === JP ? void 0 : JP.describe()) && void 0 !== PP ? PP : null;
        return null !== SP && (fP.wasmMemoryFootprint = SP), fP
      }
      pageKillSnapshot() {
        var PP, JP, RP, fP, sP;
        let SP = (null !== (PP = null === (JP = this.main) || void 0 === JP ? void 0 : JP.reservesRefused) && void 0 !== PP ? PP : 0) + this.replacedRefusals.reserves,
          GP = (null !== (RP = null === (fP = this.main) || void 0 === fP ? void 0 : fP.allocationsRefused) && void 0 !== RP ? RP : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: AP
          }
          of this.workers.values()) SP += AP.reservesRefused, GP += AP.allocationsRefused;
        return {
          wasmMainMiB: Number((0, AP.o)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, AP.o)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: SP,
          refusedAllocations: GP,
          sheds: this.sheds,
          ...null === (sP = this.footprint) || void 0 === sP ? void 0 : sP.snapshot()
        }
      }
      workersMemoryBytes() {
        let PP = 0;
        for (const {
            stats: JP,
            gone: RP
          }
          of this.workers.values()) PP += RP ? 0 : JP.memoryBytes;
        return PP
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(PP) {
        const JP = this.gcPressure;
        if (null === JP) return;
        if (null !== JP.nextAt || "undefined" !== typeof document && document.hidden || (JP.nextAt = PP + 6e4), null === JP.nextAt || PP < JP.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const RP = JP.highEpisode();
        null !== RP && RP !== JP.shedEpisode && (JP.shedEpisode = RP, JP.nextAt = PP + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(wP)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(PP) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = PP + 1e3;
        const JP = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, JP)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(PP) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${PP}: frames grow on demand from here`)
      }
      shedFor(PP) {
        const {
          shedding: JP
        } = this;
        if (null === JP) return;
        this.pendingSince = null;
        const RP = this.call((() => JP.shed(PP)), null);
        if (this.stopped) return;
        if (null === RP) return void(gP(PP) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = RP, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const AP = "gcPressure" === PP ? ++this.gcSheds : this.sheds - this.gcSheds;
        JP.xg(PP, AP, this.details())
      }
      call(PP, JP) {
        if (this.stopped) return JP;
        try {
          return PP()
        } catch (RP) {
          return this.stop(), this.onError(RP), JP
        }
      }
    }

    function iP(PP) {
      const JP = (PP, JP) => `${PP}/${(0,AP.o)(JP)}`;
      return `memory ${(0,AP.o)(PP.memoryBytes)} live ${(0,AP.o)(PP.liveBytes)} peak ${(0,AP.o)(PP.peakLiveBytes)} unused ${(0,AP.o)(PP.unusedBytes)} ceiling ${(0,AP.o)(PP.ceilingBytes)} MiB; grows upFront ${JP(PP.grows.upFront,PP.grownBytes.upFront)} ahead ${JP(PP.grows.ahead,PP.grownBytes.ahead)} inFrame ${JP(PP.grows.onDemandInFrame,PP.grownBytes.onDemandInFrame)} other ${JP(PP.grows.onDemand,PP.grownBytes.onDemand)}; refused reserves ${PP.reservesRefused} allocations ${PP.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);