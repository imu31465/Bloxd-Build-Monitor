export const id = 241;
export const ids = [241];
export const modules = {
  38044: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(1777);
    class sJ extends Error {
      constructor(JJ) {
        super("The game server didn't answer in time"), this.leg = JJ, this.name = "SeatRequestTimedOut"
      }
    }
    const nJ = new class {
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
        for (const JJ of this.waiting) JJ()
      }
      remove() {
        this.count--
      }
      whenSlow(JJ) {
        return this.count > 0 || JJ.aborted ? Promise.resolve(!JJ.aborted) : new Promise((ZJ => {
          const cJ = () => {
            this.waiting.delete(cJ), ZJ(!JJ.aborted)
          };
          this.waiting.add(cJ), JJ.addEventListener("abort", cJ, {
            once: !0
          })
        }))
      }
    };
    class WJ {
      constructor(JJ) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new eJ.c(45e3, JJ), this.slow = new eJ.c(8e3, (() => {
          this.countedSlow = !0, nJ.add()
        }))
      }
      restart() {
        nJ.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), nJ.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), nJ.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, nJ.remove())
      }
    }
  },
  37585: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => sJ,
      i: () => nJ,
      l: () => WJ
    });
    const eJ = 1024,
      sJ = 1024 * eJ;

    function nJ(JJ) {
      return 2 ** Math.floor(Math.log2(Math.max(1, JJ / sJ)))
    }

    function WJ(JJ) {
      return (JJ / sJ).toFixed(1)
    }
  },
  38039: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      i: () => xJ,
      l: () => PJ,
      m: () => WJ,
      p: () => FJ,
      t: () => iJ,
      w: () => SJ
    });
    var eJ = cJ(186);
    const sJ = 32 * cJ(37585).g,
      nJ = 6144,
      WJ = 4608,
      PJ = 512,
      xJ = function() {
        const JJ = SJ(eJ.h.maxChunkHorizAddDistance + 1, eJ.h.maxChunkVertAddDistance + 1);
        let ZJ = JJ;
        for (; hJ(ZJ) < JJ;) ZJ++;
        return ZJ
      }();

    function FJ(JJ) {
      return Math.floor(sJ * JJ / nJ)
    }

    function iJ(JJ) {
      const ZJ = hJ(JJ);
      let cJ = eJ.h.maxChunkHorizAddDistance,
        sJ = eJ.h.maxChunkVertAddDistance;
      if (SJ(cJ + 1, sJ + 1) <= ZJ) return null;
      for (; SJ(cJ + 1, sJ + 1) > ZJ && (cJ > 0 || sJ > 0);) cJ > sJ ? cJ-- : sJ--;
      return {
        horizontal: cJ,
        vertical: sJ
      }
    }

    function hJ(JJ) {
      return JJ - Math.floor(JJ / 6)
    }

    function SJ(JJ, ZJ) {
      const cJ = Math.max(JJ, ZJ);
      let eJ = 0;
      for (let sJ = -cJ; sJ <= cJ; sJ++)
        for (let nJ = -cJ; nJ <= cJ; nJ++)
          for (let WJ = -cJ; WJ <= cJ; WJ++) RJ(JJ, ZJ, sJ, nJ, WJ) && eJ++;
      return eJ
    }

    function RJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = cJ * cJ + sJ * sJ;
      return JJ === ZJ ? nJ + eJ * eJ <= JJ * JJ : JJ > ZJ ? Math.abs(eJ) <= ZJ && nJ + eJ * eJ <= JJ * JJ : nJ <= JJ * JJ && nJ + eJ * eJ <= ZJ * ZJ
    }
  },
  38035: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => bJ,
      e: () => NJ,
      i: () => lJ,
      l: () => KJ,
      n: () => GJ,
      o: () => OJ,
      r: () => YJ
    });
    var eJ = cJ(186),
      sJ = cJ(80),
      nJ = cJ(119),
      WJ = cJ(304),
      PJ = cJ(5157),
      xJ = cJ(680),
      FJ = cJ(701),
      iJ = cJ(5166),
      hJ = cJ(5180),
      SJ = cJ(38039),
      RJ = cJ(38041);
    const CJ = 1048576,
      tJ = 1024 * CJ,
      gJ = 400 * CJ,
      pJ = 147456,
      qJ = .5,
      jJ = 2048,
      IJ = 1.5 * tJ,
      wJ = 768 * CJ;

    function LJ(JJ) {
      const {
        os: ZJ,
        deviceMemory: cJ
      } = JJ;
      if ("ios" === ZJ) switch ((0, WJ.e)(JJ)) {
        case "ipad_m":
          return {
            footprintBytes: AJ(SJ.e), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: wJ, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: IJ, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: wJ, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof cJ && Number.isFinite(cJ) && cJ > 0 ? {
        footprintBytes: cJ * tJ * qJ,
        basis: `memory-${cJ}`,
        namesLimit: !0
      } : "android" === ZJ ? {
        footprintBytes: wJ,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: AJ(SJ.m),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function AJ(JJ) {
      return gJ + JJ * pJ
    }

    function bJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QJ(),
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nJ.siteUsed;
      if ("android" !== JJ.os || "mobileAndroid" === ZJ) return !0;
      const {
        footprintBytes: cJ,
        basis: eJ
      } = LJ(JJ);
      return "android" === eJ || cJ > 2 * tJ
    }

    function EJ(JJ) {
      const ZJ = Math.min(JJ, AJ(SJ.e));
      return gJ + Math.max(0, ZJ - gJ) / 2
    }

    function HJ(JJ, ZJ, cJ) {
      var sJ, nJ, WJ, PJ;
      let xJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        {
          footprintBytes: FJ,
          basis: RJ,
          namesLimit: CJ
        } = LJ(JJ);
      cJ && (FJ = EJ(FJ), RJ += "+killed", CJ = !0), null !== ZJ && AJ(ZJ) < FJ && (FJ = AJ(ZJ), RJ += "+learned", CJ = !0), RJ += (0, hJ.C)(null !== (sJ = JJ.x32) && void 0 !== sJ ? sJ : null) + (0, iJ.j)(null !== (nJ = JJ.lowRam) && void 0 !== nJ ? nJ : null), "fix" === JJ.x32 && AJ(jJ) < FJ && (FJ = AJ(jJ), CJ = !0), xJ && (FJ = EJ(FJ), RJ += "+refused", CJ = !0);
      const tJ = function(JJ) {
          const ZJ = Math.floor((JJ - gJ) / pJ);
          return Math.min(SJ.e, Math.max(SJ.l, ZJ))
        }(FJ),
        qJ = CJ && tJ < SJ.e ? Math.min(tJ, SJ.i) : tJ,
        IJ = (0, SJ.t)(qJ);
      return {
        footprintBytes: FJ,
        shedFootprintBytes: CJ ? Math.max(FJ, AJ(qJ)) : null,
        chunkCap: qJ,
        maxHorizDistance: null !== (WJ = null === IJ || void 0 === IJ ? void 0 : IJ.horizontal) && void 0 !== WJ ? WJ : eJ.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (PJ = null === IJ || void 0 === IJ ? void 0 : IJ.vertical) && void 0 !== PJ ? PJ : eJ.h.maxChunkVertAddDistance,
        basis: RJ
      }
    }
    let aJ = null,
      vJ = null,
      zJ = null;

    function QJ() {
      var JJ, ZJ;
      return aJ ??= {
        os: (0, sJ.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, WJ.i)()
      }, {
        ...aJ,
        x32: null !== (JJ = (0, hJ.A)()) && void 0 !== JJ ? JJ : void 0,
        lowRam: null !== (ZJ = (0, iJ.i)()) && void 0 !== ZJ ? ZJ : void 0
      }
    }

    function VJ() {
      return HJ(QJ(), (0, PJ.d)(), (0, xJ.P)("wasm").length > 0, YJ())
    }

    function GJ() {
      return zJ ??= (0, RJ.s)(HJ(QJ(), null, !1, YJ()).chunkCap), zJ
    }
    const kJ = "wasmMemoryRecord",
      dJ = {
        halvedAt: null,
        reloadSpent: !1
      };

    function MJ() {
      let JJ = null;
      try {
        var ZJ;
        JJ = JSON.parse(null !== (ZJ = (0, FJ.j)((0, FJ.q)(), kJ)) && void 0 !== ZJ ? ZJ : "null")
      } catch {
        return dJ
      }
      if ("object" !== typeof JJ || null === JJ) return dJ;
      const {
        halvedAt: cJ,
        reloadSpent: eJ
      } = JJ;
      return {
        halvedAt: "number" === typeof cJ && Number.isFinite(cJ) ? cJ : null,
        reloadSpent: !0 === eJ
      }
    }

    function YJ() {
      return null !== MJ().halvedAt
    }

    function uJ(JJ) {
      const ZJ = (0, FJ.q)(),
        cJ = JSON.stringify(JJ);
      try {
        null === ZJ || void 0 === ZJ || ZJ.setItem(kJ, cJ)
      } catch {
        return !1
      }
      return (0, FJ.j)(ZJ, kJ) === cJ
    }

    function OJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const cJ = MJ();
      return null === cJ.halvedAt ? uJ({
        halvedAt: JJ,
        reloadSpent: ZJ
      }) ? (zJ = null, vJ = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : cJ.reloadSpent ? "spent" : uJ({
        ...cJ,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function KJ() {
      return vJ ??= VJ(), vJ
    }

    function lJ() {
      var JJ;
      return (null !== (JJ = vJ) && void 0 !== JJ ? JJ : VJ()).basis
    }

    function NJ(JJ, ZJ) {
      return JJ.setChunkCap(ZJ.chunkCap)
    }
  },
  38041: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => EJ,
      B: () => SJ,
      e: () => HJ,
      k: () => wJ,
      m: () => hJ,
      o: () => LJ,
      s: () => qJ,
      w: () => bJ
    });
    var eJ = cJ(37585),
      sJ = cJ(38039);
    const nJ = 64 * eJ.d,
      WJ = 40 * eJ.g,
      PJ = 36 * eJ.g,
      xJ = 20 * eJ.g,
      FJ = 2 * eJ.g,
      iJ = 5 * eJ.g;

    function hJ(JJ) {
      return "footprint" !== JJ && "gcPressure" !== JJ
    }

    function SJ(JJ) {
      return hJ(JJ) ? "wasm memory was refused" : "gcPressure" === JJ ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const RJ = 2 * eJ.g,
      CJ = 4 * eJ.g,
      tJ = 35 * eJ.g + RJ + CJ,
      gJ = 6.5 * eJ.g,
      pJ = 132.5 * eJ.d;

    function qJ(JJ) {
      const ZJ = gJ + (0, sJ.p)(JJ) + JJ * pJ;
      return Math.ceil((2 * tJ + ZJ) / nJ) * nJ
    }
    qJ(sJ.e), eJ.g, eJ.g, eJ.g;
    const jJ = {
        targetBytes: WJ,
        leastBytes: xJ
      },
      IJ = {
        targetBytes: PJ,
        leastBytes: xJ
      };

    function wJ(JJ) {
      return {
        targetBytes: JJ,
        leastBytes: 0
      }
    }

    function LJ(JJ) {
      return JJ >= sJ.e ? jJ : IJ
    }
    const AJ = 2 * nJ;

    function bJ(JJ, ZJ, cJ) {
      return JJ + ZJ + AJ > cJ
    }
    const EJ = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? JJ => {
        requestIdleCallback(JJ)
      } : null
    };
    class HJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EJ;
        this.memory = JJ, this.readPeakStoredChunks = ZJ, this.onError = cJ, this.clock = eJ, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(JJ, ZJ, cJ) {
        this.shedding = {
          shed: JJ,
          Eh: ZJ,
          readDistanceInUse: cJ
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(JJ) {
        this.footprint = JJ
      }
      setGcPressure(JJ) {
        this.gcPressure = {
          highEpisode: JJ,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(JJ) {
        this.ceilingBytes = JJ, this.call((() => {
          this.memory.setCeiling(JJ)
        }), void 0)
      }
      ceilingMayRefuse(JJ, ZJ) {
        var cJ;
        return bJ(this.memory.memoryBytes(), JJ, null !== (cJ = this.ceilingBytes) && void 0 !== cJ ? cJ : ZJ)
      }
      reserveAtJoin(JJ) {
        let {
          targetBytes: ZJ,
          leastBytes: cJ
        } = JJ;
        const eJ = this.memory.memoryBytes(),
          sJ = eJ + cJ,
          nJ = Math.max(ZJ + (this.ballastOn() ? iJ : 0), sJ),
          WJ = this.call((() => this.memory.reserveUpFront(nJ) ? "target" : nJ > sJ && this.memory.reserveUpFront(sJ) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== WJ) {
          const JJ = "least" === WJ ? `took ${sJ} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${nJ} bytes was refused at ${eJ} bytes; ${JJ}`)
        }
        return this.joinReserveTaken = WJ, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== WJ && this.shedFor("joinReserve"), "none" !== WJ
      }
      afterFrame() {
        if (this.stopped) return;
        const JJ = this.clock.now(),
          ZJ = null !== this.stepsHeldUntil && JJ >= this.stepsHeldUntil;
        if (ZJ && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && JJ >= this.ballastCheckAt && (this.takeBallast(JJ), this.stopped)) return;
        const cJ = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          eJ = ZJ && "now" === cJ ? "none" : cJ,
          {
            requestIdle: sJ
          } = this.clock;
        "now" === eJ || null !== this.pendingSince && JJ - this.pendingSince >= 500 ? this.step() : "idle" === eJ && null === this.pendingSince && (null === sJ ? this.step() : (this.pendingSince = JJ, sJ((() => {
          null !== this.pendingSince && this.step()
        })))), JJ - this.statsAt >= 1e3 && (this.statsAt = JJ, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(JJ))
      }
      refreshStats() {
        this.call((() => {
          var JJ, ZJ;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (ZJ = this.shedding.readDistanceInUse()) && void 0 !== ZJ ? ZJ : this.distanceInUse);
          null === (JJ = this.footprint) || void 0 === JJ || JJ.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(JJ, ZJ) {
        this.noteWorker(`Mesh${JJ}`, ZJ)
      }
      meshWorkerGone(JJ) {
        this.workerGone(`Mesh${JJ}`)
      }
      noteWorldgen(JJ) {
        this.noteWorker("Worldgen", JJ)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(JJ, ZJ) {
        const cJ = this.workers.get(JJ);
        null !== cJ && void 0 !== cJ && cJ.gone && (this.replacedRefusals.reserves += cJ.stats.reservesRefused, this.replacedRefusals.allocations += cJ.stats.allocationsRefused), this.workers.set(JJ, {
          stats: ZJ,
          gone: !1
        })
      }
      workerGone(JJ) {
        const ZJ = this.workers.get(JJ);
        ZJ && (ZJ.gone = !0)
      }
      details() {
        var JJ, ZJ;
        const cJ = this.memory.memoryBytes(),
          sJ = {
            wasmMemoryNow: `${(0,eJ.l)(cJ)} MiB`,
            wasmMemoryMiB: String(Math.floor(cJ / eJ.g))
          };
        null !== this.joinReserveTaken && (sJ.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sJ.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const nJ = this.main;
        if (nJ) {
          sJ.wasmMemoryMain = aJ(nJ);
          const JJ = Math.max(0, nJ.peakLiveBytes - this.ballastPeakBytes),
            ZJ = 0 === this.peakStoredChunks ? "-" : (JJ / this.peakStoredChunks / eJ.d).toFixed(1);
          sJ.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${ZJ} KiB`
        }
        for (const [eJ, {
            stats: PJ,
            gone: xJ
          }] of this.workers) sJ[`wasmMemory${eJ}`] = aJ(PJ) + (xJ ? " (gone)" : "");
        const WJ = null !== (JJ = null === (ZJ = this.footprint) || void 0 === ZJ ? void 0 : ZJ.describe()) && void 0 !== JJ ? JJ : null;
        return null !== WJ && (sJ.wasmMemoryFootprint = WJ), sJ
      }
      pageKillSnapshot() {
        var JJ, ZJ, cJ, sJ, nJ;
        let WJ = (null !== (JJ = null === (ZJ = this.main) || void 0 === ZJ ? void 0 : ZJ.reservesRefused) && void 0 !== JJ ? JJ : 0) + this.replacedRefusals.reserves,
          PJ = (null !== (cJ = null === (sJ = this.main) || void 0 === sJ ? void 0 : sJ.allocationsRefused) && void 0 !== cJ ? cJ : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: eJ
          }
          of this.workers.values()) WJ += eJ.reservesRefused, PJ += eJ.allocationsRefused;
        return {
          wasmMainMiB: Number((0, eJ.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, eJ.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: WJ,
          refusedAllocations: PJ,
          sheds: this.sheds,
          ...null === (nJ = this.footprint) || void 0 === nJ ? void 0 : nJ.snapshot()
        }
      }
      workersMemoryBytes() {
        let JJ = 0;
        for (const {
            stats: ZJ,
            gone: cJ
          }
          of this.workers.values()) JJ += cJ ? 0 : ZJ.memoryBytes;
        return JJ
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(JJ) {
        const ZJ = this.gcPressure;
        if (null === ZJ) return;
        if (null !== ZJ.nextAt || "undefined" !== typeof document && document.hidden || (ZJ.nextAt = JJ + 6e4), null === ZJ.nextAt || JJ < ZJ.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const cJ = ZJ.highEpisode();
        null !== cJ && cJ !== ZJ.shedEpisode && (ZJ.shedEpisode = cJ, ZJ.nextAt = JJ + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(FJ)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(JJ) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = JJ + 1e3;
        const ZJ = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, ZJ)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(JJ) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${JJ}: frames grow on demand from here`)
      }
      shedFor(JJ) {
        const {
          shedding: ZJ
        } = this;
        if (null === ZJ) return;
        this.pendingSince = null;
        const cJ = this.call((() => ZJ.shed(JJ)), null);
        if (this.stopped) return;
        if (null === cJ) return void(hJ(JJ) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = cJ, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const eJ = "gcPressure" === JJ ? ++this.gcSheds : this.sheds - this.gcSheds;
        ZJ.Eh(JJ, eJ, this.details())
      }
      call(JJ, ZJ) {
        if (this.stopped) return ZJ;
        try {
          return JJ()
        } catch (cJ) {
          return this.stop(), this.onError(cJ), ZJ
        }
      }
    }

    function aJ(JJ) {
      const ZJ = (JJ, ZJ) => `${JJ}/${(0,eJ.l)(ZJ)}`;
      return `memory ${(0,eJ.l)(JJ.memoryBytes)} live ${(0,eJ.l)(JJ.liveBytes)} peak ${(0,eJ.l)(JJ.peakLiveBytes)} unused ${(0,eJ.l)(JJ.unusedBytes)} ceiling ${(0,eJ.l)(JJ.ceilingBytes)} MiB; grows upFront ${ZJ(JJ.grows.upFront,JJ.grownBytes.upFront)} ahead ${ZJ(JJ.grows.ahead,JJ.grownBytes.ahead)} inFrame ${ZJ(JJ.grows.onDemandInFrame,JJ.grownBytes.onDemandInFrame)} other ${ZJ(JJ.grows.onDemand,JJ.grownBytes.onDemand)}; refused reserves ${JJ.reservesRefused} allocations ${JJ.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);