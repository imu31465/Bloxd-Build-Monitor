export const id = 113;
export const ids = [113];
export const modules = {
  38539: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => br,
      g: () => Sr,
      h: () => kr,
      l: () => wr
    });
    var pr = tr(677),
      sr = tr(2017),
      Kr = tr(6082);
    class Cr {
      constructor(rr, Lr) {
        this.width = rr, this.Ky = Lr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Lr)
      }
      push(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = this.data,
          pr = this.next * this.width;
        for (let sr = 0; sr < this.width; sr++) tr[pr + sr] = rr[Lr + sr];
        this.next = (this.next + 1) % this.Ky, this.size = Math.min(this.size + 1, this.Ky)
      }
      rows() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const tr = [],
          pr = (this.next - this.size + this.Ky) % this.Ky;
        for (let sr = 0; sr < this.size; sr++) {
          const Kr = (pr + sr) % this.Ky * this.width;
          this.data[Kr + rr] >= Lr && tr.push(Array.from(this.data.subarray(Kr, Kr + this.width)))
        }
        return tr
      }
      lines() {
        return this.rows().map((rr => rr.join(",")))
      }
    }
    const br = 10,
      kr = {
        idle: 0,
        eN: 1,
        JI: 2,
        mI: 3,
        Te: 4
      },
      Sr = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Rr = {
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
      Nr = 12e3,
      yr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      qr = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ar = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      er = ["nowMs", "change", "count"];

    function Zr(rr) {
      return "js" === rr ? Rr.jsClient : Rr.wasmClient
    }
    class vr {
      constructor() {
        this.steps = new Cr(br, Nr), this.events = new Cr(qr.length, Nr), this.frames = new Cr(Br.length, Nr), this.cameraSets = new Cr(Kr.e, 256), this.changes = new Cr(er.length, 256)
      }
    }
    const wr = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(qr.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(rr, Lr) {
        this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Zr(rr)) : Lr && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Rr.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new vr, null !== this.startedClient && this.changeAt(this.startedAtMs, Zr(this.startedClient), 1))
      }
      step(rr, Lr) {
        var tr;
        rr[Lr + 6] !== kr.Te && (null === (tr = this.rings) || void 0 === tr || tr.steps.push(rr, Lr))
      }
      cameraSet(rr, Lr) {
        var tr;
        null === (tr = this.rings) || void 0 === tr || tr.cameraSets.push(rr, Lr)
      }
      mouseMove(rr, Lr) {
        const tr = this.rings;
        if (null === tr) return;
        const pr = this.sample;
        pr[0] = rr.timeStamp, pr[1] = performance.now(), pr[2] = rr.movementX, pr[3] = rr.movementY, pr[4] = Lr ? 1 : 0, tr.events.push(pr)
      }
      frame(rr, Lr, tr, pr) {
        const sr = this.rings;
        if (null === sr || pr === Sr.none) return;
        const Kr = this.sample;
        Kr[0] = performance.now(), Kr[1] = rr, Kr[2] = Lr, Kr[3] = tr, Kr[4] = pr, sr.frames.push(Kr)
      }
      change(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), rr, Lr)
      }
      changeAt(rr, Lr, tr) {
        const pr = this.rings;
        if (null === pr) return;
        const sr = this.sample;
        sr[0] = rr, sr[1] = Lr, sr[2] = tr, pr.changes.push(sr)
      }
      dumpText() {
        var rr, Lr;
        const tr = this.rings;
        return [`look records (${this.startedClient}): ${yr.join(",")}`, ...null !== (rr = null === tr || void 0 === tr ? void 0 : tr.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${qr.join(",")}`, ...null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.events.lines()) && void 0 !== Lr ? Lr : []].join("\n")
      }
      toJson(rr, Lr) {
        var tr;
        const sr = rr - 6e4,
          Kr = this.rings,
          Cr = function(rr, Lr) {
            var tr;
            let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Kr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.rows(pr, sr)) && void 0 !== tr ? tr : [];
            return {
              columns: Lr,
              fromMs: 0 === Kr.length ? null : Kr[0][pr],
              rows: Kr
            }
          };
        return {
          version: pr.c,
          client: null !== (tr = this.startedClient) && void 0 !== tr ? tr : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: rr,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          aZ: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Lr,
          outcomes: kr,
          frameKinds: Sr,
          changes: Rr,
          lookSteps: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.steps, yr),
          mouseMoves: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.events, qr, 1),
          frames: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.frames, Br),
          cameraSets: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.cameraSets, ar),
          pageChanges: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.changes, er)
        }
      }
      save(rr) {
        const Lr = JSON.stringify(this.toJson(performance.now(), rr));
        (0, sr.b)(new Blob([Lr], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38535: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      LOOK_DEBUG_HEADER: () => Rr,
      endLookDebugTake: () => Zr,
      noteLookDroppedCopy: () => vr,
      saveLookCapture: () => wr,
      startLookDebug: () => er
    });
    var pr = tr(6082),
      sr = tr(4217),
      Kr = tr(2203);
    const Cr = new Map(Object.entries(pr.j).map((rr => {
      let [Lr, tr] = rr;
      return [tr, Lr]
    })));

    function br(rr) {
      return (0, Kr.B)(rr).toFixed(1)
    }

    function kr(rr, Lr) {
      return `camera set by ${Cr.get(rr[Lr+1])}: heading ${`${br(rr[Lr+2])} -> ${br(rr[Lr+4])}`} deg, pitch ${`${br(rr[Lr+3])} -> ${br(rr[Lr+5])}`} deg, at ${rr[Lr].toFixed(1)} ms`
    }
    var Sr = tr(38539);
    const Rr = 2;

    function Nr(rr) {
      return Number.isFinite(rr) ? String(Math.round(10 * rr) / 10) : String(rr)
    }

    function yr(rr) {
      return Number.isFinite(rr) ? rr.toFixed(1) : String(rr)
    }
    class qr {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.JI = 0, this.pastLimit = 0, this.lockSkips = 0, this.Te = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.JI > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.JI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Br {
      constructor() {
        var rr = this;
        this.topicOn = (0, sr.t)("look"), this.remote = (0, sr.u)(), this.tally = new qr, this.takes = null, this.started = !1, this.record = function(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Sr.l.step(Lr, tr), !rr.topicOn) return;
          const pr = Lr[tr],
            sr = Lr[tr + 1],
            Kr = Lr[tr + 2],
            Cr = Lr[tr + 3],
            br = Lr[tr + 4],
            kr = Lr[tr + 5],
            Rr = Lr[tr + 6],
            qr = Lr[tr + 7],
            Br = Lr[tr + 8],
            ar = Lr[tr + 9],
            er = rr.tally;
          switch (er.frames++, Rr) {
            case Sr.h.idle:
              return void er.idle++;
            case Sr.h.Te:
              return void er.Te++;
            case Sr.h.mI:
              return er.lockSkips++, void(0 === Kr && 0 === Cr || rr.outlier(`lock skip dropped raw (${Nr(Kr)}, ${Nr(Cr)}) at ${yr(pr)} ms`))
          }
          er.looked++, Number.isFinite(sr) && (er.dtMin = Math.min(er.dtMin, sr), er.dtMax = Math.max(er.dtMax, sr), er.dtSum += sr, sr > 0 && (er.peakRate = Math.max(er.peakRate, Math.hypot(br, kr) / sr))), er.raw[0] += Kr, er.raw[1] += Cr, er.turned[0] += br, er.turned[1] += kr;
          const Zr = Math.abs(Kr) > ar || Math.abs(Cr) > ar,
            vr = `raw (${Nr(Kr)}, ${Nr(Cr)}) over ${yr(sr)} ms, limit ${Nr(ar)}, filter v (${qr.toFixed(3)}, ${Br.toFixed(3)}) px/ms, at ${yr(pr)} ms`;
          Rr === Sr.h.JI ? (er.JI++, rr.outlier(`spike put right: ${vr} -> turned (${Nr(br)}, ${Nr(kr)})`)) : Zr ? (er.pastLimit++, rr.outlier(`kept past limit: ${vr}`)) : sr > 50 && (er.longFrames++, rr.remote || rr.outlier(`long frame: ${vr}, turned in full`))
        }, this.onMouseMove = rr => {
          const Lr = null !== document.pointerLockElement;
          if (Sr.l.mouseMove(rr, Lr), !this.topicOn) return;
          const tr = this.tally,
            {
              movementX: pr,
              movementY: sr
            } = rr;
          tr.events++;
          const Kr = Math.max(Math.abs(pr), Math.abs(sr));
          tr.eventMax = Math.max(tr.eventMax, Kr), Kr >= 200 && (tr.bigEvents++, this.eventOutlier(`big mousemove (${pr}, ${sr}) at ${yr(rr.timeStamp)} ms, lock ${Lr?"QS":"free"}`))
        }, this.onLockChange = () => {
          const rr = document.pointerLockElement;
          rr ? Sr.l.lockGained() : Sr.l.change(Sr.d.lockLost), this.topicOn && (0, sr.o)("look", `pointer lock ${rr?`gained (${rr.tagName.toLowerCase()})`:"lost"} at ${yr(performance.now())} ms`)
        }, this.onLockError = () => {
          Sr.l.change(Sr.d.lockError), this.topicOn && (0, sr.o)("look", `pointer lock request failed at ${yr(performance.now())} ms`)
        }, this.onVisibility = () => {
          Sr.l.change("hidden" === document.visibilityState ? Sr.d.hidden : Sr.d.visible), this.topicOn && (0, sr.o)("look", `page ${document.visibilityState} at ${yr(performance.now())} ms`)
        }, this.onFocus = () => {
          Sr.l.change(Sr.d.focus)
        }, this.onBlur = () => {
          Sr.l.change(Sr.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const rr = this.tally;
          if (this.tally = new qr, !rr.moved() || this.remote && !rr.hasEvent()) return;
          const Lr = rr.looked > 0 ? rr.dtSum / rr.looked : NaN,
            tr = [`${rr.frames} frames (${rr.looked} looked, ${rr.idle} idle${"wasm"===Sr.l.client?`, ${rr.Te} carried`:""})`, `dt avg ${yr(Lr)} min ${yr(rr.dtMin)} max ${yr(rr.dtMax)}, ${rr.longFrames} long`, `${rr.events} mousemoves (max ${Nr(rr.eventMax)} px, ${rr.bigEvents} big)`, `raw (${Nr(rr.raw[0])}, ${Nr(rr.raw[1])}) turned (${Nr(rr.turned[0])}, ${Nr(rr.turned[1])})`, `peak ${rr.peakRate.toFixed(2)} px/ms`, `put right ${rr.JI}, past limit ${rr.pastLimit}, lock skips ${rr.lockSkips}`, "lock " + (document.pointerLockElement ? "QS" : "free")];
          rr.dropped > 0 && tr.push(`${rr.dropped} doubled spike copies dropped`), rr.cameraSets > 0 && tr.push(`${rr.cameraSets} camera sets`), rr.cameraSetsLost > 0 && tr.push(`${rr.cameraSetsLost} camera set records lost`), rr.lost > 0 && tr.push(`${rr.lost} records lost`), rr.suppressed > 0 && tr.push(`${rr.suppressed} outlier lines not shown`), (0, sr.o)("look", `1s: ${tr.join("; ")}`)
        }
      }
      start(rr, Lr) {
        if (Sr.l.start(rr, null !== document.pointerLockElement), this.takes = Lr, this.topicOn) {
          const {
            screen: Lr
          } = window;
          (0, sr.o)("look", `start: ${rr} client, dpr ${window.devicePixelRatio}, screen ${Lr.width}x${Lr.height}, pointer lock ${document.pointerLockElement?"QS":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, sr.l)("look", (() => Sr.l.dumpText())))
      }
      outlier(rr) {
        const Lr = this.tally;
        Lr.outliers >= 20 ? Lr.suppressed++ : (Lr.outliers++, (0, sr.o)("look", rr))
      }
      eventOutlier(rr) {
        const Lr = this.tally;
        Lr.eventLines >= 10 ? Lr.suppressed++ : (Lr.eventLines++, (0, sr.o)("look", rr))
      }
      takeRecords() {
        if (null === this.takes) return;
        const rr = this.takes.look();
        if (rr.length >= Rr) {
          this.counted(Sr.d.stepsLost, rr[0]), this.counted(Sr.d.droppedCopies, rr[1]);
          for (let Lr = Rr; Lr + Sr.e <= rr.length; Lr += Sr.e) this.record(rr, Lr)
        }
        const Lr = this.takes.cameraSets();
        if (Lr.length >= pr.b) {
          this.counted(Sr.d.cameraSetsLost, Lr[0]);
          for (let rr = pr.b; rr + pr.e <= Lr.length; rr += pr.e) Sr.l.cameraSet(Lr, rr), this.topicOn && (this.tally.cameraSets++, this.outlier(kr(Lr, rr)))
        }
      }
      droppedCopy() {
        this.counted(Sr.d.droppedCopies, 1)
      }
      counted(rr, Lr) {
        if (0 === Lr) return;
        if (Sr.l.change(rr, Lr), !this.topicOn) return;
        const tr = this.tally;
        rr === Sr.d.droppedCopies ? tr.dropped += Lr : rr === Sr.d.stepsLost ? tr.lost += Lr : tr.cameraSetsLost += Lr
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let ar = null;

    function er(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return ar ??= new Br, ar.start(rr, Lr), ar.record
    }

    function Zr() {
      var rr;
      null === (rr = ar) || void 0 === rr || rr.endTake()
    }

    function vr() {
      var rr;
      null === (rr = ar) || void 0 === rr || rr.droppedCopy()
    }
    async function wr(rr) {
      var Lr;
      null === (Lr = ar) || void 0 === Lr || Lr.takeRecords();
      const {
        clientHintsRead: pr,
        debugDeviceLines: sr
      } = await tr.e(37).then((() => tr(35800)));
      await pr, Sr.l.save({
        ...rr,
        device: sr()
      })
    }
  },
  6082: (rr, Lr, tr) => {
    tr.d(Lr, {
      Ab: () => hr,
      B: () => Cr,
      Bb: () => Xr,
      Cb: () => Ar,
      E: () => br,
      Eb: () => Jr,
      F: () => pr,
      Fb: () => or,
      J: () => Kr,
      Jb: () => Wr,
      Lb: () => Zr,
      M: () => jr,
      Nb: () => Yr,
      Ob: () => Er,
      P: () => Ur,
      Pb: () => Pr,
      Q: () => yr,
      R: () => qr,
      Rb: () => Mr,
      Tb: () => Or,
      U: () => Nr,
      Vb: () => dr,
      Y: () => Rr,
      Yb: () => Ir,
      _b: () => ur,
      ab: () => kr,
      b: () => wr,
      bb: () => gr,
      bc: () => Hr,
      db: () => Sr,
      dc: () => mr,
      e: () => vr,
      ec: () => sr,
      f: () => Vr,
      hb: () => er,
      ic: () => zr,
      j: () => xr,
      lb: () => ar,
      m: () => Qr,
      p: () => Br,
      pb: () => Fr,
      q: () => fr,
      rb: () => nr,
      tb: () => Dr,
      u: () => Gr,
      ub: () => ir,
      v: () => lr,
      wb: () => Tr,
      z: () => cr
    });
    const pr = 32,
      sr = 33.333333333333336,
      Kr = {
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
      Cr = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      br = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      kr = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Sr = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Rr = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Nr = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      yr = 14,
      qr = {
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
      Br = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      ar = 8,
      er = 1,
      Zr = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      vr = 6,
      wr = 1,
      xr = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      jr = {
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
      gr = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      cr = {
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
      lr = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      fr = 4,
      ur = 4,
      Hr = 65535,
      Er = {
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
      Yr = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Fr = 88,
      ir = 0,
      nr = 24,
      Dr = 48,
      Tr = 80,
      Jr = {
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
      Wr = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Pr = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      or = {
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
      Or = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ar = 65535,
      dr = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Ir = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Xr = 2,
      Mr = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      hr = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      mr = {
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
      Gr = {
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
      Qr = {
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
      Vr = 8,
      zr = {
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
      Ur = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);