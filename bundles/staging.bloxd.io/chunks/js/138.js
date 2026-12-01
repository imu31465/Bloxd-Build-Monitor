export const id = 138;
export const ids = [138];
export const modules = {
  7747: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => sr,
      m: () => Kr
    });
    var pr = tr(1894);
    class sr extends Error {
      constructor(rr) {
        super("The game server didn't answer in time"), this.leg = rr, this.name = "SeatRequestTimedOut"
      }
    }
    const Kr = new class {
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
        return this.count > 0 || rr.aborted ? Promise.resolve(!rr.aborted) : new Promise((Lr => {
          const tr = () => {
            this.waiting.delete(tr), Lr(!rr.aborted)
          };
          this.waiting.add(tr), rr.addEventListener("abort", tr, {
            once: !0
          })
        }))
      }
    };
    class Cr {
      constructor(rr) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new pr.b(45e3, rr), this.slow = new pr.b(8e3, (() => {
          this.countedSlow = !0, Kr.add()
        }))
      }
      restart() {
        Kr.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Kr.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Kr.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Kr.remove())
      }
    }
  },
  38066: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      g: () => sr,
      j: () => Kr,
      m: () => Cr
    });
    const pr = 1024,
      sr = 1024 * pr;

    function Kr(rr) {
      return 2 ** Math.floor(Math.log2(Math.max(1, rr / sr)))
    }

    function Cr(rr) {
      return (rr / sr).toFixed(1)
    }
  },
  38312: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => kr,
      f: () => br,
      j: () => Cr,
      m: () => Sr,
      q: () => Rr,
      r: () => yr
    });
    var pr = tr(192);
    const sr = 32 * tr(38066).g,
      Kr = 6144,
      Cr = 4608,
      br = 512,
      kr = function() {
        const rr = yr(pr.i.maxChunkHorizAddDistance + 1, pr.i.maxChunkVertAddDistance + 1);
        let Lr = rr;
        for (; Nr(Lr) < rr;) Lr++;
        return Lr
      }();

    function Sr(rr) {
      return Math.floor(sr * rr / Kr)
    }

    function Rr(rr) {
      const Lr = Nr(rr);
      let tr = pr.i.maxChunkHorizAddDistance,
        sr = pr.i.maxChunkVertAddDistance;
      if (yr(tr + 1, sr + 1) <= Lr) return null;
      for (; yr(tr + 1, sr + 1) > Lr && (tr > 0 || sr > 0);) tr > sr ? tr-- : sr--;
      return {
        horizontal: tr,
        vertical: sr
      }
    }

    function Nr(rr) {
      return rr - Math.floor(rr / 6)
    }

    function yr(rr, Lr) {
      const tr = Math.max(rr, Lr);
      let pr = 0;
      for (let sr = -tr; sr <= tr; sr++)
        for (let Kr = -tr; Kr <= tr; Kr++)
          for (let Cr = -tr; Cr <= tr; Cr++) qr(rr, Lr, sr, Kr, Cr) && pr++;
      return pr
    }

    function qr(rr, Lr, tr, pr, sr) {
      const Kr = tr * tr + sr * sr;
      return rr === Lr ? Kr + pr * pr <= rr * rr : rr > Lr ? Math.abs(pr) <= Lr && Kr + pr * pr <= rr * rr : Kr <= rr * rr && Kr + pr * pr <= Lr * Lr
    }
  },
  38308: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Hr,
      d: () => Mr,
      h: () => Xr,
      i: () => Ir,
      l: () => Jr,
      o: () => dr,
      r: () => Or
    });
    var pr = tr(192),
      sr = tr(107),
      Kr = tr(144),
      Cr = tr(308),
      br = tr(4368),
      kr = tr(5464),
      Sr = tr(702),
      Rr = tr(728),
      Nr = tr(5473),
      yr = tr(5491),
      qr = tr(38312),
      Br = tr(38320),
      ar = tr(38325);
    const er = 1048576,
      Zr = 1024 * er,
      vr = 400 * er,
      wr = 147456,
      xr = .5,
      jr = 2048,
      gr = 1.5 * Zr,
      cr = 768 * er;

    function lr(rr, Lr) {
      const {
        os: tr,
        deviceMemory: pr
      } = rr;
      if ("ios" === tr) switch ((0, Cr.d)(rr)) {
        case "ipad_m":
          return {
            footprintBytes: ur(qr.c, Lr), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: cr, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: gr, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: cr, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof pr && Number.isFinite(pr) && pr > 0 ? {
        footprintBytes: pr * Zr * xr,
        basis: `memory-${pr}`,
        namesLimit: !0
      } : "android" === tr ? {
        footprintBytes: cr,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: ur(qr.j, Lr),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function fr(rr) {
      var Lr;
      return vr + (0, Br.f)(null !== (Lr = rr.jsFloor) && void 0 !== Lr ? Lr : null) - Br.d
    }

    function ur(rr) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vr) + rr * wr
    }

    function Hr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dr(),
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kr.siteUsed;
      if ("android" !== rr.os || "mobileAndroid" === Lr) return !0;
      const {
        footprintBytes: tr,
        basis: pr
      } = lr(rr, fr(rr));
      return "android" === pr || tr > 2 * Zr
    }

    function Er(rr, Lr) {
      const tr = Math.min(rr, ur(qr.c, Lr));
      return Lr + Math.max(0, tr - Lr) / 2
    }

    function Yr(rr, Lr, tr) {
      var sr, Kr, Cr, kr, Sr;
      let Rr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Br = fr(rr);
      let {
        footprintBytes: ar,
        basis: er,
        namesLimit: Zr
      } = lr(rr, Br);
      tr && (ar = Er(ar, Br), er += "+killed", Zr = !0), null !== Lr && ur(Lr, Br) < ar && (ar = ur(Lr, Br), er += "+learned", Zr = !0), er += (0, yr.C)(null !== (sr = rr.x32) && void 0 !== sr ? sr : null) + (0, Nr.f)(null !== (Kr = rr.lowRam) && void 0 !== Kr ? Kr : null) + (0, br.d)(null !== (Cr = rr.jsFloor) && void 0 !== Cr ? Cr : null), "fix" === rr.x32 && ur(jr, Br) < ar && (ar = ur(jr, Br), Zr = !0), Rr && (ar = Er(ar, Br), er += "+refused", Zr = !0);
      const xr = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vr;
          const tr = Math.floor((rr - Lr) / wr);
          return Math.min(qr.c, Math.max(qr.f, tr))
        }(ar, Br),
        gr = Zr && xr < qr.c ? Math.min(xr, qr.d) : xr,
        cr = (0, qr.q)(gr);
      return {
        footprintBytes: ar,
        shedFootprintBytes: Zr ? Math.max(ar, ur(gr, Br)) : null,
        chunkCap: gr,
        maxHorizDistance: null !== (kr = null === cr || void 0 === cr ? void 0 : cr.horizontal) && void 0 !== kr ? kr : pr.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Sr = null === cr || void 0 === cr ? void 0 : cr.vertical) && void 0 !== Sr ? Sr : pr.i.maxChunkVertAddDistance,
        basis: er
      }
    }
    let Fr = null,
      ir = null,
      nr = null;

    function Dr() {
      var rr, Lr, tr;
      return Fr ??= {
        os: (0, sr.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Cr.e)()
      }, {
        ...Fr,
        x32: null !== (rr = (0, yr.z)()) && void 0 !== rr ? rr : void 0,
        lowRam: null !== (Lr = (0, Nr.e)()) && void 0 !== Lr ? Lr : void 0,
        jsFloor: null !== (tr = (0, br.c)()) && void 0 !== tr ? tr : void 0
      }
    }

    function Tr() {
      return Yr(Dr(), (0, kr.h)(), (0, Sr.J)("wasm").length > 0, Or())
    }

    function Jr() {
      return nr ??= (0, ar.k)(Yr(Dr(), null, !1, Or()).chunkCap), nr
    }
    const Wr = "wasmMemoryRecord",
      Pr = {
        halvedAt: null,
        reloadSpent: !1
      };

    function or() {
      let rr = null;
      try {
        var Lr;
        rr = JSON.parse(null !== (Lr = (0, Rr.r)((0, Rr.x)(), Wr)) && void 0 !== Lr ? Lr : "null")
      } catch {
        return Pr
      }
      if ("object" !== typeof rr || null === rr) return Pr;
      const {
        halvedAt: tr,
        reloadSpent: pr
      } = rr;
      return {
        halvedAt: "number" === typeof tr && Number.isFinite(tr) ? tr : null,
        reloadSpent: !0 === pr
      }
    }

    function Or() {
      return null !== or().halvedAt
    }

    function Ar(rr) {
      const Lr = (0, Rr.x)(),
        tr = JSON.stringify(rr);
      try {
        null === Lr || void 0 === Lr || Lr.setItem(Wr, tr)
      } catch {
        return !1
      }
      return (0, Rr.r)(Lr, Wr) === tr
    }

    function dr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const tr = or();
      return null === tr.halvedAt ? Ar({
        halvedAt: rr,
        reloadSpent: Lr
      }) ? (nr = null, ir = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : tr.reloadSpent ? "spent" : Ar({
        ...tr,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Ir() {
      return ir ??= Tr(), ir
    }

    function Xr() {
      var rr;
      return (null !== (rr = ir) && void 0 !== rr ? rr : Tr()).basis
    }

    function Mr(rr, Lr) {
      return rr.setChunkCap(Lr.chunkCap)
    }
  },
  38320: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr,
      d: () => Cr,
      f: () => Rr,
      g: () => Sr
    });
    var pr = tr(38066);
    const sr = 216 * pr.g,
      Kr = 92 * pr.c,
      Cr = 64 * pr.g,
      br = 136 * pr.g,
      kr = 16 * pr.g;

    function Sr() {
      var rr, Lr;
      return null !== (rr = null === (Lr = performance.memory) || void 0 === Lr ? void 0 : Lr.Gw) && void 0 !== rr ? rr : null
    }

    function Rr(rr) {
      return "floor" === rr ? br : Cr
    }
    class Nr {
      constructor(rr, Lr) {
        this.budgetBytes = rr, this.reads = Lr, this.estimate = null, this.shedAt = null
      }
      read(rr) {
        var Lr;
        const tr = this.reads.storedChunks(),
          pr = this.reads.gpuBytes(),
          Cr = Math.max(null !== (Lr = this.reads.jsHeapBytes()) && void 0 !== Lr ? Lr : 0, this.reads.jsHeapFloorBytes),
          br = sr + rr + Cr + pr + tr * Kr;
        this.estimate = {
          wasmBytes: rr,
          jsHeapBytes: Cr,
          gpuBytes: pr,
          storedChunks: tr,
          totalBytes: br
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: rr,
          budgetBytes: Lr,
          shedAt: tr
        } = this;
        return !(null === rr || null === Lr || rr.totalBytes < Lr || null !== tr && rr.totalBytes < tr + kr) && (this.shedAt = rr.totalBytes, !0)
      }
      describe() {
        const {
          estimate: rr,
          budgetBytes: Lr
        } = this;
        return null === rr ? null : `estimate ${(0,pr.m)(rr.totalBytes)} MiB of budget ${null===Lr?"none":(0,pr.m)(Lr)}: wasm ${(0,pr.m)(rr.wasmBytes)} js ${(0,pr.m)(rr.jsHeapBytes)} gpu ${(0,pr.m)(rr.gpuBytes)} chunks ${rr.storedChunks}`
      }
      snapshot() {
        const {
          estimate: rr,
          budgetBytes: Lr
        } = this;
        return {
          ...null === rr ? {} : {
            footprintMiB: Number((0, pr.m)(rr.totalBytes)),
            footprintJsMiB: Number((0, pr.m)(rr.jsHeapBytes)),
            gpuMiB: Number((0, pr.m)(rr.gpuBytes)),
            storedChunks: rr.storedChunks
          },
          footprintBudgetMiB: null === Lr ? -1 : Number((0, pr.m)(Lr))
        }
      }
    }
  },
  38325: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => ur,
      e: () => jr,
      g: () => Nr,
      i: () => gr,
      k: () => vr,
      l: () => lr,
      p: () => fr,
      q: () => yr
    });
    var pr = tr(38066),
      sr = tr(38312);
    const Kr = 64 * pr.c,
      Cr = 40 * pr.g,
      br = 36 * pr.g,
      kr = 20 * pr.g,
      Sr = 2 * pr.g,
      Rr = 5 * pr.g;

    function Nr(rr) {
      return "footprint" !== rr && "gcPressure" !== rr
    }

    function yr(rr) {
      return Nr(rr) ? "wasm memory was refused" : "gcPressure" === rr ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const qr = 2 * pr.g,
      Br = 4 * pr.g,
      ar = 35 * pr.g + qr + Br,
      er = 6.5 * pr.g,
      Zr = 132.5 * pr.c;

    function vr(rr) {
      const Lr = er + (0, sr.m)(rr) + rr * Zr;
      return Math.ceil((2 * ar + Lr) / Kr) * Kr
    }
    vr(sr.c), pr.g, pr.g, pr.g;
    const wr = {
        targetBytes: Cr,
        leastBytes: kr
      },
      xr = {
        targetBytes: br,
        leastBytes: kr
      };

    function jr(rr) {
      return {
        targetBytes: rr,
        leastBytes: 0
      }
    }

    function gr(rr) {
      return rr >= sr.c ? wr : xr
    }
    const cr = 2 * Kr;

    function lr(rr, Lr, tr) {
      return rr + Lr + cr > tr
    }
    const fr = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? rr => {
        requestIdleCallback(rr)
      } : null
    };
    class ur {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fr;
        this.memory = rr, this.readPeakStoredChunks = Lr, this.onError = tr, this.clock = pr, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(rr, Lr, tr) {
        this.shedding = {
          shed: rr,
          jN: Lr,
          readDistanceInUse: tr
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
      ceilingMayRefuse(rr, Lr) {
        var tr;
        return lr(this.memory.memoryBytes(), rr, null !== (tr = this.ceilingBytes) && void 0 !== tr ? tr : Lr)
      }
      reserveAtJoin(rr) {
        let {
          targetBytes: Lr,
          leastBytes: tr
        } = rr;
        const pr = this.memory.memoryBytes(),
          sr = pr + tr,
          Kr = Math.max(Lr + (this.ballastOn() ? Rr : 0), sr),
          Cr = this.call((() => this.memory.reserveUpFront(Kr) ? "target" : Kr > sr && this.memory.reserveUpFront(sr) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Cr) {
          const rr = "least" === Cr ? `took ${sr} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Kr} bytes was refused at ${pr} bytes; ${rr}`)
        }
        return this.joinReserveTaken = Cr, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Cr && this.shedFor("joinReserve"), "none" !== Cr
      }
      afterFrame() {
        if (this.stopped) return;
        const rr = this.clock.now(),
          Lr = null !== this.stepsHeldUntil && rr >= this.stepsHeldUntil;
        if (Lr && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && rr >= this.ballastCheckAt && (this.takeBallast(rr), this.stopped)) return;
        const tr = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          pr = Lr && "now" === tr ? "none" : tr,
          {
            requestIdle: sr
          } = this.clock;
        "now" === pr || null !== this.pendingSince && rr - this.pendingSince >= 500 ? this.step() : "idle" === pr && null === this.pendingSince && (null === sr ? this.step() : (this.pendingSince = rr, sr((() => {
          null !== this.pendingSince && this.step()
        })))), rr - this.statsAt >= 1e3 && (this.statsAt = rr, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(rr))
      }
      refreshStats() {
        this.call((() => {
          var rr, Lr;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Lr = this.shedding.readDistanceInUse()) && void 0 !== Lr ? Lr : this.distanceInUse);
          null === (rr = this.footprint) || void 0 === rr || rr.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(rr, Lr) {
        this.noteWorker(`Mesh${rr}`, Lr)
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
      noteWorker(rr, Lr) {
        const tr = this.workers.get(rr);
        null !== tr && void 0 !== tr && tr.gone && (this.replacedRefusals.reserves += tr.stats.reservesRefused, this.replacedRefusals.allocations += tr.stats.allocationsRefused), this.workers.set(rr, {
          stats: Lr,
          gone: !1
        })
      }
      workerGone(rr) {
        const Lr = this.workers.get(rr);
        Lr && (Lr.gone = !0)
      }
      details() {
        var rr, Lr;
        const tr = this.memory.memoryBytes(),
          sr = {
            wasmMemoryNow: `${(0,pr.m)(tr)} MiB`,
            wasmMemoryMiB: String(Math.floor(tr / pr.g))
          };
        null !== this.joinReserveTaken && (sr.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sr.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Kr = this.main;
        if (Kr) {
          sr.wasmMemoryMain = Hr(Kr);
          const rr = Math.max(0, Kr.peakLiveBytes - this.ballastPeakBytes),
            Lr = 0 === this.peakStoredChunks ? "-" : (rr / this.peakStoredChunks / pr.c).toFixed(1);
          sr.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Lr} KiB`
        }
        for (const [pr, {
            stats: br,
            gone: kr
          }] of this.workers) sr[`wasmMemory${pr}`] = Hr(br) + (kr ? " (gone)" : "");
        const Cr = null !== (rr = null === (Lr = this.footprint) || void 0 === Lr ? void 0 : Lr.describe()) && void 0 !== rr ? rr : null;
        return null !== Cr && (sr.wasmMemoryFootprint = Cr), sr
      }
      pageKillSnapshot() {
        var rr, Lr, tr, sr, Kr;
        let Cr = (null !== (rr = null === (Lr = this.main) || void 0 === Lr ? void 0 : Lr.reservesRefused) && void 0 !== rr ? rr : 0) + this.replacedRefusals.reserves,
          br = (null !== (tr = null === (sr = this.main) || void 0 === sr ? void 0 : sr.allocationsRefused) && void 0 !== tr ? tr : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: pr
          }
          of this.workers.values()) Cr += pr.reservesRefused, br += pr.allocationsRefused;
        return {
          wasmMainMiB: Number((0, pr.m)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, pr.m)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Cr,
          refusedAllocations: br,
          sheds: this.sheds,
          ...null === (Kr = this.footprint) || void 0 === Kr ? void 0 : Kr.snapshot()
        }
      }
      workersMemoryBytes() {
        let rr = 0;
        for (const {
            stats: Lr,
            gone: tr
          }
          of this.workers.values()) rr += tr ? 0 : Lr.memoryBytes;
        return rr
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(rr) {
        const Lr = this.gcPressure;
        if (null === Lr) return;
        if (null !== Lr.nextAt || "undefined" !== typeof document && document.hidden || (Lr.nextAt = rr + 6e4), null === Lr.nextAt || rr < Lr.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const tr = Lr.highEpisode();
        null !== tr && tr !== Lr.shedEpisode && (Lr.shedEpisode = tr, Lr.nextAt = rr + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.pendingSince = null, this.call((() => this.memory.reserveAhead(Sr)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(rr) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return;
        this.ballastCheckAt = rr + 1e3;
        const Lr = this.call((() => this.memory.takeBallast()), 0);
        this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Lr)
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(rr) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${rr}: frames grow on demand from here`)
      }
      shedFor(rr) {
        const {
          shedding: Lr
        } = this;
        if (null === Lr) return;
        this.pendingSince = null;
        const tr = this.call((() => Lr.shed(rr)), null);
        if (this.stopped) return;
        if (null === tr) return void(Nr(rr) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = tr, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const pr = "gcPressure" === rr ? ++this.gcSheds : this.sheds - this.gcSheds;
        Lr.jN(rr, pr, this.details())
      }
      call(rr, Lr) {
        if (this.stopped) return Lr;
        try {
          return rr()
        } catch (tr) {
          return this.stop(), this.onError(tr), Lr
        }
      }
    }

    function Hr(rr) {
      const Lr = (rr, Lr) => `${rr}/${(0,pr.m)(Lr)}`;
      return `memory ${(0,pr.m)(rr.memoryBytes)} live ${(0,pr.m)(rr.liveBytes)} peak ${(0,pr.m)(rr.peakLiveBytes)} unused ${(0,pr.m)(rr.unusedBytes)} ceiling ${(0,pr.m)(rr.ceilingBytes)} MiB; grows upFront ${Lr(rr.grows.upFront,rr.grownBytes.upFront)} ahead ${Lr(rr.grows.ahead,rr.grownBytes.ahead)} inFrame ${Lr(rr.grows.onDemandInFrame,rr.grownBytes.onDemandInFrame)} other ${Lr(rr.grows.onDemand,rr.grownBytes.onDemand)}; refused reserves ${rr.reservesRefused} allocations ${rr.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);