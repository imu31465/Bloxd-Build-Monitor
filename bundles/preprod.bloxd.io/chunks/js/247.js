export const id = 247;
export const ids = [247];
export const modules = {
  38277: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => aC,
      f: () => PC
    });
    var oC = lC(1907);
    class aC extends Error {
      constructor(CC) {
        super("The game server didn't answer in time"), this.leg = CC, this.name = "SeatRequestTimedOut"
      }
    }
    const PC = new class {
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
        for (const CC of this.waiting) CC()
      }
      remove() {
        this.count--
      }
      whenSlow(CC) {
        return this.count > 0 || CC.aborted ? Promise.resolve(!CC.aborted) : new Promise((DC => {
          const lC = () => {
            this.waiting.delete(lC), DC(!CC.aborted)
          };
          this.waiting.add(lC), CC.addEventListener("abort", lC, {
            once: !0
          })
        }))
      }
    };
    class AC {
      constructor(CC) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new oC.d(45e3, CC), this.slow = new oC.d(8e3, (() => {
          this.countedSlow = !0, PC.add()
        }))
      }
      restart() {
        PC.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), PC.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), PC.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, PC.remove())
      }
    }
  },
  37981: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      f: () => aC,
      i: () => PC,
      l: () => AC
    });
    const oC = 1024,
      aC = 1024 * oC;

    function PC(CC) {
      return 2 ** Math.floor(Math.log2(Math.max(1, CC / aC)))
    }

    function AC(CC) {
      return (CC / aC).toFixed(1)
    }
  },
  38229: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      f: () => LC,
      h: () => KC,
      l: () => AC,
      m: () => vC,
      p: () => bC,
      s: () => hC
    });
    var oC = lC(226);
    const aC = 32 * lC(37981).f,
      PC = 6144,
      AC = 4608,
      KC = 512,
      LC = function() {
        const CC = hC(oC.c.maxChunkHorizAddDistance + 1, oC.c.maxChunkVertAddDistance + 1);
        let DC = CC;
        for (; cC(DC) < CC;) DC++;
        return DC
      }();

    function vC(CC) {
      return Math.floor(aC * CC / PC)
    }

    function bC(CC) {
      const DC = cC(CC);
      let lC = oC.c.maxChunkHorizAddDistance,
        aC = oC.c.maxChunkVertAddDistance;
      if (hC(lC + 1, aC + 1) <= DC) return null;
      for (; hC(lC + 1, aC + 1) > DC && (lC > 0 || aC > 0);) lC > aC ? lC-- : aC--;
      return {
        horizontal: lC,
        vertical: aC
      }
    }

    function cC(CC) {
      return CC - Math.floor(CC / 6)
    }

    function hC(CC, DC) {
      const lC = Math.max(CC, DC);
      let oC = 0;
      for (let aC = -lC; aC <= lC; aC++)
        for (let PC = -lC; PC <= lC; PC++)
          for (let AC = -lC; AC <= lC; AC++) kC(CC, DC, aC, PC, AC) && oC++;
      return oC
    }

    function kC(CC, DC, lC, oC, aC) {
      const PC = lC * lC + aC * aC;
      return CC === DC ? PC + oC * oC <= CC * CC : CC > DC ? Math.abs(oC) <= DC && PC + oC * oC <= CC * CC : PC <= CC * CC && PC + oC * oC <= DC * DC
    }
  },
  38221: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => BC,
      f: () => mC,
      j: () => WC,
      l: () => HC,
      p: () => eC,
      t: () => VC,
      v: () => JC
    });
    var oC = lC(226),
      aC = lC(125),
      PC = lC(157),
      AC = lC(324),
      KC = lC(4232),
      LC = lC(5406),
      vC = lC(732),
      bC = lC(766),
      cC = lC(5414),
      hC = lC(5424),
      kC = lC(38229),
      QC = lC(38233),
      rC = lC(38236);
    const yC = 1048576,
      iC = 1024 * yC,
      XC = 400 * yC,
      RC = 147456,
      EC = .5,
      xC = 2048,
      nC = 1.5 * iC,
      wC = 768 * yC;

    function uC(CC, DC) {
      const {
        os: lC,
        deviceMemory: oC
      } = CC;
      if ("ios" === lC) switch ((0, AC.c)(CC)) {
        case "ipad_m":
          return {
            footprintBytes: SC(kC.b, DC), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: wC, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: nC, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: wC, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof oC && Number.isFinite(oC) && oC > 0 ? {
        footprintBytes: oC * iC * EC,
        basis: `memory-${oC}`,
        namesLimit: !0
      } : "android" === lC ? {
        footprintBytes: wC,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: SC(kC.l, DC),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function jC(CC) {
      var DC;
      return XC + (0, QC.f)(null !== (DC = CC.jsFloor) && void 0 !== DC ? DC : null) - QC.d
    }

    function SC(CC) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XC) + CC * RC
    }

    function BC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MC(),
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PC.siteUsed;
      if ("android" !== CC.os || "mobileAndroid" === DC) return !0;
      const {
        footprintBytes: lC,
        basis: oC
      } = uC(CC, jC(CC));
      return "android" === oC || lC > 2 * iC
    }

    function sC(CC, DC) {
      const lC = Math.min(CC, SC(kC.b, DC));
      return DC + Math.max(0, lC - DC) / 2
    }

    function ZC(CC, DC, lC) {
      var aC, PC, AC, LC, vC;
      let bC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const QC = jC(CC);
      let {
        footprintBytes: rC,
        basis: yC,
        namesLimit: iC
      } = uC(CC, QC);
      lC && (rC = sC(rC, QC), yC += "+killed", iC = !0), null !== DC && SC(DC, QC) < rC && (rC = SC(DC, QC), yC += "+learned", iC = !0), yC += (0, hC.C)(null !== (aC = CC.x32) && void 0 !== aC ? aC : null) + (0, cC.l)(null !== (PC = CC.lowRam) && void 0 !== PC ? PC : null) + (0, KC.g)(null !== (AC = CC.jsFloor) && void 0 !== AC ? AC : null), "fix" === CC.x32 && SC(xC, QC) < rC && (rC = SC(xC, QC), iC = !0), bC && (rC = sC(rC, QC), yC += "+refused", iC = !0);
      const EC = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XC;
          const lC = Math.floor((CC - DC) / RC);
          return Math.min(kC.b, Math.max(kC.h, lC))
        }(rC, QC),
        nC = iC && EC < kC.b ? Math.min(EC, kC.f) : EC,
        wC = (0, kC.p)(nC);
      return {
        footprintBytes: rC,
        shedFootprintBytes: iC ? Math.max(rC, SC(nC, QC)) : null,
        chunkCap: nC,
        maxHorizDistance: null !== (LC = null === wC || void 0 === wC ? void 0 : wC.horizontal) && void 0 !== LC ? LC : oC.c.maxChunkHorizAddDistance,
        maxVertDistance: null !== (vC = null === wC || void 0 === wC ? void 0 : wC.vertical) && void 0 !== vC ? vC : oC.c.maxChunkVertAddDistance,
        basis: yC
      }
    }
    let UC = null,
      TC = null,
      dC = null;

    function MC() {
      var CC, DC, lC;
      return UC ??= {
        os: (0, aC.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, AC.d)()
      }, {
        ...UC,
        x32: null !== (CC = (0, hC.z)()) && void 0 !== CC ? CC : void 0,
        lowRam: null !== (DC = (0, cC.i)()) && void 0 !== DC ? DC : void 0,
        jsFloor: null !== (lC = (0, KC.c)()) && void 0 !== lC ? lC : void 0
      }
    }

    function IC() {
      return ZC(MC(), (0, LC.h)(), (0, vC.J)("wasm").length > 0, JC())
    }

    function eC() {
      return dC ??= (0, rC.p)(ZC(MC(), null, !1, JC()).chunkCap), dC
    }
    const qC = "wasmMemoryRecord",
      tC = {
        halvedAt: null,
        reloadSpent: !1
      };

    function FC() {
      let CC = null;
      try {
        var DC;
        CC = JSON.parse(null !== (DC = (0, bC.o)((0, bC.w)(), qC)) && void 0 !== DC ? DC : "null")
      } catch {
        return tC
      }
      if ("object" !== typeof CC || null === CC) return tC;
      const {
        halvedAt: lC,
        reloadSpent: oC
      } = CC;
      return {
        halvedAt: "number" === typeof lC && Number.isFinite(lC) ? lC : null,
        reloadSpent: !0 === oC
      }
    }

    function JC() {
      return null !== FC().halvedAt
    }

    function OC(CC) {
      const DC = (0, bC.w)(),
        lC = JSON.stringify(CC);
      try {
        null === DC || void 0 === DC || DC.setItem(qC, lC)
      } catch {
        return !1
      }
      return (0, bC.o)(DC, qC) === lC
    }

    function VC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const lC = FC();
      return null === lC.halvedAt ? OC({
        halvedAt: CC,
        reloadSpent: DC
      }) ? (dC = null, TC = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : lC.reloadSpent ? "spent" : OC({
        ...lC,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function HC() {
      return TC ??= IC(), TC
    }

    function WC() {
      var CC;
      return (null !== (CC = TC) && void 0 !== CC ? CC : IC()).basis
    }

    function mC(CC, DC) {
      return CC.setChunkCap(DC.chunkCap)
    }
  },
  38233: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => cC,
      d: () => AC,
      f: () => bC,
      j: () => vC
    });
    var oC = lC(37981);
    const aC = 216 * oC.f,
      PC = 92 * oC.c,
      AC = 64 * oC.f,
      KC = 136 * oC.f,
      LC = 16 * oC.f;

    function vC() {
      var CC, DC;
      return null !== (CC = null === (DC = performance.memory) || void 0 === DC ? void 0 : DC.pR) && void 0 !== CC ? CC : null
    }

    function bC(CC) {
      return "floor" === CC ? KC : AC
    }
    class cC {
      constructor(CC, DC) {
        this.budgetBytes = CC, this.reads = DC, this.estimate = null, this.shedAt = null
      }
      read(CC) {
        var DC;
        const lC = this.reads.storedChunks(),
          oC = this.reads.gpuBytes(),
          AC = Math.max(null !== (DC = this.reads.jsHeapBytes()) && void 0 !== DC ? DC : 0, this.reads.jsHeapFloorBytes),
          KC = aC + CC + AC + oC + lC * PC;
        this.estimate = {
          wasmBytes: CC,
          jsHeapBytes: AC,
          gpuBytes: oC,
          storedChunks: lC,
          totalBytes: KC
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: CC,
          budgetBytes: DC,
          shedAt: lC
        } = this;
        return !(null === CC || null === DC || CC.totalBytes < DC || null !== lC && CC.totalBytes < lC + LC) && (this.shedAt = CC.totalBytes, !0)
      }
      describe() {
        const {
          estimate: CC,
          budgetBytes: DC
        } = this;
        return null === CC ? null : `estimate ${(0,oC.l)(CC.totalBytes)} MiB of budget ${null===DC?"none":(0,oC.l)(DC)}: wasm ${(0,oC.l)(CC.wasmBytes)} js ${(0,oC.l)(CC.jsHeapBytes)} gpu ${(0,oC.l)(CC.gpuBytes)} chunks ${CC.storedChunks}`
      }
      snapshot() {
        const {
          estimate: CC,
          budgetBytes: DC
        } = this;
        return {
          ...null === CC ? {} : {
            footprintMiB: Number((0, oC.l)(CC.totalBytes)),
            footprintJsMiB: Number((0, oC.l)(CC.jsHeapBytes)),
            gpuMiB: Number((0, oC.l)(CC.gpuBytes)),
            storedChunks: CC.storedChunks
          },
          footprintBudgetMiB: null === DC ? -1 : Number((0, oC.l)(DC))
        }
      }
    }
  },
  38236: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => jC,
      B: () => hC,
      d: () => SC,
      h: () => xC,
      k: () => cC,
      n: () => nC,
      p: () => XC,
      t: () => uC
    });
    var oC = lC(37981),
      aC = lC(38229);
    const PC = 64 * oC.c,
      AC = 40 * oC.f,
      KC = 36 * oC.f,
      LC = 20 * oC.f,
      vC = 2 * oC.f,
      bC = 5 * oC.f;

    function cC(CC) {
      return "footprint" !== CC && "gcPressure" !== CC
    }

    function hC(CC) {
      return cC(CC) ? "wasm memory was refused" : "gcPressure" === CC ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const kC = 2 * oC.f,
      QC = 4 * oC.f,
      rC = 35 * oC.f + kC + QC,
      yC = 6.5 * oC.f,
      iC = 132.5 * oC.c;

    function XC(CC) {
      const DC = yC + (0, aC.m)(CC) + CC * iC;
      return Math.ceil((2 * rC + DC) / PC) * PC
    }
    XC(aC.b), oC.f, oC.f, oC.f;
    const RC = {
        targetBytes: AC,
        leastBytes: LC
      },
      EC = {
        targetBytes: KC,
        leastBytes: LC
      };

    function xC(CC) {
      return {
        targetBytes: CC,
        leastBytes: 0
      }
    }

    function nC(CC) {
      return CC >= aC.b ? RC : EC
    }
    const wC = 2 * PC;

    function uC(CC, DC, lC) {
      return CC + DC + wC > lC
    }
    const jC = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? CC => {
        requestIdleCallback(CC)
      } : null
    };
    class SC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jC;
        this.memory = CC, this.readPeakStoredChunks = DC, this.onError = lC, this.clock = oC, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(CC, DC, lC) {
        this.shedding = {
          shed: CC,
          Pc: DC,
          readDistanceInUse: lC
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(CC) {
        this.footprint = CC
      }
      setGcPressure(CC) {
        this.gcPressure = {
          highEpisode: CC,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(CC) {
        this.ceilingBytes = CC, this.call((() => {
          this.memory.setCeiling(CC)
        }), void 0)
      }
      ceilingMayRefuse(CC, DC) {
        var lC;
        return uC(this.memory.memoryBytes(), CC, null !== (lC = this.ceilingBytes) && void 0 !== lC ? lC : DC)
      }
      reserveAtJoin(CC) {
        let {
          targetBytes: DC,
          leastBytes: lC
        } = CC;
        const oC = this.memory.memoryBytes(),
          aC = oC + lC,
          PC = Math.max(DC + (this.ballastOn() ? bC : 0), aC),
          AC = this.call((() => this.memory.reserveUpFront(PC) ? "target" : PC > aC && this.memory.reserveUpFront(aC) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== AC) {
          const CC = "least" === AC ? `took ${aC} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${PC} bytes was refused at ${oC} bytes; ${CC}`)
        }
        return this.joinReserveTaken = AC, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== AC && this.shedFor("joinReserve"), "none" !== AC
      }
      afterFrame() {
        if (this.stopped) return;
        const CC = this.clock.now(),
          DC = null !== this.stepsHeldUntil && CC >= this.stepsHeldUntil;
        if (DC && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && CC >= this.ballastCheckAt && (this.takeBallast(CC), this.stopped)) return;
        const lC = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          oC = DC && "now" === lC ? "none" : lC,
          {
            requestIdle: aC
          } = this.clock;
        "now" === oC || null !== this.pendingSince && CC - this.pendingSince >= 500 ? this.step() : "idle" === oC && null === this.pendingSince && (null === aC ? this.step() : (this.pendingSince = CC, aC((() => {
          null !== this.pendingSince && this.step()
        })))), CC - this.statsAt >= 1e3 && (this.statsAt = CC, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(CC))
      }
      refreshStats() {
        this.call((() => {
          var CC, DC;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (DC = this.shedding.readDistanceInUse()) && void 0 !== DC ? DC : this.distanceInUse);
          null === (CC = this.footprint) || void 0 === CC || CC.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(CC, DC) {
        this.noteWorker(`Mesh${CC}`, DC)
      }
      meshWorkerGone(CC) {
        this.workerGone(`Mesh${CC}`)
      }
      noteWorldgen(CC) {
        this.noteWorker("Worldgen", CC)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(CC, DC) {
        const lC = this.workers.get(CC);
        null !== lC && void 0 !== lC && lC.gone && (this.replacedRefusals.reserves += lC.stats.reservesRefused, this.replacedRefusals.allocations += lC.stats.allocationsRefused), this.workers.set(CC, {
          stats: DC,
          gone: !1
        })
      }
      workerGone(CC) {
        const DC = this.workers.get(CC);
        DC && (DC.gone = !0)
      }
      details() {
        var CC, DC;
        const lC = this.memory.memoryBytes(),
          aC = {
            wasmMemoryNow: `${(0,oC.l)(lC)} MiB`,
            wasmMemoryMiB: String(Math.floor(lC / oC.f))
          };
        null !== this.joinReserveTaken && (aC.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (aC.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const PC = this.main;
        if (PC) {
          aC.wasmMemoryMain = BC(PC);
          const CC = Math.max(0, PC.peakLiveBytes - this.ballastPeakBytes),
            DC = 0 === this.peakStoredChunks ? "-" : (CC / this.peakStoredChunks / oC.c).toFixed(1);
          aC.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${DC} KiB`
        }
        for (const [oC, {
            stats: KC,
            gone: LC
          }] of this.workers) aC[`wasmMemory${oC}`] = BC(KC) + (LC ? " (gone)" : "");
        const AC = null !== (CC = null === (DC = this.footprint) || void 0 === DC ? void 0 : DC.describe()) && void 0 !== CC ? CC : null;
        return null !== AC && (aC.wasmMemoryFootprint = AC), aC
      }
      pageKillSnapshot() {
        var CC, DC, lC, aC, PC;
        let AC = (null !== (CC = null === (DC = this.main) || void 0 === DC ? void 0 : DC.reservesRefused) && void 0 !== CC ? CC : 0) + this.replacedRefusals.reserves,
          KC = (null !== (lC = null === (aC = this.main) || void 0 === aC ? void 0 : aC.allocationsRefused) && void 0 !== lC ? lC : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: oC
          }
          of this.workers.values()) AC += oC.reservesRefused, KC += oC.allocationsRefused;
        return {
          wasmMainMiB: Number((0, oC.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, oC.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: AC,
          refusedAllocations: KC,
          sheds: this.sheds,
          ...null === (PC = this.footprint) || void 0 === PC ? void 0 : PC.snapshot()
        }
      }
      workersMemoryBytes() {
        let CC = 0;
        for (const {
            stats: DC,
            gone: lC
          }
          of this.workers.values()) CC += lC ? 0 : DC.memoryBytes;
        return CC
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(CC) {
        const DC = this.gcPressure;
        if (null === DC) return;
        if (null !== DC.nextAt || "undefined" !== typeof document && document.hidden || (DC.nextAt = CC + 6e4), null === DC.nextAt || CC < DC.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const lC = DC.highEpisode();
        null !== lC && lC !== DC.shedEpisode && (DC.shedEpisode = lC, DC.nextAt = CC + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(vC)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(CC) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = CC + 1e3;
        const DC = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, DC)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(CC) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${CC}: frames grow on demand from here`)
      }
      shedFor(CC) {
        const {
          shedding: DC
        } = this;
        if (null === DC) return;
        this.pendingSince = null;
        const lC = this.call((() => DC.shed(CC)), null);
        if (this.stopped) return;
        if (null === lC) return void(cC(CC) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = lC, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const oC = "gcPressure" === CC ? ++this.gcSheds : this.sheds - this.gcSheds;
        DC.Pc(CC, oC, this.details())
      }
      call(CC, DC) {
        if (this.stopped) return DC;
        try {
          return CC()
        } catch (lC) {
          return this.stop(), this.onError(lC), DC
        }
      }
    }

    function BC(CC) {
      const DC = (CC, DC) => `${CC}/${(0,oC.l)(DC)}`;
      return `memory ${(0,oC.l)(CC.memoryBytes)} live ${(0,oC.l)(CC.liveBytes)} peak ${(0,oC.l)(CC.peakLiveBytes)} unused ${(0,oC.l)(CC.unusedBytes)} ceiling ${(0,oC.l)(CC.ceilingBytes)} MiB; grows upFront ${DC(CC.grows.upFront,CC.grownBytes.upFront)} ahead ${DC(CC.grows.ahead,CC.grownBytes.ahead)} inFrame ${DC(CC.grows.onDemandInFrame,CC.grownBytes.onDemandInFrame)} other ${DC(CC.grows.onDemand,CC.grownBytes.onDemand)}; refused reserves ${CC.reservesRefused} allocations ${CC.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);