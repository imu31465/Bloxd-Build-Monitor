export const id = 147;
export const ids = [147];
export const modules = {
  8486: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      f: () => Vb,
      i: () => Hb
    });
    var Yb = Qb(1231);
    class Vb extends Error {
      constructor(bb) {
        super("The game server didn't answer in time"), this.leg = bb, this.name = "SeatRequestTimedOut"
      }
    }
    const Hb = new class {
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
        for (const bb of this.waiting) bb()
      }
      remove() {
        this.count--
      }
      whenSlow(bb) {
        return this.count > 0 || bb.aborted ? Promise.resolve(!bb.aborted) : new Promise((Lb => {
          const Qb = () => {
            this.waiting.delete(Qb), Lb(!bb.aborted)
          };
          this.waiting.add(Qb), bb.addEventListener("abort", Qb, {
            once: !0
          })
        }))
      }
    };
    class Sb {
      constructor(bb) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Yb.d(45e3, bb), this.slow = new Yb.d(8e3, (() => {
          this.countedSlow = !0, Hb.add()
        }))
      }
      restart() {
        Hb.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Hb.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Hb.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Hb.remove())
      }
    }
  },
  39103: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      i: () => Vb,
      l: () => Hb,
      p: () => Sb
    });
    const Yb = 1024,
      Vb = 1024 * Yb;

    function Hb(bb) {
      return 2 ** Math.floor(Math.log2(Math.max(1, bb / Vb)))
    }

    function Sb(bb) {
      return (bb / Vb).toFixed(1)
    }
  },
  39385: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => fb,
      h: () => rb,
      i: () => Sb,
      j: () => mb,
      k: () => Ab,
      n: () => wb
    });
    var Yb = Qb(901);
    const Vb = 32 * Qb(39103).i,
      Hb = 6144,
      Sb = 4608,
      rb = 512,
      fb = function() {
        const bb = wb(Yb.f.maxChunkHorizAddDistance + 1, Yb.f.maxChunkVertAddDistance + 1);
        let Lb = bb;
        for (; Fb(Lb) < bb;) Lb++;
        return Lb
      }();

    function mb(bb) {
      return Math.floor(Vb * bb / Hb)
    }

    function Ab(bb) {
      const Lb = Fb(bb);
      let Qb = Yb.f.maxChunkHorizAddDistance,
        Vb = Yb.f.maxChunkVertAddDistance;
      if (wb(Qb + 1, Vb + 1) <= Lb) return null;
      for (; wb(Qb + 1, Vb + 1) > Lb && (Qb > 0 || Vb > 0);) Qb > Vb ? Qb-- : Vb--;
      return {
        horizontal: Qb,
        vertical: Vb
      }
    }

    function Fb(bb) {
      return bb - Math.floor(bb / 6)
    }

    function wb(bb, Lb) {
      const Qb = Math.max(bb, Lb);
      let Yb = 0;
      for (let Vb = -Qb; Vb <= Qb; Vb++)
        for (let Hb = -Qb; Hb <= Qb; Hb++)
          for (let Sb = -Qb; Sb <= Qb; Sb++) Xb(bb, Lb, Vb, Hb, Sb) && Yb++;
      return Yb
    }

    function Xb(bb, Lb, Qb, Yb, Vb) {
      const Hb = Qb * Qb + Vb * Vb;
      return bb === Lb ? Hb + Yb * Yb <= bb * bb : bb > Lb ? Math.abs(Yb) <= Lb && Hb + Yb * Yb <= bb * bb : Hb <= bb * bb && Hb + Yb * Yb <= Lb * Lb
    }
  },
  39379: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => eb,
      g: () => Wb,
      i: () => yb,
      m: () => cb,
      p: () => Ob,
      q: () => ub,
      s: () => Cb
    });
    var Yb = Qb(901),
      Vb = Qb(111),
      Hb = Qb(810),
      Sb = Qb(981),
      rb = Qb(5061),
      fb = Qb(5918),
      mb = Qb(1057),
      Ab = Qb(1085),
      Fb = Qb(5923),
      wb = Qb(5934),
      Xb = Qb(39385),
      Gb = Qb(39391),
      Tb = Qb(39393);
    const kb = 1048576,
      ib = 1024 * kb,
      ab = 400 * kb,
      lb = 147456,
      Nb = .5,
      sb = 2048,
      xb = 1.5 * ib,
      zb = 768 * kb;

    function Pb(bb, Lb) {
      const {
        os: Qb,
        deviceMemory: Yb
      } = bb;
      if ("ios" === Qb) switch ((0, Sb.f)(bb)) {
        case "ipad_m":
          return {
            footprintBytes: Jb(Xb.c, Lb), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: zb, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: xb, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: zb, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Yb && Number.isFinite(Yb) && Yb > 0 ? {
        footprintBytes: Yb * ib * Nb,
        basis: `memory-${Yb}`,
        namesLimit: !0
      } : "android" === Qb ? {
        footprintBytes: zb,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Jb(Xb.i, Lb),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function gb(bb) {
      var Lb;
      return ab + (0, Gb.k)(null !== (Lb = bb.jsFloor) && void 0 !== Lb ? Lb : null) - Gb.g
    }

    function Jb(bb) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ab) + bb * lb
    }

    function eb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ib(),
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb.siteUsed;
      if ("android" !== bb.os || "mobileAndroid" === Lb) return !0;
      const {
        footprintBytes: Qb,
        basis: Yb
      } = Pb(bb, gb(bb));
      return "android" === Yb || Qb > 2 * ib
    }

    function Kb(bb, Lb) {
      const Qb = Math.min(bb, Jb(Xb.c, Lb));
      return Lb + Math.max(0, Qb - Lb) / 2
    }

    function pb(bb, Lb, Qb) {
      var Vb, Hb, Sb, fb, mb;
      let Ab = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Gb = gb(bb);
      let {
        footprintBytes: Tb,
        basis: kb,
        namesLimit: ib
      } = Pb(bb, Gb);
      Qb && (Tb = Kb(Tb, Gb), kb += "+killed", ib = !0), null !== Lb && Jb(Lb, Gb) < Tb && (Tb = Jb(Lb, Gb), kb += "+learned", ib = !0), kb += (0, wb.x)(null !== (Vb = bb.x32) && void 0 !== Vb ? Vb : null) + (0, Fb.g)(null !== (Hb = bb.lowRam) && void 0 !== Hb ? Hb : null) + (0, rb.f)(null !== (Sb = bb.jsFloor) && void 0 !== Sb ? Sb : null), "fix" === bb.x32 && Jb(sb, Gb) < Tb && (Tb = Jb(sb, Gb), ib = !0), Ab && (Tb = Kb(Tb, Gb), kb += "+refused", ib = !0);
      const Nb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ab;
          const Qb = Math.floor((bb - Lb) / lb);
          return Math.min(Xb.c, Math.max(Xb.h, Qb))
        }(Tb, Gb),
        xb = ib && Nb < Xb.c ? Math.min(Nb, Xb.e) : Nb,
        zb = (0, Xb.k)(xb);
      return {
        footprintBytes: Tb,
        shedFootprintBytes: ib ? Math.max(Tb, Jb(xb, Gb)) : null,
        chunkCap: xb,
        maxHorizDistance: null !== (fb = null === zb || void 0 === zb ? void 0 : zb.horizontal) && void 0 !== fb ? fb : Yb.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (mb = null === zb || void 0 === zb ? void 0 : zb.vertical) && void 0 !== mb ? mb : Yb.f.maxChunkVertAddDistance,
        basis: kb
      }
    }
    let Mb = null,
      ob = null,
      jb = null;

    function Ib() {
      var bb, Lb, Qb;
      return Mb ??= {
        os: (0, Vb.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Sb.i)()
      }, {
        ...Mb,
        x32: null !== (bb = (0, wb.t)()) && void 0 !== bb ? bb : void 0,
        lowRam: null !== (Lb = (0, Fb.f)()) && void 0 !== Lb ? Lb : void 0,
        jsFloor: null !== (Qb = (0, rb.c)()) && void 0 !== Qb ? Qb : void 0
      }
    }

    function Eb() {
      return pb(Ib(), (0, fb.e)(), (0, mb.K)("wasm").length > 0, Cb())
    }

    function Ob() {
      return jb ??= (0, Tb.q)(pb(Ib(), null, !1, Cb()).chunkCap), jb
    }
    const Bb = "wasmMemoryRecord",
      hb = {
        halvedAt: null,
        reloadSpent: !1
      };

    function tb() {
      let bb = null;
      try {
        var Lb;
        bb = JSON.parse(null !== (Lb = (0, Ab.m)((0, Ab.v)(), Bb)) && void 0 !== Lb ? Lb : "null")
      } catch {
        return hb
      }
      if ("object" !== typeof bb || null === bb) return hb;
      const {
        halvedAt: Qb,
        reloadSpent: Yb
      } = bb;
      return {
        halvedAt: "number" === typeof Qb && Number.isFinite(Qb) ? Qb : null,
        reloadSpent: !0 === Yb
      }
    }

    function Cb() {
      return null !== tb().halvedAt
    }

    function qb(bb) {
      const Lb = (0, Ab.v)(),
        Qb = JSON.stringify(bb);
      try {
        null === Lb || void 0 === Lb || Lb.setItem(Bb, Qb)
      } catch {
        return !1
      }
      return (0, Ab.m)(Lb, Bb) === Qb
    }

    function ub() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qb = tb();
      return null === Qb.halvedAt ? qb({
        halvedAt: bb,
        reloadSpent: Lb
      }) ? (jb = null, ob = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Qb.reloadSpent ? "spent" : qb({
        ...Qb,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function cb() {
      return ob ??= Eb(), ob
    }

    function yb() {
      var bb;
      return (null !== (bb = ob) && void 0 !== bb ? bb : Eb()).basis
    }

    function Wb(bb, Lb) {
      return bb.setChunkCap(Lb.chunkCap)
    }
  },
  39391: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb,
      g: () => Sb,
      k: () => Ab,
      l: () => mb
    });
    var Yb = Qb(39103);
    const Vb = 216 * Yb.i,
      Hb = 92 * Yb.e,
      Sb = 64 * Yb.i,
      rb = 136 * Yb.i,
      fb = 16 * Yb.i;

    function mb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = performance.memory) || void 0 === Lb ? void 0 : Lb.QJ) && void 0 !== bb ? bb : null
    }

    function Ab(bb) {
      return "floor" === bb ? rb : Sb
    }
    class Fb {
      constructor(bb, Lb) {
        this.budgetBytes = bb, this.reads = Lb, this.estimate = null, this.shedAt = null
      }
      read(bb) {
        var Lb;
        const Qb = this.reads.storedChunks(),
          Yb = this.reads.gpuBytes(),
          Sb = Math.max(null !== (Lb = this.reads.jsHeapBytes()) && void 0 !== Lb ? Lb : 0, this.reads.jsHeapFloorBytes),
          rb = Vb + bb + Sb + Yb + Qb * Hb;
        this.estimate = {
          wasmBytes: bb,
          jsHeapBytes: Sb,
          gpuBytes: Yb,
          storedChunks: Qb,
          totalBytes: rb
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: bb,
          budgetBytes: Lb,
          shedAt: Qb
        } = this;
        return !(null === bb || null === Lb || bb.totalBytes < Lb || null !== Qb && bb.totalBytes < Qb + fb) && (this.shedAt = bb.totalBytes, !0)
      }
      describe() {
        const {
          estimate: bb,
          budgetBytes: Lb
        } = this;
        return null === bb ? null : `estimate ${(0,Yb.p)(bb.totalBytes)} MiB of budget ${null===Lb?"none":(0,Yb.p)(Lb)}: wasm ${(0,Yb.p)(bb.wasmBytes)} js ${(0,Yb.p)(bb.jsHeapBytes)} gpu ${(0,Yb.p)(bb.gpuBytes)} chunks ${bb.storedChunks}`
      }
      snapshot() {
        const {
          estimate: bb,
          budgetBytes: Lb
        } = this;
        return {
          ...null === bb ? {} : {
            footprintMiB: Number((0, Yb.p)(bb.totalBytes)),
            footprintJsMiB: Number((0, Yb.p)(bb.jsHeapBytes)),
            gpuMiB: Number((0, Yb.p)(bb.gpuBytes)),
            storedChunks: bb.storedChunks
          },
          footprintBudgetMiB: null === Lb ? -1 : Number((0, Yb.p)(Lb))
        }
      }
    }
  },
  39393: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Jb,
      j: () => sb,
      n: () => Fb,
      o: () => xb,
      q: () => ab,
      r: () => Pb,
      v: () => gb,
      y: () => wb
    });
    var Yb = Qb(39103),
      Vb = Qb(39385);
    const Hb = 64 * Yb.e,
      Sb = 40 * Yb.i,
      rb = 36 * Yb.i,
      fb = 20 * Yb.i,
      mb = 2 * Yb.i,
      Ab = 5 * Yb.i;

    function Fb(bb) {
      return "footprint" !== bb && "gcPressure" !== bb
    }

    function wb(bb) {
      return Fb(bb) ? "wasm memory was refused" : "gcPressure" === bb ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Xb = 2 * Yb.i,
      Gb = 4 * Yb.i,
      Tb = 35 * Yb.i + Xb + Gb,
      kb = 6.5 * Yb.i,
      ib = 132.5 * Yb.e;

    function ab(bb) {
      const Lb = kb + (0, Vb.j)(bb) + bb * ib;
      return Math.ceil((2 * Tb + Lb) / Hb) * Hb
    }
    ab(Vb.c), Yb.i, Yb.i, Yb.i;
    const lb = {
        targetBytes: Sb,
        leastBytes: fb
      },
      Nb = {
        targetBytes: rb,
        leastBytes: fb
      };

    function sb(bb) {
      return {
        targetBytes: bb,
        leastBytes: 0
      }
    }

    function xb(bb) {
      return bb >= Vb.c ? lb : Nb
    }
    const zb = 2 * Hb;

    function Pb(bb, Lb, Qb) {
      return bb + Lb + zb > Qb
    }
    const gb = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? bb => {
        requestIdleCallback(bb)
      } : null
    };
    class Jb {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gb;
        this.memory = bb, this.readPeakStoredChunks = Lb, this.onError = Qb, this.clock = Yb, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(bb, Lb, Qb) {
        this.shedding = {
          shed: bb,
          FF: Lb,
          readDistanceInUse: Qb
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(bb) {
        this.footprint = bb
      }
      setGcPressure(bb) {
        this.gcPressure = {
          highEpisode: bb,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(bb) {
        this.ceilingBytes = bb, this.call((() => {
          this.memory.setCeiling(bb)
        }), void 0)
      }
      ceilingMayRefuse(bb, Lb) {
        var Qb;
        return Pb(this.memory.memoryBytes(), bb, null !== (Qb = this.ceilingBytes) && void 0 !== Qb ? Qb : Lb)
      }
      reserveAtJoin(bb) {
        let {
          targetBytes: Lb,
          leastBytes: Qb
        } = bb;
        const Yb = this.memory.memoryBytes(),
          Vb = Yb + Qb,
          Hb = Math.max(Lb + (this.ballastOn() ? Ab : 0), Vb),
          Sb = this.call((() => this.memory.reserveUpFront(Hb) ? "target" : Hb > Vb && this.memory.reserveUpFront(Vb) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Sb) {
          const bb = "least" === Sb ? `took ${Vb} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Hb} bytes was refused at ${Yb} bytes; ${bb}`)
        }
        return this.joinReserveTaken = Sb, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Sb && this.shedFor("joinReserve"), "none" !== Sb
      }
      afterFrame() {
        if (this.stopped) return;
        const bb = this.clock.now(),
          Lb = null !== this.stepsHeldUntil && bb >= this.stepsHeldUntil;
        if (Lb && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && bb >= this.ballastCheckAt && (this.takeBallast(bb), this.stopped)) return;
        const Qb = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Yb = Lb && "now" === Qb ? "none" : Qb,
          {
            requestIdle: Vb
          } = this.clock;
        "now" === Yb || null !== this.pendingSince && bb - this.pendingSince >= 500 ? this.step() : "idle" === Yb && null === this.pendingSince && (null === Vb ? this.step() : (this.pendingSince = bb, Vb((() => {
          null !== this.pendingSince && this.step()
        })))), bb - this.statsAt >= 1e3 && (this.statsAt = bb, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(bb))
      }
      refreshStats() {
        this.call((() => {
          var bb, Lb;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Lb = this.shedding.readDistanceInUse()) && void 0 !== Lb ? Lb : this.distanceInUse);
          null === (bb = this.footprint) || void 0 === bb || bb.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(bb, Lb) {
        this.noteWorker(`Mesh${bb}`, Lb)
      }
      meshWorkerGone(bb) {
        this.workerGone(`Mesh${bb}`)
      }
      noteWorldgen(bb) {
        this.noteWorker("Worldgen", bb)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(bb, Lb) {
        const Qb = this.workers.get(bb);
        null !== Qb && void 0 !== Qb && Qb.gone && (this.replacedRefusals.reserves += Qb.stats.reservesRefused, this.replacedRefusals.allocations += Qb.stats.allocationsRefused), this.workers.set(bb, {
          stats: Lb,
          gone: !1
        })
      }
      workerGone(bb) {
        const Lb = this.workers.get(bb);
        Lb && (Lb.gone = !0)
      }
      details() {
        var bb, Lb;
        const Qb = this.memory.memoryBytes(),
          Vb = {
            wasmMemoryNow: `${(0,Yb.p)(Qb)} MiB`,
            wasmMemoryMiB: String(Math.floor(Qb / Yb.i))
          };
        null !== this.joinReserveTaken && (Vb.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Vb.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Hb = this.main;
        if (Hb) {
          Vb.wasmMemoryMain = eb(Hb);
          const bb = Math.max(0, Hb.peakLiveBytes - this.ballastPeakBytes),
            Lb = 0 === this.peakStoredChunks ? "-" : (bb / this.peakStoredChunks / Yb.e).toFixed(1);
          Vb.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Lb} KiB`
        }
        for (const [Yb, {
            stats: rb,
            gone: fb
          }] of this.workers) Vb[`wasmMemory${Yb}`] = eb(rb) + (fb ? " (gone)" : "");
        const Sb = null !== (bb = null === (Lb = this.footprint) || void 0 === Lb ? void 0 : Lb.describe()) && void 0 !== bb ? bb : null;
        return null !== Sb && (Vb.wasmMemoryFootprint = Sb), Vb
      }
      pageKillSnapshot() {
        var bb, Lb, Qb, Vb, Hb;
        let Sb = (null !== (bb = null === (Lb = this.main) || void 0 === Lb ? void 0 : Lb.reservesRefused) && void 0 !== bb ? bb : 0) + this.replacedRefusals.reserves,
          rb = (null !== (Qb = null === (Vb = this.main) || void 0 === Vb ? void 0 : Vb.allocationsRefused) && void 0 !== Qb ? Qb : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Yb
          }
          of this.workers.values()) Sb += Yb.reservesRefused, rb += Yb.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Yb.p)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Yb.p)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Sb,
          refusedAllocations: rb,
          sheds: this.sheds,
          ...null === (Hb = this.footprint) || void 0 === Hb ? void 0 : Hb.snapshot()
        }
      }
      workersMemoryBytes() {
        let bb = 0;
        for (const {
            stats: Lb,
            gone: Qb
          }
          of this.workers.values()) bb += Qb ? 0 : Lb.memoryBytes;
        return bb
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(bb) {
        const Lb = this.gcPressure;
        if (null === Lb) return;
        if (null !== Lb.nextAt || "undefined" !== typeof document && document.hidden || (Lb.nextAt = bb + 6e4), null === Lb.nextAt || bb < Lb.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Qb = Lb.highEpisode();
        null !== Qb && Qb !== Lb.shedEpisode && (Lb.shedEpisode = Qb, Lb.nextAt = bb + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(mb)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(bb) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = bb + 1e3;
        const Lb = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Lb)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(bb) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${bb}: frames grow on demand from here`)
      }
      shedFor(bb) {
        const {
          shedding: Lb
        } = this;
        if (null === Lb) return;
        this.pendingSince = null;
        const Qb = this.call((() => Lb.shed(bb)), null);
        if (this.stopped) return;
        if (null === Qb) return void(Fb(bb) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Qb, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Yb = "gcPressure" === bb ? ++this.gcSheds : this.sheds - this.gcSheds;
        Lb.FF(bb, Yb, this.details())
      }
      call(bb, Lb) {
        if (this.stopped) return Lb;
        try {
          return bb()
        } catch (Qb) {
          return this.stop(), this.onError(Qb), Lb
        }
      }
    }

    function eb(bb) {
      const Lb = (bb, Lb) => `${bb}/${(0,Yb.p)(Lb)}`;
      return `memory ${(0,Yb.p)(bb.memoryBytes)} live ${(0,Yb.p)(bb.liveBytes)} peak ${(0,Yb.p)(bb.peakLiveBytes)} unused ${(0,Yb.p)(bb.unusedBytes)} ceiling ${(0,Yb.p)(bb.ceilingBytes)} MiB; grows upFront ${Lb(bb.grows.upFront,bb.grownBytes.upFront)} ahead ${Lb(bb.grows.ahead,bb.grownBytes.ahead)} inFrame ${Lb(bb.grows.onDemandInFrame,bb.grownBytes.onDemandInFrame)} other ${Lb(bb.grows.onDemand,bb.grownBytes.onDemand)}; refused reserves ${bb.reservesRefused} allocations ${bb.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);