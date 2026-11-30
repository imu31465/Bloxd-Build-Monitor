export const id = 107;
export const ids = [107];
export const modules = {
  38441: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      g: () => KC,
      i: () => vC,
      k: () => LC,
      l: () => RC
    });
    var oC = lC(710),
      aC = lC(2022),
      PC = lC(5932);
    class AC {
      constructor(CC, DC) {
        this.width = CC, this.mc = DC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * DC)
      }
      push(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = this.data,
          oC = this.next * this.width;
        for (let aC = 0; aC < this.width; aC++) lC[oC + aC] = CC[DC + aC];
        this.next = (this.next + 1) % this.mc, this.size = Math.min(this.size + 1, this.mc)
      }
      rows() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const lC = [],
          oC = (this.next - this.size + this.mc) % this.mc;
        for (let aC = 0; aC < this.size; aC++) {
          const PC = (oC + aC) % this.mc * this.width;
          this.data[PC + CC] >= DC && lC.push(Array.from(this.data.subarray(PC, PC + this.width)))
        }
        return lC
      }
      lines() {
        return this.rows().map((CC => CC.join(",")))
      }
    }
    const KC = 10,
      LC = {
        idle: 0,
        pb: 1,
        RV: 2,
        sV: 3,
        Uy: 4
      },
      vC = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      bC = {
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
      cC = 12e3,
      hC = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      kC = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      QC = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      rC = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      yC = ["nowMs", "change", "count"];

    function iC(CC) {
      return "js" === CC ? bC.jsClient : bC.wasmClient
    }
    class XC {
      constructor() {
        this.steps = new AC(KC, cC), this.events = new AC(kC.length, cC), this.frames = new AC(QC.length, cC), this.cameraSets = new AC(PC.d, 256), this.changes = new AC(yC.length, 256)
      }
    }
    const RC = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(kC.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(CC, DC) {
        this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(iC(CC)) : DC && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(bC.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new XC, null !== this.startedClient && this.changeAt(this.startedAtMs, iC(this.startedClient), 1))
      }
      step(CC, DC) {
        var lC;
        CC[DC + 6] !== LC.Uy && (null === (lC = this.rings) || void 0 === lC || lC.steps.push(CC, DC))
      }
      cameraSet(CC, DC) {
        var lC;
        null === (lC = this.rings) || void 0 === lC || lC.cameraSets.push(CC, DC)
      }
      mouseMove(CC, DC) {
        const lC = this.rings;
        if (null === lC) return;
        const oC = this.sample;
        oC[0] = CC.timeStamp, oC[1] = performance.now(), oC[2] = CC.movementX, oC[3] = CC.movementY, oC[4] = DC ? 1 : 0, lC.events.push(oC)
      }
      frame(CC, DC, lC, oC) {
        const aC = this.rings;
        if (null === aC || oC === vC.none) return;
        const PC = this.sample;
        PC[0] = performance.now(), PC[1] = CC, PC[2] = DC, PC[3] = lC, PC[4] = oC, aC.frames.push(PC)
      }
      change(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), CC, DC)
      }
      changeAt(CC, DC, lC) {
        const oC = this.rings;
        if (null === oC) return;
        const aC = this.sample;
        aC[0] = CC, aC[1] = DC, aC[2] = lC, oC.changes.push(aC)
      }
      dumpText() {
        var CC, DC;
        const lC = this.rings;
        return [`look records (${this.startedClient}): ${hC.join(",")}`, ...null !== (CC = null === lC || void 0 === lC ? void 0 : lC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${kC.join(",")}`, ...null !== (DC = null === lC || void 0 === lC ? void 0 : lC.events.lines()) && void 0 !== DC ? DC : []].join("\n")
      }
      toJson(CC, DC) {
        var lC;
        const aC = CC - 6e4,
          PC = this.rings,
          AC = function(CC, DC) {
            var lC;
            let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const PC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.rows(oC, aC)) && void 0 !== lC ? lC : [];
            return {
              columns: DC,
              fromMs: 0 === PC.length ? null : PC[0][oC],
              rows: PC
            }
          };
        return {
          version: oC.c,
          client: null !== (lC = this.startedClient) && void 0 !== lC ? lC : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: CC,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ki: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...DC,
          outcomes: LC,
          frameKinds: vC,
          changes: bC,
          lookSteps: AC(null === PC || void 0 === PC ? void 0 : PC.steps, hC),
          mouseMoves: AC(null === PC || void 0 === PC ? void 0 : PC.events, kC, 1),
          frames: AC(null === PC || void 0 === PC ? void 0 : PC.frames, QC),
          cameraSets: AC(null === PC || void 0 === PC ? void 0 : PC.cameraSets, rC),
          pageChanges: AC(null === PC || void 0 === PC ? void 0 : PC.changes, yC)
        }
      }
      save(CC) {
        const DC = JSON.stringify(this.toJson(performance.now(), CC));
        (0, aC.d)(new Blob([DC], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38432: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      LOOK_DEBUG_HEADER: () => bC,
      endLookDebugTake: () => iC,
      noteLookDroppedCopy: () => XC,
      saveLookCapture: () => RC,
      startLookDebug: () => yC
    });
    var oC = lC(5932),
      aC = lC(4101),
      PC = lC(2178);
    const AC = new Map(Object.entries(oC.h).map((CC => {
      let [DC, lC] = CC;
      return [lC, DC]
    })));

    function KC(CC) {
      return (0, PC.H)(CC).toFixed(1)
    }

    function LC(CC, DC) {
      return `camera set by ${AC.get(CC[DC+1])}: heading ${`${KC(CC[DC+2])} -> ${KC(CC[DC+4])}`} deg, pitch ${`${KC(CC[DC+3])} -> ${KC(CC[DC+5])}`} deg, at ${CC[DC].toFixed(1)} ms`
    }
    var vC = lC(38441);
    const bC = 2;

    function cC(CC) {
      return Number.isFinite(CC) ? String(Math.round(10 * CC) / 10) : String(CC)
    }

    function hC(CC) {
      return Number.isFinite(CC) ? CC.toFixed(1) : String(CC)
    }
    class kC {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.RV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Uy = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.RV > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.RV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class QC {
      constructor() {
        var CC = this;
        this.topicOn = (0, aC.s)("look"), this.remote = (0, aC.v)(), this.tally = new kC, this.takes = null, this.started = !1, this.record = function(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (vC.l.step(DC, lC), !CC.topicOn) return;
          const oC = DC[lC],
            aC = DC[lC + 1],
            PC = DC[lC + 2],
            AC = DC[lC + 3],
            KC = DC[lC + 4],
            LC = DC[lC + 5],
            bC = DC[lC + 6],
            kC = DC[lC + 7],
            QC = DC[lC + 8],
            rC = DC[lC + 9],
            yC = CC.tally;
          switch (yC.frames++, bC) {
            case vC.k.idle:
              return void yC.idle++;
            case vC.k.Uy:
              return void yC.Uy++;
            case vC.k.sV:
              return yC.lockSkips++, void(0 === PC && 0 === AC || CC.outlier(`lock skip dropped raw (${cC(PC)}, ${cC(AC)}) at ${hC(oC)} ms`))
          }
          yC.looked++, Number.isFinite(aC) && (yC.dtMin = Math.min(yC.dtMin, aC), yC.dtMax = Math.max(yC.dtMax, aC), yC.dtSum += aC, aC > 0 && (yC.peakRate = Math.max(yC.peakRate, Math.hypot(KC, LC) / aC))), yC.raw[0] += PC, yC.raw[1] += AC, yC.turned[0] += KC, yC.turned[1] += LC;
          const iC = Math.abs(PC) > rC || Math.abs(AC) > rC,
            XC = `raw (${cC(PC)}, ${cC(AC)}) over ${hC(aC)} ms, limit ${cC(rC)}, filter v (${kC.toFixed(3)}, ${QC.toFixed(3)}) px/ms, at ${hC(oC)} ms`;
          bC === vC.k.RV ? (yC.RV++, CC.outlier(`spike put right: ${XC} -> turned (${cC(KC)}, ${cC(LC)})`)) : iC ? (yC.pastLimit++, CC.outlier(`kept past limit: ${XC}`)) : aC > 50 && (yC.longFrames++, CC.remote || CC.outlier(`long frame: ${XC}, turned in full`))
        }, this.onMouseMove = CC => {
          const DC = null !== document.pointerLockElement;
          if (vC.l.mouseMove(CC, DC), !this.topicOn) return;
          const lC = this.tally,
            {
              movementX: oC,
              movementY: aC
            } = CC;
          lC.events++;
          const PC = Math.max(Math.abs(oC), Math.abs(aC));
          lC.eventMax = Math.max(lC.eventMax, PC), PC >= 200 && (lC.bigEvents++, this.eventOutlier(`big mousemove (${oC}, ${aC}) at ${hC(CC.timeStamp)} ms, lock ${DC?"eK":"free"}`))
        }, this.onLockChange = () => {
          const CC = document.pointerLockElement;
          CC ? vC.l.lockGained() : vC.l.change(vC.c.lockLost), this.topicOn && (0, aC.m)("look", `pointer lock ${CC?`gained (${CC.tagName.toLowerCase()})`:"lost"} at ${hC(performance.now())} ms`)
        }, this.onLockError = () => {
          vC.l.change(vC.c.lockError), this.topicOn && (0, aC.m)("look", `pointer lock request failed at ${hC(performance.now())} ms`)
        }, this.onVisibility = () => {
          vC.l.change("hidden" === document.visibilityState ? vC.c.hidden : vC.c.visible), this.topicOn && (0, aC.m)("look", `page ${document.visibilityState} at ${hC(performance.now())} ms`)
        }, this.onFocus = () => {
          vC.l.change(vC.c.focus)
        }, this.onBlur = () => {
          vC.l.change(vC.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const CC = this.tally;
          if (this.tally = new kC, !CC.moved() || this.remote && !CC.hasEvent()) return;
          const DC = CC.looked > 0 ? CC.dtSum / CC.looked : NaN,
            lC = [`${CC.frames} frames (${CC.looked} looked, ${CC.idle} idle${"wasm"===vC.l.client?`, ${CC.Uy} carried`:""})`, `dt avg ${hC(DC)} min ${hC(CC.dtMin)} max ${hC(CC.dtMax)}, ${CC.longFrames} long`, `${CC.events} mousemoves (max ${cC(CC.eventMax)} px, ${CC.bigEvents} big)`, `raw (${cC(CC.raw[0])}, ${cC(CC.raw[1])}) turned (${cC(CC.turned[0])}, ${cC(CC.turned[1])})`, `peak ${CC.peakRate.toFixed(2)} px/ms`, `put right ${CC.RV}, past limit ${CC.pastLimit}, lock skips ${CC.lockSkips}`, "lock " + (document.pointerLockElement ? "eK" : "free")];
          CC.dropped > 0 && lC.push(`${CC.dropped} doubled spike copies dropped`), CC.cameraSets > 0 && lC.push(`${CC.cameraSets} camera sets`), CC.cameraSetsLost > 0 && lC.push(`${CC.cameraSetsLost} camera set records lost`), CC.lost > 0 && lC.push(`${CC.lost} records lost`), CC.suppressed > 0 && lC.push(`${CC.suppressed} outlier lines not shown`), (0, aC.m)("look", `1s: ${lC.join("; ")}`)
        }
      }
      start(CC, DC) {
        if (vC.l.start(CC, null !== document.pointerLockElement), this.takes = DC, this.topicOn) {
          const {
            screen: DC
          } = window;
          (0, aC.m)("look", `start: ${CC} client, dpr ${window.devicePixelRatio}, screen ${DC.width}x${DC.height}, pointer lock ${document.pointerLockElement?"eK":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, aC.j)("look", (() => vC.l.dumpText())))
      }
      outlier(CC) {
        const DC = this.tally;
        DC.outliers >= 20 ? DC.suppressed++ : (DC.outliers++, (0, aC.m)("look", CC))
      }
      eventOutlier(CC) {
        const DC = this.tally;
        DC.eventLines >= 10 ? DC.suppressed++ : (DC.eventLines++, (0, aC.m)("look", CC))
      }
      takeRecords() {
        if (null === this.takes) return;
        const CC = this.takes.look();
        if (CC.length >= bC) {
          this.counted(vC.c.stepsLost, CC[0]), this.counted(vC.c.droppedCopies, CC[1]);
          for (let DC = bC; DC + vC.g <= CC.length; DC += vC.g) this.record(CC, DC)
        }
        const DC = this.takes.cameraSets();
        if (DC.length >= oC.b) {
          this.counted(vC.c.cameraSetsLost, DC[0]);
          for (let CC = oC.b; CC + oC.d <= DC.length; CC += oC.d) vC.l.cameraSet(DC, CC), this.topicOn && (this.tally.cameraSets++, this.outlier(LC(DC, CC)))
        }
      }
      droppedCopy() {
        this.counted(vC.c.droppedCopies, 1)
      }
      counted(CC, DC) {
        if (0 === DC) return;
        if (vC.l.change(CC, DC), !this.topicOn) return;
        const lC = this.tally;
        CC === vC.c.droppedCopies ? lC.dropped += DC : CC === vC.c.stepsLost ? lC.lost += DC : lC.cameraSetsLost += DC
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let rC = null;

    function yC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return rC ??= new QC, rC.start(CC, DC), rC.record
    }

    function iC() {
      var CC;
      null === (CC = rC) || void 0 === CC || CC.endTake()
    }

    function XC() {
      var CC;
      null === (CC = rC) || void 0 === CC || CC.droppedCopy()
    }
    async function RC(CC) {
      var DC;
      null === (DC = rC) || void 0 === DC || DC.takeRecords();
      const {
        clientHintsRead: oC,
        debugDeviceLines: aC
      } = await lC.e(35).then((() => lC(35686)));
      await oC, vC.l.save({
        ...CC,
        device: aC()
      })
    }
  },
  5932: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => AC,
      Ab: () => WC,
      Cb: () => OC,
      E: () => KC,
      Gb: () => eC,
      Hb: () => FC,
      I: () => oC,
      Ib: () => qC,
      J: () => PC,
      Jb: () => iC,
      M: () => xC,
      Mb: () => ZC,
      Nb: () => sC,
      O: () => pC,
      Pb: () => tC,
      Rb: () => mC,
      S: () => hC,
      U: () => kC,
      Ub: () => JC,
      X: () => cC,
      Yb: () => VC,
      Zb: () => HC,
      _: () => bC,
      _b: () => SC,
      ab: () => LC,
      b: () => RC,
      bb: () => nC,
      bc: () => BC,
      d: () => XC,
      db: () => vC,
      f: () => YC,
      fb: () => yC,
      fc: () => GC,
      gc: () => aC,
      h: () => EC,
      hb: () => rC,
      kc: () => NC,
      l: () => zC,
      lb: () => UC,
      m: () => QC,
      pb: () => dC,
      q: () => jC,
      sb: () => MC,
      t: () => gC,
      ub: () => TC,
      vb: () => IC,
      w: () => uC,
      yb: () => fC,
      z: () => wC
    });
    const oC = 32,
      aC = 33.333333333333336,
      PC = {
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
      AC = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      KC = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      LC = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      vC = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      bC = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      cC = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      hC = 14,
      kC = {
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
      QC = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      rC = 8,
      yC = 1,
      iC = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      XC = 6,
      RC = 1,
      EC = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      xC = {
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
      nC = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      wC = {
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
      uC = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      jC = 4,
      SC = 4,
      BC = 65535,
      sC = {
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
      ZC = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      UC = 88,
      TC = 0,
      dC = 24,
      MC = 48,
      IC = 80,
      eC = {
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
      qC = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      tC = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      FC = {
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
      JC = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      OC = 65535,
      VC = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      HC = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      WC = 2,
      mC = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      fC = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      GC = {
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
      gC = {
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
      zC = {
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
      YC = 8,
      NC = {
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
      pC = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);