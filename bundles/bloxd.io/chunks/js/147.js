export const id = 147;
export const ids = [147];
export const modules = {
  8568: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Px,
      i: () => Ux
    });
    var Zx = gx(1233);
    class Px extends Error {
      constructor(xx) {
        super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
      }
    }
    const Ux = new class {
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
        return this.count > 0 || xx.aborted ? Promise.resolve(!xx.aborted) : new Promise((px => {
          const gx = () => {
            this.waiting.delete(gx), px(!xx.aborted)
          };
          this.waiting.add(gx), xx.addEventListener("abort", gx, {
            once: !0
          })
        }))
      }
    };
    class bx {
      constructor(xx) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Zx.b(45e3, xx), this.slow = new Zx.b(8e3, (() => {
          this.countedSlow = !0, Ux.add()
        }))
      }
      restart() {
        Ux.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Ux.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Ux.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Ux.remove())
      }
    }
  },
  39179: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      f: () => Px,
      h: () => Ux,
      k: () => bx
    });
    const Zx = 1024,
      Px = 1024 * Zx;

    function Ux(xx) {
      return 2 ** Math.floor(Math.log2(Math.max(1, xx / Px)))
    }

    function bx(xx) {
      return (xx / Px).toFixed(1)
    }
  },
  39483: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      e: () => fx,
      h: () => Fx,
      l: () => bx,
      p: () => zx,
      r: () => kx,
      u: () => ax
    });
    var Zx = gx(909);
    const Px = 32 * gx(39179).f,
      Ux = 6144,
      bx = 4608,
      Fx = 512,
      fx = function() {
        const xx = ax(Zx.f.maxChunkHorizAddDistance + 1, Zx.f.maxChunkVertAddDistance + 1);
        let px = xx;
        for (; sx(px) < xx;) px++;
        return px
      }();

    function zx(xx) {
      return Math.floor(Px * xx / Ux)
    }

    function kx(xx) {
      const px = sx(xx);
      let gx = Zx.f.maxChunkHorizAddDistance,
        Px = Zx.f.maxChunkVertAddDistance;
      if (ax(gx + 1, Px + 1) <= px) return null;
      for (; ax(gx + 1, Px + 1) > px && (gx > 0 || Px > 0);) gx > Px ? gx-- : Px--;
      return {
        horizontal: gx,
        vertical: Px
      }
    }

    function sx(xx) {
      return xx - Math.floor(xx / 6)
    }

    function ax(xx, px) {
      const gx = Math.max(xx, px);
      let Zx = 0;
      for (let Px = -gx; Px <= gx; Px++)
        for (let Ux = -gx; Ux <= gx; Ux++)
          for (let bx = -gx; bx <= gx; bx++) wx(xx, px, Px, Ux, bx) && Zx++;
      return Zx
    }

    function wx(xx, px, gx, Zx, Px) {
      const Ux = gx * gx + Px * Px;
      return xx === px ? Ux + Zx * Zx <= xx * xx : xx > px ? Math.abs(Zx) <= px && Ux + Zx * Zx <= xx * xx : Ux <= xx * xx && Ux + Zx * Zx <= px * px
    }
  },
  39475: (xx, px, gx) => {
    gx.d(px, {
      d: () => Cx,
      h: () => ux,
      j: () => Sx,
      n: () => Gx,
      q: () => Qx,
      s: () => Mx,
      t: () => Ox
    });
    var Zx = gx(909),
      Px = gx(110),
      Ux = gx(825),
      bx = gx(986),
      Fx = gx(5056),
      fx = gx(5917),
      zx = gx(1052),
      kx = gx(1078),
      sx = gx(5926),
      ax = gx(5940),
      wx = gx(39483),
      Nx = gx(39485),
      lx = gx(39492);
    const Ix = 1048576,
      cx = 1024 * Ix,
      vx = 400 * Ix,
      dx = 147456,
      Yx = .5,
      qx = 2048,
      hx = 1.5 * cx,
      nx = 768 * Ix;

    function ox(xx, px) {
      const {
        os: gx,
        deviceMemory: Zx
      } = xx;
      if ("ios" === gx) switch ((0, bx.c)(xx)) {
        case "ipad_m":
          return {
            footprintBytes: Tx(wx.c, px), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: nx, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: hx, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: nx, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Zx && Number.isFinite(Zx) && Zx > 0 ? {
        footprintBytes: Zx * cx * Yx,
        basis: `memory-${Zx}`,
        namesLimit: !0
      } : "android" === gx ? {
        footprintBytes: nx,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Tx(wx.l, px),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Lx(xx) {
      var px;
      return vx + (0, Nx.j)(null !== (px = xx.jsFloor) && void 0 !== px ? px : null) - Nx.i
    }

    function Tx(xx) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx) + xx * dx
    }

    function Cx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dx(),
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux.siteUsed;
      if ("android" !== xx.os || "mobileAndroid" === px) return !0;
      const {
        footprintBytes: gx,
        basis: Zx
      } = ox(xx, Lx(xx));
      return "android" === Zx || gx > 2 * cx
    }

    function Hx(xx, px) {
      const gx = Math.min(xx, Tx(wx.c, px));
      return px + Math.max(0, gx - px) / 2
    }

    function Bx(xx, px, gx) {
      var Px, Ux, bx, fx, zx;
      let kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Nx = Lx(xx);
      let {
        footprintBytes: lx,
        basis: Ix,
        namesLimit: cx
      } = ox(xx, Nx);
      gx && (lx = Hx(lx, Nx), Ix += "+killed", cx = !0), null !== px && Tx(px, Nx) < lx && (lx = Tx(px, Nx), Ix += "+learned", cx = !0), Ix += (0, ax.y)(null !== (Px = xx.x32) && void 0 !== Px ? Px : null) + (0, sx.d)(null !== (Ux = xx.lowRam) && void 0 !== Ux ? Ux : null) + (0, Fx.f)(null !== (bx = xx.jsFloor) && void 0 !== bx ? bx : null), "fix" === xx.x32 && Tx(qx, Nx) < lx && (lx = Tx(qx, Nx), cx = !0), kx && (lx = Hx(lx, Nx), Ix += "+refused", cx = !0);
      const Yx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx;
          const gx = Math.floor((xx - px) / dx);
          return Math.min(wx.c, Math.max(wx.h, gx))
        }(lx, Nx),
        hx = cx && Yx < wx.c ? Math.min(Yx, wx.e) : Yx,
        nx = (0, wx.r)(hx);
      return {
        footprintBytes: lx,
        shedFootprintBytes: cx ? Math.max(lx, Tx(hx, Nx)) : null,
        chunkCap: hx,
        maxHorizDistance: null !== (fx = null === nx || void 0 === nx ? void 0 : nx.horizontal) && void 0 !== fx ? fx : Zx.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (zx = null === nx || void 0 === nx ? void 0 : nx.vertical) && void 0 !== zx ? zx : Zx.f.maxChunkVertAddDistance,
        basis: Ix
      }
    }
    let ex = null,
      Xx = null,
      yx = null;

    function Dx() {
      var xx, px, gx;
      return ex ??= {
        os: (0, Px.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, bx.d)()
      }, {
        ...ex,
        x32: null !== (xx = (0, ax.u)()) && void 0 !== xx ? xx : void 0,
        lowRam: null !== (px = (0, sx.c)()) && void 0 !== px ? px : void 0,
        jsFloor: null !== (gx = (0, Fx.d)()) && void 0 !== gx ? gx : void 0
      }
    }

    function Jx() {
      return Bx(Dx(), (0, fx.c)(), (0, zx.F)("wasm").length > 0, Ox())
    }

    function Qx() {
      return yx ??= (0, lx.o)(Bx(Dx(), null, !1, Ox()).chunkCap), yx
    }
    const Kx = "wasmMemoryRecord",
      Wx = {
        halvedAt: null,
        reloadSpent: !1
      };

    function tx() {
      let xx = null;
      try {
        var px;
        xx = JSON.parse(null !== (px = (0, kx.m)((0, kx.t)(), Kx)) && void 0 !== px ? px : "null")
      } catch {
        return Wx
      }
      if ("object" !== typeof xx || null === xx) return Wx;
      const {
        halvedAt: gx,
        reloadSpent: Zx
      } = xx;
      return {
        halvedAt: "number" === typeof gx && Number.isFinite(gx) ? gx : null,
        reloadSpent: !0 === Zx
      }
    }

    function Ox() {
      return null !== tx().halvedAt
    }

    function Vx(xx) {
      const px = (0, kx.t)(),
        gx = JSON.stringify(xx);
      try {
        null === px || void 0 === px || px.setItem(Kx, gx)
      } catch {
        return !1
      }
      return (0, kx.m)(px, Kx) === gx
    }

    function Mx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const gx = tx();
      return null === gx.halvedAt ? Vx({
        halvedAt: xx,
        reloadSpent: px
      }) ? (yx = null, Xx = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : gx.reloadSpent ? "spent" : Vx({
        ...gx,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Gx() {
      return Xx ??= Jx(), Xx
    }

    function Sx() {
      var xx;
      return (null !== (xx = Xx) && void 0 !== xx ? xx : Jx()).basis
    }

    function ux(xx, px) {
      return xx.setChunkCap(px.chunkCap)
    }
  },
  39485: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      i: () => bx,
      j: () => kx,
      k: () => zx
    });
    var Zx = gx(39179);
    const Px = 216 * Zx.f,
      Ux = 92 * Zx.c,
      bx = 64 * Zx.f,
      Fx = 136 * Zx.f,
      fx = 16 * Zx.f;

    function zx() {
      var xx, px;
      return null !== (xx = null === (px = performance.memory) || void 0 === px ? void 0 : px.RY) && void 0 !== xx ? xx : null
    }

    function kx(xx) {
      return "floor" === xx ? Fx : bx
    }
    class sx {
      constructor(xx, px) {
        this.budgetBytes = xx, this.reads = px, this.estimate = null, this.shedAt = null
      }
      read(xx) {
        var px;
        const gx = this.reads.storedChunks(),
          Zx = this.reads.gpuBytes(),
          bx = Math.max(null !== (px = this.reads.jsHeapBytes()) && void 0 !== px ? px : 0, this.reads.jsHeapFloorBytes),
          Fx = Px + xx + bx + Zx + gx * Ux;
        this.estimate = {
          wasmBytes: xx,
          jsHeapBytes: bx,
          gpuBytes: Zx,
          storedChunks: gx,
          totalBytes: Fx
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: xx,
          budgetBytes: px,
          shedAt: gx
        } = this;
        return !(null === xx || null === px || xx.totalBytes < px || null !== gx && xx.totalBytes < gx + fx) && (this.shedAt = xx.totalBytes, !0)
      }
      describe() {
        const {
          estimate: xx,
          budgetBytes: px
        } = this;
        return null === xx ? null : `estimate ${(0,Zx.k)(xx.totalBytes)} MiB of budget ${null===px?"none":(0,Zx.k)(px)}: wasm ${(0,Zx.k)(xx.wasmBytes)} js ${(0,Zx.k)(xx.jsHeapBytes)} gpu ${(0,Zx.k)(xx.gpuBytes)} chunks ${xx.storedChunks}`
      }
      snapshot() {
        const {
          estimate: xx,
          budgetBytes: px
        } = this;
        return {
          ...null === xx ? {} : {
            footprintMiB: Number((0, Zx.k)(xx.totalBytes)),
            footprintJsMiB: Number((0, Zx.k)(xx.jsHeapBytes)),
            gpuMiB: Number((0, Zx.k)(xx.gpuBytes)),
            storedChunks: xx.storedChunks
          },
          footprintBudgetMiB: null === px ? -1 : Number((0, Zx.k)(px))
        }
      }
    }
  },
  39492: (xx, px, gx) => {
    gx.d(px, {
      e: () => Tx,
      i: () => qx,
      j: () => sx,
      l: () => hx,
      o: () => vx,
      p: () => ox,
      t: () => Lx,
      u: () => ax
    });
    var Zx = gx(39179),
      Px = gx(39483);
    const Ux = 64 * Zx.c,
      bx = 40 * Zx.f,
      Fx = 36 * Zx.f,
      fx = 20 * Zx.f,
      zx = 2 * Zx.f,
      kx = 5 * Zx.f;

    function sx(xx) {
      return "footprint" !== xx && "gcPressure" !== xx
    }

    function ax(xx) {
      return sx(xx) ? "wasm memory was refused" : "gcPressure" === xx ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const wx = 2 * Zx.f,
      Nx = 4 * Zx.f,
      lx = 35 * Zx.f + wx + Nx,
      Ix = 6.5 * Zx.f,
      cx = 132.5 * Zx.c;

    function vx(xx) {
      const px = Ix + (0, Px.p)(xx) + xx * cx;
      return Math.ceil((2 * lx + px) / Ux) * Ux
    }
    vx(Px.c), Zx.f, Zx.f, Zx.f;
    const dx = {
        targetBytes: bx,
        leastBytes: fx
      },
      Yx = {
        targetBytes: Fx,
        leastBytes: fx
      };

    function qx(xx) {
      return {
        targetBytes: xx,
        leastBytes: 0
      }
    }

    function hx(xx) {
      return xx >= Px.c ? dx : Yx
    }
    const nx = 2 * Ux;

    function ox(xx, px, gx) {
      return xx + px + nx > gx
    }
    const Lx = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? xx => {
        requestIdleCallback(xx)
      } : null
    };
    class Tx {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lx;
        this.memory = xx, this.readPeakStoredChunks = px, this.onError = gx, this.clock = Zx, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(xx, px, gx) {
        this.shedding = {
          shed: xx,
          Fs: px,
          readDistanceInUse: gx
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
      ceilingMayRefuse(xx, px) {
        var gx;
        return ox(this.memory.memoryBytes(), xx, null !== (gx = this.ceilingBytes) && void 0 !== gx ? gx : px)
      }
      reserveAtJoin(xx) {
        let {
          targetBytes: px,
          leastBytes: gx
        } = xx;
        const Zx = this.memory.memoryBytes(),
          Px = Zx + gx,
          Ux = Math.max(px + (this.ballastOn() ? kx : 0), Px),
          bx = this.call((() => this.memory.reserveUpFront(Ux) ? "target" : Ux > Px && this.memory.reserveUpFront(Px) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== bx) {
          const xx = "least" === bx ? `took ${Px} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Ux} bytes was refused at ${Zx} bytes; ${xx}`)
        }
        return this.joinReserveTaken = bx, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== bx && this.shedFor("joinReserve"), "none" !== bx
      }
      afterFrame() {
        if (this.stopped) return;
        const xx = this.clock.now(),
          px = null !== this.stepsHeldUntil && xx >= this.stepsHeldUntil;
        if (px && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && xx >= this.ballastCheckAt && (this.takeBallast(xx), this.stopped)) return;
        const gx = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Zx = px && "now" === gx ? "none" : gx,
          {
            requestIdle: Px
          } = this.clock;
        "now" === Zx || null !== this.pendingSince && xx - this.pendingSince >= 500 ? this.step() : "idle" === Zx && null === this.pendingSince && (null === Px ? this.step() : (this.pendingSince = xx, Px((() => {
          null !== this.pendingSince && this.step()
        })))), xx - this.statsAt >= 1e3 && (this.statsAt = xx, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(xx))
      }
      refreshStats() {
        this.call((() => {
          var xx, px;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (px = this.shedding.readDistanceInUse()) && void 0 !== px ? px : this.distanceInUse);
          null === (xx = this.footprint) || void 0 === xx || xx.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(xx, px) {
        this.noteWorker(`Mesh${xx}`, px)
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
      noteWorker(xx, px) {
        const gx = this.workers.get(xx);
        null !== gx && void 0 !== gx && gx.gone && (this.replacedRefusals.reserves += gx.stats.reservesRefused, this.replacedRefusals.allocations += gx.stats.allocationsRefused), this.workers.set(xx, {
          stats: px,
          gone: !1
        })
      }
      workerGone(xx) {
        const px = this.workers.get(xx);
        px && (px.gone = !0)
      }
      details() {
        var xx, px;
        const gx = this.memory.memoryBytes(),
          Px = {
            wasmMemoryNow: `${(0,Zx.k)(gx)} MiB`,
            wasmMemoryMiB: String(Math.floor(gx / Zx.f))
          };
        null !== this.joinReserveTaken && (Px.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Px.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Ux = this.main;
        if (Ux) {
          Px.wasmMemoryMain = Cx(Ux);
          const xx = Math.max(0, Ux.peakLiveBytes - this.ballastPeakBytes),
            px = 0 === this.peakStoredChunks ? "-" : (xx / this.peakStoredChunks / Zx.c).toFixed(1);
          Px.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${px} KiB`
        }
        for (const [Zx, {
            stats: Fx,
            gone: fx
          }] of this.workers) Px[`wasmMemory${Zx}`] = Cx(Fx) + (fx ? " (gone)" : "");
        const bx = null !== (xx = null === (px = this.footprint) || void 0 === px ? void 0 : px.describe()) && void 0 !== xx ? xx : null;
        return null !== bx && (Px.wasmMemoryFootprint = bx), Px
      }
      pageKillSnapshot() {
        var xx, px, gx, Px, Ux;
        let bx = (null !== (xx = null === (px = this.main) || void 0 === px ? void 0 : px.reservesRefused) && void 0 !== xx ? xx : 0) + this.replacedRefusals.reserves,
          Fx = (null !== (gx = null === (Px = this.main) || void 0 === Px ? void 0 : Px.allocationsRefused) && void 0 !== gx ? gx : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Zx
          }
          of this.workers.values()) bx += Zx.reservesRefused, Fx += Zx.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Zx.k)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Zx.k)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: bx,
          refusedAllocations: Fx,
          sheds: this.sheds,
          ...null === (Ux = this.footprint) || void 0 === Ux ? void 0 : Ux.snapshot()
        }
      }
      workersMemoryBytes() {
        let xx = 0;
        for (const {
            stats: px,
            gone: gx
          }
          of this.workers.values()) xx += gx ? 0 : px.memoryBytes;
        return xx
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(xx) {
        const px = this.gcPressure;
        if (null === px) return;
        if (null !== px.nextAt || "undefined" !== typeof document && document.hidden || (px.nextAt = xx + 6e4), null === px.nextAt || xx < px.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const gx = px.highEpisode();
        null !== gx && gx !== px.shedEpisode && (px.shedEpisode = gx, px.nextAt = xx + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(zx)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(xx) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = xx + 1e3;
        const px = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, px)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(xx) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${xx}: frames grow on demand from here`)
      }
      shedFor(xx) {
        const {
          shedding: px
        } = this;
        if (null === px) return;
        this.pendingSince = null;
        const gx = this.call((() => px.shed(xx)), null);
        if (this.stopped) return;
        if (null === gx) return void(sx(xx) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = gx, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Zx = "gcPressure" === xx ? ++this.gcSheds : this.sheds - this.gcSheds;
        px.Fs(xx, Zx, this.details())
      }
      call(xx, px) {
        if (this.stopped) return px;
        try {
          return xx()
        } catch (gx) {
          return this.stop(), this.onError(gx), px
        }
      }
    }

    function Cx(xx) {
      const px = (xx, px) => `${xx}/${(0,Zx.k)(px)}`;
      return `memory ${(0,Zx.k)(xx.memoryBytes)} live ${(0,Zx.k)(xx.liveBytes)} peak ${(0,Zx.k)(xx.peakLiveBytes)} unused ${(0,Zx.k)(xx.unusedBytes)} ceiling ${(0,Zx.k)(xx.ceilingBytes)} MiB; grows upFront ${px(xx.grows.upFront,xx.grownBytes.upFront)} ahead ${px(xx.grows.ahead,xx.grownBytes.ahead)} inFrame ${px(xx.grows.onDemandInFrame,xx.grownBytes.onDemandInFrame)} other ${px(xx.grows.onDemand,xx.grownBytes.onDemand)}; refused reserves ${xx.reservesRefused} allocations ${xx.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);