export const id = 107;
export const ids = [107];
export const modules = {
  38403: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      h: () => ls,
      k: () => vs,
      l: () => Fs,
      n: () => ns
    });
    var Ts = fs(649),
      ws = fs(1932),
      Ds = fs(5932);
    class Ks {
      constructor(ss, Qs) {
        this.width = ss, this.gH = Qs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Qs)
      }
      push(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = this.data,
          Ts = this.next * this.width;
        for (let ws = 0; ws < this.width; ws++) fs[Ts + ws] = ss[Qs + ws];
        this.next = (this.next + 1) % this.gH, this.size = Math.min(this.size + 1, this.gH)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const fs = [],
          Ts = (this.next - this.size + this.gH) % this.gH;
        for (let ws = 0; ws < this.size; ws++) {
          const Ds = (Ts + ws) % this.gH * this.width;
          this.data[Ds + ss] >= Qs && fs.push(Array.from(this.data.subarray(Ds, Ds + this.width)))
        }
        return fs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const ls = 10,
      Fs = {
        idle: 0,
        QH: 1,
        oq: 2,
        Qm: 3,
        UM: 4
      },
      vs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Us = {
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
      Hs = 12e3,
      as = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      Bs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Os = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      As = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ms = ["nowMs", "change", "count"];

    function ys(ss) {
      return "js" === ss ? Us.jsClient : Us.wasmClient
    }
    class es {
      constructor() {
        this.steps = new Ks(ls, Hs), this.events = new Ks(Bs.length, Hs), this.frames = new Ks(Os.length, Hs), this.cameraSets = new Ks(Ds.i, 256), this.changes = new Ks(Ms.length, 256)
      }
    }
    const ns = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Bs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Qs) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ys(ss)) : Qs && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Us.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new es, null !== this.startedClient && this.changeAt(this.startedAtMs, ys(this.startedClient), 1))
      }
      step(ss, Qs) {
        var fs;
        ss[Qs + 6] !== Fs.UM && (null === (fs = this.rings) || void 0 === fs || fs.steps.push(ss, Qs))
      }
      cameraSet(ss, Qs) {
        var fs;
        null === (fs = this.rings) || void 0 === fs || fs.cameraSets.push(ss, Qs)
      }
      mouseMove(ss, Qs) {
        const fs = this.rings;
        if (null === fs) return;
        const Ts = this.sample;
        Ts[0] = ss.timeStamp, Ts[1] = performance.now(), Ts[2] = ss.movementX, Ts[3] = ss.movementY, Ts[4] = Qs ? 1 : 0, fs.events.push(Ts)
      }
      frame(ss, Qs, fs, Ts) {
        const ws = this.rings;
        if (null === ws || Ts === vs.none) return;
        const Ds = this.sample;
        Ds[0] = performance.now(), Ds[1] = ss, Ds[2] = Qs, Ds[3] = fs, Ds[4] = Ts, ws.frames.push(Ds)
      }
      change(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Qs)
      }
      changeAt(ss, Qs, fs) {
        const Ts = this.rings;
        if (null === Ts) return;
        const ws = this.sample;
        ws[0] = ss, ws[1] = Qs, ws[2] = fs, Ts.changes.push(ws)
      }
      dumpText() {
        var ss, Qs;
        const fs = this.rings;
        return [`look records (${this.startedClient}): ${as.join(",")}`, ...null !== (ss = null === fs || void 0 === fs ? void 0 : fs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${Bs.join(",")}`, ...null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.events.lines()) && void 0 !== Qs ? Qs : []].join("\n")
      }
      toJson(ss, Qs) {
        var fs;
        const ws = ss - 6e4,
          Ds = this.rings,
          Ks = function(ss, Qs) {
            var fs;
            let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.rows(Ts, ws)) && void 0 !== fs ? fs : [];
            return {
              columns: Qs,
              fromMs: 0 === Ds.length ? null : Ds[0][Ts],
              rows: Ds
            }
          };
        return {
          version: Ts.d,
          client: null !== (fs = this.startedClient) && void 0 !== fs ? fs : "not started",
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
          SM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Qs,
          outcomes: Fs,
          frameKinds: vs,
          changes: Us,
          lookSteps: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.steps, as),
          mouseMoves: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.events, Bs, 1),
          frames: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.frames, Os),
          cameraSets: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.cameraSets, As),
          pageChanges: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.changes, Ms)
        }
      }
      save(ss) {
        const Qs = JSON.stringify(this.toJson(performance.now(), ss));
        (0, ws.c)(new Blob([Qs], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38397: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      LOOK_DEBUG_HEADER: () => Us,
      endLookDebugTake: () => ys,
      noteLookDroppedCopy: () => es,
      saveLookCapture: () => ns,
      startLookDebug: () => Ms
    });
    var Ts = fs(5932),
      ws = fs(4071),
      Ds = fs(2110);
    const Ks = new Map(Object.entries(Ts.o).map((ss => {
      let [Qs, fs] = ss;
      return [fs, Qs]
    })));

    function ls(ss) {
      return (0, Ds.s)(ss).toFixed(1)
    }

    function Fs(ss, Qs) {
      return `camera set by ${Ks.get(ss[Qs+1])}: heading ${`${ls(ss[Qs+2])} -> ${ls(ss[Qs+4])}`} deg, pitch ${`${ls(ss[Qs+3])} -> ${ls(ss[Qs+5])}`} deg, at ${ss[Qs].toFixed(1)} ms`
    }
    var vs = fs(38403);
    const Us = 2;

    function Hs(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function as(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class Bs {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.oq = 0, this.pastLimit = 0, this.lockSkips = 0, this.UM = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.oq > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.oq > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Os {
      constructor() {
        var ss = this;
        this.topicOn = (0, ws.o)("look"), this.remote = (0, ws.p)(), this.tally = new Bs, this.takes = null, this.started = !1, this.record = function(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (vs.n.step(Qs, fs), !ss.topicOn) return;
          const Ts = Qs[fs],
            ws = Qs[fs + 1],
            Ds = Qs[fs + 2],
            Ks = Qs[fs + 3],
            ls = Qs[fs + 4],
            Fs = Qs[fs + 5],
            Us = Qs[fs + 6],
            Bs = Qs[fs + 7],
            Os = Qs[fs + 8],
            As = Qs[fs + 9],
            Ms = ss.tally;
          switch (Ms.frames++, Us) {
            case vs.l.idle:
              return void Ms.idle++;
            case vs.l.UM:
              return void Ms.UM++;
            case vs.l.Qm:
              return Ms.lockSkips++, void(0 === Ds && 0 === Ks || ss.outlier(`lock skip dropped raw (${Hs(Ds)}, ${Hs(Ks)}) at ${as(Ts)} ms`))
          }
          Ms.looked++, Number.isFinite(ws) && (Ms.dtMin = Math.min(Ms.dtMin, ws), Ms.dtMax = Math.max(Ms.dtMax, ws), Ms.dtSum += ws, ws > 0 && (Ms.peakRate = Math.max(Ms.peakRate, Math.hypot(ls, Fs) / ws))), Ms.raw[0] += Ds, Ms.raw[1] += Ks, Ms.turned[0] += ls, Ms.turned[1] += Fs;
          const ys = Math.abs(Ds) > As || Math.abs(Ks) > As,
            es = `raw (${Hs(Ds)}, ${Hs(Ks)}) over ${as(ws)} ms, limit ${Hs(As)}, filter v (${Bs.toFixed(3)}, ${Os.toFixed(3)}) px/ms, at ${as(Ts)} ms`;
          Us === vs.l.oq ? (Ms.oq++, ss.outlier(`spike put right: ${es} -> turned (${Hs(ls)}, ${Hs(Fs)})`)) : ys ? (Ms.pastLimit++, ss.outlier(`kept past limit: ${es}`)) : ws > 50 && (Ms.longFrames++, ss.remote || ss.outlier(`long frame: ${es}, turned in full`))
        }, this.onMouseMove = ss => {
          const Qs = null !== document.pointerLockElement;
          if (vs.n.mouseMove(ss, Qs), !this.topicOn) return;
          const fs = this.tally,
            {
              movementX: Ts,
              movementY: ws
            } = ss;
          fs.events++;
          const Ds = Math.max(Math.abs(Ts), Math.abs(ws));
          fs.eventMax = Math.max(fs.eventMax, Ds), Ds >= 200 && (fs.bigEvents++, this.eventOutlier(`big mousemove (${Ts}, ${ws}) at ${as(ss.timeStamp)} ms, lock ${Qs?"Vl":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? vs.n.lockGained() : vs.n.change(vs.d.lockLost), this.topicOn && (0, ws.j)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${as(performance.now())} ms`)
        }, this.onLockError = () => {
          vs.n.change(vs.d.lockError), this.topicOn && (0, ws.j)("look", `pointer lock request failed at ${as(performance.now())} ms`)
        }, this.onVisibility = () => {
          vs.n.change("hidden" === document.visibilityState ? vs.d.hidden : vs.d.visible), this.topicOn && (0, ws.j)("look", `page ${document.visibilityState} at ${as(performance.now())} ms`)
        }, this.onFocus = () => {
          vs.n.change(vs.d.focus)
        }, this.onBlur = () => {
          vs.n.change(vs.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new Bs, !ss.moved() || this.remote && !ss.hasEvent()) return;
          const Qs = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            fs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===vs.n.client?`, ${ss.UM} carried`:""})`, `dt avg ${as(Qs)} min ${as(ss.dtMin)} max ${as(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Hs(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Hs(ss.raw[0])}, ${Hs(ss.raw[1])}) turned (${Hs(ss.turned[0])}, ${Hs(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.oq}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "Vl" : "free")];
          ss.dropped > 0 && fs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && fs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && fs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && fs.push(`${ss.lost} records lost`), ss.suppressed > 0 && fs.push(`${ss.suppressed} outlier lines not shown`), (0, ws.j)("look", `1s: ${fs.join("; ")}`)
        }
      }
      start(ss, Qs) {
        if (vs.n.start(ss, null !== document.pointerLockElement), this.takes = Qs, this.topicOn) {
          const {
            screen: Qs
          } = window;
          (0, ws.j)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${Qs.width}x${Qs.height}, pointer lock ${document.pointerLockElement?"Vl":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, ws.h)("look", (() => vs.n.dumpText())))
      }
      outlier(ss) {
        const Qs = this.tally;
        Qs.outliers >= 20 ? Qs.suppressed++ : (Qs.outliers++, (0, ws.j)("look", ss))
      }
      eventOutlier(ss) {
        const Qs = this.tally;
        Qs.eventLines >= 10 ? Qs.suppressed++ : (Qs.eventLines++, (0, ws.j)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= Us) {
          this.counted(vs.d.stepsLost, ss[0]), this.counted(vs.d.droppedCopies, ss[1]);
          for (let Qs = Us; Qs + vs.h <= ss.length; Qs += vs.h) this.record(ss, Qs)
        }
        const Qs = this.takes.cameraSets();
        if (Qs.length >= Ts.e) {
          this.counted(vs.d.cameraSetsLost, Qs[0]);
          for (let ss = Ts.e; ss + Ts.i <= Qs.length; ss += Ts.i) vs.n.cameraSet(Qs, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(Fs(Qs, ss)))
        }
      }
      droppedCopy() {
        this.counted(vs.d.droppedCopies, 1)
      }
      counted(ss, Qs) {
        if (0 === Qs) return;
        if (vs.n.change(ss, Qs), !this.topicOn) return;
        const fs = this.tally;
        ss === vs.d.droppedCopies ? fs.dropped += Qs : ss === vs.d.stepsLost ? fs.lost += Qs : fs.cameraSetsLost += Qs
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let As = null;

    function Ms(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return As ??= new Os, As.start(ss, Qs), As.record
    }

    function ys() {
      var ss;
      null === (ss = As) || void 0 === ss || ss.endTake()
    }

    function es() {
      var ss;
      null === (ss = As) || void 0 === ss || ss.droppedCopy()
    }
    async function ns(ss) {
      var Qs;
      null === (Qs = As) || void 0 === Qs || Qs.takeRecords();
      const {
        clientHintsRead: Ts,
        debugDeviceLines: ws
      } = await fs.e(35).then((() => fs(35578)));
      await Ts, vs.n.save({
        ...ss,
        device: ws()
      })
    }
  },
  5932: (ss, Qs, fs) => {
    fs.d(Qs, {
      $b: () => Ys,
      A: () => Ps,
      Ab: () => zs,
      B: () => ks,
      Db: () => qs,
      F: () => Cs,
      Fb: () => Vs,
      G: () => Ks,
      Gb: () => ms,
      J: () => ls,
      Jb: () => ys,
      M: () => Ts,
      N: () => Ds,
      Nb: () => ts,
      Ob: () => ds,
      R: () => cs,
      Sb: () => is,
      T: () => QQ,
      U: () => as,
      Ub: () => Ws,
      W: () => Bs,
      Xb: () => Es,
      _: () => Hs,
      bc: () => gs,
      cb: () => Us,
      e: () => ns,
      eb: () => Fs,
      ec: () => Zs,
      gb: () => Gs,
      hb: () => vs,
      hc: () => Ls,
      i: () => es,
      ib: () => Ms,
      jb: () => As,
      kc: () => Rs,
      lb: () => rs,
      m: () => Ss,
      mb: () => Is,
      mc: () => ws,
      o: () => Ns,
      ob: () => ps,
      oc: () => sQ,
      s: () => os,
      sb: () => us,
      tb: () => xs,
      v: () => Os,
      vb: () => Xs,
      w: () => hs,
      xb: () => bs
    });
    const Ts = 32,
      ws = 33.333333333333336,
      Ds = {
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
      Ks = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      ls = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Fs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      vs = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Us = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Hs = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      as = 14,
      Bs = {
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
      Os = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      As = 8,
      Ms = 1,
      ys = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      es = 6,
      ns = 1,
      Ns = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      cs = {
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
      Gs = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Cs = {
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
      ks = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      hs = 4,
      Zs = 4,
      Ls = 65535,
      ds = {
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
      ts = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      rs = 88,
      us = 0,
      Is = 24,
      ps = 48,
      xs = 80,
      qs = {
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
      ms = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      is = {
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
      Es = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      zs = 65535,
      Ys = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      gs = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      bs = 2,
      Ws = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Xs = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Rs = {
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
      Ps = {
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
      os = {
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
      Ss = 8,
      sQ = {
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
      QQ = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);