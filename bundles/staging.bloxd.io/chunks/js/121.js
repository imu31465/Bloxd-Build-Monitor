export const id = 121;
export const ids = [121];
export const modules = {
  40160: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      f: () => Ks,
      i: () => os,
      k: () => bs,
      o: () => Cs
    });
    var us = Gs(710),
      ns = Gs(2110),
      cs = Gs(7080);
    class Es {
      constructor(ss, ws) {
        this.width = ss, this.capacity = ws, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * ws)
      }
      push(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = this.data,
          us = this.next * this.width;
        for (let ns = 0; ns < this.width; ns++) Gs[us + ns] = ss[ws + ns];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Gs = [],
          us = (this.next - this.size + this.capacity) % this.capacity;
        for (let ns = 0; ns < this.size; ns++) {
          const cs = (us + ns) % this.capacity * this.width;
          this.data[cs + ss] >= ws && Gs.push(Array.from(this.data.subarray(cs, cs + this.width)))
        }
        return Gs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Ks = 16,
      bs = {
        idle: 0,
        Uo: 1,
        EY: 2,
        JY: 3,
        Lq: 4
      },
      os = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Zs = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      Us = 12e3,
      Ps = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      xs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      qs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ks = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Qs = ["nowMs", "change", "count"];

    function Ms(ss) {
      return "js" === ss ? Zs.jsClient : Zs.wasmClient
    }
    class ls {
      constructor() {
        this.steps = new Es(Ks, Us), this.events = new Es(xs.length, Us), this.frames = new Es(qs.length, Us), this.cameraSets = new Es(cs.h, 256), this.changes = new Es(Qs.length, 256)
      }
    }
    const Cs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(xs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, ws) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : ws && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Zs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ls, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
      }
      step(ss, ws) {
        var Gs;
        ss[ws + 6] !== bs.Lq && (null === (Gs = this.rings) || void 0 === Gs || Gs.steps.push(ss, ws))
      }
      cameraSet(ss, ws) {
        var Gs;
        null === (Gs = this.rings) || void 0 === Gs || Gs.cameraSets.push(ss, ws)
      }
      mouseMove(ss, ws) {
        const Gs = this.rings;
        if (null === Gs) return;
        const us = this.sample;
        us[0] = ss.timeStamp, us[1] = performance.now(), us[2] = ss.movementX, us[3] = ss.movementY, us[4] = ws ? 1 : 0, Gs.events.push(us)
      }
      frame(ss, ws, Gs, us) {
        const ns = this.rings;
        if (null === ns || us === os.none) return;
        const cs = this.sample;
        cs[0] = performance.now(), cs[1] = ss, cs[2] = ws, cs[3] = Gs, cs[4] = us, ns.frames.push(cs)
      }
      change(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, ws)
      }
      changeAt(ss, ws, Gs) {
        const us = this.rings;
        if (null === us) return;
        const ns = this.sample;
        ns[0] = ss, ns[1] = ws, ns[2] = Gs, us.changes.push(ns)
      }
      dumpText() {
        var ss, ws;
        const Gs = this.rings;
        return [`look records (${this.startedClient}): ${Ps.join(",")}`, ...null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${xs.join(",")}`, ...null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.events.lines()) && void 0 !== ws ? ws : []].join("\n")
      }
      toJson(ss, ws) {
        var Gs;
        const ns = ss - 6e4,
          cs = this.rings,
          Es = function(ss, ws) {
            var Gs;
            let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const cs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.rows(us, ns)) && void 0 !== Gs ? Gs : [];
            return {
              columns: ws,
              fromMs: 0 === cs.length ? null : cs[0][us],
              rows: cs
            }
          };
        return {
          version: us.e,
          client: null !== (Gs = this.startedClient) && void 0 !== Gs ? Gs : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ss,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Dk: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ws,
          outcomes: bs,
          frameKinds: os,
          changes: Zs,
          lookSteps: Es(null === cs || void 0 === cs ? void 0 : cs.steps, Ps),
          mouseMoves: Es(null === cs || void 0 === cs ? void 0 : cs.events, xs, 1),
          frames: Es(null === cs || void 0 === cs ? void 0 : cs.frames, qs),
          cameraSets: Es(null === cs || void 0 === cs ? void 0 : cs.cameraSets, ks),
          pageChanges: Es(null === cs || void 0 === cs ? void 0 : cs.changes, Qs)
        }
      }
      save(ss) {
        const ws = JSON.stringify(this.toJson(performance.now(), ss));
        (0, ns.b)(new Blob([ws], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40153: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      LOOK_DEBUG_HEADER: () => Zs,
      endLookDebugTake: () => Ms,
      noteLookDroppedCopy: () => ls,
      saveLookCapture: () => Cs,
      startLookDebug: () => Qs
    });
    var us = Gs(7080),
      ns = Gs(2745),
      cs = Gs(2269);
    const Es = new Map(Object.entries(us.n).map((ss => {
      let [ws, Gs] = ss;
      return [Gs, ws]
    })));

    function Ks(ss) {
      return (0, cs.E)(ss).toFixed(1)
    }

    function bs(ss, ws) {
      return `camera set by ${Es.get(ss[ws+1])}: heading ${`${Ks(ss[ws+2])} -> ${Ks(ss[ws+4])}`} deg, pitch ${`${Ks(ss[ws+3])} -> ${Ks(ss[ws+5])}`} deg, at ${ss[ws].toFixed(1)} ms`
    }
    var os = Gs(40160);
    const Zs = 2;

    function Us(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function Ps(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class xs {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.EY = 0, this.pastLimit = 0, this.lockSkips = 0, this.Lq = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.EY > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.EY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class qs {
      constructor() {
        var ss = this;
        this.topicOn = (0, ns.p)("look"), this.remote = (0, ns.q)(), this.tally = new xs, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (os.o.step(ws, Gs), !ss.topicOn) return;
          const us = ws[Gs],
            ns = ws[Gs + 1],
            cs = ws[Gs + 2],
            Es = ws[Gs + 3],
            Ks = ws[Gs + 4],
            bs = ws[Gs + 5],
            Zs = ws[Gs + 6],
            xs = ws[Gs + 7],
            qs = ws[Gs + 8],
            ks = ws[Gs + 9],
            Qs = ss.tally;
          switch (Qs.frames++, Qs.menuFrames += ws[Gs + 10], Qs.frozenFrames += ws[Gs + 11], Qs.locklessFrames += ws[Gs + 12], Qs.unpointedDrops += ws[Gs + 13], Qs.menuDrops += ws[Gs + 14], Qs.frozenDrops += ws[Gs + 15], Zs) {
            case os.k.idle:
              return void Qs.idle++;
            case os.k.Lq:
              return void Qs.Lq++;
            case os.k.JY:
              return Qs.lockSkips++, void(0 === cs && 0 === Es || ss.outlier(`lock skip dropped raw (${Us(cs)}, ${Us(Es)}) at ${Ps(us)} ms`))
          }
          Qs.looked++, Number.isFinite(ns) && (Qs.dtMin = Math.min(Qs.dtMin, ns), Qs.dtMax = Math.max(Qs.dtMax, ns), Qs.dtSum += ns, ns > 0 && (Qs.peakRate = Math.max(Qs.peakRate, Math.hypot(Ks, bs) / ns))), Qs.raw[0] += cs, Qs.raw[1] += Es, 0 === cs && 0 === Es || Qs.rawFrames++, Qs.turned[0] += Ks, Qs.turned[1] += bs;
          const Ms = Math.abs(cs) > ks || Math.abs(Es) > ks,
            ls = `raw (${Us(cs)}, ${Us(Es)}) over ${Ps(ns)} ms, limit ${Us(ks)}, filter v (${xs.toFixed(3)}, ${qs.toFixed(3)}) px/ms, at ${Ps(us)} ms`;
          Zs === os.k.EY ? (Qs.EY++, ss.outlier(`spike put right: ${ls} -> turned (${Us(Ks)}, ${Us(bs)})`)) : Ms ? (Qs.pastLimit++, ss.outlier(`kept past limit: ${ls}`)) : ns > 50 && (Qs.longFrames++, ss.remote || ss.outlier(`long frame: ${ls}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ss => {
          this.pointerType = ss.pointerType, this.pointerMoved = "pointermove" === ss.type
        }, this.onMouseMove = ss => {
          var ws;
          const Gs = null !== document.pointerLockElement;
          if (os.o.mouseMove(ss, Gs), !this.topicOn) return;
          const us = this.tally,
            {
              movementX: ns,
              movementY: cs
            } = ss;
          us.events++, us.pointers.set(this.pointerType, (null !== (ws = us.pointers.get(this.pointerType)) && void 0 !== ws ? ws : 0) + 1);
          const Es = Math.max(Math.abs(ns), Math.abs(cs));
          us.eventMax = Math.max(us.eventMax, Es), Es > 0 && ("touch" !== this.pointerType || this.pointerMoved) && us.pointerMoves++, Es >= 200 && (us.bigEvents++, this.eventOutlier(`big mousemove (${ns}, ${cs}) at ${Ps(ss.timeStamp)} ms, lock ${Gs?"held":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? os.o.lockGained() : os.o.change(os.e.lockLost), this.topicOn && (0, ns.l)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${Ps(performance.now())} ms`)
        }, this.onLockError = () => {
          os.o.change(os.e.lockError), this.topicOn && (0, ns.l)("look", `pointer lock request failed at ${Ps(performance.now())} ms`)
        }, this.onVisibility = () => {
          os.o.change("hidden" === document.visibilityState ? os.e.hidden : os.e.visible), this.topicOn && (0, ns.l)("look", `page ${document.visibilityState} at ${Ps(performance.now())} ms`)
        }, this.onFocus = () => {
          os.o.change(os.e.focus)
        }, this.onBlur = () => {
          os.o.change(os.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new xs, !ss.moved()) return;
          if (this.remote && !ss.hasEvent()) {
            const ws = performance.now();
            if (!ss.unlooked() || ws - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ws
          }
          const ws = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            Gs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===os.o.client?`, ${ss.Lq} carried`:""})`, `dt avg ${Ps(ws)} min ${Ps(ss.dtMin)} max ${Ps(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Us(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Us(ss.raw[0])}, ${Us(ss.raw[1])}) turned (${Us(ss.turned[0])}, ${Us(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.EY}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ss.dropped > 0 && Gs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && Gs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && Gs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && Gs.push(`${ss.lost} records lost`), ss.suppressed > 0 && Gs.push(`${ss.suppressed} outlier lines not shown`), (0, ns.l)("look", `1s: ${Gs.join("; ")}`);
          const us = [];
          ss.events > 0 && us.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[ws,Gs]=ss;return`${ws} ${Gs}`})).join(", ")}`), "wasm" === os.o.client && us.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unpointed ${ss.unpointedDrops}, menu ${ss.menuDrops}, frozen ${ss.frozenDrops}`), us.length > 0 && (!this.remote || ss.inputWorthLogging()) && (0, ns.l)("look", `1s input: ${us.join("; ")}`)
        }
      }
      start(ss, ws) {
        if (os.o.start(ss, null !== document.pointerLockElement), this.takes = ws, this.topicOn) {
          const {
            screen: ws
          } = window;
          (0, ns.l)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${ws.width}x${ws.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ss of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ss, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, ns.i)("look", (() => os.o.dumpText()))
        }
      }
      outlier(ss) {
        const ws = this.tally;
        ws.outliers >= 20 ? ws.suppressed++ : (ws.outliers++, (0, ns.l)("look", ss))
      }
      eventOutlier(ss) {
        const ws = this.tally;
        ws.eventLines >= 10 ? ws.suppressed++ : (ws.eventLines++, (0, ns.l)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= Zs) {
          this.counted(os.e.stepsLost, ss[0]), this.counted(os.e.droppedCopies, ss[1]);
          for (let ws = Zs; ws + os.f <= ss.length; ws += os.f) this.record(ss, ws)
        }
        const ws = this.takes.cameraSets();
        if (ws.length >= us.e) {
          this.counted(os.e.cameraSetsLost, ws[0]);
          for (let ss = us.e; ss + us.h <= ws.length; ss += us.h) os.o.cameraSet(ws, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(bs(ws, ss)))
        }
      }
      droppedCopy() {
        this.counted(os.e.droppedCopies, 1)
      }
      counted(ss, ws) {
        if (0 === ws) return;
        if (os.o.change(ss, ws), !this.topicOn) return;
        const Gs = this.tally;
        ss === os.e.droppedCopies ? Gs.dropped += ws : ss === os.e.stepsLost ? Gs.lost += ws : Gs.cameraSetsLost += ws
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let ks = null;

    function Qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return ks ??= new qs, ks.start(ss, ws), ks.record
    }

    function Ms() {
      var ss;
      null === (ss = ks) || void 0 === ss || ss.endTake()
    }

    function ls() {
      var ss;
      null === (ss = ks) || void 0 === ss || ss.droppedCopy()
    }
    async function Cs(ss) {
      var ws;
      null === (ws = ks) || void 0 === ws || ws.takeRecords();
      const {
        clientHintsRead: us,
        debugDeviceLines: ns
      } = await Gs.e(38).then((() => Gs(37037)));
      await us, os.o.save({
        ...ss,
        device: ns()
      })
    }
  },
  7080: (ss, ws, Gs) => {
    Gs.d(ws, {
      $b: () => ns,
      Bb: () => ts,
      C: () => Ds,
      Cb: () => Vs,
      D: () => Es,
      F: () => Ks,
      Gb: () => Rs,
      Ib: () => Ms,
      J: () => us,
      L: () => cs,
      Lb: () => es,
      N: () => gs,
      O: () => ww,
      Ob: () => Is,
      Pb: () => Ws,
      Qb: () => fs,
      Rb: () => Ls,
      S: () => Ps,
      Sb: () => vs,
      U: () => xs,
      Ub: () => Ys,
      Wb: () => zs,
      Y: () => Us,
      Yb: () => Os,
      Z: () => Zs,
      Zb: () => Xs,
      _: () => bs,
      bb: () => rs,
      cc: () => sw,
      e: () => Cs,
      eb: () => os,
      h: () => ls,
      ib: () => Qs,
      jb: () => ks,
      k: () => is,
      kb: () => Bs,
      mb: () => Ts,
      n: () => ms,
      o: () => ds,
      ob: () => hs,
      pb: () => Hs,
      r: () => qs,
      tb: () => Ss,
      u: () => Fs,
      v: () => As,
      vb: () => Ns,
      xb: () => as,
      yb: () => ps,
      z: () => ys
    });
    const us = 32,
      ns = 33.333333333333336,
      cs = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      Es = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ks = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      bs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      os = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Zs = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      Us = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Ps = 14,
      xs = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      qs = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      ks = 8,
      Qs = 1,
      Ms = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ls = 6,
      Cs = 1,
      ms = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      gs = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      rs = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Ds = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      ys = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Fs = 4,
      zs = 4,
      Os = 65535,
      Is = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      es = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Bs = 88,
      Hs = 0,
      Ts = 24,
      hs = 48,
      Ss = 80,
      ts = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Rs = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ws = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Vs = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Ls = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ps = 65535,
      vs = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Ys = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      as = 2,
      fs = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ns = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Xs = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      As = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      ds = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      is = 8,
      sw = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);