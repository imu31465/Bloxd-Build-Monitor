export const id = 138;
export const ids = [138];
export const modules = {
  7661: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      i: () => fe,
      m: () => Ee
    });
    var Be = Pe(1924);
    class fe extends Error {
      constructor(ee) {
        super("The game server didn't answer in time"), this.leg = ee, this.name = "SeatRequestTimedOut"
      }
    }
    const Ee = new class {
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
        return this.count > 0 || ee.aborted ? Promise.resolve(!ee.aborted) : new Promise((Me => {
          const Pe = () => {
            this.waiting.delete(Pe), Me(!ee.aborted)
          };
          this.waiting.add(Pe), ee.addEventListener("abort", Pe, {
            once: !0
          })
        }))
      }
    };
    class Ne {
      constructor(ee) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Be.e(45e3, ee), this.slow = new Be.e(8e3, (() => {
          this.countedSlow = !0, Ee.add()
        }))
      }
      restart() {
        Ee.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Ee.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Ee.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Ee.remove())
      }
    }
  },
  38356: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      f: () => fe,
      g: () => Ee,
      j: () => Ne
    });
    const Be = 1024,
      fe = 1024 * Be;

    function Ee(ee) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ee / fe)))
    }

    function Ne(ee) {
      return (ee / fe).toFixed(1)
    }
  },
  38610: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      h: () => Fe,
      i: () => Qe,
      l: () => Ne,
      o: () => ge,
      r: () => Ue,
      t: () => ke
    });
    var Be = Pe(219);
    const fe = 32 * Pe(38356).f,
      Ee = 6144,
      Ne = 4608,
      Qe = 512,
      Fe = function() {
        const ee = ke(Be.e.maxChunkHorizAddDistance + 1, Be.e.maxChunkVertAddDistance + 1);
        let Me = ee;
        for (; Ke(Me) < ee;) Me++;
        return Me
      }();

    function ge(ee) {
      return Math.floor(fe * ee / Ee)
    }

    function Ue(ee) {
      const Me = Ke(ee);
      let Pe = Be.e.maxChunkHorizAddDistance,
        fe = Be.e.maxChunkVertAddDistance;
      if (ke(Pe + 1, fe + 1) <= Me) return null;
      for (; ke(Pe + 1, fe + 1) > Me && (Pe > 0 || fe > 0);) Pe > fe ? Pe-- : fe--;
      return {
        horizontal: Pe,
        vertical: fe
      }
    }

    function Ke(ee) {
      return ee - Math.floor(ee / 6)
    }

    function ke(ee, Me) {
      const Pe = Math.max(ee, Me);
      let Be = 0;
      for (let fe = -Pe; fe <= Pe; fe++)
        for (let Ee = -Pe; Ee <= Pe; Ee++)
          for (let Ne = -Pe; Ne <= Pe; Ne++) ie(ee, Me, fe, Ee, Ne) && Be++;
      return Be
    }

    function ie(ee, Me, Pe, Be, fe) {
      const Ee = Pe * Pe + fe * fe;
      return ee === Me ? Ee + Be * Be <= ee * ee : ee > Me ? Math.abs(Be) <= Me && Ee + Be * Be <= ee * ee : Ee <= ee * ee && Ee + Be * Be <= Me * Me
    }
  },
  38601: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ae,
      c: () => qe,
      f: () => He,
      j: () => xe,
      l: () => Ve,
      o: () => Te,
      s: () => We
    });
    var Be = Pe(219),
      fe = Pe(105),
      Ee = Pe(151),
      Ne = Pe(294),
      Qe = Pe(4217),
      Fe = Pe(5339),
      ge = Pe(698),
      Ue = Pe(734),
      Ke = Pe(5343),
      ke = Pe(5351),
      ie = Pe(38610),
      de = Pe(38615),
      me = Pe(38624);
    const Oe = 1048576,
      Re = 1024 * Oe,
      ue = 400 * Oe,
      Ze = 147456,
      Se = .5,
      re = 2048,
      Ie = 1.5 * Re,
      De = 768 * Oe;

    function be(ee, Me) {
      const {
        os: Pe,
        deviceMemory: Be
      } = ee;
      if ("ios" === Pe) switch ((0, Ne.h)(ee)) {
        case "ipad_m":
          return {
            footprintBytes: ne(ie.d, Me), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: De, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Ie, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: De, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Be && Number.isFinite(Be) && Be > 0 ? {
        footprintBytes: Be * Re * Se,
        basis: `memory-${Be}`,
        namesLimit: !0
      } : "android" === Pe ? {
        footprintBytes: De,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: ne(ie.l, Me),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function ve(ee) {
      var Me;
      return ue + (0, de.g)(null !== (Me = ee.jsFloor) && void 0 !== Me ? Me : null) - de.e
    }

    function ne(ee) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ue) + ee * Ze
    }

    function Ae() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le(),
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ee.siteUsed;
      if ("android" !== ee.os || "mobileAndroid" === Me) return !0;
      const {
        footprintBytes: Pe,
        basis: Be
      } = be(ee, ve(ee));
      return "android" === Be || Pe > 2 * Re
    }

    function ae(ee, Me) {
      const Pe = Math.min(ee, ne(ie.d, Me));
      return Me + Math.max(0, Pe - Me) / 2
    }

    function oe(ee, Me, Pe) {
      var fe, Ee, Ne, Fe, ge;
      let Ue = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const de = ve(ee);
      let {
        footprintBytes: me,
        basis: Oe,
        namesLimit: Re
      } = be(ee, de);
      Pe && (me = ae(me, de), Oe += "+killed", Re = !0), null !== Me && ne(Me, de) < me && (me = ne(Me, de), Oe += "+learned", Re = !0), Oe += (0, ke.z)(null !== (fe = ee.x32) && void 0 !== fe ? fe : null) + (0, Ke.h)(null !== (Ee = ee.lowRam) && void 0 !== Ee ? Ee : null) + (0, Qe.h)(null !== (Ne = ee.jsFloor) && void 0 !== Ne ? Ne : null), "fix" === ee.x32 && ne(re, de) < me && (me = ne(re, de), Re = !0), Ue && (me = ae(me, de), Oe += "+refused", Re = !0);
      const Se = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ue;
          const Pe = Math.floor((ee - Me) / Ze);
          return Math.min(ie.d, Math.max(ie.i, Pe))
        }(me, de),
        Ie = Re && Se < ie.d ? Math.min(Se, ie.h) : Se,
        De = (0, ie.r)(Ie);
      return {
        footprintBytes: me,
        shedFootprintBytes: Re ? Math.max(me, ne(Ie, de)) : null,
        chunkCap: Ie,
        maxHorizDistance: null !== (Fe = null === De || void 0 === De ? void 0 : De.horizontal) && void 0 !== Fe ? Fe : Be.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (ge = null === De || void 0 === De ? void 0 : De.vertical) && void 0 !== ge ? ge : Be.e.maxChunkVertAddDistance,
        basis: Oe
      }
    }
    let we = null,
      Je = null,
      Xe = null;

    function le() {
      var ee, Me, Pe;
      return we ??= {
        os: (0, fe.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Ne.k)()
      }, {
        ...we,
        x32: null !== (ee = (0, ke.w)()) && void 0 !== ee ? ee : void 0,
        lowRam: null !== (Me = (0, Ke.f)()) && void 0 !== Me ? Me : void 0,
        jsFloor: null !== (Pe = (0, Qe.d)()) && void 0 !== Pe ? Pe : void 0
      }
    }

    function Ge() {
      return oe(le(), (0, Fe.f)(), (0, ge.L)("wasm").length > 0, We())
    }

    function Ve() {
      return Xe ??= (0, me.l)(oe(le(), null, !1, We()).chunkCap), Xe
    }
    const ye = "wasmMemoryRecord",
      Le = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Ce() {
      let ee = null;
      try {
        var Me;
        ee = JSON.parse(null !== (Me = (0, Ue.l)((0, Ue.u)(), ye)) && void 0 !== Me ? Me : "null")
      } catch {
        return Le
      }
      if ("object" !== typeof ee || null === ee) return Le;
      const {
        halvedAt: Pe,
        reloadSpent: Be
      } = ee;
      return {
        halvedAt: "number" === typeof Pe && Number.isFinite(Pe) ? Pe : null,
        reloadSpent: !0 === Be
      }
    }

    function We() {
      return null !== Ce().halvedAt
    }

    function Ye(ee) {
      const Me = (0, Ue.u)(),
        Pe = JSON.stringify(ee);
      try {
        null === Me || void 0 === Me || Me.setItem(ye, Pe)
      } catch {
        return !1
      }
      return (0, Ue.l)(Me, ye) === Pe
    }

    function Te() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Pe = Ce();
      return null === Pe.halvedAt ? Ye({
        halvedAt: ee,
        reloadSpent: Me
      }) ? (Xe = null, Je = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Pe.reloadSpent ? "spent" : Ye({
        ...Pe,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function xe() {
      return Je ??= Ge(), Je
    }

    function He() {
      var ee;
      return (null !== (ee = Je) && void 0 !== ee ? ee : Ge()).basis
    }

    function qe(ee, Me) {
      return ee.setChunkCap(Me.chunkCap)
    }
  },
  38615: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke,
      e: () => Ne,
      g: () => Ue,
      h: () => ge
    });
    var Be = Pe(38356);
    const fe = 216 * Be.f,
      Ee = 92 * Be.d,
      Ne = 64 * Be.f,
      Qe = 136 * Be.f,
      Fe = 16 * Be.f;

    function ge() {
      var ee, Me;
      return null !== (ee = null === (Me = performance.memory) || void 0 === Me ? void 0 : Me.kS) && void 0 !== ee ? ee : null
    }

    function Ue(ee) {
      return "floor" === ee ? Qe : Ne
    }
    class Ke {
      constructor(ee, Me) {
        this.budgetBytes = ee, this.reads = Me, this.estimate = null, this.shedAt = null
      }
      read(ee) {
        var Me;
        const Pe = this.reads.storedChunks(),
          Be = this.reads.gpuBytes(),
          Ne = Math.max(null !== (Me = this.reads.jsHeapBytes()) && void 0 !== Me ? Me : 0, this.reads.jsHeapFloorBytes),
          Qe = fe + ee + Ne + Be + Pe * Ee;
        this.estimate = {
          wasmBytes: ee,
          jsHeapBytes: Ne,
          gpuBytes: Be,
          storedChunks: Pe,
          totalBytes: Qe
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ee,
          budgetBytes: Me,
          shedAt: Pe
        } = this;
        return !(null === ee || null === Me || ee.totalBytes < Me || null !== Pe && ee.totalBytes < Pe + Fe) && (this.shedAt = ee.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ee,
          budgetBytes: Me
        } = this;
        return null === ee ? null : `estimate ${(0,Be.j)(ee.totalBytes)} MiB of budget ${null===Me?"none":(0,Be.j)(Me)}: wasm ${(0,Be.j)(ee.wasmBytes)} js ${(0,Be.j)(ee.jsHeapBytes)} gpu ${(0,Be.j)(ee.gpuBytes)} chunks ${ee.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ee,
          budgetBytes: Me
        } = this;
        return {
          ...null === ee ? {} : {
            footprintMiB: Number((0, Be.j)(ee.totalBytes)),
            footprintJsMiB: Number((0, Be.j)(ee.jsHeapBytes)),
            gpuMiB: Number((0, Be.j)(ee.gpuBytes)),
            storedChunks: ee.storedChunks
          },
          footprintBudgetMiB: null === Me ? -1 : Number((0, Be.j)(Me))
        }
      }
    }
  },
  38624: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ne,
      e: () => re,
      h: () => Ke,
      j: () => Ie,
      l: () => ue,
      p: () => be,
      w: () => ve,
      x: () => ke
    });
    var Be = Pe(38356),
      fe = Pe(38610);
    const Ee = 64 * Be.d,
      Ne = 40 * Be.f,
      Qe = 36 * Be.f,
      Fe = 20 * Be.f,
      ge = 2 * Be.f,
      Ue = 5 * Be.f;

    function Ke(ee) {
      return "footprint" !== ee && "gcPressure" !== ee
    }

    function ke(ee) {
      return Ke(ee) ? "wasm memory was refused" : "gcPressure" === ee ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const ie = 2 * Be.f,
      de = 4 * Be.f,
      me = 35 * Be.f + ie + de,
      Oe = 6.5 * Be.f,
      Re = 132.5 * Be.d;

    function ue(ee) {
      const Me = Oe + (0, fe.o)(ee) + ee * Re;
      return Math.ceil((2 * me + Me) / Ee) * Ee
    }
    ue(fe.d), Be.f, Be.f, Be.f;
    const Ze = {
        targetBytes: Ne,
        leastBytes: Fe
      },
      Se = {
        targetBytes: Qe,
        leastBytes: Fe
      };

    function re(ee) {
      return {
        targetBytes: ee,
        leastBytes: 0
      }
    }

    function Ie(ee) {
      return ee >= fe.d ? Ze : Se
    }
    const De = 2 * Ee;

    function be(ee, Me, Pe) {
      return ee + Me + De > Pe
    }
    const ve = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ee => {
        requestIdleCallback(ee)
      } : null
    };
    class ne {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ve;
        this.memory = ee, this.readPeakStoredChunks = Me, this.onError = Pe, this.clock = Be, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ee, Me, Pe) {
        this.shedding = {
          shed: ee,
          BK: Me,
          readDistanceInUse: Pe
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
      ceilingMayRefuse(ee, Me) {
        var Pe;
        return be(this.memory.memoryBytes(), ee, null !== (Pe = this.ceilingBytes) && void 0 !== Pe ? Pe : Me)
      }
      reserveAtJoin(ee) {
        let {
          targetBytes: Me,
          leastBytes: Pe
        } = ee;
        const Be = this.memory.memoryBytes(),
          fe = Be + Pe,
          Ee = Math.max(Me + (this.ballastOn() ? Ue : 0), fe),
          Ne = this.call((() => this.memory.reserveUpFront(Ee) ? "target" : Ee > fe && this.memory.reserveUpFront(fe) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Ne) {
          const ee = "least" === Ne ? `took ${fe} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Ee} bytes was refused at ${Be} bytes; ${ee}`)
        }
        return this.joinReserveTaken = Ne, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ne && this.shedFor("joinReserve"), "none" !== Ne
      }
      afterFrame() {
        if (this.stopped) return;
        const ee = this.clock.now(),
          Me = null !== this.stepsHeldUntil && ee >= this.stepsHeldUntil;
        if (Me && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ee >= this.ballastCheckAt && (this.takeBallast(ee), this.stopped)) return;
        const Pe = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Be = Me && "now" === Pe ? "none" : Pe,
          {
            requestIdle: fe
          } = this.clock;
        "now" === Be || null !== this.pendingSince && ee - this.pendingSince >= 500 ? this.step() : "idle" === Be && null === this.pendingSince && (null === fe ? this.step() : (this.pendingSince = ee, fe((() => {
          null !== this.pendingSince && this.step()
        })))), ee - this.statsAt >= 1e3 && (this.statsAt = ee, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ee))
      }
      refreshStats() {
        this.call((() => {
          var ee, Me;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Me = this.shedding.readDistanceInUse()) && void 0 !== Me ? Me : this.distanceInUse);
          null === (ee = this.footprint) || void 0 === ee || ee.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ee, Me) {
        this.noteWorker(`Mesh${ee}`, Me)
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
      noteWorker(ee, Me) {
        const Pe = this.workers.get(ee);
        null !== Pe && void 0 !== Pe && Pe.gone && (this.replacedRefusals.reserves += Pe.stats.reservesRefused, this.replacedRefusals.allocations += Pe.stats.allocationsRefused), this.workers.set(ee, {
          stats: Me,
          gone: !1
        })
      }
      workerGone(ee) {
        const Me = this.workers.get(ee);
        Me && (Me.gone = !0)
      }
      details() {
        var ee, Me;
        const Pe = this.memory.memoryBytes(),
          fe = {
            wasmMemoryNow: `${(0,Be.j)(Pe)} MiB`,
            wasmMemoryMiB: String(Math.floor(Pe / Be.f))
          };
        null !== this.joinReserveTaken && (fe.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (fe.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Ee = this.main;
        if (Ee) {
          fe.wasmMemoryMain = Ae(Ee);
          const ee = Math.max(0, Ee.peakLiveBytes - this.ballastPeakBytes),
            Me = 0 === this.peakStoredChunks ? "-" : (ee / this.peakStoredChunks / Be.d).toFixed(1);
          fe.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Me} KiB`
        }
        for (const [Be, {
            stats: Qe,
            gone: Fe
          }] of this.workers) fe[`wasmMemory${Be}`] = Ae(Qe) + (Fe ? " (gone)" : "");
        const Ne = null !== (ee = null === (Me = this.footprint) || void 0 === Me ? void 0 : Me.describe()) && void 0 !== ee ? ee : null;
        return null !== Ne && (fe.wasmMemoryFootprint = Ne), fe
      }
      pageKillSnapshot() {
        var ee, Me, Pe, fe, Ee;
        let Ne = (null !== (ee = null === (Me = this.main) || void 0 === Me ? void 0 : Me.reservesRefused) && void 0 !== ee ? ee : 0) + this.replacedRefusals.reserves,
          Qe = (null !== (Pe = null === (fe = this.main) || void 0 === fe ? void 0 : fe.allocationsRefused) && void 0 !== Pe ? Pe : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Be
          }
          of this.workers.values()) Ne += Be.reservesRefused, Qe += Be.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Be.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Be.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Ne,
          refusedAllocations: Qe,
          sheds: this.sheds,
          ...null === (Ee = this.footprint) || void 0 === Ee ? void 0 : Ee.snapshot()
        }
      }
      workersMemoryBytes() {
        let ee = 0;
        for (const {
            stats: Me,
            gone: Pe
          }
          of this.workers.values()) ee += Pe ? 0 : Me.memoryBytes;
        return ee
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ee) {
        const Me = this.gcPressure;
        if (null === Me) return;
        if (null !== Me.nextAt || "undefined" !== typeof document && document.hidden || (Me.nextAt = ee + 6e4), null === Me.nextAt || ee < Me.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Pe = Me.highEpisode();
        null !== Pe && Pe !== Me.shedEpisode && (Me.shedEpisode = Pe, Me.nextAt = ee + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(ge)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ee) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ee + 1e3;
        const Me = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Me)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ee) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ee}: frames grow on demand from here`)
      }
      shedFor(ee) {
        const {
          shedding: Me
        } = this;
        if (null === Me) return;
        this.pendingSince = null;
        const Pe = this.call((() => Me.shed(ee)), null);
        if (this.stopped) return;
        if (null === Pe) return void(Ke(ee) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Pe, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Be = "gcPressure" === ee ? ++this.gcSheds : this.sheds - this.gcSheds;
        Me.BK(ee, Be, this.details())
      }
      call(ee, Me) {
        if (this.stopped) return Me;
        try {
          return ee()
        } catch (Pe) {
          return this.stop(), this.onError(Pe), Me
        }
      }
    }

    function Ae(ee) {
      const Me = (ee, Me) => `${ee}/${(0,Be.j)(Me)}`;
      return `memory ${(0,Be.j)(ee.memoryBytes)} live ${(0,Be.j)(ee.liveBytes)} peak ${(0,Be.j)(ee.peakLiveBytes)} unused ${(0,Be.j)(ee.unusedBytes)} ceiling ${(0,Be.j)(ee.ceilingBytes)} MiB; grows upFront ${Me(ee.grows.upFront,ee.grownBytes.upFront)} ahead ${Me(ee.grows.ahead,ee.grownBytes.ahead)} inFrame ${Me(ee.grows.onDemandInFrame,ee.grownBytes.onDemandInFrame)} other ${Me(ee.grows.onDemand,ee.grownBytes.onDemand)}; refused reserves ${ee.reservesRefused} allocations ${ee.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);