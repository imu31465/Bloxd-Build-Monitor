export const id = 155;
export const ids = [155];
export const modules = {
  8601: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      d: () => ef,
      e: () => Lf
    });
    var bf = If(1128);
    class ef extends Error {
      constructor(ff) {
        super("The game server didn't answer in time"), this.leg = ff, this.name = "SeatRequestTimedOut"
      }
    }
    const Lf = new class {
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
        for (const ff of this.waiting) ff()
      }
      remove() {
        this.count--
      }
      whenSlow(ff) {
        return this.count > 0 || ff.aborted ? Promise.resolve(!ff.aborted) : new Promise((tf => {
          const If = () => {
            this.waiting.delete(If), tf(!ff.aborted)
          };
          this.waiting.add(If), ff.addEventListener("abort", If, {
            once: !0
          })
        }))
      }
    };
    class nf {
      constructor(ff) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new bf.d(45e3, ff), this.slow = new bf.d(8e3, (() => {
          this.countedSlow = !0, Lf.add()
        }))
      }
      restart() {
        Lf.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Lf.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Lf.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Lf.remove())
      }
    }
  },
  39541: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      f: () => ef,
      g: () => Lf
    });
    const bf = 1024,
      ef = 1024 * bf;

    function Lf(ff) {
      return (ff / ef).toFixed(1)
    }
  },
  39812: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      c: () => af,
      e: () => Ef,
      i: () => nf,
      l: () => df,
      m: () => sf
    });
    var bf = If(876);
    const ef = 32 * If(39541).f,
      Lf = 6144,
      nf = 4608,
      Ef = 512,
      af = function() {
        const ff = zf(bf.d.maxChunkHorizAddDistance + 1, bf.d.maxChunkVertAddDistance + 1);
        let tf = ff;
        for (; Df(tf) < ff;) tf++;
        return tf
      }();

    function df(ff) {
      return Math.floor(ef * ff / Lf)
    }

    function sf(ff) {
      const tf = Df(ff);
      let If = bf.d.maxChunkHorizAddDistance,
        ef = bf.d.maxChunkVertAddDistance;
      if (zf(If + 1, ef + 1) <= tf) return null;
      for (; zf(If + 1, ef + 1) > tf && (If > 0 || ef > 0);) If > ef ? If-- : ef--;
      return {
        horizontal: If,
        vertical: ef
      }
    }

    function Df(ff) {
      return ff - Math.floor(ff / 6)
    }

    function zf(ff, tf) {
      const If = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && tf >= 2 && ff >= 2.5,
        bf = Math.max(ff, tf);
      let ef = 0;
      for (let Lf = -bf; Lf <= bf; Lf++)
        for (let nf = -bf; nf <= bf; nf++)
          for (let Ef = -bf; Ef <= bf; Ef++) uf(ff, tf, Lf, If && 1 === Math.abs(nf) ? 0 : nf, Ef) && ef++;
      return ef
    }

    function uf(ff, tf, If, bf, ef) {
      const Lf = If * If + ef * ef;
      return ff === tf ? Lf + bf * bf <= ff * ff : ff > tf ? Math.abs(bf) <= tf && Lf + bf * bf <= ff * ff : Lf <= ff * ff && Lf + bf * bf <= tf * tf
    }
  },
  39803: (ff, tf, If) => {
    If.d(tf, {
      c: () => Af,
      f: () => gf,
      h: () => qf,
      k: () => Wf,
      o: () => hf,
      s: () => Mf,
      w: () => Zf
    });
    var bf = If(876),
      ef = If(99),
      Lf = If(799),
      nf = If(963),
      Ef = If(5312),
      af = If(6152),
      df = If(1194),
      sf = If(1510),
      Df = If(6154),
      zf = If(2850),
      uf = If(6172),
      Xf = If(39812),
      of = If(39820),
      Cf = If(39826);
    const wf = 1048576,
      Uf = 1024 * wf,
      Jf = 400 * wf,
      rf = 147456,
      Tf = .5,
      Of = 2048,
      kf = 1.5 * Uf,
      Kf = 768 * wf,
      lf = 560 * wf;

    function Bf(ff, tf) {
      const {
        os: If,
        deviceMemory: bf
      } = ff;
      if (ff.oldIosLowMem) return {
        footprintBytes: lf,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === If) switch ((0, nf.g)(ff)) {
        case "ipad_m":
          return {
            footprintBytes: Yf(Xf.b, tf), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Kf, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: kf, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Kf, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof bf && Number.isFinite(bf) && bf > 0 ? {
        footprintBytes: bf * Uf * Tf,
        basis: `memory-${bf}`,
        namesLimit: !0
      } : "android" === If ? {
        footprintBytes: Kf,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Yf(Xf.i, tf),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Qf(ff) {
      var tf;
      return Jf + (0, of.g)(null !== (tf = ff.jsFloor) && void 0 !== tf ? tf : null) - of.f
    }

    function Yf(ff) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf) + ff * rf
    }

    function Af() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yf(),
        tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.siteUsed;
      if ("android" !== ff.os || "mobileAndroid" === tf) return !0;
      const {
        footprintBytes: If,
        basis: bf
      } = Bf(ff, Qf(ff));
      return "android" === bf || If > 2 * Uf
    }

    function Sf(ff, tf) {
      const If = Math.min(ff, Yf(Xf.b, tf));
      return tf + Math.max(0, If - tf) / 2
    }

    function Vf(ff, tf, If) {
      var ef, Lf, nf, af, df;
      let sf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const zf = Qf(ff);
      let {
        footprintBytes: of,
        basis: Cf,
        namesLimit: wf
      } = Bf(ff, zf);
      If && (of = Sf(of, zf), Cf += "+killed", wf = !0), null !== tf && Yf(tf, zf) < of && (of = Yf(tf, zf), Cf += "+learned", wf = !0), Cf += (0, uf.A)(null !== (ef = ff.x32) && void 0 !== ef ? ef : null) + (0, Df.j)(null !== (Lf = ff.lowRam) && void 0 !== Lf ? Lf : null) + (0, Ef.h)(null !== (nf = ff.jsFloor) && void 0 !== nf ? nf : null), "fix" === ff.x32 && Yf(Of, zf) < of && (of = Yf(Of, zf), wf = !0), sf && (of = Sf(of, zf), Cf += "+refused", wf = !0);
      const Uf = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf;
          const If = Math.floor((ff - tf) / rf);
          return Math.min(Xf.b, Math.max(Xf.e, If))
        }(of, zf),
        Tf = wf && Uf < Xf.b ? Math.min(Uf, Xf.c) : Uf,
        kf = (0, Xf.m)(Tf);
      return {
        footprintBytes: of,
        shedFootprintBytes: wf ? Math.max(of, Yf(Tf, zf)) : null,
        chunkCap: Tf,
        maxHorizDistance: null !== (af = null === kf || void 0 === kf ? void 0 : kf.horizontal) && void 0 !== af ? af : bf.d.maxChunkHorizAddDistance,
        maxVertDistance: null !== (df = null === kf || void 0 === kf ? void 0 : kf.vertical) && void 0 !== df ? df : bf.d.maxChunkVertAddDistance,
        basis: Cf
      }
    }
    let jf = null,
      Rf = null,
      Pf = null;

    function yf() {
      var ff, tf, If;
      return jf ??= {
        os: (0, ef.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, nf.j)(),
        oldIosLowMem: (0, zf.h)()
      }, {
        ...jf,
        x32: null !== (ff = (0, uf.x)()) && void 0 !== ff ? ff : void 0,
        lowRam: null !== (tf = (0, Df.g)()) && void 0 !== tf ? tf : void 0,
        jsFloor: null !== (If = (0, Ef.e)()) && void 0 !== If ? If : void 0
      }
    }

    function mf() {
      return Vf(yf(), (0, af.i)(), (0, df.N)("wasm").length > 0, Zf())
    }

    function hf() {
      return Pf ??= (0, Cf.k)(Vf(yf(), null, !1, Zf()).chunkCap), Pf
    }
    const vf = "wasmMemoryRecord",
      Nf = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Gf() {
      let ff = null;
      try {
        var tf;
        ff = JSON.parse(null !== (tf = (0, sf.o)((0, sf.w)(), vf)) && void 0 !== tf ? tf : "null")
      } catch {
        return Nf
      }
      if ("object" !== typeof ff || null === ff) return Nf;
      const {
        halvedAt: If,
        reloadSpent: bf
      } = ff;
      return {
        halvedAt: "number" === typeof If && Number.isFinite(If) ? If : null,
        reloadSpent: !0 === bf
      }
    }

    function Zf() {
      return null !== Gf().halvedAt
    }

    function xf(ff) {
      const tf = (0, sf.w)(),
        If = JSON.stringify(ff);
      try {
        null === tf || void 0 === tf || tf.setItem(vf, If)
      } catch {
        return !1
      }
      return (0, sf.o)(tf, vf) === If
    }

    function Mf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const If = Gf();
      return null === If.halvedAt ? xf({
        halvedAt: ff,
        reloadSpent: tf
      }) ? (Pf = null, Rf = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : If.reloadSpent ? "spent" : xf({
        ...If,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Wf() {
      return Rf ??= mf(), Rf
    }

    function qf() {
      var ff;
      return (null !== (ff = Rf) && void 0 !== ff ? ff : mf()).basis
    }

    function gf(ff, tf) {
      return ff.setChunkCap(tf.chunkCap)
    }
  },
  39820: (ff, tf, If) => {
    If.d(tf, {
      c: () => Df,
      f: () => nf,
      g: () => sf,
      i: () => df
    });
    var bf = If(39541);
    const ef = 216 * bf.f,
      Lf = 92 * bf.e,
      nf = 64 * bf.f,
      Ef = 136 * bf.f,
      af = 16 * bf.f;

    function df() {
      var ff, tf;
      return null !== (ff = null === (tf = performance.memory) || void 0 === tf ? void 0 : tf.Xw) && void 0 !== ff ? ff : null
    }

    function sf(ff) {
      return "floor" === ff ? Ef : nf
    }
    class Df {
      constructor(ff, tf) {
        this.budgetBytes = ff, this.reads = tf, this.estimate = null, this.shedAt = null
      }
      read(ff) {
        var tf;
        const If = this.reads.storedChunks(),
          bf = this.reads.gpuBytes(),
          nf = Math.max(null !== (tf = this.reads.jsHeapBytes()) && void 0 !== tf ? tf : 0, this.reads.jsHeapFloorBytes),
          Ef = ef + ff + nf + bf + If * Lf;
        this.estimate = {
          wasmBytes: ff,
          jsHeapBytes: nf,
          gpuBytes: bf,
          storedChunks: If,
          totalBytes: Ef
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ff,
          budgetBytes: tf,
          shedAt: If
        } = this;
        return !(null === ff || null === tf || ff.totalBytes < tf || null !== If && ff.totalBytes < If + af) && (this.shedAt = ff.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ff,
          budgetBytes: tf
        } = this;
        return null === ff ? null : `estimate ${(0,bf.g)(ff.totalBytes)} MiB of budget ${null===tf?"none":(0,bf.g)(tf)}: wasm ${(0,bf.g)(ff.wasmBytes)} js ${(0,bf.g)(ff.jsHeapBytes)} gpu ${(0,bf.g)(ff.gpuBytes)} chunks ${ff.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ff,
          budgetBytes: tf
        } = this;
        return {
          ...null === ff ? {} : {
            footprintMiB: Number((0, bf.g)(ff.totalBytes)),
            footprintJsMiB: Number((0, bf.g)(ff.jsHeapBytes)),
            gpuMiB: Number((0, bf.g)(ff.gpuBytes)),
            storedChunks: ff.storedChunks
          },
          footprintBudgetMiB: null === tf ? -1 : Number((0, bf.g)(tf))
        }
      }
    }
  },
  39826: (ff, tf, If) => {
    If.d(tf, {
      d: () => lf,
      h: () => Tf,
      k: () => Uf,
      m: () => kf,
      p: () => zf
    });
    var bf = If(39541),
      ef = If(39812);
    const Lf = 64 * bf.e,
      nf = 40 * bf.f,
      Ef = 36 * bf.f,
      af = 20 * bf.f,
      df = 2 * bf.f,
      sf = 5 * bf.f;

    function Df(ff) {
      return "footprint" !== ff && "gcPressure" !== ff
    }

    function zf(ff) {
      return Df(ff) ? "wasm memory was refused" : "gcPressure" === ff ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const uf = 2 * bf.f,
      Xf = 4 * bf.f,
      of = 35 * bf.f + uf + Xf,
      Cf = 6.5 * bf.f,
      wf = 132.5 * bf.e;

    function Uf(ff) {
      const tf = Cf + (0, ef.l)(ff) + ff * wf;
      return Math.ceil((2 * of + tf) / Lf) * Lf
    }
    Uf(ef.b), bf.f, bf.f, bf.f;
    const Jf = {
        targetBytes: nf,
        leastBytes: af
      },
      rf = {
        targetBytes: Ef,
        leastBytes: af
      };

    function Tf(ff) {
      return ff >= ef.b ? Jf : rf
    }
    const Of = 2 * Lf;

    function kf(ff, tf, If) {
      return ff + tf + Of > If
    }
    const Kf = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ff => {
        requestIdleCallback(ff)
      } : null
    };
    class lf {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kf;
        this.memory = ff, this.readPeakStoredChunks = tf, this.onError = If, this.clock = bf, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ff, tf, If) {
        this.shedding = {
          shed: ff,
          Vs: tf,
          readDistanceInUse: If
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(ff) {
        this.footprint = ff
      }
      setGcPressure(ff) {
        this.gcPressure = {
          highEpisode: ff,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ff) {
        this.ceilingBytes = ff, this.call((() => {
          this.memory.setCeiling(ff)
        }), void 0)
      }
      ceilingMayRefuse(ff, tf) {
        var If;
        return kf(this.memory.memoryBytes(), ff, null !== (If = this.ceilingBytes) && void 0 !== If ? If : tf)
      }
      reserveAtJoin(ff) {
        let {
          targetBytes: tf,
          leastBytes: If
        } = ff;
        const bf = this.memory.memoryBytes(),
          ef = bf + If,
          Lf = Math.max(tf + (this.ballastOn() ? sf : 0), ef),
          nf = this.call((() => this.memory.reserveUpFront(Lf) ? "target" : Lf > ef && this.memory.reserveUpFront(ef) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== nf) {
          const ff = "least" === nf ? `took ${ef} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Lf} bytes was refused at ${bf} bytes; ${ff}`)
        }
        return this.joinReserveTaken = nf, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== nf && this.shedFor("joinReserve"), "none" !== nf
      }
      afterFrame() {
        if (this.stopped) return;
        const ff = this.clock.now(),
          tf = null !== this.stepsHeldUntil && ff >= this.stepsHeldUntil;
        if (tf && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ff >= this.ballastCheckAt && (this.takeBallast(ff), this.stopped)) return;
        const If = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          bf = tf && "now" === If ? "none" : If,
          {
            requestIdle: ef
          } = this.clock;
        "now" === bf || null !== this.pendingSince && ff - this.pendingSince >= 500 ? this.step() : "idle" === bf && null === this.pendingSince && (null === ef ? this.step() : (this.pendingSince = ff, ef((() => {
          null !== this.pendingSince && this.step()
        })))), ff - this.statsAt >= 1e3 && (this.statsAt = ff, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ff))
      }
      refreshStats() {
        this.call((() => {
          var ff, tf;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (tf = this.shedding.readDistanceInUse()) && void 0 !== tf ? tf : this.distanceInUse);
          null === (ff = this.footprint) || void 0 === ff || ff.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ff, tf) {
        this.noteWorker(`Mesh${ff}`, tf)
      }
      meshWorkerGone(ff) {
        this.workerGone(`Mesh${ff}`)
      }
      noteWorldgen(ff) {
        this.noteWorker("Worldgen", ff)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ff, tf) {
        const If = this.workers.get(ff);
        null !== If && void 0 !== If && If.gone && (this.replacedRefusals.reserves += If.stats.reservesRefused, this.replacedRefusals.allocations += If.stats.allocationsRefused), this.workers.set(ff, {
          stats: tf,
          gone: !1
        })
      }
      workerGone(ff) {
        const tf = this.workers.get(ff);
        tf && (tf.gone = !0)
      }
      details() {
        var ff, tf;
        const If = this.memory.memoryBytes(),
          ef = {
            wasmMemoryNow: `${(0,bf.g)(If)} MiB`,
            wasmMemoryMiB: String(Math.floor(If / bf.f))
          };
        null !== this.joinReserveTaken && (ef.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (ef.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Lf = this.main;
        if (Lf) {
          ef.wasmMemoryMain = Bf(Lf);
          const ff = Math.max(0, Lf.peakLiveBytes - this.ballastPeakBytes),
            tf = 0 === this.peakStoredChunks ? "-" : (ff / this.peakStoredChunks / bf.e).toFixed(1);
          ef.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${tf} KiB`
        }
        for (const [bf, {
            stats: Ef,
            gone: af
          }] of this.workers) ef[`wasmMemory${bf}`] = Bf(Ef) + (af ? " (gone)" : "");
        const nf = null !== (ff = null === (tf = this.footprint) || void 0 === tf ? void 0 : tf.describe()) && void 0 !== ff ? ff : null;
        return null !== nf && (ef.wasmMemoryFootprint = nf), ef
      }
      pageKillSnapshot() {
        var ff, tf, If, ef, Lf;
        let nf = (null !== (ff = null === (tf = this.main) || void 0 === tf ? void 0 : tf.reservesRefused) && void 0 !== ff ? ff : 0) + this.replacedRefusals.reserves,
          Ef = (null !== (If = null === (ef = this.main) || void 0 === ef ? void 0 : ef.allocationsRefused) && void 0 !== If ? If : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: bf
          }
          of this.workers.values()) nf += bf.reservesRefused, Ef += bf.allocationsRefused;
        return {
          wasmMainMiB: Number((0, bf.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, bf.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: nf,
          refusedAllocations: Ef,
          sheds: this.sheds,
          ...null === (Lf = this.footprint) || void 0 === Lf ? void 0 : Lf.snapshot()
        }
      }
      workersMemoryBytes() {
        let ff = 0;
        for (const {
            stats: tf,
            gone: If
          }
          of this.workers.values()) ff += If ? 0 : tf.memoryBytes;
        return ff
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ff) {
        const tf = this.gcPressure;
        if (null === tf) return;
        if (null !== tf.nextAt || "undefined" !== typeof document && document.hidden || (tf.nextAt = ff + 6e4), null === tf.nextAt || ff < tf.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const If = tf.highEpisode();
        null !== If && If !== tf.shedEpisode && (tf.shedEpisode = If, tf.nextAt = ff + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(df)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ff) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = ff + 1e3;
        const tf = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, tf)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ff) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ff}: frames grow on demand from here`)
      }
      shedFor(ff) {
        const {
          shedding: tf
        } = this;
        if (null === tf) return;
        this.pendingSince = null;
        const If = this.call((() => tf.shed(ff)), null);
        if (this.stopped) return;
        if (null === If) return void(Df(ff) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = If, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const bf = "gcPressure" === ff ? ++this.gcSheds : this.sheds - this.gcSheds;
        tf.Vs(ff, bf, this.details())
      }
      call(ff, tf) {
        if (this.stopped) return tf;
        try {
          return ff()
        } catch (If) {
          return this.stop(), this.onError(If), tf
        }
      }
    }

    function Bf(ff) {
      const tf = (ff, tf) => `${ff}/${(0,bf.g)(tf)}`;
      return `memory ${(0,bf.g)(ff.memoryBytes)} live ${(0,bf.g)(ff.liveBytes)} peak ${(0,bf.g)(ff.peakLiveBytes)} unused ${(0,bf.g)(ff.unusedBytes)} ceiling ${(0,bf.g)(ff.ceilingBytes)} MiB; grows upFront ${tf(ff.grows.upFront,ff.grownBytes.upFront)} ahead ${tf(ff.grows.ahead,ff.grownBytes.ahead)} inFrame ${tf(ff.grows.onDemandInFrame,ff.grownBytes.onDemandInFrame)} other ${tf(ff.grows.onDemand,ff.grownBytes.onDemand)}; refused reserves ${ff.reservesRefused} allocations ${ff.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);