export const id = 142;
export const ids = [142];
export const modules = {
  8247: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      i: () => Bs,
      l: () => Gs
    });
    var fs = xs(1176);
    class Bs extends Error {
      constructor(ss) {
        super("The game server didn't answer in time"), this.leg = ss, this.name = "SeatRequestTimedOut"
      }
    }
    const Gs = new class {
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
        return this.count > 0 || ss.aborted ? Promise.resolve(!ss.aborted) : new Promise((ds => {
          const xs = () => {
            this.waiting.delete(xs), ds(!ss.aborted)
          };
          this.waiting.add(xs), ss.addEventListener("abort", xs, {
            once: !0
          })
        }))
      }
    };
    class Ys {
      constructor(ss) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new fs.c(45e3, ss), this.slow = new fs.c(8e3, (() => {
          this.countedSlow = !0, Gs.add()
        }))
      }
      restart() {
        Gs.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Gs.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Gs.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Gs.remove())
      }
    }
  },
  38869: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      d: () => Bs,
      h: () => Gs,
      l: () => Ys
    });
    const fs = 1024,
      Bs = 1024 * fs;

    function Gs(ss) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ss / Bs)))
    }

    function Ys(ss) {
      return (ss / Bs).toFixed(1)
    }
  },
  39144: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => rs,
      k: () => Xs,
      o: () => Ys,
      q: () => Es,
      u: () => qs,
      y: () => Ks
    });
    var fs = xs(856);
    const Bs = 32 * xs(38869).d,
      Gs = 6144,
      Ys = 4608,
      Xs = 512,
      rs = function() {
        const ss = Ks(fs.e.maxChunkHorizAddDistance + 1, fs.e.maxChunkVertAddDistance + 1);
        let ds = ss;
        for (; Ns(ds) < ss;) ds++;
        return ds
      }();

    function Es(ss) {
      return Math.floor(Bs * ss / Gs)
    }

    function qs(ss) {
      const ds = Ns(ss);
      let xs = fs.e.maxChunkHorizAddDistance,
        Bs = fs.e.maxChunkVertAddDistance;
      if (Ks(xs + 1, Bs + 1) <= ds) return null;
      for (; Ks(xs + 1, Bs + 1) > ds && (xs > 0 || Bs > 0);) xs > Bs ? xs-- : Bs--;
      return {
        horizontal: xs,
        vertical: Bs
      }
    }

    function Ns(ss) {
      return ss - Math.floor(ss / 6)
    }

    function Ks(ss, ds) {
      const xs = Math.max(ss, ds);
      let fs = 0;
      for (let Bs = -xs; Bs <= xs; Bs++)
        for (let Gs = -xs; Gs <= xs; Gs++)
          for (let Ys = -xs; Ys <= xs; Ys++) ws(ss, ds, Bs, Gs, Ys) && fs++;
      return fs
    }

    function ws(ss, ds, xs, fs, Bs) {
      const Gs = xs * xs + Bs * Bs;
      return ss === ds ? Gs + fs * fs <= ss * ss : ss > ds ? Math.abs(fs) <= ds && Gs + fs * fs <= ss * ss : Gs <= ss * ss && Gs + fs * fs <= ds * ds
    }
  },
  39141: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => cs,
      e: () => Ps,
      h: () => ks,
      i: () => Qs,
      k: () => As,
      o: () => Is,
      q: () => os
    });
    var fs = xs(856),
      Bs = xs(117),
      Gs = xs(803),
      Ys = xs(925),
      Xs = xs(4687),
      rs = xs(5740),
      Es = xs(1018),
      qs = xs(1045),
      Ns = xs(5747),
      Ks = xs(5758),
      ws = xs(39144),
      Ls = xs(39146),
      Vs = xs(39150);
    const Fs = 1048576,
      is = 1024 * Fs,
      Os = 400 * Fs,
      ps = 147456,
      us = .5,
      gs = 2048,
      es = 1.5 * is,
      Rs = 768 * Fs;

    function Ss(ss, ds) {
      const {
        os: xs,
        deviceMemory: fs
      } = ss;
      if ("ios" === xs) switch ((0, Ys.e)(ss)) {
        case "ipad_m":
          return {
            footprintBytes: Ws(ws.e, ds), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Rs, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: es, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Rs, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof fs && Number.isFinite(fs) && fs > 0 ? {
        footprintBytes: fs * is * us,
        basis: `memory-${fs}`,
        namesLimit: !0
      } : "android" === xs ? {
        footprintBytes: Rs,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Ws(ws.o, ds),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function bs(ss) {
      var ds;
      return Os + (0, Ls.j)(null !== (ds = ss.jsFloor) && void 0 !== ds ? ds : null) - Ls.g
    }

    function Ws(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os) + ss * ps
    }

    function cs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zs(),
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.siteUsed;
      if ("android" !== ss.os || "mobileAndroid" === ds) return !0;
      const {
        footprintBytes: xs,
        basis: fs
      } = Ss(ss, bs(ss));
      return "android" === fs || xs > 2 * is
    }

    function Hs(ss, ds) {
      const xs = Math.min(ss, Ws(ws.e, ds));
      return ds + Math.max(0, xs - ds) / 2
    }

    function vs(ss, ds, xs) {
      var Bs, Gs, Ys, rs, Es;
      let qs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ls = bs(ss);
      let {
        footprintBytes: Vs,
        basis: Fs,
        namesLimit: is
      } = Ss(ss, Ls);
      xs && (Vs = Hs(Vs, Ls), Fs += "+killed", is = !0), null !== ds && Ws(ds, Ls) < Vs && (Vs = Ws(ds, Ls), Fs += "+learned", is = !0), Fs += (0, Ks.C)(null !== (Bs = ss.x32) && void 0 !== Bs ? Bs : null) + (0, Ns.f)(null !== (Gs = ss.lowRam) && void 0 !== Gs ? Gs : null) + (0, Xs.c)(null !== (Ys = ss.jsFloor) && void 0 !== Ys ? Ys : null), "fix" === ss.x32 && Ws(gs, Ls) < Vs && (Vs = Ws(gs, Ls), is = !0), qs && (Vs = Hs(Vs, Ls), Fs += "+refused", is = !0);
      const us = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os;
          const xs = Math.floor((ss - ds) / ps);
          return Math.min(ws.e, Math.max(ws.k, xs))
        }(Vs, Ls),
        es = is && us < ws.e ? Math.min(us, ws.g) : us,
        Rs = (0, ws.u)(es);
      return {
        footprintBytes: Vs,
        shedFootprintBytes: is ? Math.max(Vs, Ws(es, Ls)) : null,
        chunkCap: es,
        maxHorizDistance: null !== (rs = null === Rs || void 0 === Rs ? void 0 : Rs.horizontal) && void 0 !== rs ? rs : fs.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Es = null === Rs || void 0 === Rs ? void 0 : Rs.vertical) && void 0 !== Es ? Es : fs.e.maxChunkVertAddDistance,
        basis: Fs
      }
    }
    let Us = null,
      Ts = null,
      ys = null;

    function Zs() {
      var ss, ds, xs;
      return Us ??= {
        os: (0, Bs.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Ys.f)()
      }, {
        ...Us,
        x32: null !== (ss = (0, Ks.y)()) && void 0 !== ss ? ss : void 0,
        lowRam: null !== (ds = (0, Ns.e)()) && void 0 !== ds ? ds : void 0,
        jsFloor: null !== (xs = (0, Xs.b)()) && void 0 !== xs ? xs : void 0
      }
    }

    function Cs() {
      return vs(Zs(), (0, rs.e)(), (0, Es.N)("wasm").length > 0, os())
    }

    function As() {
      return ys ??= (0, Vs.s)(vs(Zs(), null, !1, os()).chunkCap), ys
    }
    const zs = "wasmMemoryRecord",
      as = {
        halvedAt: null,
        reloadSpent: !1
      };

    function ls() {
      let ss = null;
      try {
        var ds;
        ss = JSON.parse(null !== (ds = (0, qs.p)((0, qs.y)(), zs)) && void 0 !== ds ? ds : "null")
      } catch {
        return as
      }
      if ("object" !== typeof ss || null === ss) return as;
      const {
        halvedAt: xs,
        reloadSpent: fs
      } = ss;
      return {
        halvedAt: "number" === typeof xs && Number.isFinite(xs) ? xs : null,
        reloadSpent: !0 === fs
      }
    }

    function os() {
      return null !== ls().halvedAt
    }

    function ms(ss) {
      const ds = (0, qs.y)(),
        xs = JSON.stringify(ss);
      try {
        null === ds || void 0 === ds || ds.setItem(zs, xs)
      } catch {
        return !1
      }
      return (0, qs.p)(ds, zs) === xs
    }

    function Is() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xs = ls();
      return null === xs.halvedAt ? ms({
        halvedAt: ss,
        reloadSpent: ds
      }) ? (ys = null, Ts = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : xs.reloadSpent ? "spent" : ms({
        ...xs,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Qs() {
      return Ts ??= Cs(), Ts
    }

    function ks() {
      var ss;
      return (null !== (ss = Ts) && void 0 !== ss ? ss : Cs()).basis
    }

    function Ps(ss, ds) {
      return ss.setChunkCap(ds.chunkCap)
    }
  },
  39146: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      g: () => Ys,
      j: () => qs,
      m: () => Es
    });
    var fs = xs(38869);
    const Bs = 216 * fs.d,
      Gs = 92 * fs.c,
      Ys = 64 * fs.d,
      Xs = 136 * fs.d,
      rs = 16 * fs.d;

    function Es() {
      var ss, ds;
      return null !== (ss = null === (ds = performance.memory) || void 0 === ds ? void 0 : ds.Rp) && void 0 !== ss ? ss : null
    }

    function qs(ss) {
      return "floor" === ss ? Xs : Ys
    }
    class Ns {
      constructor(ss, ds) {
        this.budgetBytes = ss, this.reads = ds, this.estimate = null, this.shedAt = null
      }
      read(ss) {
        var ds;
        const xs = this.reads.storedChunks(),
          fs = this.reads.gpuBytes(),
          Ys = Math.max(null !== (ds = this.reads.jsHeapBytes()) && void 0 !== ds ? ds : 0, this.reads.jsHeapFloorBytes),
          Xs = Bs + ss + Ys + fs + xs * Gs;
        this.estimate = {
          wasmBytes: ss,
          jsHeapBytes: Ys,
          gpuBytes: fs,
          storedChunks: xs,
          totalBytes: Xs
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ss,
          budgetBytes: ds,
          shedAt: xs
        } = this;
        return !(null === ss || null === ds || ss.totalBytes < ds || null !== xs && ss.totalBytes < xs + rs) && (this.shedAt = ss.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ss,
          budgetBytes: ds
        } = this;
        return null === ss ? null : `estimate ${(0,fs.l)(ss.totalBytes)} MiB of budget ${null===ds?"none":(0,fs.l)(ds)}: wasm ${(0,fs.l)(ss.wasmBytes)} js ${(0,fs.l)(ss.jsHeapBytes)} gpu ${(0,fs.l)(ss.gpuBytes)} chunks ${ss.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ss,
          budgetBytes: ds
        } = this;
        return {
          ...null === ss ? {} : {
            footprintMiB: Number((0, fs.l)(ss.totalBytes)),
            footprintJsMiB: Number((0, fs.l)(ss.jsHeapBytes)),
            gpuMiB: Number((0, fs.l)(ss.gpuBytes)),
            storedChunks: ss.storedChunks
          },
          footprintBudgetMiB: null === ds ? -1 : Number((0, fs.l)(ds))
        }
      }
    }
  },
  39150: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ks,
      c: () => Ws,
      j: () => gs,
      n: () => Ns,
      q: () => es,
      s: () => Os,
      t: () => Ss,
      y: () => bs
    });
    var fs = xs(38869),
      Bs = xs(39144);
    const Gs = 64 * fs.c,
      Ys = 40 * fs.d,
      Xs = 36 * fs.d,
      rs = 20 * fs.d,
      Es = 2 * fs.d,
      qs = 5 * fs.d;

    function Ns(ss) {
      return "footprint" !== ss && "gcPressure" !== ss
    }

    function Ks(ss) {
      return Ns(ss) ? "wasm memory was refused" : "gcPressure" === ss ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const ws = 2 * fs.d,
      Ls = 4 * fs.d,
      Vs = 35 * fs.d + ws + Ls,
      Fs = 6.5 * fs.d,
      is = 132.5 * fs.c;

    function Os(ss) {
      const ds = Fs + (0, Bs.q)(ss) + ss * is;
      return Math.ceil((2 * Vs + ds) / Gs) * Gs
    }
    Os(Bs.e), fs.d, fs.d, fs.d;
    const ps = {
        targetBytes: Ys,
        leastBytes: rs
      },
      us = {
        targetBytes: Xs,
        leastBytes: rs
      };

    function gs(ss) {
      return {
        targetBytes: ss,
        leastBytes: 0
      }
    }

    function es(ss) {
      return ss >= Bs.e ? ps : us
    }
    const Rs = 2 * Gs;

    function Ss(ss, ds, xs) {
      return ss + ds + Rs > xs
    }
    const bs = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ss => {
        requestIdleCallback(ss)
      } : null
    };
    class Ws {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bs;
        this.memory = ss, this.readPeakStoredChunks = ds, this.onError = xs, this.clock = fs, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ss, ds, xs) {
        this.shedding = {
          shed: ss,
          iE: ds,
          readDistanceInUse: xs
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
      ceilingMayRefuse(ss, ds) {
        var xs;
        return Ss(this.memory.memoryBytes(), ss, null !== (xs = this.ceilingBytes) && void 0 !== xs ? xs : ds)
      }
      reserveAtJoin(ss) {
        let {
          targetBytes: ds,
          leastBytes: xs
        } = ss;
        const fs = this.memory.memoryBytes(),
          Bs = fs + xs,
          Gs = Math.max(ds + (this.ballastOn() ? qs : 0), Bs),
          Ys = this.call((() => this.memory.reserveUpFront(Gs) ? "target" : Gs > Bs && this.memory.reserveUpFront(Bs) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Ys) {
          const ss = "least" === Ys ? `took ${Bs} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Gs} bytes was refused at ${fs} bytes; ${ss}`)
        }
        return this.joinReserveTaken = Ys, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ys && this.shedFor("joinReserve"), "none" !== Ys
      }
      afterFrame() {
        if (this.stopped) return;
        const ss = this.clock.now(),
          ds = null !== this.stepsHeldUntil && ss >= this.stepsHeldUntil;
        if (ds && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ss >= this.ballastCheckAt && (this.takeBallast(ss), this.stopped)) return;
        const xs = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          fs = ds && "now" === xs ? "none" : xs,
          {
            requestIdle: Bs
          } = this.clock;
        "now" === fs || null !== this.pendingSince && ss - this.pendingSince >= 500 ? this.step() : "idle" === fs && null === this.pendingSince && (null === Bs ? this.step() : (this.pendingSince = ss, Bs((() => {
          null !== this.pendingSince && this.step()
        })))), ss - this.statsAt >= 1e3 && (this.statsAt = ss, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ss))
      }
      refreshStats() {
        this.call((() => {
          var ss, ds;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (ds = this.shedding.readDistanceInUse()) && void 0 !== ds ? ds : this.distanceInUse);
          null === (ss = this.footprint) || void 0 === ss || ss.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ss, ds) {
        this.noteWorker(`Mesh${ss}`, ds)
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
      noteWorker(ss, ds) {
        const xs = this.workers.get(ss);
        null !== xs && void 0 !== xs && xs.gone && (this.replacedRefusals.reserves += xs.stats.reservesRefused, this.replacedRefusals.allocations += xs.stats.allocationsRefused), this.workers.set(ss, {
          stats: ds,
          gone: !1
        })
      }
      workerGone(ss) {
        const ds = this.workers.get(ss);
        ds && (ds.gone = !0)
      }
      details() {
        var ss, ds;
        const xs = this.memory.memoryBytes(),
          Bs = {
            wasmMemoryNow: `${(0,fs.l)(xs)} MiB`,
            wasmMemoryMiB: String(Math.floor(xs / fs.d))
          };
        null !== this.joinReserveTaken && (Bs.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Bs.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Gs = this.main;
        if (Gs) {
          Bs.wasmMemoryMain = cs(Gs);
          const ss = Math.max(0, Gs.peakLiveBytes - this.ballastPeakBytes),
            ds = 0 === this.peakStoredChunks ? "-" : (ss / this.peakStoredChunks / fs.c).toFixed(1);
          Bs.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${ds} KiB`
        }
        for (const [fs, {
            stats: Xs,
            gone: rs
          }] of this.workers) Bs[`wasmMemory${fs}`] = cs(Xs) + (rs ? " (gone)" : "");
        const Ys = null !== (ss = null === (ds = this.footprint) || void 0 === ds ? void 0 : ds.describe()) && void 0 !== ss ? ss : null;
        return null !== Ys && (Bs.wasmMemoryFootprint = Ys), Bs
      }
      pageKillSnapshot() {
        var ss, ds, xs, Bs, Gs;
        let Ys = (null !== (ss = null === (ds = this.main) || void 0 === ds ? void 0 : ds.reservesRefused) && void 0 !== ss ? ss : 0) + this.replacedRefusals.reserves,
          Xs = (null !== (xs = null === (Bs = this.main) || void 0 === Bs ? void 0 : Bs.allocationsRefused) && void 0 !== xs ? xs : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: fs
          }
          of this.workers.values()) Ys += fs.reservesRefused, Xs += fs.allocationsRefused;
        return {
          wasmMainMiB: Number((0, fs.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, fs.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Ys,
          refusedAllocations: Xs,
          sheds: this.sheds,
          ...null === (Gs = this.footprint) || void 0 === Gs ? void 0 : Gs.snapshot()
        }
      }
      workersMemoryBytes() {
        let ss = 0;
        for (const {
            stats: ds,
            gone: xs
          }
          of this.workers.values()) ss += xs ? 0 : ds.memoryBytes;
        return ss
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ss) {
        const ds = this.gcPressure;
        if (null === ds) return;
        if (null !== ds.nextAt || "undefined" !== typeof document && document.hidden || (ds.nextAt = ss + 6e4), null === ds.nextAt || ss < ds.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const xs = ds.highEpisode();
        null !== xs && xs !== ds.shedEpisode && (ds.shedEpisode = xs, ds.nextAt = ss + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(Es)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ss) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ss + 1e3;
        const ds = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, ds)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ss) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ss}: frames grow on demand from here`)
      }
      shedFor(ss) {
        const {
          shedding: ds
        } = this;
        if (null === ds) return;
        this.pendingSince = null;
        const xs = this.call((() => ds.shed(ss)), null);
        if (this.stopped) return;
        if (null === xs) return void(Ns(ss) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = xs, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const fs = "gcPressure" === ss ? ++this.gcSheds : this.sheds - this.gcSheds;
        ds.iE(ss, fs, this.details())
      }
      call(ss, ds) {
        if (this.stopped) return ds;
        try {
          return ss()
        } catch (xs) {
          return this.stop(), this.onError(xs), ds
        }
      }
    }

    function cs(ss) {
      const ds = (ss, ds) => `${ss}/${(0,fs.l)(ds)}`;
      return `memory ${(0,fs.l)(ss.memoryBytes)} live ${(0,fs.l)(ss.liveBytes)} peak ${(0,fs.l)(ss.peakLiveBytes)} unused ${(0,fs.l)(ss.unusedBytes)} ceiling ${(0,fs.l)(ss.ceilingBytes)} MiB; grows upFront ${ds(ss.grows.upFront,ss.grownBytes.upFront)} ahead ${ds(ss.grows.ahead,ss.grownBytes.ahead)} inFrame ${ds(ss.grows.onDemandInFrame,ss.grownBytes.onDemandInFrame)} other ${ds(ss.grows.onDemand,ss.grownBytes.onDemand)}; refused reserves ${ss.reservesRefused} allocations ${ss.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);