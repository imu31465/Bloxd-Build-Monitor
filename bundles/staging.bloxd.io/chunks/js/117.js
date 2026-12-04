export const id = 117;
export const ids = [117];
export const modules = {
  39214: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      g: () => gs,
      i: () => Fs,
      l: () => vs,
      p: () => Gs
    });
    var Ps = qs(774),
      as = qs(2126),
      Ys = qs(6512);
    class bs {
      constructor(ss, Ms) {
        this.width = ss, this.capacity = Ms, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Ms)
      }
      push(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = this.data,
          Ps = this.next * this.width;
        for (let as = 0; as < this.width; as++) qs[Ps + as] = ss[Ms + as];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const qs = [],
          Ps = (this.next - this.size + this.capacity) % this.capacity;
        for (let as = 0; as < this.size; as++) {
          const Ys = (Ps + as) % this.capacity * this.width;
          this.data[Ys + ss] >= Ms && qs.push(Array.from(this.data.subarray(Ys, Ys + this.width)))
        }
        return qs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const gs = 16,
      vs = {
        idle: 0,
        uz: 1,
        mC: 2,
        vN: 3,
        EJ: 4
      },
      Fs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      zs = {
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
      Xs = 12e3,
      ds = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      os = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Bs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Os = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      is = ["nowMs", "change", "count"];

    function Ds(ss) {
      return "js" === ss ? zs.jsClient : zs.wasmClient
    }
    class ts {
      constructor() {
        this.steps = new bs(gs, Xs), this.events = new bs(os.length, Xs), this.frames = new bs(Bs.length, Xs), this.cameraSets = new bs(Ys.f, 256), this.changes = new bs(is.length, 256)
      }
    }
    const Gs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(os.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Ms) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ds(ss)) : Ms && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(zs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ts, null !== this.startedClient && this.changeAt(this.startedAtMs, Ds(this.startedClient), 1))
      }
      step(ss, Ms) {
        var qs;
        ss[Ms + 6] !== vs.EJ && (null === (qs = this.rings) || void 0 === qs || qs.steps.push(ss, Ms))
      }
      cameraSet(ss, Ms) {
        var qs;
        null === (qs = this.rings) || void 0 === qs || qs.cameraSets.push(ss, Ms)
      }
      mouseMove(ss, Ms) {
        const qs = this.rings;
        if (null === qs) return;
        const Ps = this.sample;
        Ps[0] = ss.timeStamp, Ps[1] = performance.now(), Ps[2] = ss.movementX, Ps[3] = ss.movementY, Ps[4] = Ms ? 1 : 0, qs.events.push(Ps)
      }
      frame(ss, Ms, qs, Ps) {
        const as = this.rings;
        if (null === as || Ps === Fs.none) return;
        const Ys = this.sample;
        Ys[0] = performance.now(), Ys[1] = ss, Ys[2] = Ms, Ys[3] = qs, Ys[4] = Ps, as.frames.push(Ys)
      }
      change(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Ms)
      }
      changeAt(ss, Ms, qs) {
        const Ps = this.rings;
        if (null === Ps) return;
        const as = this.sample;
        as[0] = ss, as[1] = Ms, as[2] = qs, Ps.changes.push(as)
      }
      dumpText() {
        var ss, Ms;
        const qs = this.rings;
        return [`look records (${this.startedClient}): ${ds.join(",")}`, ...null !== (ss = null === qs || void 0 === qs ? void 0 : qs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${os.join(",")}`, ...null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.events.lines()) && void 0 !== Ms ? Ms : []].join("\n")
      }
      toJson(ss, Ms) {
        var qs;
        const as = ss - 6e4,
          Ys = this.rings,
          bs = function(ss, Ms) {
            var qs;
            let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ys = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.rows(Ps, as)) && void 0 !== qs ? qs : [];
            return {
              columns: Ms,
              fromMs: 0 === Ys.length ? null : Ys[0][Ps],
              rows: Ys
            }
          };
        return {
          version: Ps.b,
          client: null !== (qs = this.startedClient) && void 0 !== qs ? qs : "not started",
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
          Fi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Ms,
          outcomes: vs,
          frameKinds: Fs,
          changes: zs,
          lookSteps: bs(null === Ys || void 0 === Ys ? void 0 : Ys.steps, ds),
          mouseMoves: bs(null === Ys || void 0 === Ys ? void 0 : Ys.events, os, 1),
          frames: bs(null === Ys || void 0 === Ys ? void 0 : Ys.frames, Bs),
          cameraSets: bs(null === Ys || void 0 === Ys ? void 0 : Ys.cameraSets, Os),
          pageChanges: bs(null === Ys || void 0 === Ys ? void 0 : Ys.changes, is)
        }
      }
      save(ss) {
        const Ms = JSON.stringify(this.toJson(performance.now(), ss));
        (0, as.d)(new Blob([Ms], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39210: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      LOOK_DEBUG_HEADER: () => zs,
      endLookDebugTake: () => Ds,
      noteLookDroppedCopy: () => ts,
      saveLookCapture: () => Gs,
      startLookDebug: () => is
    });
    var Ps = qs(6512),
      as = qs(4321),
      Ys = qs(2326);
    const bs = new Map(Object.entries(Ps.j).map((ss => {
      let [Ms, qs] = ss;
      return [qs, Ms]
    })));

    function gs(ss) {
      return (0, Ys.C)(ss).toFixed(1)
    }

    function vs(ss, Ms) {
      return `camera set by ${bs.get(ss[Ms+1])}: heading ${`${gs(ss[Ms+2])} -> ${gs(ss[Ms+4])}`} deg, pitch ${`${gs(ss[Ms+3])} -> ${gs(ss[Ms+5])}`} deg, at ${ss[Ms].toFixed(1)} ms`
    }
    var Fs = qs(39214);
    const zs = 2;

    function Xs(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function ds(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class os {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.mC = 0, this.pastLimit = 0, this.lockSkips = 0, this.EJ = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.mC > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.mC > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Bs {
      constructor() {
        var ss = this;
        this.topicOn = (0, as.r)("look"), this.remote = (0, as.v)(), this.tally = new os, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Fs.p.step(Ms, qs), !ss.topicOn) return;
          const Ps = Ms[qs],
            as = Ms[qs + 1],
            Ys = Ms[qs + 2],
            bs = Ms[qs + 3],
            gs = Ms[qs + 4],
            vs = Ms[qs + 5],
            zs = Ms[qs + 6],
            os = Ms[qs + 7],
            Bs = Ms[qs + 8],
            Os = Ms[qs + 9],
            is = ss.tally;
          switch (is.frames++, is.menuFrames += Ms[qs + 10], is.frozenFrames += Ms[qs + 11], is.locklessFrames += Ms[qs + 12], is.unpointedDrops += Ms[qs + 13], is.menuDrops += Ms[qs + 14], is.frozenDrops += Ms[qs + 15], zs) {
            case Fs.l.idle:
              return void is.idle++;
            case Fs.l.EJ:
              return void is.EJ++;
            case Fs.l.vN:
              return is.lockSkips++, void(0 === Ys && 0 === bs || ss.outlier(`lock skip dropped raw (${Xs(Ys)}, ${Xs(bs)}) at ${ds(Ps)} ms`))
          }
          is.looked++, Number.isFinite(as) && (is.dtMin = Math.min(is.dtMin, as), is.dtMax = Math.max(is.dtMax, as), is.dtSum += as, as > 0 && (is.peakRate = Math.max(is.peakRate, Math.hypot(gs, vs) / as))), is.raw[0] += Ys, is.raw[1] += bs, 0 === Ys && 0 === bs || is.rawFrames++, is.turned[0] += gs, is.turned[1] += vs;
          const Ds = Math.abs(Ys) > Os || Math.abs(bs) > Os,
            ts = `raw (${Xs(Ys)}, ${Xs(bs)}) over ${ds(as)} ms, limit ${Xs(Os)}, filter v (${os.toFixed(3)}, ${Bs.toFixed(3)}) px/ms, at ${ds(Ps)} ms`;
          zs === Fs.l.mC ? (is.mC++, ss.outlier(`spike put right: ${ts} -> turned (${Xs(gs)}, ${Xs(vs)})`)) : Ds ? (is.pastLimit++, ss.outlier(`kept past limit: ${ts}`)) : as > 50 && (is.longFrames++, ss.remote || ss.outlier(`long frame: ${ts}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ss => {
          this.pointerType = ss.pointerType, this.pointerMoved = "pointermove" === ss.type
        }, this.onMouseMove = ss => {
          var Ms;
          const qs = null !== document.pointerLockElement;
          if (Fs.p.mouseMove(ss, qs), !this.topicOn) return;
          const Ps = this.tally,
            {
              movementX: as,
              movementY: Ys
            } = ss;
          Ps.events++, Ps.pointers.set(this.pointerType, (null !== (Ms = Ps.pointers.get(this.pointerType)) && void 0 !== Ms ? Ms : 0) + 1);
          const bs = Math.max(Math.abs(as), Math.abs(Ys));
          Ps.eventMax = Math.max(Ps.eventMax, bs), bs > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Ps.pointerMoves++, bs >= 200 && (Ps.bigEvents++, this.eventOutlier(`big mousemove (${as}, ${Ys}) at ${ds(ss.timeStamp)} ms, lock ${qs?"fb":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? Fs.p.lockGained() : Fs.p.change(Fs.d.lockLost), this.topicOn && (0, as.k)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${ds(performance.now())} ms`)
        }, this.onLockError = () => {
          Fs.p.change(Fs.d.lockError), this.topicOn && (0, as.k)("look", `pointer lock request failed at ${ds(performance.now())} ms`)
        }, this.onVisibility = () => {
          Fs.p.change("hidden" === document.visibilityState ? Fs.d.hidden : Fs.d.visible), this.topicOn && (0, as.k)("look", `page ${document.visibilityState} at ${ds(performance.now())} ms`)
        }, this.onFocus = () => {
          Fs.p.change(Fs.d.focus)
        }, this.onBlur = () => {
          Fs.p.change(Fs.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new os, !ss.moved()) return;
          if (this.remote && !ss.hasEvent()) {
            const Ms = performance.now();
            if (!ss.unlooked() || Ms - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Ms
          }
          const Ms = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            qs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===Fs.p.client?`, ${ss.EJ} carried`:""})`, `dt avg ${ds(Ms)} min ${ds(ss.dtMin)} max ${ds(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Xs(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Xs(ss.raw[0])}, ${Xs(ss.raw[1])}) turned (${Xs(ss.turned[0])}, ${Xs(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.mC}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "fb" : "free")];
          ss.dropped > 0 && qs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && qs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && qs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && qs.push(`${ss.lost} records lost`), ss.suppressed > 0 && qs.push(`${ss.suppressed} outlier lines not shown`), (0, as.k)("look", `1s: ${qs.join("; ")}`);
          const Ps = [];
          ss.events > 0 && Ps.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[Ms,qs]=ss;return`${Ms} ${qs}`})).join(", ")}`), "wasm" === Fs.p.client && Ps.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unpointed ${ss.unpointedDrops}, menu ${ss.menuDrops}, frozen ${ss.frozenDrops}`), Ps.length > 0 && (!this.remote || ss.inputWorthLogging()) && (0, as.k)("look", `1s input: ${Ps.join("; ")}`)
        }
      }
      start(ss, Ms) {
        if (Fs.p.start(ss, null !== document.pointerLockElement), this.takes = Ms, this.topicOn) {
          const {
            screen: Ms
          } = window;
          (0, as.k)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${Ms.width}x${Ms.height}, pointer lock ${document.pointerLockElement?"fb":"free"}`)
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
          this.topicOn && !this.remote && (0, as.h)("look", (() => Fs.p.dumpText()))
        }
      }
      outlier(ss) {
        const Ms = this.tally;
        Ms.outliers >= 20 ? Ms.suppressed++ : (Ms.outliers++, (0, as.k)("look", ss))
      }
      eventOutlier(ss) {
        const Ms = this.tally;
        Ms.eventLines >= 10 ? Ms.suppressed++ : (Ms.eventLines++, (0, as.k)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= zs) {
          this.counted(Fs.d.stepsLost, ss[0]), this.counted(Fs.d.droppedCopies, ss[1]);
          for (let Ms = zs; Ms + Fs.g <= ss.length; Ms += Fs.g) this.record(ss, Ms)
        }
        const Ms = this.takes.cameraSets();
        if (Ms.length >= Ps.e) {
          this.counted(Fs.d.cameraSetsLost, Ms[0]);
          for (let ss = Ps.e; ss + Ps.f <= Ms.length; ss += Ps.f) Fs.p.cameraSet(Ms, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(vs(Ms, ss)))
        }
      }
      droppedCopy() {
        this.counted(Fs.d.droppedCopies, 1)
      }
      counted(ss, Ms) {
        if (0 === Ms) return;
        if (Fs.p.change(ss, Ms), !this.topicOn) return;
        const qs = this.tally;
        ss === Fs.d.droppedCopies ? qs.dropped += Ms : ss === Fs.d.stepsLost ? qs.lost += Ms : qs.cameraSetsLost += Ms
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Os = null;

    function is(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Os ??= new Bs, Os.start(ss, Ms), Os.record
    }

    function Ds() {
      var ss;
      null === (ss = Os) || void 0 === ss || ss.endTake()
    }

    function ts() {
      var ss;
      null === (ss = Os) || void 0 === ss || ss.droppedCopy()
    }
    async function Gs(ss) {
      var Ms;
      null === (Ms = Os) || void 0 === Ms || Ms.takeRecords();
      const {
        clientHintsRead: Ps,
        debugDeviceLines: as
      } = await qs.e(38).then((() => qs(36197)));
      await Ps, Fs.p.save({
        ...ss,
        device: as()
      })
    }
  },
  6512: (ss, Ms, qs) => {
    qs.d(Ms, {
      $b: () => sM,
      B: () => gs,
      Bb: () => ls,
      C: () => Ps,
      Cb: () => Ds,
      E: () => Ys,
      Eb: () => Ks,
      H: () => Us,
      Hb: () => Hs,
      Ib: () => As,
      J: () => MM,
      Kb: () => Ns,
      L: () => ds,
      Lb: () => Rs,
      O: () => os,
      Ob: () => Cs,
      Pb: () => es,
      Rb: () => Ss,
      S: () => Xs,
      Ub: () => ps,
      V: () => zs,
      Vb: () => Vs,
      Yb: () => as,
      Z: () => vs,
      bb: () => Qs,
      db: () => Fs,
      e: () => Gs,
      eb: () => is,
      f: () => ts,
      gb: () => Os,
      hb: () => ns,
      i: () => ms,
      j: () => Zs,
      kb: () => ks,
      m: () => rs,
      nb: () => xs,
      o: () => Bs,
      pb: () => Is,
      q: () => cs,
      r: () => ws,
      rb: () => Ls,
      s: () => Es,
      ub: () => us,
      w: () => Ws,
      wb: () => hs,
      xb: () => ys,
      yb: () => Ts,
      z: () => bs,
      zb: () => fs
    });
    const Ps = 32,
      as = 33.333333333333336,
      Ys = {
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
      bs = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gs = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      vs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Fs = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      zs = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Xs = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ds = 14,
      os = {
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
      Bs = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Os = 8,
      is = 1,
      Ds = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ts = 6,
      Gs = 1,
      Zs = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Us = {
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
      Qs = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Ws = {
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
      Es = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      cs = 4,
      Ss = 4,
      ps = 65535,
      Hs = {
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
      Ks = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ns = 88,
      Is = 0,
      ks = 24,
      xs = 48,
      Ls = 80,
      Ts = {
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
      ls = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      As = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      fs = {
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
      Rs = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ys = 65535,
      Cs = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      es = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      hs = 2,
      Ns = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      us = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Vs = {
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
      ws = {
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
      rs = {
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
      ms = 8,
      sM = {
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
      MM = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);