export const id = 142;
export const ids = [142];
export const modules = {
  8403: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      d: () => os,
      g: () => Es
    });
    var ks = ts(1170);
    class os extends Error {
      constructor(ss) {
        super("The game server didn't answer in time"), this.leg = ss, this.name = "SeatRequestTimedOut"
      }
    }
    const Es = new class {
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
        return this.count > 0 || ss.aborted ? Promise.resolve(!ss.aborted) : new Promise((Cs => {
          const ts = () => {
            this.waiting.delete(ts), Cs(!ss.aborted)
          };
          this.waiting.add(ts), ss.addEventListener("abort", ts, {
            once: !0
          })
        }))
      }
    };
    class Ps {
      constructor(ss) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new ks.e(45e3, ss), this.slow = new ks.e(8e3, (() => {
          this.countedSlow = !0, Es.add()
        }))
      }
      restart() {
        Es.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Es.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Es.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Es.remove())
      }
    }
  },
  38809: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      h: () => os,
      k: () => Es,
      l: () => Ps
    });
    const ks = 1024,
      os = 1024 * ks;

    function Es(ss) {
      return 2 ** Math.floor(Math.log2(Math.max(1, ss / os)))
    }

    function Ps(ss) {
      return (ss / os).toFixed(1)
    }
  },
  39076: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => zs,
      l: () => Os,
      n: () => Ps,
      q: () => hs,
      s: () => ps,
      v: () => Ds
    });
    var ks = ts(831);
    const os = 32 * ts(38809).h,
      Es = 6144,
      Ps = 4608,
      Os = 512,
      zs = function() {
        const ss = Ds(ks.f.maxChunkHorizAddDistance + 1, ks.f.maxChunkVertAddDistance + 1);
        let Cs = ss;
        for (; xs(Cs) < ss;) Cs++;
        return Cs
      }();

    function hs(ss) {
      return Math.floor(os * ss / Es)
    }

    function ps(ss) {
      const Cs = xs(ss);
      let ts = ks.f.maxChunkHorizAddDistance,
        os = ks.f.maxChunkVertAddDistance;
      if (Ds(ts + 1, os + 1) <= Cs) return null;
      for (; Ds(ts + 1, os + 1) > Cs && (ts > 0 || os > 0);) ts > os ? ts-- : os--;
      return {
        horizontal: ts,
        vertical: os
      }
    }

    function xs(ss) {
      return ss - Math.floor(ss / 6)
    }

    function Ds(ss, Cs) {
      const ts = Math.max(ss, Cs);
      let ks = 0;
      for (let os = -ts; os <= ts; os++)
        for (let Es = -ts; Es <= ts; Es++)
          for (let Ps = -ts; Ps <= ts; Ps++) qs(ss, Cs, os, Es, Ps) && ks++;
      return ks
    }

    function qs(ss, Cs, ts, ks, os) {
      const Es = ts * ts + os * os;
      return ss === Cs ? Es + ks * ks <= ss * ss : ss > Cs ? Math.abs(ks) <= Cs && Es + ks * ks <= ss * ss : Es <= ss * ss && Es + ks * ks <= Cs * Cs
    }
  },
  39072: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Gs,
      f: () => Is,
      g: () => Qs,
      k: () => Zs,
      o: () => Ls,
      q: () => rs,
      r: () => Ws
    });
    var ks = ts(831),
      os = ts(91),
      Es = ts(763),
      Ps = ts(904),
      Os = ts(4739),
      zs = ts(5790),
      hs = ts(1003),
      ps = ts(1025),
      xs = ts(5793),
      Ds = ts(5801),
      qs = ts(39076),
      fs = ts(39078),
      Hs = ts(39081);
    const Ts = 1048576,
      Ms = 1024 * Ts,
      ws = 400 * Ts,
      Xs = 147456,
      As = .5,
      Ss = 2048,
      us = 1.5 * Ms,
      ns = 768 * Ts;

    function vs(ss, Cs) {
      const {
        os: ts,
        deviceMemory: ks
      } = ss;
      if ("ios" === ts) switch ((0, Ps.e)(ss)) {
        case "ipad_m":
          return {
            footprintBytes: Vs(qs.e, Cs), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: ns, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: us, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: ns, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof ks && Number.isFinite(ks) && ks > 0 ? {
        footprintBytes: ks * Ms * As,
        basis: `memory-${ks}`,
        namesLimit: !0
      } : "android" === ts ? {
        footprintBytes: ns,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Vs(qs.n, Cs),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function ls(ss) {
      var Cs;
      return ws + (0, fs.j)(null !== (Cs = ss.jsFloor) && void 0 !== Cs ? Cs : null) - fs.h
    }

    function Vs(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws) + ss * Xs
    }

    function Gs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks(),
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.siteUsed;
      if ("android" !== ss.os || "mobileAndroid" === Cs) return !0;
      const {
        footprintBytes: ts,
        basis: ks
      } = vs(ss, ls(ss));
      return "android" === ks || ts > 2 * Ms
    }

    function as(ss, Cs) {
      const ts = Math.min(ss, Vs(qs.e, Cs));
      return Cs + Math.max(0, ts - Cs) / 2
    }

    function Fs(ss, Cs, ts) {
      var os, Es, Ps, zs, hs;
      let ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fs = ls(ss);
      let {
        footprintBytes: Hs,
        basis: Ts,
        namesLimit: Ms
      } = vs(ss, fs);
      ts && (Hs = as(Hs, fs), Ts += "+killed", Ms = !0), null !== Cs && Vs(Cs, fs) < Hs && (Hs = Vs(Cs, fs), Ts += "+learned", Ms = !0), Ts += (0, Ds.I)(null !== (os = ss.x32) && void 0 !== os ? os : null) + (0, xs.k)(null !== (Es = ss.lowRam) && void 0 !== Es ? Es : null) + (0, Os.e)(null !== (Ps = ss.jsFloor) && void 0 !== Ps ? Ps : null), "fix" === ss.x32 && Vs(Ss, fs) < Hs && (Hs = Vs(Ss, fs), Ms = !0), ps && (Hs = as(Hs, fs), Ts += "+refused", Ms = !0);
      const As = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws;
          const ts = Math.floor((ss - Cs) / Xs);
          return Math.min(qs.e, Math.max(qs.l, ts))
        }(Hs, fs),
        us = Ms && As < qs.e ? Math.min(As, qs.h) : As,
        ns = (0, qs.s)(us);
      return {
        footprintBytes: Hs,
        shedFootprintBytes: Ms ? Math.max(Hs, Vs(us, fs)) : null,
        chunkCap: us,
        maxHorizDistance: null !== (zs = null === ns || void 0 === ns ? void 0 : ns.horizontal) && void 0 !== zs ? zs : ks.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (hs = null === ns || void 0 === ns ? void 0 : ns.vertical) && void 0 !== hs ? hs : ks.f.maxChunkVertAddDistance,
        basis: Ts
      }
    }
    let Bs = null,
      bs = null,
      cs = null;

    function Ks() {
      var ss, Cs, ts;
      return Bs ??= {
        os: (0, os.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Ps.h)()
      }, {
        ...Bs,
        x32: null !== (ss = (0, Ds.E)()) && void 0 !== ss ? ss : void 0,
        lowRam: null !== (Cs = (0, xs.g)()) && void 0 !== Cs ? Cs : void 0,
        jsFloor: null !== (ts = (0, Os.b)()) && void 0 !== ts ? ts : void 0
      }
    }

    function Rs() {
      return Fs(Ks(), (0, zs.e)(), (0, hs.N)("wasm").length > 0, Ws())
    }

    function Ls() {
      return cs ??= (0, Hs.l)(Fs(Ks(), null, !1, Ws()).chunkCap), cs
    }
    const gs = "wasmMemoryRecord",
      Us = {
        halvedAt: null,
        reloadSpent: !1
      };

    function ys() {
      let ss = null;
      try {
        var Cs;
        ss = JSON.parse(null !== (Cs = (0, ps.h)((0, ps.n)(), gs)) && void 0 !== Cs ? Cs : "null")
      } catch {
        return Us
      }
      if ("object" !== typeof ss || null === ss) return Us;
      const {
        halvedAt: ts,
        reloadSpent: ks
      } = ss;
      return {
        halvedAt: "number" === typeof ts && Number.isFinite(ts) ? ts : null,
        reloadSpent: !0 === ks
      }
    }

    function Ws() {
      return null !== ys().halvedAt
    }

    function is(ss) {
      const Cs = (0, ps.n)(),
        ts = JSON.stringify(ss);
      try {
        null === Cs || void 0 === Cs || Cs.setItem(gs, ts)
      } catch {
        return !1
      }
      return (0, ps.h)(Cs, gs) === ts
    }

    function rs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const ts = ys();
      return null === ts.halvedAt ? is({
        halvedAt: ss,
        reloadSpent: Cs
      }) ? (cs = null, bs = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : ts.reloadSpent ? "spent" : is({
        ...ts,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Zs() {
      return bs ??= Rs(), bs
    }

    function Qs() {
      var ss;
      return (null !== (ss = bs) && void 0 !== ss ? ss : Rs()).basis
    }

    function Is(ss, Cs) {
      return ss.setChunkCap(Cs.chunkCap)
    }
  },
  39078: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs,
      h: () => Ps,
      j: () => ps,
      m: () => hs
    });
    var ks = ts(38809);
    const os = 216 * ks.h,
      Es = 92 * ks.d,
      Ps = 64 * ks.h,
      Os = 136 * ks.h,
      zs = 16 * ks.h;

    function hs() {
      var ss, Cs;
      return null !== (ss = null === (Cs = performance.memory) || void 0 === Cs ? void 0 : Cs.tV) && void 0 !== ss ? ss : null
    }

    function ps(ss) {
      return "floor" === ss ? Os : Ps
    }
    class xs {
      constructor(ss, Cs) {
        this.budgetBytes = ss, this.reads = Cs, this.estimate = null, this.shedAt = null
      }
      read(ss) {
        var Cs;
        const ts = this.reads.storedChunks(),
          ks = this.reads.gpuBytes(),
          Ps = Math.max(null !== (Cs = this.reads.jsHeapBytes()) && void 0 !== Cs ? Cs : 0, this.reads.jsHeapFloorBytes),
          Os = os + ss + Ps + ks + ts * Es;
        this.estimate = {
          wasmBytes: ss,
          jsHeapBytes: Ps,
          gpuBytes: ks,
          storedChunks: ts,
          totalBytes: Os
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ss,
          budgetBytes: Cs,
          shedAt: ts
        } = this;
        return !(null === ss || null === Cs || ss.totalBytes < Cs || null !== ts && ss.totalBytes < ts + zs) && (this.shedAt = ss.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ss,
          budgetBytes: Cs
        } = this;
        return null === ss ? null : `estimate ${(0,ks.l)(ss.totalBytes)} MiB of budget ${null===Cs?"none":(0,ks.l)(Cs)}: wasm ${(0,ks.l)(ss.wasmBytes)} js ${(0,ks.l)(ss.jsHeapBytes)} gpu ${(0,ks.l)(ss.gpuBytes)} chunks ${ss.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ss,
          budgetBytes: Cs
        } = this;
        return {
          ...null === ss ? {} : {
            footprintMiB: Number((0, ks.l)(ss.totalBytes)),
            footprintJsMiB: Number((0, ks.l)(ss.jsHeapBytes)),
            gpuMiB: Number((0, ks.l)(ss.gpuBytes)),
            storedChunks: ss.storedChunks
          },
          footprintBudgetMiB: null === Cs ? -1 : Number((0, ks.l)(Cs))
        }
      }
    }
  },
  39081: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Vs,
      h: () => Ss,
      i: () => xs,
      j: () => us,
      l: () => ws,
      o: () => vs,
      t: () => ls,
      w: () => Ds
    });
    var ks = ts(38809),
      os = ts(39076);
    const Es = 64 * ks.d,
      Ps = 40 * ks.h,
      Os = 36 * ks.h,
      zs = 20 * ks.h,
      hs = 2 * ks.h,
      ps = 5 * ks.h;

    function xs(ss) {
      return "footprint" !== ss && "gcPressure" !== ss
    }

    function Ds(ss) {
      return xs(ss) ? "wasm memory was refused" : "gcPressure" === ss ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const qs = 2 * ks.h,
      fs = 4 * ks.h,
      Hs = 35 * ks.h + qs + fs,
      Ts = 6.5 * ks.h,
      Ms = 132.5 * ks.d;

    function ws(ss) {
      const Cs = Ts + (0, os.q)(ss) + ss * Ms;
      return Math.ceil((2 * Hs + Cs) / Es) * Es
    }
    ws(os.e), ks.h, ks.h, ks.h;
    const Xs = {
        targetBytes: Ps,
        leastBytes: zs
      },
      As = {
        targetBytes: Os,
        leastBytes: zs
      };

    function Ss(ss) {
      return {
        targetBytes: ss,
        leastBytes: 0
      }
    }

    function us(ss) {
      return ss >= os.e ? Xs : As
    }
    const ns = 2 * Es;

    function vs(ss, Cs, ts) {
      return ss + Cs + ns > ts
    }
    const ls = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ss => {
        requestIdleCallback(ss)
      } : null
    };
    class Vs {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ls;
        this.memory = ss, this.readPeakStoredChunks = Cs, this.onError = ts, this.clock = ks, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ss, Cs, ts) {
        this.shedding = {
          shed: ss,
          Rx: Cs,
          readDistanceInUse: ts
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
      ceilingMayRefuse(ss, Cs) {
        var ts;
        return vs(this.memory.memoryBytes(), ss, null !== (ts = this.ceilingBytes) && void 0 !== ts ? ts : Cs)
      }
      reserveAtJoin(ss) {
        let {
          targetBytes: Cs,
          leastBytes: ts
        } = ss;
        const ks = this.memory.memoryBytes(),
          os = ks + ts,
          Es = Math.max(Cs + (this.ballastOn() ? ps : 0), os),
          Ps = this.call((() => this.memory.reserveUpFront(Es) ? "target" : Es > os && this.memory.reserveUpFront(os) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Ps) {
          const ss = "least" === Ps ? `took ${os} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Es} bytes was refused at ${ks} bytes; ${ss}`)
        }
        return this.joinReserveTaken = Ps, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Ps && this.shedFor("joinReserve"), "none" !== Ps
      }
      afterFrame() {
        if (this.stopped) return;
        const ss = this.clock.now(),
          Cs = null !== this.stepsHeldUntil && ss >= this.stepsHeldUntil;
        if (Cs && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ss >= this.ballastCheckAt && (this.takeBallast(ss), this.stopped)) return;
        const ts = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          ks = Cs && "now" === ts ? "none" : ts,
          {
            requestIdle: os
          } = this.clock;
        "now" === ks || null !== this.pendingSince && ss - this.pendingSince >= 500 ? this.step() : "idle" === ks && null === this.pendingSince && (null === os ? this.step() : (this.pendingSince = ss, os((() => {
          null !== this.pendingSince && this.step()
        })))), ss - this.statsAt >= 1e3 && (this.statsAt = ss, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ss))
      }
      refreshStats() {
        this.call((() => {
          var ss, Cs;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Cs = this.shedding.readDistanceInUse()) && void 0 !== Cs ? Cs : this.distanceInUse);
          null === (ss = this.footprint) || void 0 === ss || ss.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ss, Cs) {
        this.noteWorker(`Mesh${ss}`, Cs)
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
      noteWorker(ss, Cs) {
        const ts = this.workers.get(ss);
        null !== ts && void 0 !== ts && ts.gone && (this.replacedRefusals.reserves += ts.stats.reservesRefused, this.replacedRefusals.allocations += ts.stats.allocationsRefused), this.workers.set(ss, {
          stats: Cs,
          gone: !1
        })
      }
      workerGone(ss) {
        const Cs = this.workers.get(ss);
        Cs && (Cs.gone = !0)
      }
      details() {
        var ss, Cs;
        const ts = this.memory.memoryBytes(),
          os = {
            wasmMemoryNow: `${(0,ks.l)(ts)} MiB`,
            wasmMemoryMiB: String(Math.floor(ts / ks.h))
          };
        null !== this.joinReserveTaken && (os.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (os.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Es = this.main;
        if (Es) {
          os.wasmMemoryMain = Gs(Es);
          const ss = Math.max(0, Es.peakLiveBytes - this.ballastPeakBytes),
            Cs = 0 === this.peakStoredChunks ? "-" : (ss / this.peakStoredChunks / ks.d).toFixed(1);
          os.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Cs} KiB`
        }
        for (const [ks, {
            stats: Os,
            gone: zs
          }] of this.workers) os[`wasmMemory${ks}`] = Gs(Os) + (zs ? " (gone)" : "");
        const Ps = null !== (ss = null === (Cs = this.footprint) || void 0 === Cs ? void 0 : Cs.describe()) && void 0 !== ss ? ss : null;
        return null !== Ps && (os.wasmMemoryFootprint = Ps), os
      }
      pageKillSnapshot() {
        var ss, Cs, ts, os, Es;
        let Ps = (null !== (ss = null === (Cs = this.main) || void 0 === Cs ? void 0 : Cs.reservesRefused) && void 0 !== ss ? ss : 0) + this.replacedRefusals.reserves,
          Os = (null !== (ts = null === (os = this.main) || void 0 === os ? void 0 : os.allocationsRefused) && void 0 !== ts ? ts : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: ks
          }
          of this.workers.values()) Ps += ks.reservesRefused, Os += ks.allocationsRefused;
        return {
          wasmMainMiB: Number((0, ks.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, ks.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Ps,
          refusedAllocations: Os,
          sheds: this.sheds,
          ...null === (Es = this.footprint) || void 0 === Es ? void 0 : Es.snapshot()
        }
      }
      workersMemoryBytes() {
        let ss = 0;
        for (const {
            stats: Cs,
            gone: ts
          }
          of this.workers.values()) ss += ts ? 0 : Cs.memoryBytes;
        return ss
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ss) {
        const Cs = this.gcPressure;
        if (null === Cs) return;
        if (null !== Cs.nextAt || "undefined" !== typeof document && document.hidden || (Cs.nextAt = ss + 6e4), null === Cs.nextAt || ss < Cs.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const ts = Cs.highEpisode();
        null !== ts && ts !== Cs.shedEpisode && (Cs.shedEpisode = ts, Cs.nextAt = ss + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(hs)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ss) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ss + 1e3;
        const Cs = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Cs)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ss) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ss}: frames grow on demand from here`)
      }
      shedFor(ss) {
        const {
          shedding: Cs
        } = this;
        if (null === Cs) return;
        this.pendingSince = null;
        const ts = this.call((() => Cs.shed(ss)), null);
        if (this.stopped) return;
        if (null === ts) return void(xs(ss) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = ts, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const ks = "gcPressure" === ss ? ++this.gcSheds : this.sheds - this.gcSheds;
        Cs.Rx(ss, ks, this.details())
      }
      call(ss, Cs) {
        if (this.stopped) return Cs;
        try {
          return ss()
        } catch (ts) {
          return this.stop(), this.onError(ts), Cs
        }
      }
    }

    function Gs(ss) {
      const Cs = (ss, Cs) => `${ss}/${(0,ks.l)(Cs)}`;
      return `memory ${(0,ks.l)(ss.memoryBytes)} live ${(0,ks.l)(ss.liveBytes)} peak ${(0,ks.l)(ss.peakLiveBytes)} unused ${(0,ks.l)(ss.unusedBytes)} ceiling ${(0,ks.l)(ss.ceilingBytes)} MiB; grows upFront ${Cs(ss.grows.upFront,ss.grownBytes.upFront)} ahead ${Cs(ss.grows.ahead,ss.grownBytes.ahead)} inFrame ${Cs(ss.grows.onDemandInFrame,ss.grownBytes.onDemandInFrame)} other ${Cs(ss.grows.onDemand,ss.grownBytes.onDemand)}; refused reserves ${ss.reservesRefused} allocations ${ss.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);