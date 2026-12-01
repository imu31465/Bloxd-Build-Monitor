export const id = 113;
export const ids = [113];
export const modules = {
  38699: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      d: () => tF,
      f: () => zF,
      i: () => KF,
      k: () => RF
    });
    var HF = pF(657),
      oF = pF(2021),
      vF = pF(6070);
    class WF {
      constructor(FF, jF) {
        this.width = FF, this.Nq = jF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * jF)
      }
      push(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = this.data,
          HF = this.next * this.width;
        for (let oF = 0; oF < this.width; oF++) pF[HF + oF] = FF[jF + oF];
        this.next = (this.next + 1) % this.Nq, this.size = Math.min(this.size + 1, this.Nq)
      }
      rows() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const pF = [],
          HF = (this.next - this.size + this.Nq) % this.Nq;
        for (let oF = 0; oF < this.size; oF++) {
          const vF = (HF + oF) % this.Nq * this.width;
          this.data[vF + FF] >= jF && pF.push(Array.from(this.data.subarray(vF, vF + this.width)))
        }
        return pF
      }
      lines() {
        return this.rows().map((FF => FF.join(",")))
      }
    }
    const tF = 10,
      KF = {
        idle: 0,
        Wq: 1,
        lE: 2,
        sE: 3,
        VZ: 4
      },
      zF = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      CF = {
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
      qF = 12e3,
      gF = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      iF = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      lF = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      sF = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ZF = ["nowMs", "change", "count"];

    function yF(FF) {
      return "js" === FF ? CF.jsClient : CF.wasmClient
    }
    class JF {
      constructor() {
        this.steps = new WF(tF, qF), this.events = new WF(iF.length, qF), this.frames = new WF(lF.length, qF), this.cameraSets = new WF(vF.e, 256), this.changes = new WF(ZF.length, 256)
      }
    }
    const RF = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(iF.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(FF, jF) {
        this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(yF(FF)) : jF && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(CF.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new JF, null !== this.startedClient && this.changeAt(this.startedAtMs, yF(this.startedClient), 1))
      }
      step(FF, jF) {
        var pF;
        FF[jF + 6] !== KF.VZ && (null === (pF = this.rings) || void 0 === pF || pF.steps.push(FF, jF))
      }
      cameraSet(FF, jF) {
        var pF;
        null === (pF = this.rings) || void 0 === pF || pF.cameraSets.push(FF, jF)
      }
      mouseMove(FF, jF) {
        const pF = this.rings;
        if (null === pF) return;
        const HF = this.sample;
        HF[0] = FF.timeStamp, HF[1] = performance.now(), HF[2] = FF.movementX, HF[3] = FF.movementY, HF[4] = jF ? 1 : 0, pF.events.push(HF)
      }
      frame(FF, jF, pF, HF) {
        const oF = this.rings;
        if (null === oF || HF === zF.none) return;
        const vF = this.sample;
        vF[0] = performance.now(), vF[1] = FF, vF[2] = jF, vF[3] = pF, vF[4] = HF, oF.frames.push(vF)
      }
      change(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), FF, jF)
      }
      changeAt(FF, jF, pF) {
        const HF = this.rings;
        if (null === HF) return;
        const oF = this.sample;
        oF[0] = FF, oF[1] = jF, oF[2] = pF, HF.changes.push(oF)
      }
      dumpText() {
        var FF, jF;
        const pF = this.rings;
        return [`look records (${this.startedClient}): ${gF.join(",")}`, ...null !== (FF = null === pF || void 0 === pF ? void 0 : pF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${iF.join(",")}`, ...null !== (jF = null === pF || void 0 === pF ? void 0 : pF.events.lines()) && void 0 !== jF ? jF : []].join("\n")
      }
      toJson(FF, jF) {
        var pF;
        const oF = FF - 6e4,
          vF = this.rings,
          WF = function(FF, jF) {
            var pF;
            let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.rows(HF, oF)) && void 0 !== pF ? pF : [];
            return {
              columns: jF,
              fromMs: 0 === vF.length ? null : vF[0][HF],
              rows: vF
            }
          };
        return {
          version: HF.e,
          client: null !== (pF = this.startedClient) && void 0 !== pF ? pF : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: FF,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          iy: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...jF,
          outcomes: KF,
          frameKinds: zF,
          changes: CF,
          lookSteps: WF(null === vF || void 0 === vF ? void 0 : vF.steps, gF),
          mouseMoves: WF(null === vF || void 0 === vF ? void 0 : vF.events, iF, 1),
          frames: WF(null === vF || void 0 === vF ? void 0 : vF.frames, lF),
          cameraSets: WF(null === vF || void 0 === vF ? void 0 : vF.cameraSets, sF),
          pageChanges: WF(null === vF || void 0 === vF ? void 0 : vF.changes, ZF)
        }
      }
      save(FF) {
        const jF = JSON.stringify(this.toJson(performance.now(), FF));
        (0, oF.d)(new Blob([jF], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38697: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      LOOK_DEBUG_HEADER: () => CF,
      endLookDebugTake: () => yF,
      noteLookDroppedCopy: () => JF,
      saveLookCapture: () => RF,
      startLookDebug: () => ZF
    });
    var HF = pF(6070),
      oF = pF(4155),
      vF = pF(2197);
    const WF = new Map(Object.entries(HF.l).map((FF => {
      let [jF, pF] = FF;
      return [pF, jF]
    })));

    function tF(FF) {
      return (0, vF.D)(FF).toFixed(1)
    }

    function KF(FF, jF) {
      return `camera set by ${WF.get(FF[jF+1])}: heading ${`${tF(FF[jF+2])} -> ${tF(FF[jF+4])}`} deg, pitch ${`${tF(FF[jF+3])} -> ${tF(FF[jF+5])}`} deg, at ${FF[jF].toFixed(1)} ms`
    }
    var zF = pF(38699);
    const CF = 2;

    function qF(FF) {
      return Number.isFinite(FF) ? String(Math.round(10 * FF) / 10) : String(FF)
    }

    function gF(FF) {
      return Number.isFinite(FF) ? FF.toFixed(1) : String(FF)
    }
    class iF {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.lE = 0, this.pastLimit = 0, this.lockSkips = 0, this.VZ = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.lE > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.lE > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class lF {
      constructor() {
        var FF = this;
        this.topicOn = (0, oF.r)("look"), this.remote = (0, oF.u)(), this.tally = new iF, this.takes = null, this.started = !1, this.record = function(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (zF.k.step(jF, pF), !FF.topicOn) return;
          const HF = jF[pF],
            oF = jF[pF + 1],
            vF = jF[pF + 2],
            WF = jF[pF + 3],
            tF = jF[pF + 4],
            KF = jF[pF + 5],
            CF = jF[pF + 6],
            iF = jF[pF + 7],
            lF = jF[pF + 8],
            sF = jF[pF + 9],
            ZF = FF.tally;
          switch (ZF.frames++, CF) {
            case zF.i.idle:
              return void ZF.idle++;
            case zF.i.VZ:
              return void ZF.VZ++;
            case zF.i.sE:
              return ZF.lockSkips++, void(0 === vF && 0 === WF || FF.outlier(`lock skip dropped raw (${qF(vF)}, ${qF(WF)}) at ${gF(HF)} ms`))
          }
          ZF.looked++, Number.isFinite(oF) && (ZF.dtMin = Math.min(ZF.dtMin, oF), ZF.dtMax = Math.max(ZF.dtMax, oF), ZF.dtSum += oF, oF > 0 && (ZF.peakRate = Math.max(ZF.peakRate, Math.hypot(tF, KF) / oF))), ZF.raw[0] += vF, ZF.raw[1] += WF, ZF.turned[0] += tF, ZF.turned[1] += KF;
          const yF = Math.abs(vF) > sF || Math.abs(WF) > sF,
            JF = `raw (${qF(vF)}, ${qF(WF)}) over ${gF(oF)} ms, limit ${qF(sF)}, filter v (${iF.toFixed(3)}, ${lF.toFixed(3)}) px/ms, at ${gF(HF)} ms`;
          CF === zF.i.lE ? (ZF.lE++, FF.outlier(`spike put right: ${JF} -> turned (${qF(tF)}, ${qF(KF)})`)) : yF ? (ZF.pastLimit++, FF.outlier(`kept past limit: ${JF}`)) : oF > 50 && (ZF.longFrames++, FF.remote || FF.outlier(`long frame: ${JF}, turned in full`))
        }, this.onMouseMove = FF => {
          const jF = null !== document.pointerLockElement;
          if (zF.k.mouseMove(FF, jF), !this.topicOn) return;
          const pF = this.tally,
            {
              movementX: HF,
              movementY: oF
            } = FF;
          pF.events++;
          const vF = Math.max(Math.abs(HF), Math.abs(oF));
          pF.eventMax = Math.max(pF.eventMax, vF), vF >= 200 && (pF.bigEvents++, this.eventOutlier(`big mousemove (${HF}, ${oF}) at ${gF(FF.timeStamp)} ms, lock ${jF?"dz":"free"}`))
        }, this.onLockChange = () => {
          const FF = document.pointerLockElement;
          FF ? zF.k.lockGained() : zF.k.change(zF.b.lockLost), this.topicOn && (0, oF.m)("look", `pointer lock ${FF?`gained (${FF.tagName.toLowerCase()})`:"lost"} at ${gF(performance.now())} ms`)
        }, this.onLockError = () => {
          zF.k.change(zF.b.lockError), this.topicOn && (0, oF.m)("look", `pointer lock request failed at ${gF(performance.now())} ms`)
        }, this.onVisibility = () => {
          zF.k.change("hidden" === document.visibilityState ? zF.b.hidden : zF.b.visible), this.topicOn && (0, oF.m)("look", `page ${document.visibilityState} at ${gF(performance.now())} ms`)
        }, this.onFocus = () => {
          zF.k.change(zF.b.focus)
        }, this.onBlur = () => {
          zF.k.change(zF.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const FF = this.tally;
          if (this.tally = new iF, !FF.moved() || this.remote && !FF.hasEvent()) return;
          const jF = FF.looked > 0 ? FF.dtSum / FF.looked : NaN,
            pF = [`${FF.frames} frames (${FF.looked} looked, ${FF.idle} idle${"wasm"===zF.k.client?`, ${FF.VZ} carried`:""})`, `dt avg ${gF(jF)} min ${gF(FF.dtMin)} max ${gF(FF.dtMax)}, ${FF.longFrames} long`, `${FF.events} mousemoves (max ${qF(FF.eventMax)} px, ${FF.bigEvents} big)`, `raw (${qF(FF.raw[0])}, ${qF(FF.raw[1])}) turned (${qF(FF.turned[0])}, ${qF(FF.turned[1])})`, `peak ${FF.peakRate.toFixed(2)} px/ms`, `put right ${FF.lE}, past limit ${FF.pastLimit}, lock skips ${FF.lockSkips}`, "lock " + (document.pointerLockElement ? "dz" : "free")];
          FF.dropped > 0 && pF.push(`${FF.dropped} doubled spike copies dropped`), FF.cameraSets > 0 && pF.push(`${FF.cameraSets} camera sets`), FF.cameraSetsLost > 0 && pF.push(`${FF.cameraSetsLost} camera set records lost`), FF.lost > 0 && pF.push(`${FF.lost} records lost`), FF.suppressed > 0 && pF.push(`${FF.suppressed} outlier lines not shown`), (0, oF.m)("look", `1s: ${pF.join("; ")}`)
        }
      }
      start(FF, jF) {
        if (zF.k.start(FF, null !== document.pointerLockElement), this.takes = jF, this.topicOn) {
          const {
            screen: jF
          } = window;
          (0, oF.m)("look", `start: ${FF} client, dpr ${window.devicePixelRatio}, screen ${jF.width}x${jF.height}, pointer lock ${document.pointerLockElement?"dz":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, oF.l)("look", (() => zF.k.dumpText())))
      }
      outlier(FF) {
        const jF = this.tally;
        jF.outliers >= 20 ? jF.suppressed++ : (jF.outliers++, (0, oF.m)("look", FF))
      }
      eventOutlier(FF) {
        const jF = this.tally;
        jF.eventLines >= 10 ? jF.suppressed++ : (jF.eventLines++, (0, oF.m)("look", FF))
      }
      takeRecords() {
        if (null === this.takes) return;
        const FF = this.takes.look();
        if (FF.length >= CF) {
          this.counted(zF.b.stepsLost, FF[0]), this.counted(zF.b.droppedCopies, FF[1]);
          for (let jF = CF; jF + zF.d <= FF.length; jF += zF.d) this.record(FF, jF)
        }
        const jF = this.takes.cameraSets();
        if (jF.length >= HF.c) {
          this.counted(zF.b.cameraSetsLost, jF[0]);
          for (let FF = HF.c; FF + HF.e <= jF.length; FF += HF.e) zF.k.cameraSet(jF, FF), this.topicOn && (this.tally.cameraSets++, this.outlier(KF(jF, FF)))
        }
      }
      droppedCopy() {
        this.counted(zF.b.droppedCopies, 1)
      }
      counted(FF, jF) {
        if (0 === jF) return;
        if (zF.k.change(FF, jF), !this.topicOn) return;
        const pF = this.tally;
        FF === zF.b.droppedCopies ? pF.dropped += jF : FF === zF.b.stepsLost ? pF.lost += jF : pF.cameraSetsLost += jF
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let sF = null;

    function ZF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return sF ??= new lF, sF.start(FF, jF), sF.record
    }

    function yF() {
      var FF;
      null === (FF = sF) || void 0 === FF || FF.endTake()
    }

    function JF() {
      var FF;
      null === (FF = sF) || void 0 === FF || FF.droppedCopy()
    }
    async function RF(FF) {
      var jF;
      null === (jF = sF) || void 0 === jF || jF.takeRecords();
      const {
        clientHintsRead: HF,
        debugDeviceLines: oF
      } = await pF.e(37).then((() => pF(35901)));
      await HF, zF.k.save({
        ...FF,
        device: oF()
      })
    }
  },
  6070: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => bF,
      B: () => YF,
      Bb: () => AF,
      D: () => OF,
      E: () => WF,
      F: () => tF,
      Fb: () => VF,
      Ib: () => nF,
      J: () => HF,
      Jb: () => EF,
      K: () => vF,
      Mb: () => yF,
      N: () => hF,
      Nb: () => MF,
      Pb: () => IF,
      Qb: () => dF,
      R: () => NF,
      S: () => gF,
      U: () => iF,
      Ub: () => SF,
      V: () => qF,
      X: () => CF,
      Yb: () => BF,
      Z: () => KF,
      ab: () => zF,
      ac: () => UF,
      c: () => RF,
      cb: () => ZF,
      dc: () => eF,
      e: () => JF,
      eb: () => sF,
      ec: () => QF,
      hc: () => mF,
      i: () => kF,
      ib: () => TF,
      ic: () => cF,
      jc: () => oF,
      l: () => DF,
      lb: () => xF,
      mc: () => PF,
      n: () => rF,
      pb: () => fF,
      r: () => lF,
      sb: () => LF,
      u: () => XF,
      ub: () => aF,
      xb: () => wF,
      y: () => uF,
      yb: () => GF
    });
    const HF = 32,
      oF = 33.333333333333336,
      vF = {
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
      WF = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      tF = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      KF = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      zF = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      CF = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      qF = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      gF = 14,
      iF = {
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
      lF = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      sF = 8,
      ZF = 1,
      yF = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      JF = 6,
      RF = 1,
      DF = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      hF = {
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
      bF = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      OF = {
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
      YF = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      XF = 4,
      QF = 4,
      mF = 65535,
      IF = {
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
      MF = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      TF = 88,
      LF = 0,
      xF = 24,
      fF = 48,
      aF = 80,
      VF = {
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
      EF = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      dF = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      nF = {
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
      BF = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      AF = 65535,
      UF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      eF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      GF = 2,
      SF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      wF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      cF = {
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
      uF = {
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
      rF = {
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
      kF = 8,
      PF = {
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
      NF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);