export const id = 142;
export const ids = [142];
export const modules = {
  8188: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => as,
      f: () => Ys
    });
    var Ps = qs(1191);
    class as extends Error {
      constructor(ss) {
        super("The game server didn't answer in time"), this.leg = ss, this.name = "SeatRequestTimedOut"
      }
    }
    const Ys = new class {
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
        for (const ss of this.waiting) ss()
      }
      remove() {
        this.count--
      }
      whenSlow(ss) {
        return this.count > 0 || ss.aborted ? Promise.resolve(!ss.aborted) : new Promise((Ms => {
          const qs = () => {
            this.waiting.delete(qs), Ms(!ss.aborted)
          };
          this.waiting.add(qs), ss.addEventListener("abort", qs, {
            once: !0
          })
        }))
      }
    };
    class bs {
      constructor(ss) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Ps.b(45e3, ss), this.slow = new Ps.b(8e3, (() => {
          this.countedSlow = !0, Ys.add()
        }))
      }
      restart() {
        Ys.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Ys.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Ys.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Ys.remove())
      }
    }
  },
  38660: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      e: () => as,
      i: () => Ys,
      m: () => bs
    });
    const Ps = 1024,
      as = 1024 * Ps;

    function Ys(ss) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ss / as)))
    }

    function bs(ss) {
      return (ss / as).toFixed(1)
    }
  },
  38920: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      f: () => vs,
      i: () => gs,
      k: () => bs,
      m: () => Fs,
      n: () => zs,
      p: () => ds
    });
    var Ps = qs(902);
    const as = 32 * qs(38660).e,
      Ys = 6144,
      bs = 4608,
      gs = 512,
      vs = function() {
        const ss = ds(Ps.f.maxChunkHorizAddDistance + 1, Ps.f.maxChunkVertAddDistance + 1);
        let Ms = ss;
        for (; Xs(Ms) < ss;) Ms++;
        return Ms
      }();

    function Fs(ss) {
      return Math.floor(as * ss / Ys)
    }

    function zs(ss) {
      const Ms = Xs(ss);
      let qs = Ps.f.maxChunkHorizAddDistance,
        as = Ps.f.maxChunkVertAddDistance;
      if (ds(qs + 1, as + 1) <= Ms) return null;
      for (; ds(qs + 1, as + 1) > Ms && (qs > 0 || as > 0);) qs > as ? qs-- : as--;
      return {
        horizontal: qs,
        vertical: as
      }
    }

    function Xs(ss) {
      return ss - Math.floor(ss / 6)
    }

    function ds(ss, Ms) {
      const qs = Math.max(ss, Ms);
      let Ps = 0;
      for (let as = -qs; as <= qs; as++)
        for (let Ys = -qs; Ys <= qs; Ys++)
          for (let bs = -qs; bs <= qs; bs++) os(ss, Ms, as, Ys, bs) && Ps++;
      return Ps
    }

    function os(ss, Ms, qs, Ps, as) {
      const Ys = qs * qs + as * as;
      return ss === Ms ? Ys + Ps * Ps <= ss * ss : ss > Ms ? Math.abs(Ps) <= Ms && Ys + Ps * Ps <= ss * ss : Ys <= ss * ss && Ys + Ps * Ps <= Ms * Ms
    }
  },
  38915: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ps,
      d: () => Ns,
      e: () => hs,
      f: () => es,
      j: () => Ts,
      n: () => Cs,
      r: () => Rs
    });
    var Ps = qs(902),
      as = qs(90),
      Ys = qs(830),
      bs = qs(976),
      gs = qs(4648),
      vs = qs(5707),
      Fs = qs(1057),
      zs = qs(1083),
      Xs = qs(5712),
      ds = qs(5729),
      os = qs(38920),
      Bs = qs(38922),
      Os = qs(38924);
    const is = 1048576,
      Ds = 1024 * is,
      ts = 400 * is,
      Gs = 147456,
      Zs = .5,
      Us = 2048,
      Qs = 1.5 * Ds,
      Ws = 768 * is;

    function Es(ss, Ms) {
      const {
        os: qs,
        deviceMemory: Ps
      } = ss;
      if ("ios" === qs) switch ((0, bs.f)(ss)) {
        case "ipad_m":
          return {
            footprintBytes: Ss(os.c, Ms), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Ws, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Qs, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Ws, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Ps && Number.isFinite(Ps) && Ps > 0 ? {
        footprintBytes: Ps * Ds * Zs,
        basis: `memory-${Ps}`,
        namesLimit: !0
      } : "android" === qs ? {
        footprintBytes: Ws,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Ss(os.k, Ms),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function cs(ss) {
      var Ms;
      return ts + (0, Bs.g)(null !== (Ms = ss.jsFloor) && void 0 !== Ms ? Ms : null) - Bs.d
    }

    function Ss(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ts) + ss * Gs
    }

    function ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xs(),
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.siteUsed;
      if ("android" !== ss.os || "mobileAndroid" === Ms) return !0;
      const {
        footprintBytes: qs,
        basis: Ps
      } = Es(ss, cs(ss));
      return "android" === Ps || qs > 2 * Ds
    }

    function Hs(ss, Ms) {
      const qs = Math.min(ss, Ss(os.c, Ms));
      return Ms + Math.max(0, qs - Ms) / 2
    }

    function Ks(ss, Ms, qs) {
      var as, Ys, bs, vs, Fs;
      let zs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Bs = cs(ss);
      let {
        footprintBytes: Os,
        basis: is,
        namesLimit: Ds
      } = Es(ss, Bs);
      qs && (Os = Hs(Os, Bs), is += "+killed", Ds = !0), null !== Ms && Ss(Ms, Bs) < Os && (Os = Ss(Ms, Bs), is += "+learned", Ds = !0), is += (0, ds.A)(null !== (as = ss.x32) && void 0 !== as ? as : null) + (0, Xs.g)(null !== (Ys = ss.lowRam) && void 0 !== Ys ? Ys : null) + (0, gs.c)(null !== (bs = ss.jsFloor) && void 0 !== bs ? bs : null), "fix" === ss.x32 && Ss(Us, Bs) < Os && (Os = Ss(Us, Bs), Ds = !0), zs && (Os = Hs(Os, Bs), is += "+refused", Ds = !0);
      const Zs = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ts;
          const qs = Math.floor((ss - Ms) / Gs);
          return Math.min(os.c, Math.max(os.i, qs))
        }(Os, Bs),
        Qs = Ds && Zs < os.c ? Math.min(Zs, os.f) : Zs,
        Ws = (0, os.n)(Qs);
      return {
        footprintBytes: Os,
        shedFootprintBytes: Ds ? Math.max(Os, Ss(Qs, Bs)) : null,
        chunkCap: Qs,
        maxHorizDistance: null !== (vs = null === Ws || void 0 === Ws ? void 0 : Ws.horizontal) && void 0 !== vs ? vs : Ps.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Fs = null === Ws || void 0 === Ws ? void 0 : Ws.vertical) && void 0 !== Fs ? Fs : Ps.f.maxChunkVertAddDistance,
        basis: is
      }
    }
    let ns = null,
      Is = null,
      ks = null;

    function xs() {
      var ss, Ms, qs;
      return ns ??= {
        os: (0, as.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, bs.j)()
      }, {
        ...ns,
        x32: null !== (ss = (0, ds.w)()) && void 0 !== ss ? ss : void 0,
        lowRam: null !== (Ms = (0, Xs.f)()) && void 0 !== Ms ? Ms : void 0,
        jsFloor: null !== (qs = (0, gs.b)()) && void 0 !== qs ? qs : void 0
      }
    }

    function Ls() {
      return Ks(xs(), (0, vs.i)(), (0, Fs.K)("wasm").length > 0, Rs())
    }

    function Ts() {
      return ks ??= (0, Os.n)(Ks(xs(), null, !1, Rs()).chunkCap), ks
    }
    const ls = "wasmMemoryRecord",
      As = {
        halvedAt: null,
        reloadSpent: !1
      };

    function fs() {
      let ss = null;
      try {
        var Ms;
        ss = JSON.parse(null !== (Ms = (0, zs.r)((0, zs.x)(), ls)) && void 0 !== Ms ? Ms : "null")
      } catch {
        return As
      }
      if ("object" !== typeof ss || null === ss) return As;
      const {
        halvedAt: qs,
        reloadSpent: Ps
      } = ss;
      return {
        halvedAt: "number" === typeof qs && Number.isFinite(qs) ? qs : null,
        reloadSpent: !0 === Ps
      }
    }

    function Rs() {
      return null !== fs().halvedAt
    }

    function ys(ss) {
      const Ms = (0, zs.x)(),
        qs = JSON.stringify(ss);
      try {
        null === Ms || void 0 === Ms || Ms.setItem(ls, qs)
      } catch {
        return !1
      }
      return (0, zs.r)(Ms, ls) === qs
    }

    function Cs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const qs = fs();
      return null === qs.halvedAt ? ys({
        halvedAt: ss,
        reloadSpent: Ms
      }) ? (ks = null, Is = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : qs.reloadSpent ? "spent" : ys({
        ...qs,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function es() {
      return Is ??= Ls(), Is
    }

    function hs() {
      var ss;
      return (null !== (ss = Is) && void 0 !== ss ? ss : Ls()).basis
    }

    function Ns(ss, Ms) {
      return ss.setChunkCap(Ms.chunkCap)
    }
  },
  38922: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      d: () => bs,
      g: () => zs,
      j: () => Fs
    });
    var Ps = qs(38660);
    const as = 216 * Ps.e,
      Ys = 92 * Ps.d,
      bs = 64 * Ps.e,
      gs = 136 * Ps.e,
      vs = 16 * Ps.e;

    function Fs() {
      var ss, Ms;
      return null !== (ss = null === (Ms = performance.memory) || void 0 === Ms ? void 0 : Ms.iG) && void 0 !== ss ? ss : null
    }

    function zs(ss) {
      return "floor" === ss ? gs : bs
    }
    class Xs {
      constructor(ss, Ms) {
        this.budgetBytes = ss, this.reads = Ms, this.estimate = null, this.shedAt = null
      }
      read(ss) {
        var Ms;
        const qs = this.reads.storedChunks(),
          Ps = this.reads.gpuBytes(),
          bs = Math.max(null !== (Ms = this.reads.jsHeapBytes()) && void 0 !== Ms ? Ms : 0, this.reads.jsHeapFloorBytes),
          gs = as + ss + bs + Ps + qs * Ys;
        this.estimate = {
          wasmBytes: ss,
          jsHeapBytes: bs,
          gpuBytes: Ps,
          storedChunks: qs,
          totalBytes: gs
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ss,
          budgetBytes: Ms,
          shedAt: qs
        } = this;
        return !(null === ss || null === Ms || ss.totalBytes < Ms || null !== qs && ss.totalBytes < qs + vs) && (this.shedAt = ss.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ss,
          budgetBytes: Ms
        } = this;
        return null === ss ? null : `estimate ${(0,Ps.m)(ss.totalBytes)} MiB of budget ${null===Ms?"none":(0,Ps.m)(Ms)}: wasm ${(0,Ps.m)(ss.wasmBytes)} js ${(0,Ps.m)(ss.jsHeapBytes)} gpu ${(0,Ps.m)(ss.gpuBytes)} chunks ${ss.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ss,
          budgetBytes: Ms
        } = this;
        return {
          ...null === ss ? {} : {
            footprintMiB: Number((0, Ps.m)(ss.totalBytes)),
            footprintJsMiB: Number((0, Ps.m)(ss.jsHeapBytes)),
            gpuMiB: Number((0, Ps.m)(ss.gpuBytes)),
            storedChunks: ss.storedChunks
          },
          footprintBudgetMiB: null === Ms ? -1 : Number((0, Ps.m)(Ms))
        }
      }
    }
  },
  38924: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ss,
      h: () => Us,
      l: () => Xs,
      m: () => Qs,
      n: () => ts,
      q: () => Es,
      w: () => cs,
      z: () => ds
    });
    var Ps = qs(38660),
      as = qs(38920);
    const Ys = 64 * Ps.d,
      bs = 40 * Ps.e,
      gs = 36 * Ps.e,
      vs = 20 * Ps.e,
      Fs = 2 * Ps.e,
      zs = 5 * Ps.e;

    function Xs(ss) {
      return "footprint" !== ss && "gcPressure" !== ss
    }

    function ds(ss) {
      return Xs(ss) ? "wasm memory was refused" : "gcPressure" === ss ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const os = 2 * Ps.e,
      Bs = 4 * Ps.e,
      Os = 35 * Ps.e + os + Bs,
      is = 6.5 * Ps.e,
      Ds = 132.5 * Ps.d;

    function ts(ss) {
      const Ms = is + (0, as.m)(ss) + ss * Ds;
      return Math.ceil((2 * Os + Ms) / Ys) * Ys
    }
    ts(as.c), Ps.e, Ps.e, Ps.e;
    const Gs = {
        targetBytes: bs,
        leastBytes: vs
      },
      Zs = {
        targetBytes: gs,
        leastBytes: vs
      };

    function Us(ss) {
      return {
        targetBytes: ss,
        leastBytes: 0
      }
    }

    function Qs(ss) {
      return ss >= as.c ? Gs : Zs
    }
    const Ws = 2 * Ys;

    function Es(ss, Ms, qs) {
      return ss + Ms + Ws > qs
    }
    const cs = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ss => {
        requestIdleCallback(ss)
      } : null
    };
    class Ss {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cs;
        this.memory = ss, this.readPeakStoredChunks = Ms, this.onError = qs, this.clock = Ps, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ss, Ms, qs) {
        this.shedding = {
          shed: ss,
          mz: Ms,
          readDistanceInUse: qs
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(ss) {
        this.footprint = ss
      }
      setGcPressure(ss) {
        this.gcPressure = {
          highEpisode: ss,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ss) {
        this.ceilingBytes = ss, this.call((() => {
          this.memory.setCeiling(ss)
        }), void 0)
      }
      ceilingMayRefuse(ss, Ms) {
        var qs;
        return Es(this.memory.memoryBytes(), ss, null !== (qs = this.ceilingBytes) && void 0 !== qs ? qs : Ms)
      }
      reserveAtJoin(ss) {
        let {
          targetBytes: Ms,
          leastBytes: qs
        } = ss;
        const Ps = this.memory.memoryBytes(),
          as = Ps + qs,
          Ys = Math.max(Ms + (this.ballastOn() ? zs : 0), as),
          bs = this.call((() => this.memory.reserveUpFront(Ys) ? "target" : Ys > as && this.memory.reserveUpFront(as) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== bs) {
          const ss = "least" === bs ? `took ${as} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Ys} bytes was refused at ${Ps} bytes; ${ss}`)
        }
        return this.joinReserveTaken = bs, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== bs && this.shedFor("joinReserve"), "none" !== bs
      }
      afterFrame() {
        if (this.stopped) return;
        const ss = this.clock.now(),
          Ms = null !== this.stepsHeldUntil && ss >= this.stepsHeldUntil;
        if (Ms && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ss >= this.ballastCheckAt && (this.takeBallast(ss), this.stopped)) return;
        const qs = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Ps = Ms && "now" === qs ? "none" : qs,
          {
            requestIdle: as
          } = this.clock;
        "now" === Ps || null !== this.pendingSince && ss - this.pendingSince >= 500 ? this.step() : "idle" === Ps && null === this.pendingSince && (null === as ? this.step() : (this.pendingSince = ss, as((() => {
          null !== this.pendingSince && this.step()
        })))), ss - this.statsAt >= 1e3 && (this.statsAt = ss, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ss))
      }
      refreshStats() {
        this.call((() => {
          var ss, Ms;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Ms = this.shedding.readDistanceInUse()) && void 0 !== Ms ? Ms : this.distanceInUse);
          null === (ss = this.footprint) || void 0 === ss || ss.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ss, Ms) {
        this.noteWorker(`Mesh${ss}`, Ms)
      }
      meshWorkerGone(ss) {
        this.workerGone(`Mesh${ss}`)
      }
      noteWorldgen(ss) {
        this.noteWorker("Worldgen", ss)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ss, Ms) {
        const qs = this.workers.get(ss);
        null !== qs && void 0 !== qs && qs.gone && (this.replacedRefusals.reserves += qs.stats.reservesRefused, this.replacedRefusals.allocations += qs.stats.allocationsRefused), this.workers.set(ss, {
          stats: Ms,
          gone: !1
        })
      }
      workerGone(ss) {
        const Ms = this.workers.get(ss);
        Ms && (Ms.gone = !0)
      }
      details() {
        var ss, Ms;
        const qs = this.memory.memoryBytes(),
          as = {
            wasmMemoryNow: `${(0,Ps.m)(qs)} MiB`,
            wasmMemoryMiB: String(Math.floor(qs / Ps.e))
          };
        null !== this.joinReserveTaken && (as.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (as.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Ys = this.main;
        if (Ys) {
          as.wasmMemoryMain = ps(Ys);
          const ss = Math.max(0, Ys.peakLiveBytes - this.ballastPeakBytes),
            Ms = 0 === this.peakStoredChunks ? "-" : (ss / this.peakStoredChunks / Ps.d).toFixed(1);
          as.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Ms} KiB`
        }
        for (const [Ps, {
            stats: gs,
            gone: vs
          }] of this.workers) as[`wasmMemory${Ps}`] = ps(gs) + (vs ? " (gone)" : "");
        const bs = null !== (ss = null === (Ms = this.footprint) || void 0 === Ms ? void 0 : Ms.describe()) && void 0 !== ss ? ss : null;
        return null !== bs && (as.wasmMemoryFootprint = bs), as
      }
      pageKillSnapshot() {
        var ss, Ms, qs, as, Ys;
        let bs = (null !== (ss = null === (Ms = this.main) || void 0 === Ms ? void 0 : Ms.reservesRefused) && void 0 !== ss ? ss : 0) + this.replacedRefusals.reserves,
          gs = (null !== (qs = null === (as = this.main) || void 0 === as ? void 0 : as.allocationsRefused) && void 0 !== qs ? qs : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Ps
          }
          of this.workers.values()) bs += Ps.reservesRefused, gs += Ps.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Ps.m)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Ps.m)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: bs,
          refusedAllocations: gs,
          sheds: this.sheds,
          ...null === (Ys = this.footprint) || void 0 === Ys ? void 0 : Ys.snapshot()
        }
      }
      workersMemoryBytes() {
        let ss = 0;
        for (const {
            stats: Ms,
            gone: qs
          }
          of this.workers.values()) ss += qs ? 0 : Ms.memoryBytes;
        return ss
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ss) {
        const Ms = this.gcPressure;
        if (null === Ms) return;
        if (null !== Ms.nextAt || "undefined" !== typeof document && document.hidden || (Ms.nextAt = ss + 6e4), null === Ms.nextAt || ss < Ms.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const qs = Ms.highEpisode();
        null !== qs && qs !== Ms.shedEpisode && (Ms.shedEpisode = qs, Ms.nextAt = ss + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(Fs)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ss) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ss + 1e3;
        const Ms = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Ms)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ss) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ss}: frames grow on demand from here`)
      }
      shedFor(ss) {
        const {
          shedding: Ms
        } = this;
        if (null === Ms) return;
        this.pendingSince = null;
        const qs = this.call((() => Ms.shed(ss)), null);
        if (this.stopped) return;
        if (null === qs) return void(Xs(ss) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = qs, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Ps = "gcPressure" === ss ? ++this.gcSheds : this.sheds - this.gcSheds;
        Ms.mz(ss, Ps, this.details())
      }
      call(ss, Ms) {
        if (this.stopped) return Ms;
        try {
          return ss()
        } catch (qs) {
          return this.stop(), this.onError(qs), Ms
        }
      }
    }

    function ps(ss) {
      const Ms = (ss, Ms) => `${ss}/${(0,Ps.m)(Ms)}`;
      return `memory ${(0,Ps.m)(ss.memoryBytes)} live ${(0,Ps.m)(ss.liveBytes)} peak ${(0,Ps.m)(ss.peakLiveBytes)} unused ${(0,Ps.m)(ss.unusedBytes)} ceiling ${(0,Ps.m)(ss.ceilingBytes)} MiB; grows upFront ${Ms(ss.grows.upFront,ss.grownBytes.upFront)} ahead ${Ms(ss.grows.ahead,ss.grownBytes.ahead)} inFrame ${Ms(ss.grows.onDemandInFrame,ss.grownBytes.onDemandInFrame)} other ${Ms(ss.grows.onDemand,ss.grownBytes.onDemand)}; refused reserves ${ss.reservesRefused} allocations ${ss.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);