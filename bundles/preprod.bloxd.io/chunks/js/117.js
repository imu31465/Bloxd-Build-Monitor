export const id = 117;
export const ids = [117];
export const modules = {
  39420: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI,
      f: () => gI,
      i: () => OI,
      j: () => MI,
      k: () => kI
    });
    var WI = sI(747),
      QI = sI(2212),
      TI = sI(6453);
    class eI {
      constructor(II, RI) {
        this.width = II, this.capacity = RI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * RI)
      }
      push(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = this.data,
          WI = this.next * this.width;
        for (let QI = 0; QI < this.width; QI++) sI[WI + QI] = II[RI + QI];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const sI = [],
          WI = (this.next - this.size + this.capacity) % this.capacity;
        for (let QI = 0; QI < this.size; QI++) {
          const TI = (WI + QI) % this.capacity * this.width;
          this.data[TI + II] >= RI && sI.push(Array.from(this.data.subarray(TI, TI + this.width)))
        }
        return sI
      }
      lines() {
        return this.rows().map((II => II.join(",")))
      }
    }
    const gI = 16,
      MI = {
        idle: 0,
        gA: 1,
        VY: 2,
        fY: 3,
        XX: 4
      },
      OI = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      lI = {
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
      AI = 12e3,
      cI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      zI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      JI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      qI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      XI = ["nowMs", "change", "count"];

    function wI(II) {
      return "js" === II ? lI.jsClient : lI.wasmClient
    }
    class EI {
      constructor() {
        this.steps = new eI(gI, AI), this.events = new eI(zI.length, AI), this.frames = new eI(JI.length, AI), this.cameraSets = new eI(TI.e, 256), this.changes = new eI(XI.length, 256)
      }
    }
    const kI = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(zI.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(II, RI) {
        this.startedClient = II, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wI(II)) : RI && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(lI.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new EI, null !== this.startedClient && this.changeAt(this.startedAtMs, wI(this.startedClient), 1))
      }
      step(II, RI) {
        var sI;
        II[RI + 6] !== MI.XX && (null === (sI = this.rings) || void 0 === sI || sI.steps.push(II, RI))
      }
      cameraSet(II, RI) {
        var sI;
        null === (sI = this.rings) || void 0 === sI || sI.cameraSets.push(II, RI)
      }
      mouseMove(II, RI) {
        const sI = this.rings;
        if (null === sI) return;
        const WI = this.sample;
        WI[0] = II.timeStamp, WI[1] = performance.now(), WI[2] = II.movementX, WI[3] = II.movementY, WI[4] = RI ? 1 : 0, sI.events.push(WI)
      }
      frame(II, RI, sI, WI) {
        const QI = this.rings;
        if (null === QI || WI === OI.none) return;
        const TI = this.sample;
        TI[0] = performance.now(), TI[1] = II, TI[2] = RI, TI[3] = sI, TI[4] = WI, QI.frames.push(TI)
      }
      change(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), II, RI)
      }
      changeAt(II, RI, sI) {
        const WI = this.rings;
        if (null === WI) return;
        const QI = this.sample;
        QI[0] = II, QI[1] = RI, QI[2] = sI, WI.changes.push(QI)
      }
      dumpText() {
        var II, RI;
        const sI = this.rings;
        return [`look records (${this.startedClient}): ${cI.join(",")}`, ...null !== (II = null === sI || void 0 === sI ? void 0 : sI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${zI.join(",")}`, ...null !== (RI = null === sI || void 0 === sI ? void 0 : sI.events.lines()) && void 0 !== RI ? RI : []].join("\n")
      }
      toJson(II, RI) {
        var sI;
        const QI = II - 6e4,
          TI = this.rings,
          eI = function(II, RI) {
            var sI;
            let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const TI = null !== (sI = null === II || void 0 === II ? void 0 : II.rows(WI, QI)) && void 0 !== sI ? sI : [];
            return {
              columns: RI,
              fromMs: 0 === TI.length ? null : TI[0][WI],
              rows: TI
            }
          };
        return {
          version: WI.e,
          client: null !== (sI = this.startedClient) && void 0 !== sI ? sI : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: II,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          sw: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...RI,
          outcomes: MI,
          frameKinds: OI,
          changes: lI,
          lookSteps: eI(null === TI || void 0 === TI ? void 0 : TI.steps, cI),
          mouseMoves: eI(null === TI || void 0 === TI ? void 0 : TI.events, zI, 1),
          frames: eI(null === TI || void 0 === TI ? void 0 : TI.frames, JI),
          cameraSets: eI(null === TI || void 0 === TI ? void 0 : TI.cameraSets, qI),
          pageChanges: eI(null === TI || void 0 === TI ? void 0 : TI.changes, XI)
        }
      }
      save(II) {
        const RI = JSON.stringify(this.toJson(performance.now(), II));
        (0, QI.d)(new Blob([RI], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39416: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      LOOK_DEBUG_HEADER: () => lI,
      endLookDebugTake: () => wI,
      noteLookDroppedCopy: () => EI,
      saveLookCapture: () => kI,
      startLookDebug: () => XI
    });
    var WI = sI(6453),
      QI = sI(4371),
      TI = sI(2399);
    const eI = new Map(Object.entries(WI.i).map((II => {
      let [RI, sI] = II;
      return [sI, RI]
    })));

    function gI(II) {
      return (0, TI.x)(II).toFixed(1)
    }

    function MI(II, RI) {
      return `camera set by ${eI.get(II[RI+1])}: heading ${`${gI(II[RI+2])} -> ${gI(II[RI+4])}`} deg, pitch ${`${gI(II[RI+3])} -> ${gI(II[RI+5])}`} deg, at ${II[RI].toFixed(1)} ms`
    }
    var OI = sI(39420);
    const lI = 2;

    function AI(II) {
      return Number.isFinite(II) ? String(Math.round(10 * II) / 10) : String(II)
    }

    function cI(II) {
      return Number.isFinite(II) ? II.toFixed(1) : String(II)
    }
    class zI {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.VY = 0, this.pastLimit = 0, this.lockSkips = 0, this.XX = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VY > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.VY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class JI {
      constructor() {
        var II = this;
        this.topicOn = (0, QI.w)("look"), this.remote = (0, QI.z)(), this.tally = new zI, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (OI.k.step(RI, sI), !II.topicOn) return;
          const WI = RI[sI],
            QI = RI[sI + 1],
            TI = RI[sI + 2],
            eI = RI[sI + 3],
            gI = RI[sI + 4],
            MI = RI[sI + 5],
            lI = RI[sI + 6],
            zI = RI[sI + 7],
            JI = RI[sI + 8],
            qI = RI[sI + 9],
            XI = II.tally;
          switch (XI.frames++, XI.menuFrames += RI[sI + 10], XI.frozenFrames += RI[sI + 11], XI.locklessFrames += RI[sI + 12], XI.unpointedDrops += RI[sI + 13], XI.menuDrops += RI[sI + 14], XI.frozenDrops += RI[sI + 15], lI) {
            case OI.j.idle:
              return void XI.idle++;
            case OI.j.XX:
              return void XI.XX++;
            case OI.j.fY:
              return XI.lockSkips++, void(0 === TI && 0 === eI || II.outlier(`lock skip dropped raw (${AI(TI)}, ${AI(eI)}) at ${cI(WI)} ms`))
          }
          XI.looked++, Number.isFinite(QI) && (XI.dtMin = Math.min(XI.dtMin, QI), XI.dtMax = Math.max(XI.dtMax, QI), XI.dtSum += QI, QI > 0 && (XI.peakRate = Math.max(XI.peakRate, Math.hypot(gI, MI) / QI))), XI.raw[0] += TI, XI.raw[1] += eI, 0 === TI && 0 === eI || XI.rawFrames++, XI.turned[0] += gI, XI.turned[1] += MI;
          const wI = Math.abs(TI) > qI || Math.abs(eI) > qI,
            EI = `raw (${AI(TI)}, ${AI(eI)}) over ${cI(QI)} ms, limit ${AI(qI)}, filter v (${zI.toFixed(3)}, ${JI.toFixed(3)}) px/ms, at ${cI(WI)} ms`;
          lI === OI.j.VY ? (XI.VY++, II.outlier(`spike put right: ${EI} -> turned (${AI(gI)}, ${AI(MI)})`)) : wI ? (XI.pastLimit++, II.outlier(`kept past limit: ${EI}`)) : QI > 50 && (XI.longFrames++, II.remote || II.outlier(`long frame: ${EI}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = II => {
          this.pointerType = II.pointerType, this.pointerMoved = "pointermove" === II.type
        }, this.onMouseMove = II => {
          var RI;
          const sI = null !== document.pointerLockElement;
          if (OI.k.mouseMove(II, sI), !this.topicOn) return;
          const WI = this.tally,
            {
              movementX: QI,
              movementY: TI
            } = II;
          WI.events++, WI.pointers.set(this.pointerType, (null !== (RI = WI.pointers.get(this.pointerType)) && void 0 !== RI ? RI : 0) + 1);
          const eI = Math.max(Math.abs(QI), Math.abs(TI));
          WI.eventMax = Math.max(WI.eventMax, eI), eI > 0 && ("touch" !== this.pointerType || this.pointerMoved) && WI.pointerMoves++, eI >= 200 && (WI.bigEvents++, this.eventOutlier(`big mousemove (${QI}, ${TI}) at ${cI(II.timeStamp)} ms, lock ${sI?"GO":"free"}`))
        }, this.onLockChange = () => {
          const II = document.pointerLockElement;
          II ? OI.k.lockGained() : OI.k.change(OI.b.lockLost), this.topicOn && (0, QI.o)("look", `pointer lock ${II?`gained (${II.tagName.toLowerCase()})`:"lost"} at ${cI(performance.now())} ms`)
        }, this.onLockError = () => {
          OI.k.change(OI.b.lockError), this.topicOn && (0, QI.o)("look", `pointer lock request failed at ${cI(performance.now())} ms`)
        }, this.onVisibility = () => {
          OI.k.change("hidden" === document.visibilityState ? OI.b.hidden : OI.b.visible), this.topicOn && (0, QI.o)("look", `page ${document.visibilityState} at ${cI(performance.now())} ms`)
        }, this.onFocus = () => {
          OI.k.change(OI.b.focus)
        }, this.onBlur = () => {
          OI.k.change(OI.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const II = this.tally;
          if (this.tally = new zI, !II.moved()) return;
          if (this.remote && !II.hasEvent()) {
            const RI = performance.now();
            if (!II.unlooked() || RI - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = RI
          }
          const RI = II.looked > 0 ? II.dtSum / II.looked : NaN,
            sI = [`${II.frames} frames (${II.looked} looked, ${II.idle} idle${"wasm"===OI.k.client?`, ${II.XX} carried`:""})`, `dt avg ${cI(RI)} min ${cI(II.dtMin)} max ${cI(II.dtMax)}, ${II.longFrames} long`, `${II.events} mousemoves (max ${AI(II.eventMax)} px, ${II.bigEvents} big)`, `raw (${AI(II.raw[0])}, ${AI(II.raw[1])}) turned (${AI(II.turned[0])}, ${AI(II.turned[1])})`, `peak ${II.peakRate.toFixed(2)} px/ms`, `put right ${II.VY}, past limit ${II.pastLimit}, lock skips ${II.lockSkips}`, "lock " + (document.pointerLockElement ? "GO" : "free")];
          II.dropped > 0 && sI.push(`${II.dropped} doubled spike copies dropped`), II.cameraSets > 0 && sI.push(`${II.cameraSets} camera sets`), II.cameraSetsLost > 0 && sI.push(`${II.cameraSetsLost} camera set records lost`), II.lost > 0 && sI.push(`${II.lost} records lost`), II.suppressed > 0 && sI.push(`${II.suppressed} outlier lines not shown`), (0, QI.o)("look", `1s: ${sI.join("; ")}`);
          const WI = [];
          II.events > 0 && WI.push(`moves by pointer: ${Array.from(II.pointers,(II=>{let[RI,sI]=II;return`${RI} ${sI}`})).join(", ")}`), "wasm" === OI.k.client && WI.push(`menu ${II.menuFrames}, frozen ${II.frozenFrames}, lockless ${II.locklessFrames} frames`, `moves dropped: unpointed ${II.unpointedDrops}, menu ${II.menuDrops}, frozen ${II.frozenDrops}`), WI.length > 0 && (!this.remote || II.inputWorthLogging()) && (0, QI.o)("look", `1s input: ${WI.join("; ")}`)
        }
      }
      start(II, RI) {
        if (OI.k.start(II, null !== document.pointerLockElement), this.takes = RI, this.topicOn) {
          const {
            screen: RI
          } = window;
          (0, QI.o)("look", `start: ${II} client, dpr ${window.devicePixelRatio}, screen ${RI.width}x${RI.height}, pointer lock ${document.pointerLockElement?"GO":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const II of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(II, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, QI.l)("look", (() => OI.k.dumpText()))
        }
      }
      outlier(II) {
        const RI = this.tally;
        RI.outliers >= 20 ? RI.suppressed++ : (RI.outliers++, (0, QI.o)("look", II))
      }
      eventOutlier(II) {
        const RI = this.tally;
        RI.eventLines >= 10 ? RI.suppressed++ : (RI.eventLines++, (0, QI.o)("look", II))
      }
      takeRecords() {
        if (null === this.takes) return;
        const II = this.takes.look();
        if (II.length >= lI) {
          this.counted(OI.b.stepsLost, II[0]), this.counted(OI.b.droppedCopies, II[1]);
          for (let RI = lI; RI + OI.f <= II.length; RI += OI.f) this.record(II, RI)
        }
        const RI = this.takes.cameraSets();
        if (RI.length >= WI.b) {
          this.counted(OI.b.cameraSetsLost, RI[0]);
          for (let II = WI.b; II + WI.e <= RI.length; II += WI.e) OI.k.cameraSet(RI, II), this.topicOn && (this.tally.cameraSets++, this.outlier(MI(RI, II)))
        }
      }
      droppedCopy() {
        this.counted(OI.b.droppedCopies, 1)
      }
      counted(II, RI) {
        if (0 === RI) return;
        if (OI.k.change(II, RI), !this.topicOn) return;
        const sI = this.tally;
        II === OI.b.droppedCopies ? sI.dropped += RI : II === OI.b.stepsLost ? sI.lost += RI : sI.cameraSetsLost += RI
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let qI = null;

    function XI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return qI ??= new JI, qI.start(II, RI), qI.record
    }

    function wI() {
      var II;
      null === (II = qI) || void 0 === II || II.endTake()
    }

    function EI() {
      var II;
      null === (II = qI) || void 0 === II || II.droppedCopy()
    }
    async function kI(II) {
      var RI;
      null === (RI = qI) || void 0 === RI || RI.takeRecords();
      const {
        clientHintsRead: WI,
        debugDeviceLines: QI
      } = await sI.e(38).then((() => sI(36358)));
      await WI, OI.k.save({
        ...II,
        device: QI()
      })
    }
  },
  6453: (II, RI, sI) => {
    sI.d(RI, {
      $: () => XI,
      $b: () => YI,
      Bb: () => mI,
      C: () => eI,
      F: () => gI,
      Fb: () => wI,
      H: () => WI,
      Hb: () => jI,
      I: () => TI,
      Kb: () => dI,
      M: () => xI,
      O: () => hI,
      Ob: () => VI,
      P: () => cI,
      Rb: () => GI,
      S: () => zI,
      U: () => AI,
      Ub: () => BI,
      W: () => lI,
      X: () => MI,
      Xb: () => fI,
      Y: () => SI,
      _: () => OI,
      ac: () => KI,
      b: () => kI,
      bb: () => qI,
      dc: () => rI,
      e: () => EI,
      eb: () => nI,
      f: () => PI,
      gb: () => LI,
      gc: () => NI,
      i: () => bI,
      jb: () => CI,
      jc: () => QI,
      k: () => oI,
      kc: () => yI,
      lb: () => ZI,
      m: () => JI,
      pb: () => FI,
      q: () => vI,
      r: () => aI,
      rb: () => uI,
      tb: () => UI,
      ub: () => tI,
      v: () => pI,
      vb: () => iI,
      z: () => HI,
      zb: () => DI
    });
    const WI = 32,
      QI = 33.333333333333336,
      TI = {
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
      eI = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gI = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      MI = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      OI = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      lI = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      AI = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      cI = 14,
      zI = {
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
      JI = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      qI = 8,
      XI = 1,
      wI = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      EI = 6,
      kI = 1,
      bI = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      xI = {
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
      SI = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      HI = {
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
      pI = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      vI = 4,
      KI = 4,
      rI = 65535,
      dI = {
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
      jI = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      nI = 88,
      ZI = 0,
      LI = 24,
      CI = 48,
      FI = 80,
      iI = {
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
      mI = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      VI = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      DI = {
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
      BI = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      tI = 65535,
      fI = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      YI = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      UI = 2,
      GI = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      uI = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      NI = {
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
      aI = {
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
      oI = {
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
      PI = 8,
      yI = {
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
      hI = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);