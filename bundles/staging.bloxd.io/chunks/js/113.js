export const id = 113;
export const ids = [113];
export const modules = {
  38830: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      i: () => Qe,
      k: () => ge,
      m: () => Fe,
      q: () => Ze
    });
    var Be = Pe(669),
      fe = Pe(2047),
      Ee = Pe(5949);
    class Ne {
      constructor(ee, Me) {
        this.width = ee, this.TK = Me, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Me)
      }
      push(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = this.data,
          Be = this.next * this.width;
        for (let fe = 0; fe < this.width; fe++) Pe[Be + fe] = ee[Me + fe];
        this.next = (this.next + 1) % this.TK, this.size = Math.min(this.size + 1, this.TK)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Pe = [],
          Be = (this.next - this.size + this.TK) % this.TK;
        for (let fe = 0; fe < this.size; fe++) {
          const Ee = (Be + fe) % this.TK * this.width;
          this.data[Ee + ee] >= Me && Pe.push(Array.from(this.data.subarray(Ee, Ee + this.width)))
        }
        return Pe
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const Qe = 10,
      Fe = {
        idle: 0,
        hU: 1,
        UW: 2,
        iW: 3,
        rO: 4
      },
      ge = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ue = {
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
      Ke = 12e3,
      ke = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      ie = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      de = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      me = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Oe = ["nowMs", "change", "count"];

    function Re(ee) {
      return "js" === ee ? Ue.jsClient : Ue.wasmClient
    }
    class ue {
      constructor() {
        this.steps = new Ne(Qe, Ke), this.events = new Ne(ie.length, Ke), this.frames = new Ne(de.length, Ke), this.cameraSets = new Ne(Ee.g, 256), this.changes = new Ne(Oe.length, 256)
      }
    }
    const Ze = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(ie.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Me) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Re(ee)) : Me && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ue.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ue, null !== this.startedClient && this.changeAt(this.startedAtMs, Re(this.startedClient), 1))
      }
      step(ee, Me) {
        var Pe;
        ee[Me + 6] !== Fe.rO && (null === (Pe = this.rings) || void 0 === Pe || Pe.steps.push(ee, Me))
      }
      cameraSet(ee, Me) {
        var Pe;
        null === (Pe = this.rings) || void 0 === Pe || Pe.cameraSets.push(ee, Me)
      }
      mouseMove(ee, Me) {
        const Pe = this.rings;
        if (null === Pe) return;
        const Be = this.sample;
        Be[0] = ee.timeStamp, Be[1] = performance.now(), Be[2] = ee.movementX, Be[3] = ee.movementY, Be[4] = Me ? 1 : 0, Pe.events.push(Be)
      }
      frame(ee, Me, Pe, Be) {
        const fe = this.rings;
        if (null === fe || Be === ge.none) return;
        const Ee = this.sample;
        Ee[0] = performance.now(), Ee[1] = ee, Ee[2] = Me, Ee[3] = Pe, Ee[4] = Be, fe.frames.push(Ee)
      }
      change(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Me)
      }
      changeAt(ee, Me, Pe) {
        const Be = this.rings;
        if (null === Be) return;
        const fe = this.sample;
        fe[0] = ee, fe[1] = Me, fe[2] = Pe, Be.changes.push(fe)
      }
      dumpText() {
        var ee, Me;
        const Pe = this.rings;
        return [`look records (${this.startedClient}): ${ke.join(",")}`, ...null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${ie.join(",")}`, ...null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.events.lines()) && void 0 !== Me ? Me : []].join("\n")
      }
      toJson(ee, Me) {
        var Pe;
        const fe = ee - 6e4,
          Ee = this.rings,
          Ne = function(ee, Me) {
            var Pe;
            let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ee = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.rows(Be, fe)) && void 0 !== Pe ? Pe : [];
            return {
              columns: Me,
              fromMs: 0 === Ee.length ? null : Ee[0][Be],
              rows: Ee
            }
          };
        return {
          version: Be.d,
          client: null !== (Pe = this.startedClient) && void 0 !== Pe ? Pe : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ee,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ER: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Me,
          outcomes: Fe,
          frameKinds: ge,
          changes: Ue,
          lookSteps: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.steps, ke),
          mouseMoves: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.events, ie, 1),
          frames: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.frames, de),
          cameraSets: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.cameraSets, me),
          pageChanges: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.changes, Oe)
        }
      }
      save(ee) {
        const Me = JSON.stringify(this.toJson(performance.now(), ee));
        (0, fe.d)(new Blob([Me], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38826: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      LOOK_DEBUG_HEADER: () => Ue,
      endLookDebugTake: () => Re,
      noteLookDroppedCopy: () => ue,
      saveLookCapture: () => Ze,
      startLookDebug: () => Oe
    });
    var Be = Pe(5949),
      fe = Pe(4115),
      Ee = Pe(2239);
    const Ne = new Map(Object.entries(Be.k).map((ee => {
      let [Me, Pe] = ee;
      return [Pe, Me]
    })));

    function Qe(ee) {
      return (0, Ee.F)(ee).toFixed(1)
    }

    function Fe(ee, Me) {
      return `camera set by ${Ne.get(ee[Me+1])}: heading ${`${Qe(ee[Me+2])} -> ${Qe(ee[Me+4])}`} deg, pitch ${`${Qe(ee[Me+3])} -> ${Qe(ee[Me+5])}`} deg, at ${ee[Me].toFixed(1)} ms`
    }
    var ge = Pe(38830);
    const Ue = 2;

    function Ke(ee) {
      return Number.isFinite(ee) ? String(Math.round(10 * ee) / 10) : String(ee)
    }

    function ke(ee) {
      return Number.isFinite(ee) ? ee.toFixed(1) : String(ee)
    }
    class ie {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.rO = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class de {
      constructor() {
        var ee = this;
        this.topicOn = (0, fe.o)("look"), this.remote = (0, fe.s)(), this.tally = new ie, this.takes = null, this.started = !1, this.record = function(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (ge.q.step(Me, Pe), !ee.topicOn) return;
          const Be = Me[Pe],
            fe = Me[Pe + 1],
            Ee = Me[Pe + 2],
            Ne = Me[Pe + 3],
            Qe = Me[Pe + 4],
            Fe = Me[Pe + 5],
            Ue = Me[Pe + 6],
            ie = Me[Pe + 7],
            de = Me[Pe + 8],
            me = Me[Pe + 9],
            Oe = ee.tally;
          switch (Oe.frames++, Ue) {
            case ge.m.idle:
              return void Oe.idle++;
            case ge.m.rO:
              return void Oe.rO++;
            case ge.m.iW:
              return Oe.lockSkips++, void(0 === Ee && 0 === Ne || ee.outlier(`lock skip dropped raw (${Ke(Ee)}, ${Ke(Ne)}) at ${ke(Be)} ms`))
          }
          Oe.looked++, Number.isFinite(fe) && (Oe.dtMin = Math.min(Oe.dtMin, fe), Oe.dtMax = Math.max(Oe.dtMax, fe), Oe.dtSum += fe, fe > 0 && (Oe.peakRate = Math.max(Oe.peakRate, Math.hypot(Qe, Fe) / fe))), Oe.raw[0] += Ee, Oe.raw[1] += Ne, Oe.turned[0] += Qe, Oe.turned[1] += Fe;
          const Re = Math.abs(Ee) > me || Math.abs(Ne) > me,
            ue = `raw (${Ke(Ee)}, ${Ke(Ne)}) over ${ke(fe)} ms, limit ${Ke(me)}, filter v (${ie.toFixed(3)}, ${de.toFixed(3)}) px/ms, at ${ke(Be)} ms`;
          Ue === ge.m.UW ? (Oe.UW++, ee.outlier(`spike put right: ${ue} -> turned (${Ke(Qe)}, ${Ke(Fe)})`)) : Re ? (Oe.pastLimit++, ee.outlier(`kept past limit: ${ue}`)) : fe > 50 && (Oe.longFrames++, ee.remote || ee.outlier(`long frame: ${ue}, turned in full`))
        }, this.onMouseMove = ee => {
          const Me = null !== document.pointerLockElement;
          if (ge.q.mouseMove(ee, Me), !this.topicOn) return;
          const Pe = this.tally,
            {
              movementX: Be,
              movementY: fe
            } = ee;
          Pe.events++;
          const Ee = Math.max(Math.abs(Be), Math.abs(fe));
          Pe.eventMax = Math.max(Pe.eventMax, Ee), Ee >= 200 && (Pe.bigEvents++, this.eventOutlier(`big mousemove (${Be}, ${fe}) at ${ke(ee.timeStamp)} ms, lock ${Me?"Gg":"free"}`))
        }, this.onLockChange = () => {
          const ee = document.pointerLockElement;
          ee ? ge.q.lockGained() : ge.q.change(ge.e.lockLost), this.topicOn && (0, fe.j)("look", `pointer lock ${ee?`gained (${ee.tagName.toLowerCase()})`:"lost"} at ${ke(performance.now())} ms`)
        }, this.onLockError = () => {
          ge.q.change(ge.e.lockError), this.topicOn && (0, fe.j)("look", `pointer lock request failed at ${ke(performance.now())} ms`)
        }, this.onVisibility = () => {
          ge.q.change("hidden" === document.visibilityState ? ge.e.hidden : ge.e.visible), this.topicOn && (0, fe.j)("look", `page ${document.visibilityState} at ${ke(performance.now())} ms`)
        }, this.onFocus = () => {
          ge.q.change(ge.e.focus)
        }, this.onBlur = () => {
          ge.q.change(ge.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ee = this.tally;
          if (this.tally = new ie, !ee.moved() || this.remote && !ee.hasEvent()) return;
          const Me = ee.looked > 0 ? ee.dtSum / ee.looked : NaN,
            Pe = [`${ee.frames} frames (${ee.looked} looked, ${ee.idle} idle${"wasm"===ge.q.client?`, ${ee.rO} carried`:""})`, `dt avg ${ke(Me)} min ${ke(ee.dtMin)} max ${ke(ee.dtMax)}, ${ee.longFrames} long`, `${ee.events} mousemoves (max ${Ke(ee.eventMax)} px, ${ee.bigEvents} big)`, `raw (${Ke(ee.raw[0])}, ${Ke(ee.raw[1])}) turned (${Ke(ee.turned[0])}, ${Ke(ee.turned[1])})`, `peak ${ee.peakRate.toFixed(2)} px/ms`, `put right ${ee.UW}, past limit ${ee.pastLimit}, lock skips ${ee.lockSkips}`, "lock " + (document.pointerLockElement ? "Gg" : "free")];
          ee.dropped > 0 && Pe.push(`${ee.dropped} doubled spike copies dropped`), ee.cameraSets > 0 && Pe.push(`${ee.cameraSets} camera sets`), ee.cameraSetsLost > 0 && Pe.push(`${ee.cameraSetsLost} camera set records lost`), ee.lost > 0 && Pe.push(`${ee.lost} records lost`), ee.suppressed > 0 && Pe.push(`${ee.suppressed} outlier lines not shown`), (0, fe.j)("look", `1s: ${Pe.join("; ")}`)
        }
      }
      start(ee, Me) {
        if (ge.q.start(ee, null !== document.pointerLockElement), this.takes = Me, this.topicOn) {
          const {
            screen: Me
          } = window;
          (0, fe.j)("look", `start: ${ee} client, dpr ${window.devicePixelRatio}, screen ${Me.width}x${Me.height}, pointer lock ${document.pointerLockElement?"Gg":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, fe.g)("look", (() => ge.q.dumpText())))
      }
      outlier(ee) {
        const Me = this.tally;
        Me.outliers >= 20 ? Me.suppressed++ : (Me.outliers++, (0, fe.j)("look", ee))
      }
      eventOutlier(ee) {
        const Me = this.tally;
        Me.eventLines >= 10 ? Me.suppressed++ : (Me.eventLines++, (0, fe.j)("look", ee))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ee = this.takes.look();
        if (ee.length >= Ue) {
          this.counted(ge.e.stepsLost, ee[0]), this.counted(ge.e.droppedCopies, ee[1]);
          for (let Me = Ue; Me + ge.i <= ee.length; Me += ge.i) this.record(ee, Me)
        }
        const Me = this.takes.cameraSets();
        if (Me.length >= Be.c) {
          this.counted(ge.e.cameraSetsLost, Me[0]);
          for (let ee = Be.c; ee + Be.g <= Me.length; ee += Be.g) ge.q.cameraSet(Me, ee), this.topicOn && (this.tally.cameraSets++, this.outlier(Fe(Me, ee)))
        }
      }
      droppedCopy() {
        this.counted(ge.e.droppedCopies, 1)
      }
      counted(ee, Me) {
        if (0 === Me) return;
        if (ge.q.change(ee, Me), !this.topicOn) return;
        const Pe = this.tally;
        ee === ge.e.droppedCopies ? Pe.dropped += Me : ee === ge.e.stepsLost ? Pe.lost += Me : Pe.cameraSetsLost += Me
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let me = null;

    function Oe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return me ??= new de, me.start(ee, Me), me.record
    }

    function Re() {
      var ee;
      null === (ee = me) || void 0 === ee || ee.endTake()
    }

    function ue() {
      var ee;
      null === (ee = me) || void 0 === ee || ee.droppedCopy()
    }
    async function Ze(ee) {
      var Me;
      null === (Me = me) || void 0 === Me || Me.takeRecords();
      const {
        clientHintsRead: Be,
        debugDeviceLines: fe
      } = await Pe.e(37).then((() => Pe(35959)));
      await Be, ge.q.save({
        ...ee,
        device: fe()
      })
    }
  },
  5949: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Be,
      Bb: () => ye,
      D: () => Ee,
      Eb: () => Re,
      G: () => re,
      Ib: () => oe,
      K: () => te,
      L: () => ke,
      Lb: () => ae,
      M: () => ie,
      Ob: () => Le,
      Q: () => Ke,
      Rb: () => qe,
      U: () => Ue,
      Ub: () => We,
      V: () => Fe,
      X: () => Ie,
      Xb: () => Te,
      Y: () => ge,
      Yb: () => xe,
      Zb: () => ne,
      ab: () => Oe,
      bc: () => Ae,
      c: () => Ze,
      cb: () => me,
      ec: () => pe,
      fb: () => we,
      g: () => ue,
      hc: () => fe,
      ib: () => Xe,
      j: () => se,
      jb: () => le,
      k: () => Se,
      kb: () => Je,
      kc: () => he,
      lb: () => Ge,
      m: () => je,
      n: () => de,
      o: () => ve,
      pb: () => ze,
      r: () => ce,
      rb: () => He,
      tb: () => Ye,
      u: () => be,
      v: () => De,
      xb: () => Ve,
      y: () => Ne,
      yb: () => Ce,
      z: () => Qe
    });
    const Be = 32,
      fe = 33.333333333333336,
      Ee = {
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
      Ne = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Qe = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Fe = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      ge = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Ue = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Ke = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ke = 14,
      ie = {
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
      de = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      me = 8,
      Oe = 1,
      Re = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ue = 6,
      Ze = 1,
      Se = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      re = {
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
      Ie = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      De = {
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
      be = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ve = 4,
      ne = 4,
      Ae = 65535,
      ae = {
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
      oe = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      we = 88,
      Je = 0,
      Xe = 24,
      le = 48,
      Ge = 80,
      Ve = {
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
      ye = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Le = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ce = {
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
      We = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ye = 65535,
      Te = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      xe = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      He = 2,
      qe = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      ze = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      pe = {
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
      ce = {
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
      je = {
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
      se = 8,
      he = {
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
      te = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);