export const id = 107;
export const ids = [107];
export const modules = {
  38729: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      e: () => Jx,
      h: () => Sx,
      k: () => tx,
      m: () => Tx
    });
    var rx = Ox(737),
      Kx = Ox(2098),
      hx = Ox(5964);
    class cx {
      constructor(xx, Hx) {
        this.width = xx, this.ji = Hx, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Hx)
      }
      push(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = this.data,
          rx = this.next * this.width;
        for (let Kx = 0; Kx < this.width; Kx++) Ox[rx + Kx] = xx[Hx + Kx];
        this.next = (this.next + 1) % this.ji, this.size = Math.min(this.size + 1, this.ji)
      }
      rows() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ox = [],
          rx = (this.next - this.size + this.ji) % this.ji;
        for (let Kx = 0; Kx < this.size; Kx++) {
          const hx = (rx + Kx) % this.ji * this.width;
          this.data[hx + xx] >= Hx && Ox.push(Array.from(this.data.subarray(hx, hx + this.width)))
        }
        return Ox
      }
      lines() {
        return this.rows().map((xx => xx.join(",")))
      }
    }
    const Jx = 10,
      tx = {
        idle: 0,
        Wo: 1,
        mq: 2,
        lq: 3,
        nN: 4
      },
      Sx = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Dx = {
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
      ox = 12e3,
      ix = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      Xx = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Ix = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jx = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Nx = ["nowMs", "change", "count"];

    function Ax(xx) {
      return "js" === xx ? Dx.jsClient : Dx.wasmClient
    }
    class fx {
      constructor() {
        this.steps = new cx(Jx, ox), this.events = new cx(Xx.length, ox), this.frames = new cx(Ix.length, ox), this.cameraSets = new cx(hx.d, 256), this.changes = new cx(Nx.length, 256)
      }
    }
    const Tx = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Xx.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(xx, Hx) {
        this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ax(xx)) : Hx && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Dx.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fx, null !== this.startedClient && this.changeAt(this.startedAtMs, Ax(this.startedClient), 1))
      }
      step(xx, Hx) {
        var Ox;
        xx[Hx + 6] !== tx.nN && (null === (Ox = this.rings) || void 0 === Ox || Ox.steps.push(xx, Hx))
      }
      cameraSet(xx, Hx) {
        var Ox;
        null === (Ox = this.rings) || void 0 === Ox || Ox.cameraSets.push(xx, Hx)
      }
      mouseMove(xx, Hx) {
        const Ox = this.rings;
        if (null === Ox) return;
        const rx = this.sample;
        rx[0] = xx.timeStamp, rx[1] = performance.now(), rx[2] = xx.movementX, rx[3] = xx.movementY, rx[4] = Hx ? 1 : 0, Ox.events.push(rx)
      }
      frame(xx, Hx, Ox, rx) {
        const Kx = this.rings;
        if (null === Kx || rx === Sx.none) return;
        const hx = this.sample;
        hx[0] = performance.now(), hx[1] = xx, hx[2] = Hx, hx[3] = Ox, hx[4] = rx, Kx.frames.push(hx)
      }
      change(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), xx, Hx)
      }
      changeAt(xx, Hx, Ox) {
        const rx = this.rings;
        if (null === rx) return;
        const Kx = this.sample;
        Kx[0] = xx, Kx[1] = Hx, Kx[2] = Ox, rx.changes.push(Kx)
      }
      dumpText() {
        var xx, Hx;
        const Ox = this.rings;
        return [`look records (${this.startedClient}): ${ix.join(",")}`, ...null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${Xx.join(",")}`, ...null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.events.lines()) && void 0 !== Hx ? Hx : []].join("\n")
      }
      toJson(xx, Hx) {
        var Ox;
        const Kx = xx - 6e4,
          hx = this.rings,
          cx = function(xx, Hx) {
            var Ox;
            let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const hx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.rows(rx, Kx)) && void 0 !== Ox ? Ox : [];
            return {
              columns: Hx,
              fromMs: 0 === hx.length ? null : hx[0][rx],
              rows: hx
            }
          };
        return {
          version: rx.c,
          client: null !== (Ox = this.startedClient) && void 0 !== Ox ? Ox : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: xx,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          fA: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Hx,
          outcomes: tx,
          frameKinds: Sx,
          changes: Dx,
          lookSteps: cx(null === hx || void 0 === hx ? void 0 : hx.steps, ix),
          mouseMoves: cx(null === hx || void 0 === hx ? void 0 : hx.events, Xx, 1),
          frames: cx(null === hx || void 0 === hx ? void 0 : hx.frames, Ix),
          cameraSets: cx(null === hx || void 0 === hx ? void 0 : hx.cameraSets, jx),
          pageChanges: cx(null === hx || void 0 === hx ? void 0 : hx.changes, Nx)
        }
      }
      save(xx) {
        const Hx = JSON.stringify(this.toJson(performance.now(), xx));
        (0, Kx.e)(new Blob([Hx], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38725: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      LOOK_DEBUG_HEADER: () => Dx,
      endLookDebugTake: () => Ax,
      noteLookDroppedCopy: () => fx,
      saveLookCapture: () => Tx,
      startLookDebug: () => Nx
    });
    var rx = Ox(5964),
      Kx = Ox(4160),
      hx = Ox(2282);
    const cx = new Map(Object.entries(rx.j).map((xx => {
      let [Hx, Ox] = xx;
      return [Ox, Hx]
    })));

    function Jx(xx) {
      return (0, hx.A)(xx).toFixed(1)
    }

    function tx(xx, Hx) {
      return `camera set by ${cx.get(xx[Hx+1])}: heading ${`${Jx(xx[Hx+2])} -> ${Jx(xx[Hx+4])}`} deg, pitch ${`${Jx(xx[Hx+3])} -> ${Jx(xx[Hx+5])}`} deg, at ${xx[Hx].toFixed(1)} ms`
    }
    var Sx = Ox(38729);
    const Dx = 2;

    function ox(xx) {
      return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
    }

    function ix(xx) {
      return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
    }
    class Xx {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.mq = 0, this.pastLimit = 0, this.lockSkips = 0, this.nN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.mq > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.mq > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Ix {
      constructor() {
        var xx = this;
        this.topicOn = (0, Kx.o)("look"), this.remote = (0, Kx.r)(), this.tally = new Xx, this.takes = null, this.started = !1, this.record = function(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Sx.m.step(Hx, Ox), !xx.topicOn) return;
          const rx = Hx[Ox],
            Kx = Hx[Ox + 1],
            hx = Hx[Ox + 2],
            cx = Hx[Ox + 3],
            Jx = Hx[Ox + 4],
            tx = Hx[Ox + 5],
            Dx = Hx[Ox + 6],
            Xx = Hx[Ox + 7],
            Ix = Hx[Ox + 8],
            jx = Hx[Ox + 9],
            Nx = xx.tally;
          switch (Nx.frames++, Dx) {
            case Sx.k.idle:
              return void Nx.idle++;
            case Sx.k.nN:
              return void Nx.nN++;
            case Sx.k.lq:
              return Nx.lockSkips++, void(0 === hx && 0 === cx || xx.outlier(`lock skip dropped raw (${ox(hx)}, ${ox(cx)}) at ${ix(rx)} ms`))
          }
          Nx.looked++, Number.isFinite(Kx) && (Nx.dtMin = Math.min(Nx.dtMin, Kx), Nx.dtMax = Math.max(Nx.dtMax, Kx), Nx.dtSum += Kx, Kx > 0 && (Nx.peakRate = Math.max(Nx.peakRate, Math.hypot(Jx, tx) / Kx))), Nx.raw[0] += hx, Nx.raw[1] += cx, Nx.turned[0] += Jx, Nx.turned[1] += tx;
          const Ax = Math.abs(hx) > jx || Math.abs(cx) > jx,
            fx = `raw (${ox(hx)}, ${ox(cx)}) over ${ix(Kx)} ms, limit ${ox(jx)}, filter v (${Xx.toFixed(3)}, ${Ix.toFixed(3)}) px/ms, at ${ix(rx)} ms`;
          Dx === Sx.k.mq ? (Nx.mq++, xx.outlier(`spike put right: ${fx} -> turned (${ox(Jx)}, ${ox(tx)})`)) : Ax ? (Nx.pastLimit++, xx.outlier(`kept past limit: ${fx}`)) : Kx > 50 && (Nx.longFrames++, xx.remote || xx.outlier(`long frame: ${fx}, turned in full`))
        }, this.onMouseMove = xx => {
          const Hx = null !== document.pointerLockElement;
          if (Sx.m.mouseMove(xx, Hx), !this.topicOn) return;
          const Ox = this.tally,
            {
              movementX: rx,
              movementY: Kx
            } = xx;
          Ox.events++;
          const hx = Math.max(Math.abs(rx), Math.abs(Kx));
          Ox.eventMax = Math.max(Ox.eventMax, hx), hx >= 200 && (Ox.bigEvents++, this.eventOutlier(`big mousemove (${rx}, ${Kx}) at ${ix(xx.timeStamp)} ms, lock ${Hx?"UJ":"free"}`))
        }, this.onLockChange = () => {
          const xx = document.pointerLockElement;
          xx ? Sx.m.lockGained() : Sx.m.change(Sx.b.lockLost), this.topicOn && (0, Kx.j)("look", `pointer lock ${xx?`gained (${xx.tagName.toLowerCase()})`:"lost"} at ${ix(performance.now())} ms`)
        }, this.onLockError = () => {
          Sx.m.change(Sx.b.lockError), this.topicOn && (0, Kx.j)("look", `pointer lock request failed at ${ix(performance.now())} ms`)
        }, this.onVisibility = () => {
          Sx.m.change("hidden" === document.visibilityState ? Sx.b.hidden : Sx.b.visible), this.topicOn && (0, Kx.j)("look", `page ${document.visibilityState} at ${ix(performance.now())} ms`)
        }, this.onFocus = () => {
          Sx.m.change(Sx.b.focus)
        }, this.onBlur = () => {
          Sx.m.change(Sx.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const xx = this.tally;
          if (this.tally = new Xx, !xx.moved() || this.remote && !xx.hasEvent()) return;
          const Hx = xx.looked > 0 ? xx.dtSum / xx.looked : NaN,
            Ox = [`${xx.frames} frames (${xx.looked} looked, ${xx.idle} idle${"wasm"===Sx.m.client?`, ${xx.nN} carried`:""})`, `dt avg ${ix(Hx)} min ${ix(xx.dtMin)} max ${ix(xx.dtMax)}, ${xx.longFrames} long`, `${xx.events} mousemoves (max ${ox(xx.eventMax)} px, ${xx.bigEvents} big)`, `raw (${ox(xx.raw[0])}, ${ox(xx.raw[1])}) turned (${ox(xx.turned[0])}, ${ox(xx.turned[1])})`, `peak ${xx.peakRate.toFixed(2)} px/ms`, `put right ${xx.mq}, past limit ${xx.pastLimit}, lock skips ${xx.lockSkips}`, "lock " + (document.pointerLockElement ? "UJ" : "free")];
          xx.dropped > 0 && Ox.push(`${xx.dropped} doubled spike copies dropped`), xx.cameraSets > 0 && Ox.push(`${xx.cameraSets} camera sets`), xx.cameraSetsLost > 0 && Ox.push(`${xx.cameraSetsLost} camera set records lost`), xx.lost > 0 && Ox.push(`${xx.lost} records lost`), xx.suppressed > 0 && Ox.push(`${xx.suppressed} outlier lines not shown`), (0, Kx.j)("look", `1s: ${Ox.join("; ")}`)
        }
      }
      start(xx, Hx) {
        if (Sx.m.start(xx, null !== document.pointerLockElement), this.takes = Hx, this.topicOn) {
          const {
            screen: Hx
          } = window;
          (0, Kx.j)("look", `start: ${xx} client, dpr ${window.devicePixelRatio}, screen ${Hx.width}x${Hx.height}, pointer lock ${document.pointerLockElement?"UJ":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, Kx.f)("look", (() => Sx.m.dumpText())))
      }
      outlier(xx) {
        const Hx = this.tally;
        Hx.outliers >= 20 ? Hx.suppressed++ : (Hx.outliers++, (0, Kx.j)("look", xx))
      }
      eventOutlier(xx) {
        const Hx = this.tally;
        Hx.eventLines >= 10 ? Hx.suppressed++ : (Hx.eventLines++, (0, Kx.j)("look", xx))
      }
      takeRecords() {
        if (null === this.takes) return;
        const xx = this.takes.look();
        if (xx.length >= Dx) {
          this.counted(Sx.b.stepsLost, xx[0]), this.counted(Sx.b.droppedCopies, xx[1]);
          for (let Hx = Dx; Hx + Sx.e <= xx.length; Hx += Sx.e) this.record(xx, Hx)
        }
        const Hx = this.takes.cameraSets();
        if (Hx.length >= rx.b) {
          this.counted(Sx.b.cameraSetsLost, Hx[0]);
          for (let xx = rx.b; xx + rx.d <= Hx.length; xx += rx.d) Sx.m.cameraSet(Hx, xx), this.topicOn && (this.tally.cameraSets++, this.outlier(tx(Hx, xx)))
        }
      }
      droppedCopy() {
        this.counted(Sx.b.droppedCopies, 1)
      }
      counted(xx, Hx) {
        if (0 === Hx) return;
        if (Sx.m.change(xx, Hx), !this.topicOn) return;
        const Ox = this.tally;
        xx === Sx.b.droppedCopies ? Ox.dropped += Hx : xx === Sx.b.stepsLost ? Ox.lost += Hx : Ox.cameraSetsLost += Hx
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jx = null;

    function Nx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jx ??= new Ix, jx.start(xx, Hx), jx.record
    }

    function Ax() {
      var xx;
      null === (xx = jx) || void 0 === xx || xx.endTake()
    }

    function fx() {
      var xx;
      null === (xx = jx) || void 0 === xx || xx.droppedCopy()
    }
    async function Tx(xx) {
      var Hx;
      null === (Hx = jx) || void 0 === Hx || Hx.takeRecords();
      const {
        clientHintsRead: rx,
        debugDeviceLines: Kx
      } = await Ox.e(35).then((() => Ox(35835)));
      await rx, Sx.m.save({
        ...xx,
        device: Kx()
      })
    }
  },
  5964: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      $: () => Mx,
      $b: () => Kx,
      B: () => Jx,
      Bb: () => ex,
      Cb: () => Ax,
      D: () => rx,
      F: () => hx,
      G: () => Px,
      Gb: () => bx,
      Hb: () => Gx,
      J: () => vx,
      Jb: () => px,
      K: () => ix,
      Kb: () => wx,
      M: () => Xx,
      N: () => ox,
      Nb: () => Rx,
      P: () => Dx,
      Pb: () => qx,
      S: () => tx,
      Sb: () => Lx,
      U: () => zx,
      W: () => Sx,
      Wb: () => ux,
      Y: () => Nx,
      Yb: () => dx,
      _: () => jx,
      _b: () => Zx,
      b: () => Tx,
      bb: () => mx,
      cb: () => sx,
      d: () => fx,
      dc: () => yx,
      f: () => kx,
      fb: () => Qx,
      j: () => ax,
      jb: () => nx,
      l: () => Cx,
      lb: () => Bx,
      n: () => Ix,
      o: () => Fx,
      ob: () => Vx,
      qb: () => Ux,
      s: () => gx,
      t: () => Yx,
      ub: () => lx,
      v: () => Wx,
      x: () => cx,
      xb: () => Ex
    });
    const rx = 32,
      Kx = 33.333333333333336,
      hx = {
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
      cx = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Jx = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      tx = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Sx = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Dx = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      ox = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ix = 14,
      Xx = {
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
      Ix = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      jx = 8,
      Nx = 1,
      Ax = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      fx = 6,
      Tx = 1,
      ax = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Px = {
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
      zx = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Wx = {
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
      Yx = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Fx = 4,
      ux = 4,
      dx = 65535,
      Gx = {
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
      bx = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mx = 88,
      Qx = 0,
      mx = 24,
      sx = 48,
      nx = 80,
      lx = {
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
      ex = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      px = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ex = {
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
      Rx = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ux = 65535,
      qx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Lx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Vx = 2,
      wx = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Bx = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Zx = {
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
      gx = {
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
      Cx = {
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
      kx = 8,
      yx = {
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
      vx = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);