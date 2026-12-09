export const id = 148;
export const ids = [148];
export const modules = {
  8515: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      h: () => Me,
      j: () => ae
    });
    var le = je(1162);
    class Me extends Error {
      constructor(ee) {
        super("The game server didn't answer in time"), this.leg = ee, this.name = "SeatRequestTimedOut"
      }
    }
    const ae = new class {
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
        for (const ee of this.waiting) ee()
      }
      remove() {
        this.count--
      }
      whenSlow(ee) {
        return this.count > 0 || ee.aborted ? Promise.resolve(!ee.aborted) : new Promise((Qe => {
          const je = () => {
            this.waiting.delete(je), Qe(!ee.aborted)
          };
          this.waiting.add(je), ee.addEventListener("abort", je, {
            once: !0
          })
        }))
      }
    };
    class Re {
      constructor(ee) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new le.c(45e3, ee), this.slow = new le.c(8e3, (() => {
          this.countedSlow = !0, ae.add()
        }))
      }
      restart() {
        ae.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), ae.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), ae.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, ae.remove())
      }
    }
  },
  39329: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      e: () => Me,
      g: () => ae,
      j: () => Re
    });
    const le = 1024,
      Me = 1024 * le;

    function ae(ee) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ee / Me)))
    }

    function Re(ee) {
      return (ee / Me).toFixed(1)
    }
  },
  39633: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Ye,
      i: () => ne,
      j: () => Re,
      l: () => re,
      n: () => oe,
      p: () => ie
    });
    var le = je(862);
    const Me = 32 * je(39329).e,
      ae = 6144,
      Re = 4608,
      ne = 512,
      Ye = function() {
        const ee = ie(le.h.maxChunkHorizAddDistance + 1, le.h.maxChunkVertAddDistance + 1);
        let Qe = ee;
        for (; Ke(Qe) < ee;) Qe++;
        return Qe
      }();

    function re(ee) {
      return Math.floor(Me * ee / ae)
    }

    function oe(ee) {
      const Qe = Ke(ee);
      let je = le.h.maxChunkHorizAddDistance,
        Me = le.h.maxChunkVertAddDistance;
      if (ie(je + 1, Me + 1) <= Qe) return null;
      for (; ie(je + 1, Me + 1) > Qe && (je > 0 || Me > 0);) je > Me ? je-- : Me--;
      return {
        horizontal: je,
        vertical: Me
      }
    }

    function Ke(ee) {
      return ee - Math.floor(ee / 6)
    }

    function ie(ee, Qe) {
      const je = Math.max(ee, Qe);
      let le = 0;
      for (let Me = -je; Me <= je; Me++)
        for (let ae = -je; ae <= je; ae++)
          for (let Re = -je; Re <= je; Re++) Ae(ee, Qe, Me, ae, Re) && le++;
      return le
    }

    function Ae(ee, Qe, je, le, Me) {
      const ae = je * je + Me * Me;
      return ee === Qe ? ae + le * le <= ee * ee : ee > Qe ? Math.abs(le) <= Qe && ae + le * le <= ee * ee : ae <= ee * ee && ae + le * le <= Qe * Qe
    }
  },
  39628: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ze,
      c: () => xe,
      d: () => Xe,
      e: () => Oe,
      f: () => ye,
      g: () => ke,
      i: () => be
    });
    var le = je(862),
      Me = je(117),
      ae = je(799),
      Re = je(931),
      ne = je(5164),
      Ye = je(5947),
      re = je(1028),
      oe = je(1050),
      Ke = je(5953),
      ie = je(4469),
      Ae = je(5958),
      we = je(39633),
      fe = je(39640),
      Ne = je(39643);
    const Pe = 1048576,
      me = 1024 * Pe,
      pe = 400 * Pe,
      ce = 147456,
      ve = .5,
      Se = 2048,
      he = 1.5 * me,
      Ge = 768 * Pe,
      Fe = 560 * Pe;

    function ge(ee, Qe) {
      const {
        os: je,
        deviceMemory: le
      } = ee;
      if (ee.oldIosLowMem) return {
        footprintBytes: Fe,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === je) switch ((0, Re.f)(ee)) {
        case "ipad_m":
          return {
            footprintBytes: Be(we.e, Qe), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Ge, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: he, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Ge, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof le && Number.isFinite(le) && le > 0 ? {
        footprintBytes: le * me * ve,
        basis: `memory-${le}`,
        namesLimit: !0
      } : "android" === je ? {
        footprintBytes: Ge,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Be(we.j, Qe),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function te(ee) {
      var Qe;
      return pe + (0, fe.g)(null !== (Qe = ee.jsFloor) && void 0 !== Qe ? Qe : null) - fe.d
    }

    function Be(ee) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe) + ee * ce
    }

    function ze() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : We(),
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae.siteUsed;
      if ("android" !== ee.os || "mobileAndroid" === Qe) return !0;
      const {
        footprintBytes: je,
        basis: le
      } = ge(ee, te(ee));
      return "android" === le || je > 2 * me
    }

    function Le(ee, Qe) {
      const je = Math.min(ee, Be(we.e, Qe));
      return Qe + Math.max(0, je - Qe) / 2
    }

    function Te(ee, Qe, je) {
      var Me, ae, Re, Ye, re;
      let oe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ie = te(ee);
      let {
        footprintBytes: fe,
        basis: Ne,
        namesLimit: Pe
      } = ge(ee, ie);
      je && (fe = Le(fe, ie), Ne += "+killed", Pe = !0), null !== Qe && Be(Qe, ie) < fe && (fe = Be(Qe, ie), Ne += "+learned", Pe = !0), Ne += (0, Ae.D)(null !== (Me = ee.x32) && void 0 !== Me ? Me : null) + (0, Ke.i)(null !== (ae = ee.lowRam) && void 0 !== ae ? ae : null) + (0, ne.g)(null !== (Re = ee.jsFloor) && void 0 !== Re ? Re : null), "fix" === ee.x32 && Be(Se, ie) < fe && (fe = Be(Se, ie), Pe = !0), oe && (fe = Le(fe, ie), Ne += "+refused", Pe = !0);
      const me = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe;
          const je = Math.floor((ee - Qe) / ce);
          return Math.min(we.e, Math.max(we.i, je))
        }(fe, ie),
        ve = Pe && me < we.e ? Math.min(me, we.f) : me,
        he = (0, we.n)(ve);
      return {
        footprintBytes: fe,
        shedFootprintBytes: Pe ? Math.max(fe, Be(ve, ie)) : null,
        chunkCap: ve,
        maxHorizDistance: null !== (Ye = null === he || void 0 === he ? void 0 : he.horizontal) && void 0 !== Ye ? Ye : le.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (re = null === he || void 0 === he ? void 0 : he.vertical) && void 0 !== re ? re : le.h.maxChunkVertAddDistance,
        basis: Ne
      }
    }
    let Ue = null,
      qe = null,
      Je = null;

    function We() {
      var ee, Qe, je;
      return Ue ??= {
        os: (0, Me.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Re.i)(),
        oldIosLowMem: (0, ie.e)()
      }, {
        ...Ue,
        x32: null !== (ee = (0, Ae.z)()) && void 0 !== ee ? ee : void 0,
        lowRam: null !== (Qe = (0, Ke.e)()) && void 0 !== Qe ? Qe : void 0,
        jsFloor: null !== (je = (0, ne.e)()) && void 0 !== je ? je : void 0
      }
    }

    function Ce() {
      return Te(We(), (0, Ye.h)(), (0, re.S)("wasm").length > 0, be())
    }

    function ye() {
      return Je ??= (0, Ne.s)(Te(We(), null, !1, be()).chunkCap), Je
    }
    const Ie = "wasmMemoryRecord",
      He = {
        halvedAt: null,
        reloadSpent: !1
      };

    function se() {
      let ee = null;
      try {
        var Qe;
        ee = JSON.parse(null !== (Qe = (0, oe.l)((0, oe.v)(), Ie)) && void 0 !== Qe ? Qe : "null")
      } catch {
        return He
      }
      if ("object" !== typeof ee || null === ee) return He;
      const {
        halvedAt: je,
        reloadSpent: le
      } = ee;
      return {
        halvedAt: "number" === typeof je && Number.isFinite(je) ? je : null,
        reloadSpent: !0 === le
      }
    }

    function be() {
      return null !== se().halvedAt
    }

    function de(ee) {
      const Qe = (0, oe.v)(),
        je = JSON.stringify(ee);
      try {
        null === Qe || void 0 === Qe || Qe.setItem(Ie, je)
      } catch {
        return !1
      }
      return (0, oe.l)(Qe, Ie) === je
    }

    function ke() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const je = se();
      return null === je.halvedAt ? de({
        halvedAt: ee,
        reloadSpent: Qe
      }) ? (Je = null, qe = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : je.reloadSpent ? "spent" : de({
        ...je,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Oe() {
      return qe ??= Ce(), qe
    }

    function Xe() {
      var ee;
      return (null !== (ee = qe) && void 0 !== ee ? ee : Ce()).basis
    }

    function xe(ee, Qe) {
      return ee.setChunkCap(Qe.chunkCap)
    }
  },
  39640: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      d: () => Re,
      g: () => oe,
      h: () => re
    });
    var le = je(39329);
    const Me = 216 * le.e,
      ae = 92 * le.c,
      Re = 64 * le.e,
      ne = 136 * le.e,
      Ye = 16 * le.e;

    function re() {
      var ee, Qe;
      return null !== (ee = null === (Qe = performance.memory) || void 0 === Qe ? void 0 : Qe.fS) && void 0 !== ee ? ee : null
    }

    function oe(ee) {
      return "floor" === ee ? ne : Re
    }
    class Ke {
      constructor(ee, Qe) {
        this.budgetBytes = ee, this.reads = Qe, this.estimate = null, this.shedAt = null
      }
      read(ee) {
        var Qe;
        const je = this.reads.storedChunks(),
          le = this.reads.gpuBytes(),
          Re = Math.max(null !== (Qe = this.reads.jsHeapBytes()) && void 0 !== Qe ? Qe : 0, this.reads.jsHeapFloorBytes),
          ne = Me + ee + Re + le + je * ae;
        this.estimate = {
          wasmBytes: ee,
          jsHeapBytes: Re,
          gpuBytes: le,
          storedChunks: je,
          totalBytes: ne
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ee,
          budgetBytes: Qe,
          shedAt: je
        } = this;
        return !(null === ee || null === Qe || ee.totalBytes < Qe || null !== je && ee.totalBytes < je + Ye) && (this.shedAt = ee.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ee,
          budgetBytes: Qe
        } = this;
        return null === ee ? null : `estimate ${(0,le.j)(ee.totalBytes)} MiB of budget ${null===Qe?"none":(0,le.j)(Qe)}: wasm ${(0,le.j)(ee.wasmBytes)} js ${(0,le.j)(ee.jsHeapBytes)} gpu ${(0,le.j)(ee.gpuBytes)} chunks ${ee.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ee,
          budgetBytes: Qe
        } = this;
        return {
          ...null === ee ? {} : {
            footprintMiB: Number((0, le.j)(ee.totalBytes)),
            footprintJsMiB: Number((0, le.j)(ee.jsHeapBytes)),
            gpuMiB: Number((0, le.j)(ee.gpuBytes)),
            storedChunks: ee.storedChunks
          },
          footprintBudgetMiB: null === Qe ? -1 : Number((0, le.j)(Qe))
        }
      }
    }
  },
  39643: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Fe,
      C: () => ie,
      b: () => ge,
      j: () => ve,
      n: () => Ke,
      r: () => Se,
      s: () => me,
      w: () => Ge
    });
    var le = je(39329),
      Me = je(39633);
    const ae = 64 * le.c,
      Re = 40 * le.e,
      ne = 36 * le.e,
      Ye = 20 * le.e,
      re = 2 * le.e,
      oe = 5 * le.e;

    function Ke(ee) {
      return "footprint" !== ee && "gcPressure" !== ee
    }

    function ie(ee) {
      return Ke(ee) ? "wasm memory was refused" : "gcPressure" === ee ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Ae = 2 * le.e,
      we = 4 * le.e,
      fe = 35 * le.e + Ae + we,
      Ne = 6.5 * le.e,
      Pe = 132.5 * le.c;

    function me(ee) {
      const Qe = Ne + (0, Me.l)(ee) + ee * Pe;
      return Math.ceil((2 * fe + Qe) / ae) * ae
    }
    me(Me.e), le.e, le.e, le.e;
    const pe = {
        targetBytes: Re,
        leastBytes: Ye
      },
      ce = {
        targetBytes: ne,
        leastBytes: Ye
      };

    function ve(ee) {
      return {
        targetBytes: ee,
        leastBytes: 0
      }
    }

    function Se(ee) {
      return ee >= Me.e ? pe : ce
    }
    const he = 2 * ae;

    function Ge(ee, Qe, je) {
      return ee + Qe + he > je
    }
    const Fe = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ee => {
        requestIdleCallback(ee)
      } : null
    };
    class ge {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fe;
        this.memory = ee, this.readPeakStoredChunks = Qe, this.onError = je, this.clock = le, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ee, Qe, je) {
        this.shedding = {
          shed: ee,
          cK: Qe,
          readDistanceInUse: je
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(ee) {
        this.footprint = ee
      }
      setGcPressure(ee) {
        this.gcPressure = {
          highEpisode: ee,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ee) {
        this.ceilingBytes = ee, this.call((() => {
          this.memory.setCeiling(ee)
        }), void 0)
      }
      ceilingMayRefuse(ee, Qe) {
        var je;
        return Ge(this.memory.memoryBytes(), ee, null !== (je = this.ceilingBytes) && void 0 !== je ? je : Qe)
      }
      reserveAtJoin(ee) {
        let {
          targetBytes: Qe,
          leastBytes: je
        } = ee;
        const le = this.memory.memoryBytes(),
          Me = le + je,
          ae = Math.max(Qe + (this.ballastOn() ? oe : 0), Me),
          Re = this.call((() => this.memory.reserveUpFront(ae) ? "target" : ae > Me && this.memory.reserveUpFront(Me) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Re) {
          const ee = "least" === Re ? `took ${Me} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${ae} bytes was refused at ${le} bytes; ${ee}`)
        }
        return this.joinReserveTaken = Re, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Re && this.shedFor("joinReserve"), "none" !== Re
      }
      afterFrame() {
        if (this.stopped) return;
        const ee = this.clock.now(),
          Qe = null !== this.stepsHeldUntil && ee >= this.stepsHeldUntil;
        if (Qe && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ee >= this.ballastCheckAt && (this.takeBallast(ee), this.stopped)) return;
        const je = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          le = Qe && "now" === je ? "none" : je,
          {
            requestIdle: Me
          } = this.clock;
        "now" === le || null !== this.pendingSince && ee - this.pendingSince >= 500 ? this.step() : "idle" === le && null === this.pendingSince && (null === Me ? this.step() : (this.pendingSince = ee, Me((() => {
          null !== this.pendingSince && this.step()
        })))), ee - this.statsAt >= 1e3 && (this.statsAt = ee, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ee))
      }
      refreshStats() {
        this.call((() => {
          var ee, Qe;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Qe = this.shedding.readDistanceInUse()) && void 0 !== Qe ? Qe : this.distanceInUse);
          null === (ee = this.footprint) || void 0 === ee || ee.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ee, Qe) {
        this.noteWorker(`Mesh${ee}`, Qe)
      }
      meshWorkerGone(ee) {
        this.workerGone(`Mesh${ee}`)
      }
      noteWorldgen(ee) {
        this.noteWorker("Worldgen", ee)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ee, Qe) {
        const je = this.workers.get(ee);
        null !== je && void 0 !== je && je.gone && (this.replacedRefusals.reserves += je.stats.reservesRefused, this.replacedRefusals.allocations += je.stats.allocationsRefused), this.workers.set(ee, {
          stats: Qe,
          gone: !1
        })
      }
      workerGone(ee) {
        const Qe = this.workers.get(ee);
        Qe && (Qe.gone = !0)
      }
      details() {
        var ee, Qe;
        const je = this.memory.memoryBytes(),
          Me = {
            wasmMemoryNow: `${(0,le.j)(je)} MiB`,
            wasmMemoryMiB: String(Math.floor(je / le.e))
          };
        null !== this.joinReserveTaken && (Me.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Me.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const ae = this.main;
        if (ae) {
          Me.wasmMemoryMain = te(ae);
          const ee = Math.max(0, ae.peakLiveBytes - this.ballastPeakBytes),
            Qe = 0 === this.peakStoredChunks ? "-" : (ee / this.peakStoredChunks / le.c).toFixed(1);
          Me.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Qe} KiB`
        }
        for (const [le, {
            stats: ne,
            gone: Ye
          }] of this.workers) Me[`wasmMemory${le}`] = te(ne) + (Ye ? " (gone)" : "");
        const Re = null !== (ee = null === (Qe = this.footprint) || void 0 === Qe ? void 0 : Qe.describe()) && void 0 !== ee ? ee : null;
        return null !== Re && (Me.wasmMemoryFootprint = Re), Me
      }
      pageKillSnapshot() {
        var ee, Qe, je, Me, ae;
        let Re = (null !== (ee = null === (Qe = this.main) || void 0 === Qe ? void 0 : Qe.reservesRefused) && void 0 !== ee ? ee : 0) + this.replacedRefusals.reserves,
          ne = (null !== (je = null === (Me = this.main) || void 0 === Me ? void 0 : Me.allocationsRefused) && void 0 !== je ? je : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: le
          }
          of this.workers.values()) Re += le.reservesRefused, ne += le.allocationsRefused;
        return {
          wasmMainMiB: Number((0, le.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, le.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Re,
          refusedAllocations: ne,
          sheds: this.sheds,
          ...null === (ae = this.footprint) || void 0 === ae ? void 0 : ae.snapshot()
        }
      }
      workersMemoryBytes() {
        let ee = 0;
        for (const {
            stats: Qe,
            gone: je
          }
          of this.workers.values()) ee += je ? 0 : Qe.memoryBytes;
        return ee
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ee) {
        const Qe = this.gcPressure;
        if (null === Qe) return;
        if (null !== Qe.nextAt || "undefined" !== typeof document && document.hidden || (Qe.nextAt = ee + 6e4), null === Qe.nextAt || ee < Qe.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const je = Qe.highEpisode();
        null !== je && je !== Qe.shedEpisode && (Qe.shedEpisode = je, Qe.nextAt = ee + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(re)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ee) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ee + 1e3;
        const Qe = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Qe)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ee) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ee}: frames grow on demand from here`)
      }
      shedFor(ee) {
        const {
          shedding: Qe
        } = this;
        if (null === Qe) return;
        this.pendingSince = null;
        const je = this.call((() => Qe.shed(ee)), null);
        if (this.stopped) return;
        if (null === je) return void(Ke(ee) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = je, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const le = "gcPressure" === ee ? ++this.gcSheds : this.sheds - this.gcSheds;
        Qe.cK(ee, le, this.details())
      }
      call(ee, Qe) {
        if (this.stopped) return Qe;
        try {
          return ee()
        } catch (je) {
          return this.stop(), this.onError(je), Qe
        }
      }
    }

    function te(ee) {
      const Qe = (ee, Qe) => `${ee}/${(0,le.j)(Qe)}`;
      return `memory ${(0,le.j)(ee.memoryBytes)} live ${(0,le.j)(ee.liveBytes)} peak ${(0,le.j)(ee.peakLiveBytes)} unused ${(0,le.j)(ee.unusedBytes)} ceiling ${(0,le.j)(ee.ceilingBytes)} MiB; grows upFront ${Qe(ee.grows.upFront,ee.grownBytes.upFront)} ahead ${Qe(ee.grows.ahead,ee.grownBytes.ahead)} inFrame ${Qe(ee.grows.onDemandInFrame,ee.grownBytes.onDemandInFrame)} other ${Qe(ee.grows.onDemand,ee.grownBytes.onDemand)}; refused reserves ${ee.reservesRefused} allocations ${ee.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);