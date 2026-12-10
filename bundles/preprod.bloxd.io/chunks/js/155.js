export const id = 155;
export const ids = [155];
export const modules = {
  8699: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      e: () => xr,
      h: () => Vr
    });
    var mr = or(1079);
    class xr extends Error {
      constructor(rr) {
        super("The game server didn't answer in time"), this.leg = rr, this.name = "SeatRequestTimedOut"
      }
    }
    const Vr = new class {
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
        for (const rr of this.waiting) rr()
      }
      remove() {
        this.count--
      }
      whenSlow(rr) {
        return this.count > 0 || rr.aborted ? Promise.resolve(!rr.aborted) : new Promise((Wr => {
          const or = () => {
            this.waiting.delete(or), Wr(!rr.aborted)
          };
          this.waiting.add(or), rr.addEventListener("abort", or, {
            once: !0
          })
        }))
      }
    };
    class Zr {
      constructor(rr) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new mr.e(45e3, rr), this.slow = new mr.e(8e3, (() => {
          this.countedSlow = !0, Vr.add()
        }))
      }
      restart() {
        Vr.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Vr.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Vr.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Vr.remove())
      }
    }
  },
  39532: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      c: () => xr,
      e: () => Vr
    });
    const mr = 1024,
      xr = 1024 * mr;

    function Vr(rr) {
      return (rr / xr).toFixed(1)
    }
  },
  39786: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      f: () => Rr,
      j: () => dr,
      n: () => Zr,
      p: () => gr,
      q: () => Xr
    });
    var mr = or(860);
    const xr = 32 * or(39532).c,
      Vr = 6144,
      Zr = 4608,
      dr = 512,
      Rr = function() {
        const rr = Sr(mr.c.maxChunkHorizAddDistance + 1, mr.c.maxChunkVertAddDistance + 1);
        let Wr = rr;
        for (; nr(Wr) < rr;) Wr++;
        return Wr
      }();

    function gr(rr) {
      return Math.floor(xr * rr / Vr)
    }

    function Xr(rr) {
      const Wr = nr(rr);
      let or = mr.c.maxChunkHorizAddDistance,
        xr = mr.c.maxChunkVertAddDistance;
      if (Sr(or + 1, xr + 1) <= Wr) return null;
      for (; Sr(or + 1, xr + 1) > Wr && (or > 0 || xr > 0);) or > xr ? or-- : xr--;
      return {
        horizontal: or,
        vertical: xr
      }
    }

    function nr(rr) {
      return rr - Math.floor(rr / 6)
    }

    function Sr(rr, Wr) {
      const or = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Wr >= 2 && rr >= 2.5,
        mr = Math.max(rr, Wr);
      let xr = 0;
      for (let Vr = -mr; Vr <= mr; Vr++)
        for (let Zr = -mr; Zr <= mr; Zr++)
          for (let dr = -mr; dr <= mr; dr++) Er(rr, Wr, Vr, or && 1 === Math.abs(Zr) ? 0 : Zr, dr) && xr++;
      return xr
    }

    function Er(rr, Wr, or, mr, xr) {
      const Vr = or * or + xr * xr;
      return rr === Wr ? Vr + mr * mr <= rr * rr : rr > Wr ? Math.abs(mr) <= Wr && Vr + mr * mr <= rr * rr : Vr <= rr * rr && Vr + mr * mr <= Wr * Wr
    }
  },
  39781: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => wr,
      h: () => Yr,
      i: () => Tr,
      j: () => ur,
      m: () => er,
      o: () => Hr,
      s: () => Jr
    });
    var mr = or(860),
      xr = or(103),
      Vr = or(773),
      Zr = or(917),
      dr = or(5348),
      Rr = or(6172),
      gr = or(1133),
      Xr = or(1465),
      nr = or(6176),
      Sr = or(2770),
      Er = or(6185),
      Br = or(39786),
      Nr = or(39791),
      Ur = or(39798);
    const zr = 1048576,
      Dr = 1024 * zr,
      pr = 400 * zr,
      Kr = 147456,
      Lr = .5,
      lr = 2048,
      Qr = 1.5 * Dr,
      Fr = 768 * zr,
      ar = 560 * zr;

    function Cr(rr, Wr) {
      const {
        os: or,
        deviceMemory: mr
      } = rr;
      if (rr.oldIosLowMem) return {
        footprintBytes: ar,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === or) switch ((0, Zr.g)(rr)) {
        case "ipad_m":
          return {
            footprintBytes: fr(Br.b, Wr), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Fr, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Qr, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Fr, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof mr && Number.isFinite(mr) && mr > 0 ? {
        footprintBytes: mr * Dr * Lr,
        basis: `memory-${mr}`,
        namesLimit: !0
      } : "android" === or ? {
        footprintBytes: Fr,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: fr(Br.n, Wr),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Ar(rr) {
      var Wr;
      return pr + (0, Nr.i)(null !== (Wr = rr.jsFloor) && void 0 !== Wr ? Wr : null) - Nr.g
    }

    function fr(rr) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr) + rr * Kr
    }

    function wr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gr(),
        Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.siteUsed;
      if ("android" !== rr.os || "mobileAndroid" === Wr) return !0;
      const {
        footprintBytes: or,
        basis: mr
      } = Cr(rr, Ar(rr));
      return "android" === mr || or > 2 * Dr
    }

    function Or(rr, Wr) {
      const or = Math.min(rr, fr(Br.b, Wr));
      return Wr + Math.max(0, or - Wr) / 2
    }

    function kr(rr, Wr, or) {
      var xr, Vr, Zr, Rr, gr;
      let Xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Sr = Ar(rr);
      let {
        footprintBytes: Nr,
        basis: Ur,
        namesLimit: zr
      } = Cr(rr, Sr);
      or && (Nr = Or(Nr, Sr), Ur += "+killed", zr = !0), null !== Wr && fr(Wr, Sr) < Nr && (Nr = fr(Wr, Sr), Ur += "+learned", zr = !0), Ur += (0, Er.H)(null !== (xr = rr.x32) && void 0 !== xr ? xr : null) + (0, nr.g)(null !== (Vr = rr.lowRam) && void 0 !== Vr ? Vr : null) + (0, dr.f)(null !== (Zr = rr.jsFloor) && void 0 !== Zr ? Zr : null), "fix" === rr.x32 && fr(lr, Sr) < Nr && (Nr = fr(lr, Sr), zr = !0), Xr && (Nr = Or(Nr, Sr), Ur += "+refused", zr = !0);
      const Dr = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr;
          const or = Math.floor((rr - Wr) / Kr);
          return Math.min(Br.b, Math.max(Br.j, or))
        }(Nr, Sr),
        Lr = zr && Dr < Br.b ? Math.min(Dr, Br.f) : Dr,
        Qr = (0, Br.q)(Lr);
      return {
        footprintBytes: Nr,
        shedFootprintBytes: zr ? Math.max(Nr, fr(Lr, Sr)) : null,
        chunkCap: Lr,
        maxHorizDistance: null !== (Rr = null === Qr || void 0 === Qr ? void 0 : Qr.horizontal) && void 0 !== Rr ? Rr : mr.c.maxChunkHorizAddDistance,
        maxVertDistance: null !== (gr = null === Qr || void 0 === Qr ? void 0 : Qr.vertical) && void 0 !== gr ? gr : mr.c.maxChunkVertAddDistance,
        basis: Ur
      }
    }
    let hr = null,
      cr = null,
      br = null;

    function Gr() {
      var rr, Wr, or;
      return hr ??= {
        os: (0, xr.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Zr.k)(),
        oldIosLowMem: (0, Sr.k)()
      }, {
        ...hr,
        x32: null !== (rr = (0, Er.E)()) && void 0 !== rr ? rr : void 0,
        lowRam: null !== (Wr = (0, nr.f)()) && void 0 !== Wr ? Wr : void 0,
        jsFloor: null !== (or = (0, dr.b)()) && void 0 !== or ? or : void 0
      }
    }

    function tr() {
      return kr(Gr(), (0, Rr.i)(), (0, gr.T)("wasm").length > 0, Jr())
    }

    function er() {
      return br ??= (0, Ur.j)(kr(Gr(), null, !1, Jr()).chunkCap), br
    }
    const Ir = "wasmMemoryRecord",
      vr = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Mr() {
      let rr = null;
      try {
        var Wr;
        rr = JSON.parse(null !== (Wr = (0, Xr.i)((0, Xr.p)(), Ir)) && void 0 !== Wr ? Wr : "null")
      } catch {
        return vr
      }
      if ("object" !== typeof rr || null === rr) return vr;
      const {
        halvedAt: or,
        reloadSpent: mr
      } = rr;
      return {
        halvedAt: "number" === typeof or && Number.isFinite(or) ? or : null,
        reloadSpent: !0 === mr
      }
    }

    function Jr() {
      return null !== Mr().halvedAt
    }

    function qr(rr) {
      const Wr = (0, Xr.p)(),
        or = JSON.stringify(rr);
      try {
        null === Wr || void 0 === Wr || Wr.setItem(Ir, or)
      } catch {
        return !1
      }
      return (0, Xr.i)(Wr, Ir) === or
    }

    function Hr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const or = Mr();
      return null === or.halvedAt ? qr({
        halvedAt: rr,
        reloadSpent: Wr
      }) ? (br = null, cr = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : or.reloadSpent ? "spent" : qr({
        ...or,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function ur() {
      return cr ??= tr(), cr
    }

    function Tr() {
      var rr;
      return (null !== (rr = cr) && void 0 !== rr ? rr : tr()).basis
    }

    function Yr(rr, Wr) {
      return rr.setChunkCap(Wr.chunkCap)
    }
  },
  39791: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      g: () => Zr,
      i: () => Xr,
      k: () => gr
    });
    var mr = or(39532);
    const xr = 216 * mr.c,
      Vr = 92 * mr.b,
      Zr = 64 * mr.c,
      dr = 136 * mr.c,
      Rr = 16 * mr.c;

    function gr() {
      var rr, Wr;
      return null !== (rr = null === (Wr = performance.memory) || void 0 === Wr ? void 0 : Wr.Qp) && void 0 !== rr ? rr : null
    }

    function Xr(rr) {
      return "floor" === rr ? dr : Zr
    }
    class nr {
      constructor(rr, Wr) {
        this.budgetBytes = rr, this.reads = Wr, this.estimate = null, this.shedAt = null
      }
      read(rr) {
        var Wr;
        const or = this.reads.storedChunks(),
          mr = this.reads.gpuBytes(),
          Zr = Math.max(null !== (Wr = this.reads.jsHeapBytes()) && void 0 !== Wr ? Wr : 0, this.reads.jsHeapFloorBytes),
          dr = xr + rr + Zr + mr + or * Vr;
        this.estimate = {
          wasmBytes: rr,
          jsHeapBytes: Zr,
          gpuBytes: mr,
          storedChunks: or,
          totalBytes: dr
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: rr,
          budgetBytes: Wr,
          shedAt: or
        } = this;
        return !(null === rr || null === Wr || rr.totalBytes < Wr || null !== or && rr.totalBytes < or + Rr) && (this.shedAt = rr.totalBytes, !0)
      }
      describe() {
        const {
          estimate: rr,
          budgetBytes: Wr
        } = this;
        return null === rr ? null : `estimate ${(0,mr.e)(rr.totalBytes)} MiB of budget ${null===Wr?"none":(0,mr.e)(Wr)}: wasm ${(0,mr.e)(rr.wasmBytes)} js ${(0,mr.e)(rr.jsHeapBytes)} gpu ${(0,mr.e)(rr.gpuBytes)} chunks ${rr.storedChunks}`
      }
      snapshot() {
        const {
          estimate: rr,
          budgetBytes: Wr
        } = this;
        return {
          ...null === rr ? {} : {
            footprintMiB: Number((0, mr.e)(rr.totalBytes)),
            footprintJsMiB: Number((0, mr.e)(rr.jsHeapBytes)),
            gpuMiB: Number((0, mr.e)(rr.gpuBytes)),
            storedChunks: rr.storedChunks
          },
          footprintBudgetMiB: null === Wr ? -1 : Number((0, mr.e)(Wr))
        }
      }
    }
  },
  39798: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => ar,
      i: () => Lr,
      j: () => Dr,
      m: () => Qr,
      r: () => Sr
    });
    var mr = or(39532),
      xr = or(39786);
    const Vr = 64 * mr.b,
      Zr = 40 * mr.c,
      dr = 36 * mr.c,
      Rr = 20 * mr.c,
      gr = 2 * mr.c,
      Xr = 5 * mr.c;

    function nr(rr) {
      return "footprint" !== rr && "gcPressure" !== rr
    }

    function Sr(rr) {
      return nr(rr) ? "wasm memory was refused" : "gcPressure" === rr ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Er = 2 * mr.c,
      Br = 4 * mr.c,
      Nr = 35 * mr.c + Er + Br,
      Ur = 6.5 * mr.c,
      zr = 132.5 * mr.b;

    function Dr(rr) {
      const Wr = Ur + (0, xr.p)(rr) + rr * zr;
      return Math.ceil((2 * Nr + Wr) / Vr) * Vr
    }
    Dr(xr.b), mr.c, mr.c, mr.c;
    const pr = {
        targetBytes: Zr,
        leastBytes: Rr
      },
      Kr = {
        targetBytes: dr,
        leastBytes: Rr
      };

    function Lr(rr) {
      return rr >= xr.b ? pr : Kr
    }
    const lr = 2 * Vr;

    function Qr(rr, Wr, or) {
      return rr + Wr + lr > or
    }
    const Fr = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? rr => {
        requestIdleCallback(rr)
      } : null
    };
    class ar {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fr;
        this.memory = rr, this.readPeakStoredChunks = Wr, this.onError = or, this.clock = mr, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(rr, Wr, or) {
        this.shedding = {
          shed: rr,
          Cn: Wr,
          readDistanceInUse: or
        }
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(rr) {
        this.footprint = rr
      }
      setGcPressure(rr) {
        this.gcPressure = {
          highEpisode: rr,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(rr) {
        this.ceilingBytes = rr, this.call((() => {
          this.memory.setCeiling(rr)
        }), void 0)
      }
      ceilingMayRefuse(rr, Wr) {
        var or;
        return Qr(this.memory.memoryBytes(), rr, null !== (or = this.ceilingBytes) && void 0 !== or ? or : Wr)
      }
      reserveAtJoin(rr) {
        let {
          targetBytes: Wr,
          leastBytes: or
        } = rr;
        const mr = this.memory.memoryBytes(),
          xr = mr + or,
          Vr = Math.max(Wr + (this.ballastOn() ? Xr : 0), xr),
          Zr = this.call((() => this.memory.reserveUpFront(Vr) ? "target" : Vr > xr && this.memory.reserveUpFront(xr) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Zr) {
          const rr = "least" === Zr ? `took ${xr} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Vr} bytes was refused at ${mr} bytes; ${rr}`)
        }
        return this.joinReserveTaken = Zr, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Zr && this.shedFor("joinReserve"), "none" !== Zr
      }
      afterFrame() {
        if (this.stopped) return;
        const rr = this.clock.now(),
          Wr = null !== this.stepsHeldUntil && rr >= this.stepsHeldUntil;
        if (Wr && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && rr >= this.ballastCheckAt && (this.takeBallast(rr), this.stopped)) return;
        const or = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          mr = Wr && "now" === or ? "none" : or,
          {
            requestIdle: xr
          } = this.clock;
        "now" === mr || null !== this.pendingSince && rr - this.pendingSince >= 500 ? this.step() : "idle" === mr && null === this.pendingSince && (null === xr ? this.step() : (this.pendingSince = rr, xr((() => {
          null !== this.pendingSince && this.step()
        })))), rr - this.statsAt >= 1e3 && (this.statsAt = rr, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(rr))
      }
      refreshStats() {
        this.call((() => {
          var rr, Wr;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Wr = this.shedding.readDistanceInUse()) && void 0 !== Wr ? Wr : this.distanceInUse);
          null === (rr = this.footprint) || void 0 === rr || rr.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(rr, Wr) {
        this.noteWorker(`Mesh${rr}`, Wr)
      }
      meshWorkerGone(rr) {
        this.workerGone(`Mesh${rr}`)
      }
      noteWorldgen(rr) {
        this.noteWorker("Worldgen", rr)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(rr, Wr) {
        const or = this.workers.get(rr);
        null !== or && void 0 !== or && or.gone && (this.replacedRefusals.reserves += or.stats.reservesRefused, this.replacedRefusals.allocations += or.stats.allocationsRefused), this.workers.set(rr, {
          stats: Wr,
          gone: !1
        })
      }
      workerGone(rr) {
        const Wr = this.workers.get(rr);
        Wr && (Wr.gone = !0)
      }
      details() {
        var rr, Wr;
        const or = this.memory.memoryBytes(),
          xr = {
            wasmMemoryNow: `${(0,mr.e)(or)} MiB`,
            wasmMemoryMiB: String(Math.floor(or / mr.c))
          };
        null !== this.joinReserveTaken && (xr.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (xr.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Vr = this.main;
        if (Vr) {
          xr.wasmMemoryMain = Cr(Vr);
          const rr = Math.max(0, Vr.peakLiveBytes - this.ballastPeakBytes),
            Wr = 0 === this.peakStoredChunks ? "-" : (rr / this.peakStoredChunks / mr.b).toFixed(1);
          xr.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Wr} KiB`
        }
        for (const [mr, {
            stats: dr,
            gone: Rr
          }] of this.workers) xr[`wasmMemory${mr}`] = Cr(dr) + (Rr ? " (gone)" : "");
        const Zr = null !== (rr = null === (Wr = this.footprint) || void 0 === Wr ? void 0 : Wr.describe()) && void 0 !== rr ? rr : null;
        return null !== Zr && (xr.wasmMemoryFootprint = Zr), xr
      }
      pageKillSnapshot() {
        var rr, Wr, or, xr, Vr;
        let Zr = (null !== (rr = null === (Wr = this.main) || void 0 === Wr ? void 0 : Wr.reservesRefused) && void 0 !== rr ? rr : 0) + this.replacedRefusals.reserves,
          dr = (null !== (or = null === (xr = this.main) || void 0 === xr ? void 0 : xr.allocationsRefused) && void 0 !== or ? or : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: mr
          }
          of this.workers.values()) Zr += mr.reservesRefused, dr += mr.allocationsRefused;
        return {
          wasmMainMiB: Number((0, mr.e)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, mr.e)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Zr,
          refusedAllocations: dr,
          sheds: this.sheds,
          ...null === (Vr = this.footprint) || void 0 === Vr ? void 0 : Vr.snapshot()
        }
      }
      workersMemoryBytes() {
        let rr = 0;
        for (const {
            stats: Wr,
            gone: or
          }
          of this.workers.values()) rr += or ? 0 : Wr.memoryBytes;
        return rr
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(rr) {
        const Wr = this.gcPressure;
        if (null === Wr) return;
        if (null !== Wr.nextAt || "undefined" !== typeof document && document.hidden || (Wr.nextAt = rr + 6e4), null === Wr.nextAt || rr < Wr.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const or = Wr.highEpisode();
        null !== or && or !== Wr.shedEpisode && (Wr.shedEpisode = or, Wr.nextAt = rr + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(gr)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(rr) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = rr + 1e3;
        const Wr = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Wr)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(rr) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${rr}: frames grow on demand from here`)
      }
      shedFor(rr) {
        const {
          shedding: Wr
        } = this;
        if (null === Wr) return;
        this.pendingSince = null;
        const or = this.call((() => Wr.shed(rr)), null);
        if (this.stopped) return;
        if (null === or) return void(nr(rr) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = or, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const mr = "gcPressure" === rr ? ++this.gcSheds : this.sheds - this.gcSheds;
        Wr.Cn(rr, mr, this.details())
      }
      call(rr, Wr) {
        if (this.stopped) return Wr;
        try {
          return rr()
        } catch (or) {
          return this.stop(), this.onError(or), Wr
        }
      }
    }

    function Cr(rr) {
      const Wr = (rr, Wr) => `${rr}/${(0,mr.e)(Wr)}`;
      return `memory ${(0,mr.e)(rr.memoryBytes)} live ${(0,mr.e)(rr.liveBytes)} peak ${(0,mr.e)(rr.peakLiveBytes)} unused ${(0,mr.e)(rr.unusedBytes)} ceiling ${(0,mr.e)(rr.ceilingBytes)} MiB; grows upFront ${Wr(rr.grows.upFront,rr.grownBytes.upFront)} ahead ${Wr(rr.grows.ahead,rr.grownBytes.ahead)} inFrame ${Wr(rr.grows.onDemandInFrame,rr.grownBytes.onDemandInFrame)} other ${Wr(rr.grows.onDemand,rr.grownBytes.onDemand)}; refused reserves ${rr.reservesRefused} allocations ${rr.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);