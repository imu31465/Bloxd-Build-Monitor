export const id = 247;
export const ids = [247];
export const modules = {
  38223: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      g: () => ws,
      j: () => Ds
    });
    var Ts = fs(1814);
    class ws extends Error {
      constructor(ss) {
        super("The game server didn't answer in time"), this.leg = ss, this.name = "SeatRequestTimedOut"
      }
    }
    const Ds = new class {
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
        return this.count > 0 || ss.aborted ? Promise.resolve(!ss.aborted) : new Promise((Qs => {
          const fs = () => {
            this.waiting.delete(fs), Qs(!ss.aborted)
          };
          this.waiting.add(fs), ss.addEventListener("abort", fs, {
            once: !0
          })
        }))
      }
    };
    class Ks {
      constructor(ss) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Ts.d(45e3, ss), this.slow = new Ts.d(8e3, (() => {
          this.countedSlow = !0, Ds.add()
        }))
      }
      restart() {
        Ds.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Ds.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Ds.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Ds.remove())
      }
    }
  },
  37903: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => ws,
      f: () => Ds,
      g: () => Ks
    });
    const Ts = 1024,
      ws = 1024 * Ts;

    function Ds(ss) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ss / ws)))
    }

    function Ks(ss) {
      return (ss / ws).toFixed(1)
    }
  },
  38173: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      f: () => Fs,
      j: () => ls,
      n: () => Ks,
      o: () => vs,
      s: () => Us,
      v: () => as
    });
    var Ts = fs(192);
    const ws = 32 * fs(37903).e,
      Ds = 6144,
      Ks = 4608,
      ls = 512,
      Fs = function() {
        const ss = as(Ts.i.maxChunkHorizAddDistance + 1, Ts.i.maxChunkVertAddDistance + 1);
        let Qs = ss;
        for (; Hs(Qs) < ss;) Qs++;
        return Qs
      }();

    function vs(ss) {
      return Math.floor(ws * ss / Ds)
    }

    function Us(ss) {
      const Qs = Hs(ss);
      let fs = Ts.i.maxChunkHorizAddDistance,
        ws = Ts.i.maxChunkVertAddDistance;
      if (as(fs + 1, ws + 1) <= Qs) return null;
      for (; as(fs + 1, ws + 1) > Qs && (fs > 0 || ws > 0);) fs > ws ? fs-- : ws--;
      return {
        horizontal: fs,
        vertical: ws
      }
    }

    function Hs(ss) {
      return ss - Math.floor(ss / 6)
    }

    function as(ss, Qs) {
      const fs = Math.max(ss, Qs);
      let Ts = 0;
      for (let ws = -fs; ws <= fs; ws++)
        for (let Ds = -fs; Ds <= fs; Ds++)
          for (let Ks = -fs; Ks <= fs; Ks++) Bs(ss, Qs, ws, Ds, Ks) && Ts++;
      return Ts
    }

    function Bs(ss, Qs, fs, Ts, ws) {
      const Ds = fs * fs + ws * ws;
      return ss === Qs ? Ds + Ts * Ts <= ss * ss : ss > Qs ? Math.abs(Ts) <= Qs && Ds + Ts * Ts <= ss * ss : Ds <= ss * ss && Ds + Ts * Ts <= Qs * Qs
    }
  },
  38164: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ls,
      e: () => Ws,
      f: () => bs,
      h: () => gs,
      j: () => qs,
      k: () => Ys,
      l: () => Es
    });
    var Ts = fs(192),
      ws = fs(101),
      Ds = fs(128),
      Ks = fs(288),
      ls = fs(4229),
      Fs = fs(5400),
      vs = fs(685),
      Us = fs(720),
      Hs = fs(5409),
      as = fs(5419),
      Bs = fs(38173),
      Os = fs(38180),
      As = fs(38186);
    const Ms = 1048576,
      ys = 1024 * Ms,
      es = 400 * Ms,
      ns = 147456,
      Ns = .5,
      cs = 2048,
      Gs = 1.5 * ys,
      Cs = 768 * Ms;

    function ks(ss, Qs) {
      const {
        os: fs,
        deviceMemory: Ts
      } = ss;
      if ("ios" === fs) switch ((0, Ks.f)(ss)) {
        case "ipad_m":
          return {
            footprintBytes: Zs(Bs.e, Qs), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Cs, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Gs, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Cs, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Ts && Number.isFinite(Ts) && Ts > 0 ? {
        footprintBytes: Ts * ys * Ns,
        basis: `memory-${Ts}`,
        namesLimit: !0
      } : "android" === fs ? {
        footprintBytes: Cs,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Zs(Bs.n, Qs),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function hs(ss) {
      var Qs;
      return es + (0, Os.j)(null !== (Qs = ss.jsFloor) && void 0 !== Qs ? Qs : null) - Os.f
    }

    function Zs(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : es) + ss * ns
    }

    function Ls() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ps(),
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ds.siteUsed;
      if ("android" !== ss.os || "mobileAndroid" === Qs) return !0;
      const {
        footprintBytes: fs,
        basis: Ts
      } = ks(ss, hs(ss));
      return "android" === Ts || fs > 2 * ys
    }

    function ds(ss, Qs) {
      const fs = Math.min(ss, Zs(Bs.e, Qs));
      return Qs + Math.max(0, fs - Qs) / 2
    }

    function ts(ss, Qs, fs) {
      var ws, Ds, Ks, Fs, vs;
      let Us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Os = hs(ss);
      let {
        footprintBytes: As,
        basis: Ms,
        namesLimit: ys
      } = ks(ss, Os);
      fs && (As = ds(As, Os), Ms += "+killed", ys = !0), null !== Qs && Zs(Qs, Os) < As && (As = Zs(Qs, Os), Ms += "+learned", ys = !0), Ms += (0, as.A)(null !== (ws = ss.x32) && void 0 !== ws ? ws : null) + (0, Hs.j)(null !== (Ds = ss.lowRam) && void 0 !== Ds ? Ds : null) + (0, ls.f)(null !== (Ks = ss.jsFloor) && void 0 !== Ks ? Ks : null), "fix" === ss.x32 && Zs(cs, Os) < As && (As = Zs(cs, Os), ys = !0), Us && (As = ds(As, Os), Ms += "+refused", ys = !0);
      const Ns = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : es;
          const fs = Math.floor((ss - Qs) / ns);
          return Math.min(Bs.e, Math.max(Bs.j, fs))
        }(As, Os),
        Gs = ys && Ns < Bs.e ? Math.min(Ns, Bs.f) : Ns,
        Cs = (0, Bs.s)(Gs);
      return {
        footprintBytes: As,
        shedFootprintBytes: ys ? Math.max(As, Zs(Gs, Os)) : null,
        chunkCap: Gs,
        maxHorizDistance: null !== (Fs = null === Cs || void 0 === Cs ? void 0 : Cs.horizontal) && void 0 !== Fs ? Fs : Ts.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (vs = null === Cs || void 0 === Cs ? void 0 : Cs.vertical) && void 0 !== vs ? vs : Ts.i.maxChunkVertAddDistance,
        basis: Ms
      }
    }
    let rs = null,
      us = null,
      Is = null;

    function ps() {
      var ss, Qs, fs;
      return rs ??= {
        os: (0, ws.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Ks.i)()
      }, {
        ...rs,
        x32: null !== (ss = (0, as.y)()) && void 0 !== ss ? ss : void 0,
        lowRam: null !== (Qs = (0, Hs.f)()) && void 0 !== Qs ? Qs : void 0,
        jsFloor: null !== (fs = (0, ls.d)()) && void 0 !== fs ? fs : void 0
      }
    }

    function xs() {
      return ts(ps(), (0, Fs.e)(), (0, vs.I)("wasm").length > 0, Es())
    }

    function qs() {
      return Is ??= (0, As.l)(ts(ps(), null, !1, Es()).chunkCap), Is
    }
    const ms = "wasmMemoryRecord",
      is = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Vs() {
      let ss = null;
      try {
        var Qs;
        ss = JSON.parse(null !== (Qs = (0, Us.o)((0, Us.v)(), ms)) && void 0 !== Qs ? Qs : "null")
      } catch {
        return is
      }
      if ("object" !== typeof ss || null === ss) return is;
      const {
        halvedAt: fs,
        reloadSpent: Ts
      } = ss;
      return {
        halvedAt: "number" === typeof fs && Number.isFinite(fs) ? fs : null,
        reloadSpent: !0 === Ts
      }
    }

    function Es() {
      return null !== Vs().halvedAt
    }

    function zs(ss) {
      const Qs = (0, Us.v)(),
        fs = JSON.stringify(ss);
      try {
        null === Qs || void 0 === Qs || Qs.setItem(ms, fs)
      } catch {
        return !1
      }
      return (0, Us.o)(Qs, ms) === fs
    }

    function Ys() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const fs = Vs();
      return null === fs.halvedAt ? zs({
        halvedAt: ss,
        reloadSpent: Qs
      }) ? (Is = null, us = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : fs.reloadSpent ? "spent" : zs({
        ...fs,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function gs() {
      return us ??= xs(), us
    }

    function bs() {
      var ss;
      return (null !== (ss = us) && void 0 !== ss ? ss : xs()).basis
    }

    function Ws(ss, Qs) {
      return ss.setChunkCap(Qs.chunkCap)
    }
  },
  38180: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Hs,
      f: () => Ks,
      j: () => Us,
      k: () => vs
    });
    var Ts = fs(37903);
    const ws = 216 * Ts.e,
      Ds = 92 * Ts.d,
      Ks = 64 * Ts.e,
      ls = 136 * Ts.e,
      Fs = 16 * Ts.e;

    function vs() {
      var ss, Qs;
      return null !== (ss = null === (Qs = performance.memory) || void 0 === Qs ? void 0 : Qs.vN) && void 0 !== ss ? ss : null
    }

    function Us(ss) {
      return "floor" === ss ? ls : Ks
    }
    class Hs {
      constructor(ss, Qs) {
        this.budgetBytes = ss, this.reads = Qs, this.estimate = null, this.shedAt = null
      }
      read(ss) {
        var Qs;
        const fs = this.reads.storedChunks(),
          Ts = this.reads.gpuBytes(),
          Ks = Math.max(null !== (Qs = this.reads.jsHeapBytes()) && void 0 !== Qs ? Qs : 0, this.reads.jsHeapFloorBytes),
          ls = ws + ss + Ks + Ts + fs * Ds;
        this.estimate = {
          wasmBytes: ss,
          jsHeapBytes: Ks,
          gpuBytes: Ts,
          storedChunks: fs,
          totalBytes: ls
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ss,
          budgetBytes: Qs,
          shedAt: fs
        } = this;
        return !(null === ss || null === Qs || ss.totalBytes < Qs || null !== fs && ss.totalBytes < fs + Fs) && (this.shedAt = ss.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ss,
          budgetBytes: Qs
        } = this;
        return null === ss ? null : `estimate ${(0,Ts.g)(ss.totalBytes)} MiB of budget ${null===Qs?"none":(0,Ts.g)(Qs)}: wasm ${(0,Ts.g)(ss.wasmBytes)} js ${(0,Ts.g)(ss.jsHeapBytes)} gpu ${(0,Ts.g)(ss.gpuBytes)} chunks ${ss.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ss,
          budgetBytes: Qs
        } = this;
        return {
          ...null === ss ? {} : {
            footprintMiB: Number((0, Ts.g)(ss.totalBytes)),
            footprintJsMiB: Number((0, Ts.g)(ss.jsHeapBytes)),
            gpuMiB: Number((0, Ts.g)(ss.gpuBytes)),
            storedChunks: ss.storedChunks
          },
          footprintBudgetMiB: null === Qs ? -1 : Number((0, Ts.g)(Qs))
        }
      }
    }
  },
  38186: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Zs,
      e: () => cs,
      f: () => Hs,
      j: () => Gs,
      l: () => es,
      n: () => ks,
      u: () => hs,
      x: () => as
    });
    var Ts = fs(37903),
      ws = fs(38173);
    const Ds = 64 * Ts.d,
      Ks = 40 * Ts.e,
      ls = 36 * Ts.e,
      Fs = 20 * Ts.e,
      vs = 2 * Ts.e,
      Us = 5 * Ts.e;

    function Hs(ss) {
      return "footprint" !== ss && "gcPressure" !== ss
    }

    function as(ss) {
      return Hs(ss) ? "wasm memory was refused" : "gcPressure" === ss ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Bs = 2 * Ts.e,
      Os = 4 * Ts.e,
      As = 35 * Ts.e + Bs + Os,
      Ms = 6.5 * Ts.e,
      ys = 132.5 * Ts.d;

    function es(ss) {
      const Qs = Ms + (0, ws.o)(ss) + ss * ys;
      return Math.ceil((2 * As + Qs) / Ds) * Ds
    }
    es(ws.e), Ts.e, Ts.e, Ts.e;
    const ns = {
        targetBytes: Ks,
        leastBytes: Fs
      },
      Ns = {
        targetBytes: ls,
        leastBytes: Fs
      };

    function cs(ss) {
      return {
        targetBytes: ss,
        leastBytes: 0
      }
    }

    function Gs(ss) {
      return ss >= ws.e ? ns : Ns
    }
    const Cs = 2 * Ds;

    function ks(ss, Qs, fs) {
      return ss + Qs + Cs > fs
    }
    const hs = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ss => {
        requestIdleCallback(ss)
      } : null
    };
    class Zs {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hs;
        this.memory = ss, this.readPeakStoredChunks = Qs, this.onError = fs, this.clock = Ts, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ss, Qs, fs) {
        this.shedding = {
          shed: ss,
          KH: Qs,
          readDistanceInUse: fs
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
      ceilingMayRefuse(ss, Qs) {
        var fs;
        return ks(this.memory.memoryBytes(), ss, null !== (fs = this.ceilingBytes) && void 0 !== fs ? fs : Qs)
      }
      reserveAtJoin(ss) {
        let {
          targetBytes: Qs,
          leastBytes: fs
        } = ss;
        const Ts = this.memory.memoryBytes(),
          ws = Ts + fs,
          Ds = Math.max(Qs + (this.ballastOn() ? Us : 0), ws),
          Ks = this.call((() => this.memory.reserveUpFront(Ds) ? "target" : Ds > ws && this.memory.reserveUpFront(ws) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Ks) {
          const ss = "least" === Ks ? `took ${ws} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Ds} bytes was refused at ${Ts} bytes; ${ss}`)
        }
        return this.joinReserveTaken = Ks, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ks && this.shedFor("joinReserve"), "none" !== Ks
      }
      afterFrame() {
        if (this.stopped) return;
        const ss = this.clock.now(),
          Qs = null !== this.stepsHeldUntil && ss >= this.stepsHeldUntil;
        if (Qs && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ss >= this.ballastCheckAt && (this.takeBallast(ss), this.stopped)) return;
        const fs = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Ts = Qs && "now" === fs ? "none" : fs,
          {
            requestIdle: ws
          } = this.clock;
        "now" === Ts || null !== this.pendingSince && ss - this.pendingSince >= 500 ? this.step() : "idle" === Ts && null === this.pendingSince && (null === ws ? this.step() : (this.pendingSince = ss, ws((() => {
          null !== this.pendingSince && this.step()
        })))), ss - this.statsAt >= 1e3 && (this.statsAt = ss, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ss))
      }
      refreshStats() {
        this.call((() => {
          var ss, Qs;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Qs = this.shedding.readDistanceInUse()) && void 0 !== Qs ? Qs : this.distanceInUse);
          null === (ss = this.footprint) || void 0 === ss || ss.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ss, Qs) {
        this.noteWorker(`Mesh${ss}`, Qs)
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
      noteWorker(ss, Qs) {
        const fs = this.workers.get(ss);
        null !== fs && void 0 !== fs && fs.gone && (this.replacedRefusals.reserves += fs.stats.reservesRefused, this.replacedRefusals.allocations += fs.stats.allocationsRefused), this.workers.set(ss, {
          stats: Qs,
          gone: !1
        })
      }
      workerGone(ss) {
        const Qs = this.workers.get(ss);
        Qs && (Qs.gone = !0)
      }
      details() {
        var ss, Qs;
        const fs = this.memory.memoryBytes(),
          ws = {
            wasmMemoryNow: `${(0,Ts.g)(fs)} MiB`,
            wasmMemoryMiB: String(Math.floor(fs / Ts.e))
          };
        null !== this.joinReserveTaken && (ws.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (ws.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Ds = this.main;
        if (Ds) {
          ws.wasmMemoryMain = Ls(Ds);
          const ss = Math.max(0, Ds.peakLiveBytes - this.ballastPeakBytes),
            Qs = 0 === this.peakStoredChunks ? "-" : (ss / this.peakStoredChunks / Ts.d).toFixed(1);
          ws.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Qs} KiB`
        }
        for (const [Ts, {
            stats: ls,
            gone: Fs
          }] of this.workers) ws[`wasmMemory${Ts}`] = Ls(ls) + (Fs ? " (gone)" : "");
        const Ks = null !== (ss = null === (Qs = this.footprint) || void 0 === Qs ? void 0 : Qs.describe()) && void 0 !== ss ? ss : null;
        return null !== Ks && (ws.wasmMemoryFootprint = Ks), ws
      }
      pageKillSnapshot() {
        var ss, Qs, fs, ws, Ds;
        let Ks = (null !== (ss = null === (Qs = this.main) || void 0 === Qs ? void 0 : Qs.reservesRefused) && void 0 !== ss ? ss : 0) + this.replacedRefusals.reserves,
          ls = (null !== (fs = null === (ws = this.main) || void 0 === ws ? void 0 : ws.allocationsRefused) && void 0 !== fs ? fs : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Ts
          }
          of this.workers.values()) Ks += Ts.reservesRefused, ls += Ts.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Ts.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Ts.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Ks,
          refusedAllocations: ls,
          sheds: this.sheds,
          ...null === (Ds = this.footprint) || void 0 === Ds ? void 0 : Ds.snapshot()
        }
      }
      workersMemoryBytes() {
        let ss = 0;
        for (const {
            stats: Qs,
            gone: fs
          }
          of this.workers.values()) ss += fs ? 0 : Qs.memoryBytes;
        return ss
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ss) {
        const Qs = this.gcPressure;
        if (null === Qs) return;
        if (null !== Qs.nextAt || "undefined" !== typeof document && document.hidden || (Qs.nextAt = ss + 6e4), null === Qs.nextAt || ss < Qs.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const fs = Qs.highEpisode();
        null !== fs && fs !== Qs.shedEpisode && (Qs.shedEpisode = fs, Qs.nextAt = ss + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(vs)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ss) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ss + 1e3;
        const Qs = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Qs)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ss) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ss}: frames grow on demand from here`)
      }
      shedFor(ss) {
        const {
          shedding: Qs
        } = this;
        if (null === Qs) return;
        this.pendingSince = null;
        const fs = this.call((() => Qs.shed(ss)), null);
        if (this.stopped) return;
        if (null === fs) return void(Hs(ss) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = fs, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Ts = "gcPressure" === ss ? ++this.gcSheds : this.sheds - this.gcSheds;
        Qs.KH(ss, Ts, this.details())
      }
      call(ss, Qs) {
        if (this.stopped) return Qs;
        try {
          return ss()
        } catch (fs) {
          return this.stop(), this.onError(fs), Qs
        }
      }
    }

    function Ls(ss) {
      const Qs = (ss, Qs) => `${ss}/${(0,Ts.g)(Qs)}`;
      return `memory ${(0,Ts.g)(ss.memoryBytes)} live ${(0,Ts.g)(ss.liveBytes)} peak ${(0,Ts.g)(ss.peakLiveBytes)} unused ${(0,Ts.g)(ss.unusedBytes)} ceiling ${(0,Ts.g)(ss.ceilingBytes)} MiB; grows upFront ${Qs(ss.grows.upFront,ss.grownBytes.upFront)} ahead ${Qs(ss.grows.ahead,ss.grownBytes.ahead)} inFrame ${Qs(ss.grows.onDemandInFrame,ss.grownBytes.onDemandInFrame)} other ${Qs(ss.grows.onDemand,ss.grownBytes.onDemand)}; refused reserves ${ss.reservesRefused} allocations ${ss.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);