export const id = 247;
export const ids = [247];
export const modules = {
  38547: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Kx,
      g: () => hx
    });
    var rx = Ox(1999);
    class Kx extends Error {
      constructor(xx) {
        super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
      }
    }
    const hx = new class {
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
        for (const xx of this.waiting) xx()
      }
      remove() {
        this.count--
      }
      whenSlow(xx) {
        return this.count > 0 || xx.aborted ? Promise.resolve(!xx.aborted) : new Promise((Hx => {
          const Ox = () => {
            this.waiting.delete(Ox), Hx(!xx.aborted)
          };
          this.waiting.add(Ox), xx.addEventListener("abort", Ox, {
            once: !0
          })
        }))
      }
    };
    class cx {
      constructor(xx) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new rx.d(45e3, xx), this.slow = new rx.d(8e3, (() => {
          this.countedSlow = !0, hx.add()
        }))
      }
      restart() {
        hx.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), hx.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), hx.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, hx.remove())
      }
    }
  },
  38234: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      g: () => Kx,
      h: () => hx,
      l: () => cx
    });
    const rx = 1024,
      Kx = 1024 * rx;

    function hx(xx) {
      return 2 ** Math.floor(Math.log2(Math.max(1, xx / Kx)))
    }

    function cx(xx) {
      return (xx / Kx).toFixed(1)
    }
  },
  38502: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      h: () => tx,
      k: () => Jx,
      m: () => cx,
      q: () => Sx,
      t: () => Dx,
      w: () => ix
    });
    var rx = Ox(212);
    const Kx = 32 * Ox(38234).g,
      hx = 6144,
      cx = 4608,
      Jx = 512,
      tx = function() {
        const xx = ix(rx.i.maxChunkHorizAddDistance + 1, rx.i.maxChunkVertAddDistance + 1);
        let Hx = xx;
        for (; ox(Hx) < xx;) Hx++;
        return Hx
      }();

    function Sx(xx) {
      return Math.floor(Kx * xx / hx)
    }

    function Dx(xx) {
      const Hx = ox(xx);
      let Ox = rx.i.maxChunkHorizAddDistance,
        Kx = rx.i.maxChunkVertAddDistance;
      if (ix(Ox + 1, Kx + 1) <= Hx) return null;
      for (; ix(Ox + 1, Kx + 1) > Hx && (Ox > 0 || Kx > 0);) Ox > Kx ? Ox-- : Kx--;
      return {
        horizontal: Ox,
        vertical: Kx
      }
    }

    function ox(xx) {
      return xx - Math.floor(xx / 6)
    }

    function ix(xx, Hx) {
      const Ox = Math.max(xx, Hx);
      let rx = 0;
      for (let Kx = -Ox; Kx <= Ox; Kx++)
        for (let hx = -Ox; hx <= Ox; hx++)
          for (let cx = -Ox; cx <= Ox; cx++) Xx(xx, Hx, Kx, hx, cx) && rx++;
      return rx
    }

    function Xx(xx, Hx, Ox, rx, Kx) {
      const hx = Ox * Ox + Kx * Kx;
      return xx === Hx ? hx + rx * rx <= xx * xx : xx > Hx ? Math.abs(rx) <= Hx && hx + rx * rx <= xx * xx : hx <= xx * xx && hx + rx * rx <= Hx * Hx
    }
  },
  38496: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => dx,
      f: () => wx,
      g: () => Vx,
      h: () => Lx,
      l: () => lx,
      p: () => qx,
      s: () => Rx
    });
    var rx = Ox(212),
      Kx = Ox(99),
      hx = Ox(142),
      cx = Ox(329),
      Jx = Ox(4309),
      tx = Ox(5454),
      Sx = Ox(773),
      Dx = Ox(803),
      ox = Ox(5458),
      ix = Ox(5471),
      Xx = Ox(38502),
      Ix = Ox(38504),
      jx = Ox(38509);
    const Nx = 1048576,
      Ax = 1024 * Nx,
      fx = 400 * Nx,
      Tx = 147456,
      ax = .5,
      Px = 2048,
      zx = 1.5 * Ax,
      Wx = 768 * Nx;

    function Yx(xx, Hx) {
      const {
        os: Ox,
        deviceMemory: rx
      } = xx;
      if ("ios" === Ox) switch ((0, cx.f)(xx)) {
        case "ipad_m":
          return {
            footprintBytes: ux(Xx.e, Hx), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Wx, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: zx, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Wx, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof rx && Number.isFinite(rx) && rx > 0 ? {
        footprintBytes: rx * Ax * ax,
        basis: `memory-${rx}`,
        namesLimit: !0
      } : "android" === Ox ? {
        footprintBytes: Wx,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: ux(Xx.m, Hx),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Fx(xx) {
      var Hx;
      return fx + (0, Ix.h)(null !== (Hx = xx.jsFloor) && void 0 !== Hx ? Hx : null) - Ix.f
    }

    function ux(xx) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx) + xx * Tx
    }

    function dx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sx(),
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hx.siteUsed;
      if ("android" !== xx.os || "mobileAndroid" === Hx) return !0;
      const {
        footprintBytes: Ox,
        basis: rx
      } = Yx(xx, Fx(xx));
      return "android" === rx || Ox > 2 * Ax
    }

    function Gx(xx, Hx) {
      const Ox = Math.min(xx, ux(Xx.e, Hx));
      return Hx + Math.max(0, Ox - Hx) / 2
    }

    function bx(xx, Hx, Ox) {
      var Kx, hx, cx, tx, Sx;
      let Dx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ix = Fx(xx);
      let {
        footprintBytes: jx,
        basis: Nx,
        namesLimit: Ax
      } = Yx(xx, Ix);
      Ox && (jx = Gx(jx, Ix), Nx += "+killed", Ax = !0), null !== Hx && ux(Hx, Ix) < jx && (jx = ux(Hx, Ix), Nx += "+learned", Ax = !0), Nx += (0, ix.G)(null !== (Kx = xx.x32) && void 0 !== Kx ? Kx : null) + (0, ox.f)(null !== (hx = xx.lowRam) && void 0 !== hx ? hx : null) + (0, Jx.g)(null !== (cx = xx.jsFloor) && void 0 !== cx ? cx : null), "fix" === xx.x32 && ux(Px, Ix) < jx && (jx = ux(Px, Ix), Ax = !0), Dx && (jx = Gx(jx, Ix), Nx += "+refused", Ax = !0);
      const ax = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx;
          const Ox = Math.floor((xx - Hx) / Tx);
          return Math.min(Xx.e, Math.max(Xx.k, Ox))
        }(jx, Ix),
        zx = Ax && ax < Xx.e ? Math.min(ax, Xx.h) : ax,
        Wx = (0, Xx.t)(zx);
      return {
        footprintBytes: jx,
        shedFootprintBytes: Ax ? Math.max(jx, ux(zx, Ix)) : null,
        chunkCap: zx,
        maxHorizDistance: null !== (tx = null === Wx || void 0 === Wx ? void 0 : Wx.horizontal) && void 0 !== tx ? tx : rx.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Sx = null === Wx || void 0 === Wx ? void 0 : Wx.vertical) && void 0 !== Sx ? Sx : rx.i.maxChunkVertAddDistance,
        basis: Nx
      }
    }
    let Mx = null,
      Qx = null,
      mx = null;

    function sx() {
      var xx, Hx, Ox;
      return Mx ??= {
        os: (0, Kx.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, cx.j)()
      }, {
        ...Mx,
        x32: null !== (xx = (0, ix.E)()) && void 0 !== xx ? xx : void 0,
        lowRam: null !== (Hx = (0, ox.e)()) && void 0 !== Hx ? Hx : void 0,
        jsFloor: null !== (Ox = (0, Jx.c)()) && void 0 !== Ox ? Ox : void 0
      }
    }

    function nx() {
      return bx(sx(), (0, tx.c)(), (0, Sx.N)("wasm").length > 0, Rx())
    }

    function lx() {
      return mx ??= (0, jx.m)(bx(sx(), null, !1, Rx()).chunkCap), mx
    }
    const ex = "wasmMemoryRecord",
      px = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Ex() {
      let xx = null;
      try {
        var Hx;
        xx = JSON.parse(null !== (Hx = (0, Dx.j)((0, Dx.p)(), ex)) && void 0 !== Hx ? Hx : "null")
      } catch {
        return px
      }
      if ("object" !== typeof xx || null === xx) return px;
      const {
        halvedAt: Ox,
        reloadSpent: rx
      } = xx;
      return {
        halvedAt: "number" === typeof Ox && Number.isFinite(Ox) ? Ox : null,
        reloadSpent: !0 === rx
      }
    }

    function Rx() {
      return null !== Ex().halvedAt
    }

    function Ux(xx) {
      const Hx = (0, Dx.p)(),
        Ox = JSON.stringify(xx);
      try {
        null === Hx || void 0 === Hx || Hx.setItem(ex, Ox)
      } catch {
        return !1
      }
      return (0, Dx.j)(Hx, ex) === Ox
    }

    function qx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ox = Ex();
      return null === Ox.halvedAt ? Ux({
        halvedAt: xx,
        reloadSpent: Hx
      }) ? (mx = null, Qx = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ox.reloadSpent ? "spent" : Ux({
        ...Ox,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Lx() {
      return Qx ??= nx(), Qx
    }

    function Vx() {
      var xx;
      return (null !== (xx = Qx) && void 0 !== xx ? xx : nx()).basis
    }

    function wx(xx, Hx) {
      return xx.setChunkCap(Hx.chunkCap)
    }
  },
  38504: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox,
      f: () => cx,
      h: () => Dx,
      j: () => Sx
    });
    var rx = Ox(38234);
    const Kx = 216 * rx.g,
      hx = 92 * rx.c,
      cx = 64 * rx.g,
      Jx = 136 * rx.g,
      tx = 16 * rx.g;

    function Sx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = performance.memory) || void 0 === Hx ? void 0 : Hx.OW) && void 0 !== xx ? xx : null
    }

    function Dx(xx) {
      return "floor" === xx ? Jx : cx
    }
    class ox {
      constructor(xx, Hx) {
        this.budgetBytes = xx, this.reads = Hx, this.estimate = null, this.shedAt = null
      }
      read(xx) {
        var Hx;
        const Ox = this.reads.storedChunks(),
          rx = this.reads.gpuBytes(),
          cx = Math.max(null !== (Hx = this.reads.jsHeapBytes()) && void 0 !== Hx ? Hx : 0, this.reads.jsHeapFloorBytes),
          Jx = Kx + xx + cx + rx + Ox * hx;
        this.estimate = {
          wasmBytes: xx,
          jsHeapBytes: cx,
          gpuBytes: rx,
          storedChunks: Ox,
          totalBytes: Jx
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: xx,
          budgetBytes: Hx,
          shedAt: Ox
        } = this;
        return !(null === xx || null === Hx || xx.totalBytes < Hx || null !== Ox && xx.totalBytes < Ox + tx) && (this.shedAt = xx.totalBytes, !0)
      }
      describe() {
        const {
          estimate: xx,
          budgetBytes: Hx
        } = this;
        return null === xx ? null : `estimate ${(0,rx.l)(xx.totalBytes)} MiB of budget ${null===Hx?"none":(0,rx.l)(Hx)}: wasm ${(0,rx.l)(xx.wasmBytes)} js ${(0,rx.l)(xx.jsHeapBytes)} gpu ${(0,rx.l)(xx.gpuBytes)} chunks ${xx.storedChunks}`
      }
      snapshot() {
        const {
          estimate: xx,
          budgetBytes: Hx
        } = this;
        return {
          ...null === xx ? {} : {
            footprintMiB: Number((0, rx.l)(xx.totalBytes)),
            footprintJsMiB: Number((0, rx.l)(xx.jsHeapBytes)),
            gpuMiB: Number((0, rx.l)(xx.gpuBytes)),
            storedChunks: xx.storedChunks
          },
          footprintBudgetMiB: null === Hx ? -1 : Number((0, rx.l)(Hx))
        }
      }
    }
  },
  38509: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ux,
      h: () => Px,
      i: () => ox,
      k: () => zx,
      m: () => fx,
      p: () => Yx,
      s: () => Fx,
      w: () => ix
    });
    var rx = Ox(38234),
      Kx = Ox(38502);
    const hx = 64 * rx.c,
      cx = 40 * rx.g,
      Jx = 36 * rx.g,
      tx = 20 * rx.g,
      Sx = 2 * rx.g,
      Dx = 5 * rx.g;

    function ox(xx) {
      return "footprint" !== xx && "gcPressure" !== xx
    }

    function ix(xx) {
      return ox(xx) ? "wasm memory was refused" : "gcPressure" === xx ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Xx = 2 * rx.g,
      Ix = 4 * rx.g,
      jx = 35 * rx.g + Xx + Ix,
      Nx = 6.5 * rx.g,
      Ax = 132.5 * rx.c;

    function fx(xx) {
      const Hx = Nx + (0, Kx.q)(xx) + xx * Ax;
      return Math.ceil((2 * jx + Hx) / hx) * hx
    }
    fx(Kx.e), rx.g, rx.g, rx.g;
    const Tx = {
        targetBytes: cx,
        leastBytes: tx
      },
      ax = {
        targetBytes: Jx,
        leastBytes: tx
      };

    function Px(xx) {
      return {
        targetBytes: xx,
        leastBytes: 0
      }
    }

    function zx(xx) {
      return xx >= Kx.e ? Tx : ax
    }
    const Wx = 2 * hx;

    function Yx(xx, Hx, Ox) {
      return xx + Hx + Wx > Ox
    }
    const Fx = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? xx => {
        requestIdleCallback(xx)
      } : null
    };
    class ux {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fx;
        this.memory = xx, this.readPeakStoredChunks = Hx, this.onError = Ox, this.clock = rx, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(xx, Hx, Ox) {
        this.shedding = {
          shed: xx,
          bo: Hx,
          readDistanceInUse: Ox
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(xx) {
        this.footprint = xx
      }
      setGcPressure(xx) {
        this.gcPressure = {
          highEpisode: xx,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(xx) {
        this.ceilingBytes = xx, this.call((() => {
          this.memory.setCeiling(xx)
        }), void 0)
      }
      ceilingMayRefuse(xx, Hx) {
        var Ox;
        return Yx(this.memory.memoryBytes(), xx, null !== (Ox = this.ceilingBytes) && void 0 !== Ox ? Ox : Hx)
      }
      reserveAtJoin(xx) {
        let {
          targetBytes: Hx,
          leastBytes: Ox
        } = xx;
        const rx = this.memory.memoryBytes(),
          Kx = rx + Ox,
          hx = Math.max(Hx + (this.ballastOn() ? Dx : 0), Kx),
          cx = this.call((() => this.memory.reserveUpFront(hx) ? "target" : hx > Kx && this.memory.reserveUpFront(Kx) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== cx) {
          const xx = "least" === cx ? `took ${Kx} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${hx} bytes was refused at ${rx} bytes; ${xx}`)
        }
        return this.joinReserveTaken = cx, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== cx && this.shedFor("joinReserve"), "none" !== cx
      }
      afterFrame() {
        if (this.stopped) return;
        const xx = this.clock.now(),
          Hx = null !== this.stepsHeldUntil && xx >= this.stepsHeldUntil;
        if (Hx && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && xx >= this.ballastCheckAt && (this.takeBallast(xx), this.stopped)) return;
        const Ox = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          rx = Hx && "now" === Ox ? "none" : Ox,
          {
            requestIdle: Kx
          } = this.clock;
        "now" === rx || null !== this.pendingSince && xx - this.pendingSince >= 500 ? this.step() : "idle" === rx && null === this.pendingSince && (null === Kx ? this.step() : (this.pendingSince = xx, Kx((() => {
          null !== this.pendingSince && this.step()
        })))), xx - this.statsAt >= 1e3 && (this.statsAt = xx, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(xx))
      }
      refreshStats() {
        this.call((() => {
          var xx, Hx;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Hx = this.shedding.readDistanceInUse()) && void 0 !== Hx ? Hx : this.distanceInUse);
          null === (xx = this.footprint) || void 0 === xx || xx.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(xx, Hx) {
        this.noteWorker(`Mesh${xx}`, Hx)
      }
      meshWorkerGone(xx) {
        this.workerGone(`Mesh${xx}`)
      }
      noteWorldgen(xx) {
        this.noteWorker("Worldgen", xx)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(xx, Hx) {
        const Ox = this.workers.get(xx);
        null !== Ox && void 0 !== Ox && Ox.gone && (this.replacedRefusals.reserves += Ox.stats.reservesRefused, this.replacedRefusals.allocations += Ox.stats.allocationsRefused), this.workers.set(xx, {
          stats: Hx,
          gone: !1
        })
      }
      workerGone(xx) {
        const Hx = this.workers.get(xx);
        Hx && (Hx.gone = !0)
      }
      details() {
        var xx, Hx;
        const Ox = this.memory.memoryBytes(),
          Kx = {
            wasmMemoryNow: `${(0,rx.l)(Ox)} MiB`,
            wasmMemoryMiB: String(Math.floor(Ox / rx.g))
          };
        null !== this.joinReserveTaken && (Kx.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Kx.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const hx = this.main;
        if (hx) {
          Kx.wasmMemoryMain = dx(hx);
          const xx = Math.max(0, hx.peakLiveBytes - this.ballastPeakBytes),
            Hx = 0 === this.peakStoredChunks ? "-" : (xx / this.peakStoredChunks / rx.c).toFixed(1);
          Kx.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Hx} KiB`
        }
        for (const [rx, {
            stats: Jx,
            gone: tx
          }] of this.workers) Kx[`wasmMemory${rx}`] = dx(Jx) + (tx ? " (gone)" : "");
        const cx = null !== (xx = null === (Hx = this.footprint) || void 0 === Hx ? void 0 : Hx.describe()) && void 0 !== xx ? xx : null;
        return null !== cx && (Kx.wasmMemoryFootprint = cx), Kx
      }
      pageKillSnapshot() {
        var xx, Hx, Ox, Kx, hx;
        let cx = (null !== (xx = null === (Hx = this.main) || void 0 === Hx ? void 0 : Hx.reservesRefused) && void 0 !== xx ? xx : 0) + this.replacedRefusals.reserves,
          Jx = (null !== (Ox = null === (Kx = this.main) || void 0 === Kx ? void 0 : Kx.allocationsRefused) && void 0 !== Ox ? Ox : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: rx
          }
          of this.workers.values()) cx += rx.reservesRefused, Jx += rx.allocationsRefused;
        return {
          wasmMainMiB: Number((0, rx.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, rx.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: cx,
          refusedAllocations: Jx,
          sheds: this.sheds,
          ...null === (hx = this.footprint) || void 0 === hx ? void 0 : hx.snapshot()
        }
      }
      workersMemoryBytes() {
        let xx = 0;
        for (const {
            stats: Hx,
            gone: Ox
          }
          of this.workers.values()) xx += Ox ? 0 : Hx.memoryBytes;
        return xx
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(xx) {
        const Hx = this.gcPressure;
        if (null === Hx) return;
        if (null !== Hx.nextAt || "undefined" !== typeof document && document.hidden || (Hx.nextAt = xx + 6e4), null === Hx.nextAt || xx < Hx.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Ox = Hx.highEpisode();
        null !== Ox && Ox !== Hx.shedEpisode && (Hx.shedEpisode = Ox, Hx.nextAt = xx + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(Sx)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(xx) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = xx + 1e3;
        const Hx = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Hx)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(xx) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${xx}: frames grow on demand from here`)
      }
      shedFor(xx) {
        const {
          shedding: Hx
        } = this;
        if (null === Hx) return;
        this.pendingSince = null;
        const Ox = this.call((() => Hx.shed(xx)), null);
        if (this.stopped) return;
        if (null === Ox) return void(ox(xx) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Ox, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const rx = "gcPressure" === xx ? ++this.gcSheds : this.sheds - this.gcSheds;
        Hx.bo(xx, rx, this.details())
      }
      call(xx, Hx) {
        if (this.stopped) return Hx;
        try {
          return xx()
        } catch (Ox) {
          return this.stop(), this.onError(Ox), Hx
        }
      }
    }

    function dx(xx) {
      const Hx = (xx, Hx) => `${xx}/${(0,rx.l)(Hx)}`;
      return `memory ${(0,rx.l)(xx.memoryBytes)} live ${(0,rx.l)(xx.liveBytes)} peak ${(0,rx.l)(xx.peakLiveBytes)} unused ${(0,rx.l)(xx.unusedBytes)} ceiling ${(0,rx.l)(xx.ceilingBytes)} MiB; grows upFront ${Hx(xx.grows.upFront,xx.grownBytes.upFront)} ahead ${Hx(xx.grows.ahead,xx.grownBytes.ahead)} inFrame ${Hx(xx.grows.onDemandInFrame,xx.grownBytes.onDemandInFrame)} other ${Hx(xx.grows.onDemand,xx.grownBytes.onDemand)}; refused reserves ${xx.reservesRefused} allocations ${xx.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);