export const id = 148;
export const ids = [148];
export const modules = {
  8860: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      m: () => At
    });
    var Lt = ht(1166);
    class Rt extends Error {
      constructor(tt) {
        super("The game server didn't answer in time"), this.leg = tt, this.name = "SeatRequestTimedOut"
      }
    }
    const At = new class {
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
        for (const tt of this.waiting) tt()
      }
      remove() {
        this.count--
      }
      whenSlow(tt) {
        return this.count > 0 || tt.aborted ? Promise.resolve(!tt.aborted) : new Promise((pt => {
          const ht = () => {
            this.waiting.delete(ht), pt(!tt.aborted)
          };
          this.waiting.add(ht), tt.addEventListener("abort", ht, {
            once: !0
          })
        }))
      }
    };
    class bt {
      constructor(tt) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Lt.e(45e3, tt), this.slow = new Lt.e(8e3, (() => {
          this.countedSlow = !0, At.add()
        }))
      }
      restart() {
        At.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), At.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), At.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, At.remove())
      }
    }
  },
  39671: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      g: () => Rt,
      h: () => At,
      j: () => bt
    });
    const Lt = 1024,
      Rt = 1024 * Lt;

    function At(tt) {
      return 2 ** Math.floor(Math.log2(Math.max(1, tt / Rt)))
    }

    function bt(tt) {
      return (tt / Rt).toFixed(1)
    }
  },
  39994: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => Gt,
      f: () => Ut,
      h: () => bt,
      i: () => et,
      m: () => kt,
      q: () => Tt
    });
    var Lt = ht(864);
    const Rt = 32 * ht(39671).g,
      At = 6144,
      bt = 4608,
      Ut = 512,
      Gt = function() {
        const tt = Tt(Lt.e.maxChunkHorizAddDistance + 1, Lt.e.maxChunkVertAddDistance + 1);
        let pt = tt;
        for (; mt(pt) < tt;) pt++;
        return pt
      }();

    function et(tt) {
      return Math.floor(Rt * tt / At)
    }

    function kt(tt) {
      const pt = mt(tt);
      let ht = Lt.e.maxChunkHorizAddDistance,
        Rt = Lt.e.maxChunkVertAddDistance;
      if (Tt(ht + 1, Rt + 1) <= pt) return null;
      for (; Tt(ht + 1, Rt + 1) > pt && (ht > 0 || Rt > 0);) ht > Rt ? ht-- : Rt--;
      return {
        horizontal: ht,
        vertical: Rt
      }
    }

    function mt(tt) {
      return tt - Math.floor(tt / 6)
    }

    function Tt(tt, pt) {
      const ht = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && pt >= 2 && tt >= 2.5,
        Lt = Math.max(tt, pt);
      let Rt = 0;
      for (let At = -Lt; At <= Lt; At++)
        for (let bt = -Lt; bt <= Lt; bt++)
          for (let Ut = -Lt; Ut <= Lt; Ut++) Ot(tt, pt, At, ht && 1 === Math.abs(bt) ? 0 : bt, Ut) && Rt++;
      return Rt
    }

    function Ot(tt, pt, ht, Lt, Rt) {
      const At = ht * ht + Rt * Rt;
      return tt === pt ? At + Lt * Lt <= tt * tt : tt > pt ? Math.abs(Lt) <= pt && At + Lt * Lt <= tt * tt : At <= tt * tt && At + Lt * Lt <= pt * pt
    }
  },
  39987: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Xt,
      f: () => ct,
      j: () => Vt,
      n: () => Ht,
      p: () => nt,
      t: () => xt,
      w: () => Nt
    });
    var Lt = ht(864),
      Rt = ht(97),
      At = ht(781),
      bt = ht(932),
      Ut = ht(5398),
      Gt = ht(6223),
      et = ht(1028),
      kt = ht(1048),
      mt = ht(6230),
      Tt = ht(2795),
      Ot = ht(6240),
      rt = ht(39994),
      ft = ht(4e4),
      Kt = ht(40002);
    const it = 1048576,
      qt = 1024 * it,
      ot = 400 * it,
      It = 147456,
      Qt = .5,
      Yt = 2048,
      Bt = 1.5 * qt,
      Dt = 768 * it,
      Mt = 560 * it;

    function Ct(tt, pt) {
      const {
        os: ht,
        deviceMemory: Lt
      } = tt;
      if (tt.oldIosLowMem) return {
        footprintBytes: Mt,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === ht) switch ((0, bt.h)(tt)) {
        case "ipad_m":
          return {
            footprintBytes: lt(rt.b, pt), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Dt, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Bt, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Dt, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Lt && Number.isFinite(Lt) && Lt > 0 ? {
        footprintBytes: Lt * qt * Qt,
        basis: `memory-${Lt}`,
        namesLimit: !0
      } : "android" === ht ? {
        footprintBytes: Dt,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: lt(rt.h, pt),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function jt(tt) {
      var pt;
      return ot + (0, ft.f)(null !== (pt = tt.jsFloor) && void 0 !== pt ? pt : null) - ft.c
    }

    function lt(tt) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ot) + tt * It
    }

    function Xt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt(),
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.siteUsed;
      if ("android" !== tt.os || "mobileAndroid" === pt) return !0;
      const {
        footprintBytes: ht,
        basis: Lt
      } = Ct(tt, jt(tt));
      return "android" === Lt || ht > 2 * qt
    }

    function st(tt, pt) {
      const ht = Math.min(tt, lt(rt.b, pt));
      return pt + Math.max(0, ht - pt) / 2
    }

    function dt(tt, pt, ht) {
      var Rt, At, bt, Gt, et;
      let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Tt = jt(tt);
      let {
        footprintBytes: ft,
        basis: Kt,
        namesLimit: it
      } = Ct(tt, Tt);
      ht && (ft = st(ft, Tt), Kt += "+killed", it = !0), null !== pt && lt(pt, Tt) < ft && (ft = lt(pt, Tt), Kt += "+learned", it = !0), Kt += (0, Ot.x)(null !== (Rt = tt.x32) && void 0 !== Rt ? Rt : null) + (0, mt.j)(null !== (At = tt.lowRam) && void 0 !== At ? At : null) + (0, Ut.g)(null !== (bt = tt.jsFloor) && void 0 !== bt ? bt : null), "fix" === tt.x32 && lt(Yt, Tt) < ft && (ft = lt(Yt, Tt), it = !0), kt && (ft = st(ft, Tt), Kt += "+refused", it = !0);
      const qt = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ot;
          const ht = Math.floor((tt - pt) / It);
          return Math.min(rt.b, Math.max(rt.f, ht))
        }(ft, Tt),
        Qt = it && qt < rt.b ? Math.min(qt, rt.e) : qt,
        Bt = (0, rt.m)(Qt);
      return {
        footprintBytes: ft,
        shedFootprintBytes: it ? Math.max(ft, lt(Qt, Tt)) : null,
        chunkCap: Qt,
        maxHorizDistance: null !== (Gt = null === Bt || void 0 === Bt ? void 0 : Bt.horizontal) && void 0 !== Gt ? Gt : Lt.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (et = null === Bt || void 0 === Bt ? void 0 : Bt.vertical) && void 0 !== et ? et : Lt.e.maxChunkVertAddDistance,
        basis: Kt
      }
    }
    let Wt = null,
      ut = null,
      Pt = null;

    function gt() {
      var tt, pt, ht;
      return Wt ??= {
        os: (0, Rt.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, bt.j)(),
        oldIosLowMem: (0, Tt.e)()
      }, {
        ...Wt,
        x32: null !== (tt = (0, Ot.u)()) && void 0 !== tt ? tt : void 0,
        lowRam: null !== (pt = (0, mt.h)()) && void 0 !== pt ? pt : void 0,
        jsFloor: null !== (ht = (0, Ut.c)()) && void 0 !== ht ? ht : void 0
      }
    }

    function Ft() {
      return dt(gt(), (0, Gt.d)(), (0, et.Q)("wasm").length > 0, Nt())
    }

    function nt() {
      return Pt ??= (0, Kt.l)(dt(gt(), null, !1, Nt()).chunkCap), Pt
    }
    const vt = "wasmMemoryRecord",
      Zt = {
        halvedAt: null,
        reloadSpent: !1
      };

    function yt() {
      let tt = null;
      try {
        var pt;
        tt = JSON.parse(null !== (pt = (0, kt.p)((0, kt.t)(), vt)) && void 0 !== pt ? pt : "null")
      } catch {
        return Zt
      }
      if ("object" !== typeof tt || null === tt) return Zt;
      const {
        halvedAt: ht,
        reloadSpent: Lt
      } = tt;
      return {
        halvedAt: "number" === typeof ht && Number.isFinite(ht) ? ht : null,
        reloadSpent: !0 === Lt
      }
    }

    function Nt() {
      return null !== yt().halvedAt
    }

    function wt(tt) {
      const pt = (0, kt.t)(),
        ht = JSON.stringify(tt);
      try {
        null === pt || void 0 === pt || pt.setItem(vt, ht)
      } catch {
        return !1
      }
      return (0, kt.p)(pt, vt) === ht
    }

    function xt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const ht = yt();
      return null === ht.halvedAt ? wt({
        halvedAt: tt,
        reloadSpent: pt
      }) ? (Pt = null, ut = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : ht.reloadSpent ? "spent" : wt({
        ...ht,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Ht() {
      return ut ??= Ft(), ut
    }

    function Vt() {
      var tt;
      return (null !== (tt = ut) && void 0 !== tt ? tt : Ft()).basis
    }

    function ct(tt, pt) {
      return tt.setChunkCap(pt.chunkCap)
    }
  },
  4e4: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      c: () => bt,
      f: () => kt,
      h: () => et
    });
    var Lt = ht(39671);
    const Rt = 216 * Lt.g,
      At = 92 * Lt.d,
      bt = 64 * Lt.g,
      Ut = 136 * Lt.g,
      Gt = 16 * Lt.g;

    function et() {
      var tt, pt;
      return null !== (tt = null === (pt = performance.memory) || void 0 === pt ? void 0 : pt.kY) && void 0 !== tt ? tt : null
    }

    function kt(tt) {
      return "floor" === tt ? Ut : bt
    }
    class mt {
      constructor(tt, pt) {
        this.budgetBytes = tt, this.reads = pt, this.estimate = null, this.shedAt = null
      }
      read(tt) {
        var pt;
        const ht = this.reads.storedChunks(),
          Lt = this.reads.gpuBytes(),
          bt = Math.max(null !== (pt = this.reads.jsHeapBytes()) && void 0 !== pt ? pt : 0, this.reads.jsHeapFloorBytes),
          Ut = Rt + tt + bt + Lt + ht * At;
        this.estimate = {
          wasmBytes: tt,
          jsHeapBytes: bt,
          gpuBytes: Lt,
          storedChunks: ht,
          totalBytes: Ut
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: tt,
          budgetBytes: pt,
          shedAt: ht
        } = this;
        return !(null === tt || null === pt || tt.totalBytes < pt || null !== ht && tt.totalBytes < ht + Gt) && (this.shedAt = tt.totalBytes, !0)
      }
      describe() {
        const {
          estimate: tt,
          budgetBytes: pt
        } = this;
        return null === tt ? null : `estimate ${(0,Lt.j)(tt.totalBytes)} MiB of budget ${null===pt?"none":(0,Lt.j)(pt)}: wasm ${(0,Lt.j)(tt.wasmBytes)} js ${(0,Lt.j)(tt.jsHeapBytes)} gpu ${(0,Lt.j)(tt.gpuBytes)} chunks ${tt.storedChunks}`
      }
      snapshot() {
        const {
          estimate: tt,
          budgetBytes: pt
        } = this;
        return {
          ...null === tt ? {} : {
            footprintMiB: Number((0, Lt.j)(tt.totalBytes)),
            footprintJsMiB: Number((0, Lt.j)(tt.jsHeapBytes)),
            gpuMiB: Number((0, Lt.j)(tt.gpuBytes)),
            storedChunks: tt.storedChunks
          },
          footprintBudgetMiB: null === pt ? -1 : Number((0, Lt.j)(pt))
        }
      }
    }
  },
  40002: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ct,
      e: () => Qt,
      f: () => mt,
      j: () => Yt,
      l: () => qt,
      m: () => Dt,
      o: () => Mt,
      s: () => Tt
    });
    var Lt = ht(39671),
      Rt = ht(39994);
    const At = 64 * Lt.d,
      bt = 40 * Lt.g,
      Ut = 36 * Lt.g,
      Gt = 20 * Lt.g,
      et = 2 * Lt.g,
      kt = 5 * Lt.g;

    function mt(tt) {
      return "footprint" !== tt && "gcPressure" !== tt
    }

    function Tt(tt) {
      return mt(tt) ? "wasm memory was refused" : "gcPressure" === tt ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Ot = 2 * Lt.g,
      rt = 4 * Lt.g,
      ft = 35 * Lt.g + Ot + rt,
      Kt = 6.5 * Lt.g,
      it = 132.5 * Lt.d;

    function qt(tt) {
      const pt = Kt + (0, Rt.i)(tt) + tt * it;
      return Math.ceil((2 * ft + pt) / At) * At
    }
    qt(Rt.b), Lt.g, Lt.g, Lt.g;
    const ot = {
        targetBytes: bt,
        leastBytes: Gt
      },
      It = {
        targetBytes: Ut,
        leastBytes: Gt
      };

    function Qt(tt) {
      return {
        targetBytes: tt,
        leastBytes: 0
      }
    }

    function Yt(tt) {
      return tt >= Rt.b ? ot : It
    }
    const Bt = 2 * At;

    function Dt(tt, pt, ht) {
      return tt + pt + Bt > ht
    }
    const Mt = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? tt => {
        requestIdleCallback(tt)
      } : null
    };
    class Ct {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Mt;
        this.memory = tt, this.readPeakStoredChunks = pt, this.onError = ht, this.clock = Lt, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(tt, pt, ht) {
        this.shedding = {
          shed: tt,
          Km: pt,
          readDistanceInUse: ht
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(tt) {
        this.footprint = tt
      }
      setGcPressure(tt) {
        this.gcPressure = {
          highEpisode: tt,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(tt) {
        this.ceilingBytes = tt, this.call((() => {
          this.memory.setCeiling(tt)
        }), void 0)
      }
      ceilingMayRefuse(tt, pt) {
        var ht;
        return Dt(this.memory.memoryBytes(), tt, null !== (ht = this.ceilingBytes) && void 0 !== ht ? ht : pt)
      }
      reserveAtJoin(tt) {
        let {
          targetBytes: pt,
          leastBytes: ht
        } = tt;
        const Lt = this.memory.memoryBytes(),
          Rt = Lt + ht,
          At = Math.max(pt + (this.ballastOn() ? kt : 0), Rt),
          bt = this.call((() => this.memory.reserveUpFront(At) ? "target" : At > Rt && this.memory.reserveUpFront(Rt) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== bt) {
          const tt = "least" === bt ? `took ${Rt} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${At} bytes was refused at ${Lt} bytes; ${tt}`)
        }
        return this.joinReserveTaken = bt, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== bt && this.shedFor("joinReserve"), "none" !== bt
      }
      afterFrame() {
        if (this.stopped) return;
        const tt = this.clock.now(),
          pt = null !== this.stepsHeldUntil && tt >= this.stepsHeldUntil;
        if (pt && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && tt >= this.ballastCheckAt && (this.takeBallast(tt), this.stopped)) return;
        const ht = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Lt = pt && "now" === ht ? "none" : ht,
          {
            requestIdle: Rt
          } = this.clock;
        "now" === Lt || null !== this.pendingSince && tt - this.pendingSince >= 500 ? this.step() : "idle" === Lt && null === this.pendingSince && (null === Rt ? this.step() : (this.pendingSince = tt, Rt((() => {
          null !== this.pendingSince && this.step()
        })))), tt - this.statsAt >= 1e3 && (this.statsAt = tt, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(tt))
      }
      refreshStats() {
        this.call((() => {
          var tt, pt;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (pt = this.shedding.readDistanceInUse()) && void 0 !== pt ? pt : this.distanceInUse);
          null === (tt = this.footprint) || void 0 === tt || tt.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(tt, pt) {
        this.noteWorker(`Mesh${tt}`, pt)
      }
      meshWorkerGone(tt) {
        this.workerGone(`Mesh${tt}`)
      }
      noteWorldgen(tt) {
        this.noteWorker("Worldgen", tt)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(tt, pt) {
        const ht = this.workers.get(tt);
        null !== ht && void 0 !== ht && ht.gone && (this.replacedRefusals.reserves += ht.stats.reservesRefused, this.replacedRefusals.allocations += ht.stats.allocationsRefused), this.workers.set(tt, {
          stats: pt,
          gone: !1
        })
      }
      workerGone(tt) {
        const pt = this.workers.get(tt);
        pt && (pt.gone = !0)
      }
      details() {
        var tt, pt;
        const ht = this.memory.memoryBytes(),
          Rt = {
            wasmMemoryNow: `${(0,Lt.j)(ht)} MiB`,
            wasmMemoryMiB: String(Math.floor(ht / Lt.g))
          };
        null !== this.joinReserveTaken && (Rt.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Rt.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const At = this.main;
        if (At) {
          Rt.wasmMemoryMain = jt(At);
          const tt = Math.max(0, At.peakLiveBytes - this.ballastPeakBytes),
            pt = 0 === this.peakStoredChunks ? "-" : (tt / this.peakStoredChunks / Lt.d).toFixed(1);
          Rt.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${pt} KiB`
        }
        for (const [Lt, {
            stats: Ut,
            gone: Gt
          }] of this.workers) Rt[`wasmMemory${Lt}`] = jt(Ut) + (Gt ? " (gone)" : "");
        const bt = null !== (tt = null === (pt = this.footprint) || void 0 === pt ? void 0 : pt.describe()) && void 0 !== tt ? tt : null;
        return null !== bt && (Rt.wasmMemoryFootprint = bt), Rt
      }
      pageKillSnapshot() {
        var tt, pt, ht, Rt, At;
        let bt = (null !== (tt = null === (pt = this.main) || void 0 === pt ? void 0 : pt.reservesRefused) && void 0 !== tt ? tt : 0) + this.replacedRefusals.reserves,
          Ut = (null !== (ht = null === (Rt = this.main) || void 0 === Rt ? void 0 : Rt.allocationsRefused) && void 0 !== ht ? ht : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Lt
          }
          of this.workers.values()) bt += Lt.reservesRefused, Ut += Lt.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Lt.j)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Lt.j)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: bt,
          refusedAllocations: Ut,
          sheds: this.sheds,
          ...null === (At = this.footprint) || void 0 === At ? void 0 : At.snapshot()
        }
      }
      workersMemoryBytes() {
        let tt = 0;
        for (const {
            stats: pt,
            gone: ht
          }
          of this.workers.values()) tt += ht ? 0 : pt.memoryBytes;
        return tt
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(tt) {
        const pt = this.gcPressure;
        if (null === pt) return;
        if (null !== pt.nextAt || "undefined" !== typeof document && document.hidden || (pt.nextAt = tt + 6e4), null === pt.nextAt || tt < pt.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const ht = pt.highEpisode();
        null !== ht && ht !== pt.shedEpisode && (pt.shedEpisode = ht, pt.nextAt = tt + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(et)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(tt) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = tt + 1e3;
        const pt = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, pt)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(tt) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${tt}: frames grow on demand from here`)
      }
      shedFor(tt) {
        const {
          shedding: pt
        } = this;
        if (null === pt) return;
        this.pendingSince = null;
        const ht = this.call((() => pt.shed(tt)), null);
        if (this.stopped) return;
        if (null === ht) return void(mt(tt) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = ht, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Lt = "gcPressure" === tt ? ++this.gcSheds : this.sheds - this.gcSheds;
        pt.Km(tt, Lt, this.details())
      }
      call(tt, pt) {
        if (this.stopped) return pt;
        try {
          return tt()
        } catch (ht) {
          return this.stop(), this.onError(ht), pt
        }
      }
    }

    function jt(tt) {
      const pt = (tt, pt) => `${tt}/${(0,Lt.j)(pt)}`;
      return `memory ${(0,Lt.j)(tt.memoryBytes)} live ${(0,Lt.j)(tt.liveBytes)} peak ${(0,Lt.j)(tt.peakLiveBytes)} unused ${(0,Lt.j)(tt.unusedBytes)} ceiling ${(0,Lt.j)(tt.ceilingBytes)} MiB; grows upFront ${pt(tt.grows.upFront,tt.grownBytes.upFront)} ahead ${pt(tt.grows.ahead,tt.grownBytes.ahead)} inFrame ${pt(tt.grows.onDemandInFrame,tt.grownBytes.onDemandInFrame)} other ${pt(tt.grows.onDemand,tt.grownBytes.onDemand)}; refused reserves ${tt.reservesRefused} allocations ${tt.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);