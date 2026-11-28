export const id = 241;
export const ids = [241];
export const modules = {
  37988: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      g: () => qt,
      h: () => Kt
    });
    var dt = bt(1775);
    class qt extends Error {
      constructor(tt) {
        super("The game server didn't answer in time"), this.leg = tt, this.name = "SeatRequestTimedOut"
      }
    }
    const Kt = new class {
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
        return this.count > 0 || tt.aborted ? Promise.resolve(!tt.aborted) : new Promise((jt => {
          const bt = () => {
            this.waiting.delete(bt), jt(!tt.aborted)
          };
          this.waiting.add(bt), tt.addEventListener("abort", bt, {
            once: !0
          })
        }))
      }
    };
    class Wt {
      constructor(tt) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new dt.b(45e3, tt), this.slow = new dt.b(8e3, (() => {
          this.countedSlow = !0, Kt.add()
        }))
      }
      restart() {
        Kt.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Kt.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Kt.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Kt.remove())
      }
    }
  },
  37544: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      g: () => qt,
      k: () => Kt,
      m: () => Wt
    });
    const dt = 1024,
      qt = 1024 * dt;

    function Kt(tt) {
      return 2 ** Math.floor(Math.log2(Math.max(1, tt / qt)))
    }

    function Wt(tt) {
      return (tt / qt).toFixed(1)
    }
  },
  37975: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      f: () => Qt,
      i: () => Dt,
      k: () => Wt,
      m: () => Ct,
      p: () => Jt,
      q: () => pt
    });
    var dt = bt(182);
    const qt = 32 * bt(37544).g,
      Kt = 6144,
      Wt = 4608,
      Dt = 512,
      Qt = function() {
        const tt = pt(dt.e.maxChunkHorizAddDistance + 1, dt.e.maxChunkVertAddDistance + 1);
        let jt = tt;
        for (; Vt(jt) < tt;) jt++;
        return jt
      }();

    function Ct(tt) {
      return Math.floor(qt * tt / Kt)
    }

    function Jt(tt) {
      const jt = Vt(tt);
      let bt = dt.e.maxChunkHorizAddDistance,
        qt = dt.e.maxChunkVertAddDistance;
      if (pt(bt + 1, qt + 1) <= jt) return null;
      for (; pt(bt + 1, qt + 1) > jt && (bt > 0 || qt > 0);) bt > qt ? bt-- : qt--;
      return {
        horizontal: bt,
        vertical: qt
      }
    }

    function Vt(tt) {
      return tt - Math.floor(tt / 6)
    }

    function pt(tt, jt) {
      const bt = Math.max(tt, jt);
      let dt = 0;
      for (let qt = -bt; qt <= bt; qt++)
        for (let Kt = -bt; Kt <= bt; Kt++)
          for (let Wt = -bt; Wt <= bt; Wt++) It(tt, jt, qt, Kt, Wt) && dt++;
      return dt
    }

    function It(tt, jt, bt, dt, qt) {
      const Kt = bt * bt + qt * qt;
      return tt === jt ? Kt + dt * dt <= tt * tt : tt > jt ? Math.abs(dt) <= jt && Kt + dt * dt <= tt * tt : Kt <= tt * tt && Kt + dt * dt <= jt * jt
    }
  },
  37968: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Nt,
      g: () => gt,
      j: () => ut,
      n: () => Pt,
      o: () => mt,
      q: () => Zt,
      r: () => xt
    });
    var dt = bt(182),
      qt = bt(75),
      Kt = bt(111),
      Wt = bt(285),
      Dt = bt(5109),
      Qt = bt(672),
      Ct = bt(697),
      Jt = bt(5114),
      Vt = bt(5130),
      pt = bt(37975),
      It = bt(37981);
    const Tt = 1048576,
      nt = 1024 * Tt,
      ot = 400 * Tt,
      rt = 147456,
      it = .5,
      Rt = 2048,
      zt = 1.5 * nt,
      lt = 768 * Tt;

    function Bt(tt) {
      const {
        os: jt,
        deviceMemory: bt
      } = tt;
      if ("ios" === jt) switch ((0, Wt.e)(tt)) {
        case "ipad_m":
          return {
            footprintBytes: Yt(pt.d), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: lt, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: zt, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: lt, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof bt && Number.isFinite(bt) && bt > 0 ? {
        footprintBytes: bt * nt * it,
        basis: `memory-${bt}`,
        namesLimit: !0
      } : "android" === jt ? {
        footprintBytes: lt,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Yt(pt.k),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Yt(tt) {
      return ot + tt * rt
    }

    function Nt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ct(),
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt.siteUsed;
      if ("android" !== tt.os || "mobileAndroid" === jt) return !0;
      const {
        footprintBytes: bt,
        basis: dt
      } = Bt(tt);
      return "android" === dt || bt > 2 * nt
    }

    function vt(tt) {
      const jt = Math.min(tt, Yt(pt.d));
      return ot + Math.max(0, jt - ot) / 2
    }

    function Ot(tt, jt, bt) {
      var qt, Kt, Wt, Dt;
      let Qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        {
          footprintBytes: Ct,
          basis: It,
          namesLimit: Tt
        } = Bt(tt);
      bt && (Ct = vt(Ct), It += "+killed", Tt = !0), null !== jt && Yt(jt) < Ct && (Ct = Yt(jt), It += "+learned", Tt = !0), It += (0, Vt.F)(null !== (qt = tt.x32) && void 0 !== qt ? qt : null) + (0, Jt.l)(null !== (Kt = tt.lowRam) && void 0 !== Kt ? Kt : null), "fix" === tt.x32 && Yt(Rt) < Ct && (Ct = Yt(Rt), Tt = !0), Qt && (Ct = vt(Ct), It += "+refused", Tt = !0);
      const nt = function(tt) {
          const jt = Math.floor((tt - ot) / rt);
          return Math.min(pt.d, Math.max(pt.i, jt))
        }(Ct),
        it = Tt && nt < pt.d ? Math.min(nt, pt.f) : nt,
        zt = (0, pt.p)(it);
      return {
        footprintBytes: Ct,
        shedFootprintBytes: Tt ? Math.max(Ct, Yt(it)) : null,
        chunkCap: it,
        maxHorizDistance: null !== (Wt = null === zt || void 0 === zt ? void 0 : zt.horizontal) && void 0 !== Wt ? Wt : dt.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Dt = null === zt || void 0 === zt ? void 0 : zt.vertical) && void 0 !== Dt ? Dt : dt.e.maxChunkVertAddDistance,
        basis: It
      }
    }
    let St = null,
      Mt = null,
      Ht = null;

    function ct() {
      var tt, jt;
      return St ??= {
        os: (0, qt.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Wt.g)()
      }, {
        ...St,
        x32: null !== (tt = (0, Vt.B)()) && void 0 !== tt ? tt : void 0,
        lowRam: null !== (jt = (0, Jt.i)()) && void 0 !== jt ? jt : void 0
      }
    }

    function st() {
      return Ot(ct(), (0, Dt.g)(), (0, Qt.L)("wasm").length > 0, xt())
    }

    function mt() {
      return Ht ??= (0, It.s)(Ot(ct(), null, !1, xt()).chunkCap), Ht
    }
    const et = "wasmMemoryRecord",
      Ut = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Gt() {
      let tt = null;
      try {
        var jt;
        tt = JSON.parse(null !== (jt = (0, Ct.n)((0, Ct.z)(), et)) && void 0 !== jt ? jt : "null")
      } catch {
        return Ut
      }
      if ("object" !== typeof tt || null === tt) return Ut;
      const {
        halvedAt: bt,
        reloadSpent: dt
      } = tt;
      return {
        halvedAt: "number" === typeof bt && Number.isFinite(bt) ? bt : null,
        reloadSpent: !0 === dt
      }
    }

    function xt() {
      return null !== Gt().halvedAt
    }

    function ht(tt) {
      const jt = (0, Ct.z)(),
        bt = JSON.stringify(tt);
      try {
        null === jt || void 0 === jt || jt.setItem(et, bt)
      } catch {
        return !1
      }
      return (0, Ct.n)(jt, et) === bt
    }

    function Zt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const bt = Gt();
      return null === bt.halvedAt ? ht({
        halvedAt: tt,
        reloadSpent: jt
      }) ? (Ht = null, Mt = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : bt.reloadSpent ? "spent" : ht({
        ...bt,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Pt() {
      return Mt ??= st(), Mt
    }

    function ut() {
      var tt;
      return (null !== (tt = Mt) && void 0 !== tt ? tt : st()).basis
    }

    function gt(tt, jt) {
      return tt.setChunkCap(jt.chunkCap)
    }
  },
  37981: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => pt,
      d: () => Ot,
      k: () => lt,
      l: () => Vt,
      p: () => Bt,
      s: () => it,
      t: () => Nt,
      z: () => vt
    });
    var dt = bt(37544),
      qt = bt(37975);
    const Kt = 64 * dt.e,
      Wt = 40 * dt.g,
      Dt = 36 * dt.g,
      Qt = 20 * dt.g,
      Ct = 2 * dt.g,
      Jt = 5 * dt.g;

    function Vt(tt) {
      return "footprint" !== tt && "gcPressure" !== tt
    }

    function pt(tt) {
      return Vt(tt) ? "wasm memory was refused" : "gcPressure" === tt ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const It = 2 * dt.g,
      Tt = 4 * dt.g,
      nt = 35 * dt.g + It + Tt,
      ot = 6.5 * dt.g,
      rt = 132.5 * dt.e;

    function it(tt) {
      const jt = ot + (0, qt.m)(tt) + tt * rt;
      return Math.ceil((2 * nt + jt) / Kt) * Kt
    }
    it(qt.d), dt.g, dt.g, dt.g;
    const Rt = {
        targetBytes: Wt,
        leastBytes: Qt
      },
      zt = {
        targetBytes: Dt,
        leastBytes: Qt
      };

    function lt(tt) {
      return {
        targetBytes: tt,
        leastBytes: 0
      }
    }

    function Bt(tt) {
      return tt >= qt.d ? Rt : zt
    }
    const Yt = 2 * Kt;

    function Nt(tt, jt, bt) {
      return tt + jt + Yt > bt
    }
    const vt = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? tt => {
        requestIdleCallback(tt)
      } : null
    };
    class Ot {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vt;
        this.memory = tt, this.readPeakStoredChunks = jt, this.onError = bt, this.clock = dt, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(tt, jt, bt) {
        this.shedding = {
          shed: tt,
          KJ: jt,
          readDistanceInUse: bt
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
      ceilingMayRefuse(tt, jt) {
        var bt;
        return Nt(this.memory.memoryBytes(), tt, null !== (bt = this.ceilingBytes) && void 0 !== bt ? bt : jt)
      }
      reserveAtJoin(tt) {
        let {
          targetBytes: jt,
          leastBytes: bt
        } = tt;
        const dt = this.memory.memoryBytes(),
          qt = dt + bt,
          Kt = Math.max(jt + (this.ballastOn() ? Jt : 0), qt),
          Wt = this.call((() => this.memory.reserveUpFront(Kt) ? "target" : Kt > qt && this.memory.reserveUpFront(qt) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Wt) {
          const tt = "least" === Wt ? `took ${qt} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Kt} bytes was refused at ${dt} bytes; ${tt}`)
        }
        return this.joinReserveTaken = Wt, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Wt && this.shedFor("joinReserve"), "none" !== Wt
      }
      afterFrame() {
        if (this.stopped) return;
        const tt = this.clock.now(),
          jt = null !== this.stepsHeldUntil && tt >= this.stepsHeldUntil;
        if (jt && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && tt >= this.ballastCheckAt && (this.takeBallast(tt), this.stopped)) return;
        const bt = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          dt = jt && "now" === bt ? "none" : bt,
          {
            requestIdle: qt
          } = this.clock;
        "now" === dt || null !== this.pendingSince && tt - this.pendingSince >= 500 ? this.step() : "idle" === dt && null === this.pendingSince && (null === qt ? this.step() : (this.pendingSince = tt, qt((() => {
          null !== this.pendingSince && this.step()
        })))), tt - this.statsAt >= 1e3 && (this.statsAt = tt, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(tt))
      }
      refreshStats() {
        this.call((() => {
          var tt, jt;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (jt = this.shedding.readDistanceInUse()) && void 0 !== jt ? jt : this.distanceInUse);
          null === (tt = this.footprint) || void 0 === tt || tt.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(tt, jt) {
        this.noteWorker(`Mesh${tt}`, jt)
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
      noteWorker(tt, jt) {
        const bt = this.workers.get(tt);
        null !== bt && void 0 !== bt && bt.gone && (this.replacedRefusals.reserves += bt.stats.reservesRefused, this.replacedRefusals.allocations += bt.stats.allocationsRefused), this.workers.set(tt, {
          stats: jt,
          gone: !1
        })
      }
      workerGone(tt) {
        const jt = this.workers.get(tt);
        jt && (jt.gone = !0)
      }
      details() {
        var tt, jt;
        const bt = this.memory.memoryBytes(),
          qt = {
            wasmMemoryNow: `${(0,dt.m)(bt)} MiB`,
            wasmMemoryMiB: String(Math.floor(bt / dt.g))
          };
        null !== this.joinReserveTaken && (qt.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (qt.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Kt = this.main;
        if (Kt) {
          qt.wasmMemoryMain = St(Kt);
          const tt = Math.max(0, Kt.peakLiveBytes - this.ballastPeakBytes),
            jt = 0 === this.peakStoredChunks ? "-" : (tt / this.peakStoredChunks / dt.e).toFixed(1);
          qt.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${jt} KiB`
        }
        for (const [dt, {
            stats: Dt,
            gone: Qt
          }] of this.workers) qt[`wasmMemory${dt}`] = St(Dt) + (Qt ? " (gone)" : "");
        const Wt = null !== (tt = null === (jt = this.footprint) || void 0 === jt ? void 0 : jt.describe()) && void 0 !== tt ? tt : null;
        return null !== Wt && (qt.wasmMemoryFootprint = Wt), qt
      }
      pageKillSnapshot() {
        var tt, jt, bt, qt, Kt;
        let Wt = (null !== (tt = null === (jt = this.main) || void 0 === jt ? void 0 : jt.reservesRefused) && void 0 !== tt ? tt : 0) + this.replacedRefusals.reserves,
          Dt = (null !== (bt = null === (qt = this.main) || void 0 === qt ? void 0 : qt.allocationsRefused) && void 0 !== bt ? bt : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: dt
          }
          of this.workers.values()) Wt += dt.reservesRefused, Dt += dt.allocationsRefused;
        return {
          wasmMainMiB: Number((0, dt.m)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, dt.m)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Wt,
          refusedAllocations: Dt,
          sheds: this.sheds,
          ...null === (Kt = this.footprint) || void 0 === Kt ? void 0 : Kt.snapshot()
        }
      }
      workersMemoryBytes() {
        let tt = 0;
        for (const {
            stats: jt,
            gone: bt
          }
          of this.workers.values()) tt += bt ? 0 : jt.memoryBytes;
        return tt
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(tt) {
        const jt = this.gcPressure;
        if (null === jt) return;
        if (null !== jt.nextAt || "undefined" !== typeof document && document.hidden || (jt.nextAt = tt + 6e4), null === jt.nextAt || tt < jt.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const bt = jt.highEpisode();
        null !== bt && bt !== jt.shedEpisode && (jt.shedEpisode = bt, jt.nextAt = tt + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(Ct)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(tt) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = tt + 1e3;
        const jt = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, jt)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(tt) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${tt}: frames grow on demand from here`)
      }
      shedFor(tt) {
        const {
          shedding: jt
        } = this;
        if (null === jt) return;
        this.pendingSince = null;
        const bt = this.call((() => jt.shed(tt)), null);
        if (this.stopped) return;
        if (null === bt) return void(Vt(tt) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = bt, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const dt = "gcPressure" === tt ? ++this.gcSheds : this.sheds - this.gcSheds;
        jt.KJ(tt, dt, this.details())
      }
      call(tt, jt) {
        if (this.stopped) return jt;
        try {
          return tt()
        } catch (bt) {
          return this.stop(), this.onError(bt), jt
        }
      }
    }

    function St(tt) {
      const jt = (tt, jt) => `${tt}/${(0,dt.m)(jt)}`;
      return `memory ${(0,dt.m)(tt.memoryBytes)} live ${(0,dt.m)(tt.liveBytes)} peak ${(0,dt.m)(tt.peakLiveBytes)} unused ${(0,dt.m)(tt.unusedBytes)} ceiling ${(0,dt.m)(tt.ceilingBytes)} MiB; grows upFront ${jt(tt.grows.upFront,tt.grownBytes.upFront)} ahead ${jt(tt.grows.ahead,tt.grownBytes.ahead)} inFrame ${jt(tt.grows.onDemandInFrame,tt.grownBytes.onDemandInFrame)} other ${jt(tt.grows.onDemand,tt.grownBytes.onDemand)}; refused reserves ${tt.reservesRefused} allocations ${tt.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);