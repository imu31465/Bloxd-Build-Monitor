export const id = 148;
export const ids = [148];
export const modules = {
  8727: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      f: () => ns,
      g: () => cs
    });
    var us = Gs(1145);
    class ns extends Error {
      constructor(ss) {
        super("The game server didn't answer in time"), this.leg = ss, this.name = "SeatRequestTimedOut"
      }
    }
    const cs = new class {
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
        return this.count > 0 || ss.aborted ? Promise.resolve(!ss.aborted) : new Promise((ws => {
          const Gs = () => {
            this.waiting.delete(Gs), ws(!ss.aborted)
          };
          this.waiting.add(Gs), ss.addEventListener("abort", Gs, {
            once: !0
          })
        }))
      }
    };
    class Es {
      constructor(ss) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new us.d(45e3, ss), this.slow = new us.d(8e3, (() => {
          this.countedSlow = !0, cs.add()
        }))
      }
      restart() {
        cs.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), cs.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), cs.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, cs.remove())
      }
    }
  },
  39497: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      f: () => ns,
      g: () => cs,
      h: () => Es
    });
    const us = 1024,
      ns = 1024 * us;

    function cs(ss) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ss / ns)))
    }

    function Es(ss) {
      return (ss / ns).toFixed(1)
    }
  },
  39856: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => bs,
      e: () => Ks,
      f: () => Es,
      g: () => os,
      h: () => Zs,
      l: () => Ps
    });
    var us = Gs(838);
    const ns = 32 * Gs(39497).f,
      cs = 6144,
      Es = 4608,
      Ks = 512,
      bs = function() {
        const ss = Ps(us.i.maxChunkHorizAddDistance + 1, us.i.maxChunkVertAddDistance + 1);
        let ws = ss;
        for (; Us(ws) < ss;) ws++;
        return ws
      }();

    function os(ss) {
      return Math.floor(ns * ss / cs)
    }

    function Zs(ss) {
      const ws = Us(ss);
      let Gs = us.i.maxChunkHorizAddDistance,
        ns = us.i.maxChunkVertAddDistance;
      if (Ps(Gs + 1, ns + 1) <= ws) return null;
      for (; Ps(Gs + 1, ns + 1) > ws && (Gs > 0 || ns > 0);) Gs > ns ? Gs-- : ns--;
      return {
        horizontal: Gs,
        vertical: ns
      }
    }

    function Us(ss) {
      return ss - Math.floor(ss / 6)
    }

    function Ps(ss, ws) {
      const Gs = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ws >= 2 && ss >= 2.5,
        us = Math.max(ss, ws);
      let ns = 0;
      for (let cs = -us; cs <= us; cs++)
        for (let Es = -us; Es <= us; Es++)
          for (let Ks = -us; Ks <= us; Ks++) xs(ss, ws, cs, Gs && 1 === Math.abs(Es) ? 0 : Es, Ks) && ns++;
      return ns
    }

    function xs(ss, ws, Gs, us, ns) {
      const cs = Gs * Gs + ns * ns;
      return ss === ws ? cs + us * us <= ss * ss : ss > ws ? Math.abs(us) <= ws && cs + us * us <= ss * ss : cs <= ss * ss && cs + us * us <= ws * ws
    }
  },
  39848: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => es,
      d: () => Xs,
      h: () => Ns,
      k: () => fs,
      l: () => Ws,
      p: () => as,
      q: () => vs
    });
    var us = Gs(838),
      ns = Gs(100),
      cs = Gs(763),
      Es = Gs(905),
      Ks = Gs(5354),
      bs = Gs(6143),
      os = Gs(995),
      Zs = Gs(1022),
      Us = Gs(6150),
      Ps = Gs(2750),
      xs = Gs(6156),
      qs = Gs(39856),
      ks = Gs(39859),
      Qs = Gs(39868);
    const Ms = 1048576,
      ls = 1024 * Ms,
      Cs = 400 * Ms,
      ms = 147456,
      gs = .5,
      rs = 2048,
      Ds = 1.5 * ls,
      ys = 768 * Ms,
      Fs = 560 * Ms;

    function zs(ss, ws) {
      const {
        os: Gs,
        deviceMemory: us
      } = ss;
      if (ss.oldIosLowMem) return {
        footprintBytes: Fs,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Gs) switch ((0, Es.e)(ss)) {
        case "ipad_m":
          return {
            footprintBytes: Is(qs.b, ws), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: ys, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Ds, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: ys, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof us && Number.isFinite(us) && us > 0 ? {
        footprintBytes: us * ls * gs,
        basis: `memory-${us}`,
        namesLimit: !0
      } : "android" === Gs ? {
        footprintBytes: ys,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Is(qs.f, ws),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Os(ss) {
      var ws;
      return Cs + (0, ks.g)(null !== (ws = ss.jsFloor) && void 0 !== ws ? ws : null) - ks.c
    }

    function Is(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cs) + ss * ms
    }

    function es() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ts(),
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs.siteUsed;
      if ("android" !== ss.os || "mobileAndroid" === ws) return !0;
      const {
        footprintBytes: Gs,
        basis: us
      } = zs(ss, Os(ss));
      return "android" === us || Gs > 2 * ls
    }

    function Bs(ss, ws) {
      const Gs = Math.min(ss, Is(qs.b, ws));
      return ws + Math.max(0, Gs - ws) / 2
    }

    function Hs(ss, ws, Gs) {
      var ns, cs, Es, bs, os;
      let Zs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ps = Os(ss);
      let {
        footprintBytes: ks,
        basis: Qs,
        namesLimit: Ms
      } = zs(ss, Ps);
      Gs && (ks = Bs(ks, Ps), Qs += "+killed", Ms = !0), null !== ws && Is(ws, Ps) < ks && (ks = Is(ws, Ps), Qs += "+learned", Ms = !0), Qs += (0, xs.E)(null !== (ns = ss.x32) && void 0 !== ns ? ns : null) + (0, Us.h)(null !== (cs = ss.lowRam) && void 0 !== cs ? cs : null) + (0, Ks.e)(null !== (Es = ss.jsFloor) && void 0 !== Es ? Es : null), "fix" === ss.x32 && Is(rs, Ps) < ks && (ks = Is(rs, Ps), Ms = !0), Zs && (ks = Bs(ks, Ps), Qs += "+refused", Ms = !0);
      const ls = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cs;
          const Gs = Math.floor((ss - ws) / ms);
          return Math.min(qs.b, Math.max(qs.e, Gs))
        }(ks, Ps),
        gs = Ms && ls < qs.b ? Math.min(ls, qs.c) : ls,
        Ds = (0, qs.h)(gs);
      return {
        footprintBytes: ks,
        shedFootprintBytes: Ms ? Math.max(ks, Is(gs, Ps)) : null,
        chunkCap: gs,
        maxHorizDistance: null !== (bs = null === Ds || void 0 === Ds ? void 0 : Ds.horizontal) && void 0 !== bs ? bs : us.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (os = null === Ds || void 0 === Ds ? void 0 : Ds.vertical) && void 0 !== os ? os : us.i.maxChunkVertAddDistance,
        basis: Qs
      }
    }
    let Ts = null,
      hs = null,
      Ss = null;

    function ts() {
      var ss, ws, Gs;
      return Ts ??= {
        os: (0, ns.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Es.g)(),
        oldIosLowMem: (0, Ps.e)()
      }, {
        ...Ts,
        x32: null !== (ss = (0, xs.A)()) && void 0 !== ss ? ss : void 0,
        lowRam: null !== (ws = (0, Us.d)()) && void 0 !== ws ? ws : void 0,
        jsFloor: null !== (Gs = (0, Ks.c)()) && void 0 !== Gs ? Gs : void 0
      }
    }

    function Rs() {
      return Hs(ts(), (0, bs.f)(), (0, os.T)("wasm").length > 0, vs())
    }

    function Ws() {
      return Ss ??= (0, Qs.n)(Hs(ts(), null, !1, vs()).chunkCap), Ss
    }
    const Vs = "wasmMemoryRecord",
      Ls = {
        halvedAt: null,
        reloadSpent: !1
      };

    function ps() {
      let ss = null;
      try {
        var ws;
        ss = JSON.parse(null !== (ws = (0, Zs.q)((0, Zs.w)(), Vs)) && void 0 !== ws ? ws : "null")
      } catch {
        return Ls
      }
      if ("object" !== typeof ss || null === ss) return Ls;
      const {
        halvedAt: Gs,
        reloadSpent: us
      } = ss;
      return {
        halvedAt: "number" === typeof Gs && Number.isFinite(Gs) ? Gs : null,
        reloadSpent: !0 === us
      }
    }

    function vs() {
      return null !== ps().halvedAt
    }

    function Ys(ss) {
      const ws = (0, Zs.w)(),
        Gs = JSON.stringify(ss);
      try {
        null === ws || void 0 === ws || ws.setItem(Vs, Gs)
      } catch {
        return !1
      }
      return (0, Zs.q)(ws, Vs) === Gs
    }

    function as() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Gs = ps();
      return null === Gs.halvedAt ? Ys({
        halvedAt: ss,
        reloadSpent: ws
      }) ? (Ss = null, hs = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Gs.reloadSpent ? "spent" : Ys({
        ...Gs,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function fs() {
      return hs ??= Rs(), hs
    }

    function Ns() {
      var ss;
      return (null !== (ss = hs) && void 0 !== ss ? ss : Rs()).basis
    }

    function Xs(ss, ws) {
      return ss.setChunkCap(ws.chunkCap)
    }
  },
  39859: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us,
      c: () => Es,
      g: () => Zs,
      i: () => os
    });
    var us = Gs(39497);
    const ns = 216 * us.f,
      cs = 92 * us.d,
      Es = 64 * us.f,
      Ks = 136 * us.f,
      bs = 16 * us.f;

    function os() {
      var ss, ws;
      return null !== (ss = null === (ws = performance.memory) || void 0 === ws ? void 0 : ws.JC) && void 0 !== ss ? ss : null
    }

    function Zs(ss) {
      return "floor" === ss ? Ks : Es
    }
    class Us {
      constructor(ss, ws) {
        this.budgetBytes = ss, this.reads = ws, this.estimate = null, this.shedAt = null
      }
      read(ss) {
        var ws;
        const Gs = this.reads.storedChunks(),
          us = this.reads.gpuBytes(),
          Es = Math.max(null !== (ws = this.reads.jsHeapBytes()) && void 0 !== ws ? ws : 0, this.reads.jsHeapFloorBytes),
          Ks = ns + ss + Es + us + Gs * cs;
        this.estimate = {
          wasmBytes: ss,
          jsHeapBytes: Es,
          gpuBytes: us,
          storedChunks: Gs,
          totalBytes: Ks
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ss,
          budgetBytes: ws,
          shedAt: Gs
        } = this;
        return !(null === ss || null === ws || ss.totalBytes < ws || null !== Gs && ss.totalBytes < Gs + bs) && (this.shedAt = ss.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ss,
          budgetBytes: ws
        } = this;
        return null === ss ? null : `estimate ${(0,us.h)(ss.totalBytes)} MiB of budget ${null===ws?"none":(0,us.h)(ws)}: wasm ${(0,us.h)(ss.wasmBytes)} js ${(0,us.h)(ss.jsHeapBytes)} gpu ${(0,us.h)(ss.gpuBytes)} chunks ${ss.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ss,
          budgetBytes: ws
        } = this;
        return {
          ...null === ss ? {} : {
            footprintMiB: Number((0, us.h)(ss.totalBytes)),
            footprintJsMiB: Number((0, us.h)(ss.jsHeapBytes)),
            gpuMiB: Number((0, us.h)(ss.gpuBytes)),
            storedChunks: ss.storedChunks
          },
          footprintBudgetMiB: null === ws ? -1 : Number((0, us.h)(ws))
        }
      }
    }
  },
  39868: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => zs,
      h: () => gs,
      l: () => Us,
      m: () => rs,
      n: () => ls,
      o: () => ys,
      t: () => Fs,
      u: () => Ps
    });
    var us = Gs(39497),
      ns = Gs(39856);
    const cs = 64 * us.d,
      Es = 40 * us.f,
      Ks = 36 * us.f,
      bs = 20 * us.f,
      os = 2 * us.f,
      Zs = 5 * us.f;

    function Us(ss) {
      return "footprint" !== ss && "gcPressure" !== ss
    }

    function Ps(ss) {
      return Us(ss) ? "wasm memory was refused" : "gcPressure" === ss ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const xs = 2 * us.f,
      qs = 4 * us.f,
      ks = 35 * us.f + xs + qs,
      Qs = 6.5 * us.f,
      Ms = 132.5 * us.d;

    function ls(ss) {
      const ws = Qs + (0, ns.g)(ss) + ss * Ms;
      return Math.ceil((2 * ks + ws) / cs) * cs
    }
    ls(ns.b), us.f, us.f, us.f;
    const Cs = {
        targetBytes: Es,
        leastBytes: bs
      },
      ms = {
        targetBytes: Ks,
        leastBytes: bs
      };

    function gs(ss) {
      return {
        targetBytes: ss,
        leastBytes: 0
      }
    }

    function rs(ss) {
      return ss >= ns.b ? Cs : ms
    }
    const Ds = 2 * cs;

    function ys(ss, ws, Gs) {
      return ss + ws + Ds > Gs
    }
    const Fs = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ss => {
        requestIdleCallback(ss)
      } : null
    };
    class zs {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fs;
        this.memory = ss, this.readPeakStoredChunks = ws, this.onError = Gs, this.clock = us, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ss, ws, Gs) {
        this.shedding = {
          shed: ss,
          Qo: ws,
          readDistanceInUse: Gs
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
      ceilingMayRefuse(ss, ws) {
        var Gs;
        return ys(this.memory.memoryBytes(), ss, null !== (Gs = this.ceilingBytes) && void 0 !== Gs ? Gs : ws)
      }
      reserveAtJoin(ss) {
        let {
          targetBytes: ws,
          leastBytes: Gs
        } = ss;
        const us = this.memory.memoryBytes(),
          ns = us + Gs,
          cs = Math.max(ws + (this.ballastOn() ? Zs : 0), ns),
          Es = this.call((() => this.memory.reserveUpFront(cs) ? "target" : cs > ns && this.memory.reserveUpFront(ns) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Es) {
          const ss = "least" === Es ? `took ${ns} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${cs} bytes was refused at ${us} bytes; ${ss}`)
        }
        return this.joinReserveTaken = Es, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Es && this.shedFor("joinReserve"), "none" !== Es
      }
      afterFrame() {
        if (this.stopped) return;
        const ss = this.clock.now(),
          ws = null !== this.stepsHeldUntil && ss >= this.stepsHeldUntil;
        if (ws && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ss >= this.ballastCheckAt && (this.takeBallast(ss), this.stopped)) return;
        const Gs = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          us = ws && "now" === Gs ? "none" : Gs,
          {
            requestIdle: ns
          } = this.clock;
        "now" === us || null !== this.pendingSince && ss - this.pendingSince >= 500 ? this.step() : "idle" === us && null === this.pendingSince && (null === ns ? this.step() : (this.pendingSince = ss, ns((() => {
          null !== this.pendingSince && this.step()
        })))), ss - this.statsAt >= 1e3 && (this.statsAt = ss, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ss))
      }
      refreshStats() {
        this.call((() => {
          var ss, ws;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (ws = this.shedding.readDistanceInUse()) && void 0 !== ws ? ws : this.distanceInUse);
          null === (ss = this.footprint) || void 0 === ss || ss.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ss, ws) {
        this.noteWorker(`Mesh${ss}`, ws)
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
      noteWorker(ss, ws) {
        const Gs = this.workers.get(ss);
        null !== Gs && void 0 !== Gs && Gs.gone && (this.replacedRefusals.reserves += Gs.stats.reservesRefused, this.replacedRefusals.allocations += Gs.stats.allocationsRefused), this.workers.set(ss, {
          stats: ws,
          gone: !1
        })
      }
      workerGone(ss) {
        const ws = this.workers.get(ss);
        ws && (ws.gone = !0)
      }
      details() {
        var ss, ws;
        const Gs = this.memory.memoryBytes(),
          ns = {
            wasmMemoryNow: `${(0,us.h)(Gs)} MiB`,
            wasmMemoryMiB: String(Math.floor(Gs / us.f))
          };
        null !== this.joinReserveTaken && (ns.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (ns.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const cs = this.main;
        if (cs) {
          ns.wasmMemoryMain = Os(cs);
          const ss = Math.max(0, cs.peakLiveBytes - this.ballastPeakBytes),
            ws = 0 === this.peakStoredChunks ? "-" : (ss / this.peakStoredChunks / us.d).toFixed(1);
          ns.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${ws} KiB`
        }
        for (const [us, {
            stats: Ks,
            gone: bs
          }] of this.workers) ns[`wasmMemory${us}`] = Os(Ks) + (bs ? " (gone)" : "");
        const Es = null !== (ss = null === (ws = this.footprint) || void 0 === ws ? void 0 : ws.describe()) && void 0 !== ss ? ss : null;
        return null !== Es && (ns.wasmMemoryFootprint = Es), ns
      }
      pageKillSnapshot() {
        var ss, ws, Gs, ns, cs;
        let Es = (null !== (ss = null === (ws = this.main) || void 0 === ws ? void 0 : ws.reservesRefused) && void 0 !== ss ? ss : 0) + this.replacedRefusals.reserves,
          Ks = (null !== (Gs = null === (ns = this.main) || void 0 === ns ? void 0 : ns.allocationsRefused) && void 0 !== Gs ? Gs : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: us
          }
          of this.workers.values()) Es += us.reservesRefused, Ks += us.allocationsRefused;
        return {
          wasmMainMiB: Number((0, us.h)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, us.h)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Es,
          refusedAllocations: Ks,
          sheds: this.sheds,
          ...null === (cs = this.footprint) || void 0 === cs ? void 0 : cs.snapshot()
        }
      }
      workersMemoryBytes() {
        let ss = 0;
        for (const {
            stats: ws,
            gone: Gs
          }
          of this.workers.values()) ss += Gs ? 0 : ws.memoryBytes;
        return ss
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ss) {
        const ws = this.gcPressure;
        if (null === ws) return;
        if (null !== ws.nextAt || "undefined" !== typeof document && document.hidden || (ws.nextAt = ss + 6e4), null === ws.nextAt || ss < ws.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Gs = ws.highEpisode();
        null !== Gs && Gs !== ws.shedEpisode && (ws.shedEpisode = Gs, ws.nextAt = ss + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(os)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ss) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ss + 1e3;
        const ws = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, ws)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ss) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ss}: frames grow on demand from here`)
      }
      shedFor(ss) {
        const {
          shedding: ws
        } = this;
        if (null === ws) return;
        this.pendingSince = null;
        const Gs = this.call((() => ws.shed(ss)), null);
        if (this.stopped) return;
        if (null === Gs) return void(Us(ss) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Gs, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const us = "gcPressure" === ss ? ++this.gcSheds : this.sheds - this.gcSheds;
        ws.Qo(ss, us, this.details())
      }
      call(ss, ws) {
        if (this.stopped) return ws;
        try {
          return ss()
        } catch (Gs) {
          return this.stop(), this.onError(Gs), ws
        }
      }
    }

    function Os(ss) {
      const ws = (ss, ws) => `${ss}/${(0,us.h)(ws)}`;
      return `memory ${(0,us.h)(ss.memoryBytes)} live ${(0,us.h)(ss.liveBytes)} peak ${(0,us.h)(ss.peakLiveBytes)} unused ${(0,us.h)(ss.unusedBytes)} ceiling ${(0,us.h)(ss.ceilingBytes)} MiB; grows upFront ${ws(ss.grows.upFront,ss.grownBytes.upFront)} ahead ${ws(ss.grows.ahead,ss.grownBytes.ahead)} inFrame ${ws(ss.grows.onDemandInFrame,ss.grownBytes.onDemandInFrame)} other ${ws(ss.grows.onDemand,ss.grownBytes.onDemand)}; refused reserves ${ss.reservesRefused} allocations ${ss.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);