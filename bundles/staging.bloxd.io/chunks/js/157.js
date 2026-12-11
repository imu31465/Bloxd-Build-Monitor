export const id = 157;
export const ids = [157];
export const modules = {
  8868: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      d: () => rx,
      f: () => vx
    });
    var Kx = Hx(1107);
    class rx extends Error {
      constructor(xx) {
        super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
      }
    }
    const vx = new class {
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
        return this.count > 0 || xx.aborted ? Promise.resolve(!xx.aborted) : new Promise((Ex => {
          const Hx = () => {
            this.waiting.delete(Hx), Ex(!xx.aborted)
          };
          this.waiting.add(Hx), xx.addEventListener("abort", Hx, {
            once: !0
          })
        }))
      }
    };
    class Bx {
      constructor(xx) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Kx.d(45e3, xx), this.slow = new Kx.d(8e3, (() => {
          this.countedSlow = !0, vx.add()
        }))
      }
      restart() {
        vx.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), vx.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), vx.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, vx.remove())
      }
    }
  },
  39739: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      e: () => rx,
      g: () => vx
    });
    const Kx = 1024,
      rx = 1024 * Kx;

    function vx(xx) {
      return (xx / rx).toFixed(1)
    }
  },
  40002: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      g: () => fx,
      j: () => ox,
      k: () => Bx,
      l: () => cx,
      m: () => Tx
    });
    var Kx = Hx(873);
    const rx = 32 * Hx(39739).e,
      vx = 6144,
      Bx = 4608,
      ox = 512,
      fx = function() {
        const xx = hx(Kx.f.maxChunkHorizAddDistance + 1, Kx.f.maxChunkVertAddDistance + 1);
        let Ex = xx;
        for (; px(Ex) < xx;) Ex++;
        return Ex
      }();

    function cx(xx) {
      return Math.floor(rx * xx / vx)
    }

    function Tx(xx) {
      const Ex = px(xx);
      let Hx = Kx.f.maxChunkHorizAddDistance,
        rx = Kx.f.maxChunkVertAddDistance;
      if (hx(Hx + 1, rx + 1) <= Ex) return null;
      for (; hx(Hx + 1, rx + 1) > Ex && (Hx > 0 || rx > 0);) Hx > rx ? Hx-- : rx--;
      return {
        horizontal: Hx,
        vertical: rx
      }
    }

    function px(xx) {
      return xx - Math.floor(xx / 6)
    }

    function hx(xx, Ex) {
      const Hx = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Ex >= 2 && xx >= 2.5,
        Kx = Math.max(xx, Ex);
      let rx = 0;
      for (let vx = -Kx; vx <= Kx; vx++)
        for (let Bx = -Kx; Bx <= Kx; Bx++)
          for (let ox = -Kx; ox <= Kx; ox++) Px(xx, Ex, vx, Hx && 1 === Math.abs(Bx) ? 0 : Bx, ox) && rx++;
      return rx
    }

    function Px(xx, Ex, Hx, Kx, rx) {
      const vx = Hx * Hx + rx * rx;
      return xx === Ex ? vx + Kx * Kx <= xx * xx : xx > Ex ? Math.abs(Kx) <= Ex && vx + Kx * Kx <= xx * xx : vx <= xx * xx && vx + Kx * Kx <= Ex * Ex
    }
  },
  39996: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Dx,
      f: () => Wx,
      j: () => Ox,
      n: () => Lx,
      o: () => yx,
      r: () => mx,
      t: () => Jx
    });
    var Kx = Hx(873),
      rx = Hx(113),
      vx = Hx(799),
      Bx = Hx(937),
      ox = Hx(5462),
      fx = Hx(6306),
      cx = Hx(1168),
      Tx = Hx(1534),
      px = Hx(6310),
      hx = Hx(2891),
      Px = Hx(6315),
      Zx = Hx(40002),
      jx = Hx(40006),
      Yx = Hx(40015);
    const Sx = 1048576,
      dx = 1024 * Sx,
      Gx = 400 * Sx,
      ux = 147456,
      ax = .5,
      Rx = 2048,
      tx = 1.5 * dx,
      Ax = 768 * Sx,
      bx = 560 * Sx;

    function Qx(xx, Ex) {
      const {
        os: Hx,
        deviceMemory: Kx
      } = xx;
      if (xx.oldIosLowMem) return {
        footprintBytes: bx,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Hx) switch ((0, Bx.h)(xx)) {
        case "ipad_m":
          return {
            footprintBytes: wx(Zx.d, Ex), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Ax, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: tx, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Ax, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Kx && Number.isFinite(Kx) && Kx > 0 ? {
        footprintBytes: Kx * dx * ax,
        basis: `memory-${Kx}`,
        namesLimit: !0
      } : "android" === Hx ? {
        footprintBytes: Ax,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: wx(Zx.k, Ex),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function nx(xx) {
      var Ex;
      return Gx + (0, jx.f)(null !== (Ex = xx.jsFloor) && void 0 !== Ex ? Ex : null) - jx.e
    }

    function wx(xx) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx) + xx * ux
    }

    function Dx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ix(),
        Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.siteUsed;
      if ("android" !== xx.os || "mobileAndroid" === Ex) return !0;
      const {
        footprintBytes: Hx,
        basis: Kx
      } = Qx(xx, nx(xx));
      return "android" === Kx || Hx > 2 * dx
    }

    function Fx(xx, Ex) {
      const Hx = Math.min(xx, wx(Zx.d, Ex));
      return Ex + Math.max(0, Hx - Ex) / 2
    }

    function Xx(xx, Ex, Hx) {
      var rx, vx, Bx, fx, cx;
      let Tx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const hx = nx(xx);
      let {
        footprintBytes: jx,
        basis: Yx,
        namesLimit: Sx
      } = Qx(xx, hx);
      Hx && (jx = Fx(jx, hx), Yx += "+killed", Sx = !0), null !== Ex && wx(Ex, hx) < jx && (jx = wx(Ex, hx), Yx += "+learned", Sx = !0), Yx += (0, Px.F)(null !== (rx = xx.x32) && void 0 !== rx ? rx : null) + (0, px.k)(null !== (vx = xx.lowRam) && void 0 !== vx ? vx : null) + (0, ox.g)(null !== (Bx = xx.jsFloor) && void 0 !== Bx ? Bx : null), "fix" === xx.x32 && wx(Rx, hx) < jx && (jx = wx(Rx, hx), Sx = !0), Tx && (jx = Fx(jx, hx), Yx += "+refused", Sx = !0);
      const dx = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx;
          const Hx = Math.floor((xx - Ex) / ux);
          return Math.min(Zx.d, Math.max(Zx.j, Hx))
        }(jx, hx),
        ax = Sx && dx < Zx.d ? Math.min(dx, Zx.g) : dx,
        tx = (0, Zx.m)(ax);
      return {
        footprintBytes: jx,
        shedFootprintBytes: Sx ? Math.max(jx, wx(ax, hx)) : null,
        chunkCap: ax,
        maxHorizDistance: null !== (fx = null === tx || void 0 === tx ? void 0 : tx.horizontal) && void 0 !== fx ? fx : Kx.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (cx = null === tx || void 0 === tx ? void 0 : tx.vertical) && void 0 !== cx ? cx : Kx.f.maxChunkVertAddDistance,
        basis: Yx
      }
    }
    let qx = null,
      gx = null,
      Vx = null;

    function Ix() {
      var xx, Ex, Hx;
      return qx ??= {
        os: (0, rx.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Bx.l)(),
        oldIosLowMem: (0, hx.g)()
      }, {
        ...qx,
        x32: null !== (xx = (0, Px.B)()) && void 0 !== xx ? xx : void 0,
        lowRam: null !== (Ex = (0, px.h)()) && void 0 !== Ex ? Ex : void 0,
        jsFloor: null !== (Hx = (0, ox.c)()) && void 0 !== Hx ? Hx : void 0
      }
    }

    function lx() {
      return Xx(Ix(), (0, fx.f)(), (0, cx.W)("wasm").length > 0, Jx())
    }

    function yx() {
      return Vx ??= (0, Yx.j)(Xx(Ix(), null, !1, Jx()).chunkCap), Vx
    }
    const Ux = "wasmMemoryRecord",
      kx = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Mx() {
      let xx = null;
      try {
        var Ex;
        xx = JSON.parse(null !== (Ex = (0, Tx.o)((0, Tx.w)(), Ux)) && void 0 !== Ex ? Ex : "null")
      } catch {
        return kx
      }
      if ("object" !== typeof xx || null === xx) return kx;
      const {
        halvedAt: Hx,
        reloadSpent: Kx
      } = xx;
      return {
        halvedAt: "number" === typeof Hx && Number.isFinite(Hx) ? Hx : null,
        reloadSpent: !0 === Kx
      }
    }

    function Jx() {
      return null !== Mx().halvedAt
    }

    function ex(xx) {
      const Ex = (0, Tx.w)(),
        Hx = JSON.stringify(xx);
      try {
        null === Ex || void 0 === Ex || Ex.setItem(Ux, Hx)
      } catch {
        return !1
      }
      return (0, Tx.o)(Ex, Ux) === Hx
    }

    function mx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Hx = Mx();
      return null === Hx.halvedAt ? ex({
        halvedAt: xx,
        reloadSpent: Ex
      }) ? (Vx = null, gx = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Hx.reloadSpent ? "spent" : ex({
        ...Hx,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Lx() {
      return gx ??= lx(), gx
    }

    function Ox() {
      var xx;
      return (null !== (xx = gx) && void 0 !== xx ? xx : lx()).basis
    }

    function Wx(xx, Ex) {
      return xx.setChunkCap(Ex.chunkCap)
    }
  },
  40006: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => px,
      e: () => Bx,
      f: () => Tx,
      i: () => cx
    });
    var Kx = Hx(39739);
    const rx = 216 * Kx.e,
      vx = 92 * Kx.b,
      Bx = 64 * Kx.e,
      ox = 136 * Kx.e,
      fx = 16 * Kx.e;

    function cx() {
      var xx, Ex;
      return null !== (xx = null === (Ex = performance.memory) || void 0 === Ex ? void 0 : Ex.YG) && void 0 !== xx ? xx : null
    }

    function Tx(xx) {
      return "floor" === xx ? ox : Bx
    }
    class px {
      constructor(xx, Ex) {
        this.budgetBytes = xx, this.reads = Ex, this.estimate = null, this.shedAt = null
      }
      read(xx) {
        var Ex;
        const Hx = this.reads.storedChunks(),
          Kx = this.reads.gpuBytes(),
          Bx = Math.max(null !== (Ex = this.reads.jsHeapBytes()) && void 0 !== Ex ? Ex : 0, this.reads.jsHeapFloorBytes),
          ox = rx + xx + Bx + Kx + Hx * vx;
        this.estimate = {
          wasmBytes: xx,
          jsHeapBytes: Bx,
          gpuBytes: Kx,
          storedChunks: Hx,
          totalBytes: ox
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: xx,
          budgetBytes: Ex,
          shedAt: Hx
        } = this;
        return !(null === xx || null === Ex || xx.totalBytes < Ex || null !== Hx && xx.totalBytes < Hx + fx) && (this.shedAt = xx.totalBytes, !0)
      }
      describe() {
        const {
          estimate: xx,
          budgetBytes: Ex
        } = this;
        return null === xx ? null : `estimate ${(0,Kx.g)(xx.totalBytes)} MiB of budget ${null===Ex?"none":(0,Kx.g)(Ex)}: wasm ${(0,Kx.g)(xx.wasmBytes)} js ${(0,Kx.g)(xx.jsHeapBytes)} gpu ${(0,Kx.g)(xx.gpuBytes)} chunks ${xx.storedChunks}`
      }
      snapshot() {
        const {
          estimate: xx,
          budgetBytes: Ex
        } = this;
        return {
          ...null === xx ? {} : {
            footprintMiB: Number((0, Kx.g)(xx.totalBytes)),
            footprintJsMiB: Number((0, Kx.g)(xx.jsHeapBytes)),
            gpuMiB: Number((0, Kx.g)(xx.gpuBytes)),
            storedChunks: xx.storedChunks
          },
          footprintBudgetMiB: null === Ex ? -1 : Number((0, Kx.g)(Ex))
        }
      }
    }
  },
  40015: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => bx,
      i: () => ax,
      j: () => dx,
      m: () => tx,
      u: () => hx
    });
    var Kx = Hx(39739),
      rx = Hx(40002);
    const vx = 64 * Kx.b,
      Bx = 40 * Kx.e,
      ox = 36 * Kx.e,
      fx = 20 * Kx.e,
      cx = 2 * Kx.e,
      Tx = 5 * Kx.e;

    function px(xx) {
      return "footprint" !== xx && "gcPressure" !== xx
    }

    function hx(xx) {
      return px(xx) ? "wasm memory was refused" : "gcPressure" === xx ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Px = 2 * Kx.e,
      Zx = 4 * Kx.e,
      jx = 35 * Kx.e + Px + Zx,
      Yx = 6.5 * Kx.e,
      Sx = 132.5 * Kx.b;

    function dx(xx) {
      const Ex = Yx + (0, rx.l)(xx) + xx * Sx;
      return Math.ceil((2 * jx + Ex) / vx) * vx
    }
    dx(rx.d), Kx.e, Kx.e, Kx.e;
    const Gx = {
        targetBytes: Bx,
        leastBytes: fx
      },
      ux = {
        targetBytes: ox,
        leastBytes: fx
      };

    function ax(xx) {
      return xx >= rx.d ? Gx : ux
    }
    const Rx = 2 * vx;

    function tx(xx, Ex, Hx) {
      return xx + Ex + Rx > Hx
    }
    const Ax = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? xx => {
        requestIdleCallback(xx)
      } : null
    };
    class bx {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ax;
        this.memory = xx, this.readPeakStoredChunks = Ex, this.onError = Hx, this.clock = Kx, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(xx, Ex, Hx) {
        this.shedding = {
          shed: xx,
          Dp: Ex,
          readDistanceInUse: Hx
        }
      }
      get shedCount() {
        return this.sheds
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
      ceilingMayRefuse(xx, Ex) {
        var Hx;
        return tx(this.memory.memoryBytes(), xx, null !== (Hx = this.ceilingBytes) && void 0 !== Hx ? Hx : Ex)
      }
      reserveAtJoin(xx) {
        let {
          targetBytes: Ex,
          leastBytes: Hx
        } = xx;
        const Kx = this.memory.memoryBytes(),
          rx = Kx + Hx,
          vx = Math.max(Ex + (this.ballastOn() ? Tx : 0), rx),
          Bx = this.call((() => this.memory.reserveUpFront(vx) ? "target" : vx > rx && this.memory.reserveUpFront(rx) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Bx) {
          const xx = "least" === Bx ? `took ${rx} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${vx} bytes was refused at ${Kx} bytes; ${xx}`)
        }
        return this.joinReserveTaken = Bx, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Bx && this.shedFor("joinReserve"), "none" !== Bx
      }
      afterFrame() {
        if (this.stopped) return;
        const xx = this.clock.now(),
          Ex = null !== this.stepsHeldUntil && xx >= this.stepsHeldUntil;
        if (Ex && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && xx >= this.ballastCheckAt && (this.takeBallast(xx), this.stopped)) return;
        const Hx = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Kx = Ex && "now" === Hx ? "none" : Hx,
          {
            requestIdle: rx
          } = this.clock;
        "now" === Kx || null !== this.pendingSince && xx - this.pendingSince >= 500 ? this.step() : "idle" === Kx && null === this.pendingSince && (null === rx ? this.step() : (this.pendingSince = xx, rx((() => {
          null !== this.pendingSince && this.step()
        })))), xx - this.statsAt >= 1e3 && (this.statsAt = xx, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(xx))
      }
      refreshStats() {
        this.call((() => {
          var xx, Ex;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Ex = this.shedding.readDistanceInUse()) && void 0 !== Ex ? Ex : this.distanceInUse);
          null === (xx = this.footprint) || void 0 === xx || xx.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(xx, Ex) {
        this.noteWorker(`Mesh${xx}`, Ex)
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
      noteWorker(xx, Ex) {
        const Hx = this.workers.get(xx);
        null !== Hx && void 0 !== Hx && Hx.gone && (this.replacedRefusals.reserves += Hx.stats.reservesRefused, this.replacedRefusals.allocations += Hx.stats.allocationsRefused), this.workers.set(xx, {
          stats: Ex,
          gone: !1
        })
      }
      workerGone(xx) {
        const Ex = this.workers.get(xx);
        Ex && (Ex.gone = !0)
      }
      details() {
        var xx, Ex;
        const Hx = this.memory.memoryBytes(),
          rx = {
            wasmMemoryNow: `${(0,Kx.g)(Hx)} MiB`,
            wasmMemoryMiB: String(Math.floor(Hx / Kx.e))
          };
        null !== this.joinReserveTaken && (rx.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (rx.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const vx = this.main;
        if (vx) {
          rx.wasmMemoryMain = Qx(vx);
          const xx = Math.max(0, vx.peakLiveBytes - this.ballastPeakBytes),
            Ex = 0 === this.peakStoredChunks ? "-" : (xx / this.peakStoredChunks / Kx.b).toFixed(1);
          rx.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Ex} KiB`
        }
        for (const [Kx, {
            stats: ox,
            gone: fx
          }] of this.workers) rx[`wasmMemory${Kx}`] = Qx(ox) + (fx ? " (gone)" : "");
        const Bx = null !== (xx = null === (Ex = this.footprint) || void 0 === Ex ? void 0 : Ex.describe()) && void 0 !== xx ? xx : null;
        return null !== Bx && (rx.wasmMemoryFootprint = Bx), rx
      }
      pageKillSnapshot() {
        var xx, Ex, Hx, rx, vx;
        let Bx = (null !== (xx = null === (Ex = this.main) || void 0 === Ex ? void 0 : Ex.reservesRefused) && void 0 !== xx ? xx : 0) + this.replacedRefusals.reserves,
          ox = (null !== (Hx = null === (rx = this.main) || void 0 === rx ? void 0 : rx.allocationsRefused) && void 0 !== Hx ? Hx : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Kx
          }
          of this.workers.values()) Bx += Kx.reservesRefused, ox += Kx.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Kx.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Kx.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Bx,
          refusedAllocations: ox,
          sheds: this.sheds,
          ...null === (vx = this.footprint) || void 0 === vx ? void 0 : vx.snapshot()
        }
      }
      workersMemoryBytes() {
        let xx = 0;
        for (const {
            stats: Ex,
            gone: Hx
          }
          of this.workers.values()) xx += Hx ? 0 : Ex.memoryBytes;
        return xx
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(xx) {
        const Ex = this.gcPressure;
        if (null === Ex) return;
        if (null !== Ex.nextAt || "undefined" !== typeof document && document.hidden || (Ex.nextAt = xx + 6e4), null === Ex.nextAt || xx < Ex.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Hx = Ex.highEpisode();
        null !== Hx && Hx !== Ex.shedEpisode && (Ex.shedEpisode = Hx, Ex.nextAt = xx + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(cx)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(xx) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = xx + 1e3;
        const Ex = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Ex)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(xx) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${xx}: frames grow on demand from here`)
      }
      shedFor(xx) {
        const {
          shedding: Ex
        } = this;
        if (null === Ex) return;
        this.pendingSince = null;
        const Hx = this.call((() => Ex.shed(xx)), null);
        if (this.stopped) return;
        if (null === Hx) return void(px(xx) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Hx, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Kx = "gcPressure" === xx ? ++this.gcSheds : this.sheds - this.gcSheds;
        Ex.Dp(xx, Kx, this.details())
      }
      call(xx, Ex) {
        if (this.stopped) return Ex;
        try {
          return xx()
        } catch (Hx) {
          return this.stop(), this.onError(Hx), Ex
        }
      }
    }

    function Qx(xx) {
      const Ex = (xx, Ex) => `${xx}/${(0,Kx.g)(Ex)}`;
      return `memory ${(0,Kx.g)(xx.memoryBytes)} live ${(0,Kx.g)(xx.liveBytes)} peak ${(0,Kx.g)(xx.peakLiveBytes)} unused ${(0,Kx.g)(xx.unusedBytes)} ceiling ${(0,Kx.g)(xx.ceilingBytes)} MiB; grows upFront ${Ex(xx.grows.upFront,xx.grownBytes.upFront)} ahead ${Ex(xx.grows.ahead,xx.grownBytes.ahead)} inFrame ${Ex(xx.grows.onDemandInFrame,xx.grownBytes.onDemandInFrame)} other ${Ex(xx.grows.onDemand,xx.grownBytes.onDemand)}; refused reserves ${xx.reservesRefused} allocations ${xx.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);