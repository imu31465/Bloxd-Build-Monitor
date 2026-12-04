export const id = 117;
export const ids = [117];
export const modules = {
  39309: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      h: () => iF,
      i: () => oF,
      l: () => bF,
      m: () => VF
    });
    var KF = IF(750),
      sF = IF(2044),
      AF = IF(6512);
    class uF {
      constructor(FF, cF) {
        this.width = FF, this.capacity = cF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * cF)
      }
      push(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = this.data,
          KF = this.next * this.width;
        for (let sF = 0; sF < this.width; sF++) IF[KF + sF] = FF[cF + sF];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const IF = [],
          KF = (this.next - this.size + this.capacity) % this.capacity;
        for (let sF = 0; sF < this.size; sF++) {
          const AF = (KF + sF) % this.capacity * this.width;
          this.data[AF + FF] >= cF && IF.push(Array.from(this.data.subarray(AF, AF + this.width)))
        }
        return IF
      }
      lines() {
        return this.rows().map((FF => FF.join(",")))
      }
    }
    const iF = 16,
      bF = {
        idle: 0,
        SG: 1,
        kN: 2,
        zN: 3,
        dB: 4
      },
      oF = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      rF = {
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
      GF = 12e3,
      kF = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      QF = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      YF = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      zF = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      BF = ["nowMs", "change", "count"];

    function JF(FF) {
      return "js" === FF ? rF.jsClient : rF.wasmClient
    }
    class SF {
      constructor() {
        this.steps = new uF(iF, GF), this.events = new uF(QF.length, GF), this.frames = new uF(YF.length, GF), this.cameraSets = new uF(AF.g, 256), this.changes = new uF(BF.length, 256)
      }
    }
    const VF = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(QF.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(FF, cF) {
        this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(JF(FF)) : cF && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(rF.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new SF, null !== this.startedClient && this.changeAt(this.startedAtMs, JF(this.startedClient), 1))
      }
      step(FF, cF) {
        var IF;
        FF[cF + 6] !== bF.dB && (null === (IF = this.rings) || void 0 === IF || IF.steps.push(FF, cF))
      }
      cameraSet(FF, cF) {
        var IF;
        null === (IF = this.rings) || void 0 === IF || IF.cameraSets.push(FF, cF)
      }
      mouseMove(FF, cF) {
        const IF = this.rings;
        if (null === IF) return;
        const KF = this.sample;
        KF[0] = FF.timeStamp, KF[1] = performance.now(), KF[2] = FF.movementX, KF[3] = FF.movementY, KF[4] = cF ? 1 : 0, IF.events.push(KF)
      }
      frame(FF, cF, IF, KF) {
        const sF = this.rings;
        if (null === sF || KF === oF.none) return;
        const AF = this.sample;
        AF[0] = performance.now(), AF[1] = FF, AF[2] = cF, AF[3] = IF, AF[4] = KF, sF.frames.push(AF)
      }
      change(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), FF, cF)
      }
      changeAt(FF, cF, IF) {
        const KF = this.rings;
        if (null === KF) return;
        const sF = this.sample;
        sF[0] = FF, sF[1] = cF, sF[2] = IF, KF.changes.push(sF)
      }
      dumpText() {
        var FF, cF;
        const IF = this.rings;
        return [`look records (${this.startedClient}): ${kF.join(",")}`, ...null !== (FF = null === IF || void 0 === IF ? void 0 : IF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${QF.join(",")}`, ...null !== (cF = null === IF || void 0 === IF ? void 0 : IF.events.lines()) && void 0 !== cF ? cF : []].join("\n")
      }
      toJson(FF, cF) {
        var IF;
        const sF = FF - 6e4,
          AF = this.rings,
          uF = function(FF, cF) {
            var IF;
            let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const AF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.rows(KF, sF)) && void 0 !== IF ? IF : [];
            return {
              columns: cF,
              fromMs: 0 === AF.length ? null : AF[0][KF],
              rows: AF
            }
          };
        return {
          version: KF.e,
          client: null !== (IF = this.startedClient) && void 0 !== IF ? IF : "not started",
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
          VJ: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...cF,
          outcomes: bF,
          frameKinds: oF,
          changes: rF,
          lookSteps: uF(null === AF || void 0 === AF ? void 0 : AF.steps, kF),
          mouseMoves: uF(null === AF || void 0 === AF ? void 0 : AF.events, QF, 1),
          frames: uF(null === AF || void 0 === AF ? void 0 : AF.frames, YF),
          cameraSets: uF(null === AF || void 0 === AF ? void 0 : AF.cameraSets, zF),
          pageChanges: uF(null === AF || void 0 === AF ? void 0 : AF.changes, BF)
        }
      }
      save(FF) {
        const cF = JSON.stringify(this.toJson(performance.now(), FF));
        (0, sF.d)(new Blob([cF], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39302: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      LOOK_DEBUG_HEADER: () => rF,
      endLookDebugTake: () => JF,
      noteLookDroppedCopy: () => SF,
      saveLookCapture: () => VF,
      startLookDebug: () => BF
    });
    var KF = IF(6512),
      sF = IF(4290),
      AF = IF(2240);
    const uF = new Map(Object.entries(KF.l).map((FF => {
      let [cF, IF] = FF;
      return [IF, cF]
    })));

    function iF(FF) {
      return (0, AF.C)(FF).toFixed(1)
    }

    function bF(FF, cF) {
      return `camera set by ${uF.get(FF[cF+1])}: heading ${`${iF(FF[cF+2])} -> ${iF(FF[cF+4])}`} deg, pitch ${`${iF(FF[cF+3])} -> ${iF(FF[cF+5])}`} deg, at ${FF[cF].toFixed(1)} ms`
    }
    var oF = IF(39309);
    const rF = 2;

    function GF(FF) {
      return Number.isFinite(FF) ? String(Math.round(10 * FF) / 10) : String(FF)
    }

    function kF(FF) {
      return Number.isFinite(FF) ? FF.toFixed(1) : String(FF)
    }
    class QF {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.kN = 0, this.pastLimit = 0, this.lockSkips = 0, this.dB = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.kN > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.kN > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class YF {
      constructor() {
        var FF = this;
        this.topicOn = (0, sF.o)("look"), this.remote = (0, sF.r)(), this.tally = new QF, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (oF.m.step(cF, IF), !FF.topicOn) return;
          const KF = cF[IF],
            sF = cF[IF + 1],
            AF = cF[IF + 2],
            uF = cF[IF + 3],
            iF = cF[IF + 4],
            bF = cF[IF + 5],
            rF = cF[IF + 6],
            QF = cF[IF + 7],
            YF = cF[IF + 8],
            zF = cF[IF + 9],
            BF = FF.tally;
          switch (BF.frames++, BF.menuFrames += cF[IF + 10], BF.frozenFrames += cF[IF + 11], BF.locklessFrames += cF[IF + 12], BF.unpointedDrops += cF[IF + 13], BF.menuDrops += cF[IF + 14], BF.frozenDrops += cF[IF + 15], rF) {
            case oF.l.idle:
              return void BF.idle++;
            case oF.l.dB:
              return void BF.dB++;
            case oF.l.zN:
              return BF.lockSkips++, void(0 === AF && 0 === uF || FF.outlier(`lock skip dropped raw (${GF(AF)}, ${GF(uF)}) at ${kF(KF)} ms`))
          }
          BF.looked++, Number.isFinite(sF) && (BF.dtMin = Math.min(BF.dtMin, sF), BF.dtMax = Math.max(BF.dtMax, sF), BF.dtSum += sF, sF > 0 && (BF.peakRate = Math.max(BF.peakRate, Math.hypot(iF, bF) / sF))), BF.raw[0] += AF, BF.raw[1] += uF, 0 === AF && 0 === uF || BF.rawFrames++, BF.turned[0] += iF, BF.turned[1] += bF;
          const JF = Math.abs(AF) > zF || Math.abs(uF) > zF,
            SF = `raw (${GF(AF)}, ${GF(uF)}) over ${kF(sF)} ms, limit ${GF(zF)}, filter v (${QF.toFixed(3)}, ${YF.toFixed(3)}) px/ms, at ${kF(KF)} ms`;
          rF === oF.l.kN ? (BF.kN++, FF.outlier(`spike put right: ${SF} -> turned (${GF(iF)}, ${GF(bF)})`)) : JF ? (BF.pastLimit++, FF.outlier(`kept past limit: ${SF}`)) : sF > 50 && (BF.longFrames++, FF.remote || FF.outlier(`long frame: ${SF}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = FF => {
          this.pointerType = FF.pointerType, this.pointerMoved = "pointermove" === FF.type
        }, this.onMouseMove = FF => {
          var cF;
          const IF = null !== document.pointerLockElement;
          if (oF.m.mouseMove(FF, IF), !this.topicOn) return;
          const KF = this.tally,
            {
              movementX: sF,
              movementY: AF
            } = FF;
          KF.events++, KF.pointers.set(this.pointerType, (null !== (cF = KF.pointers.get(this.pointerType)) && void 0 !== cF ? cF : 0) + 1);
          const uF = Math.max(Math.abs(sF), Math.abs(AF));
          KF.eventMax = Math.max(KF.eventMax, uF), uF > 0 && ("touch" !== this.pointerType || this.pointerMoved) && KF.pointerMoves++, uF >= 200 && (KF.bigEvents++, this.eventOutlier(`big mousemove (${sF}, ${AF}) at ${kF(FF.timeStamp)} ms, lock ${IF?"nu":"free"}`))
        }, this.onLockChange = () => {
          const FF = document.pointerLockElement;
          FF ? oF.m.lockGained() : oF.m.change(oF.e.lockLost), this.topicOn && (0, sF.i)("look", `pointer lock ${FF?`gained (${FF.tagName.toLowerCase()})`:"lost"} at ${kF(performance.now())} ms`)
        }, this.onLockError = () => {
          oF.m.change(oF.e.lockError), this.topicOn && (0, sF.i)("look", `pointer lock request failed at ${kF(performance.now())} ms`)
        }, this.onVisibility = () => {
          oF.m.change("hidden" === document.visibilityState ? oF.e.hidden : oF.e.visible), this.topicOn && (0, sF.i)("look", `page ${document.visibilityState} at ${kF(performance.now())} ms`)
        }, this.onFocus = () => {
          oF.m.change(oF.e.focus)
        }, this.onBlur = () => {
          oF.m.change(oF.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const FF = this.tally;
          if (this.tally = new QF, !FF.moved()) return;
          if (this.remote && !FF.hasEvent()) {
            const cF = performance.now();
            if (!FF.unlooked() || cF - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = cF
          }
          const cF = FF.looked > 0 ? FF.dtSum / FF.looked : NaN,
            IF = [`${FF.frames} frames (${FF.looked} looked, ${FF.idle} idle${"wasm"===oF.m.client?`, ${FF.dB} carried`:""})`, `dt avg ${kF(cF)} min ${kF(FF.dtMin)} max ${kF(FF.dtMax)}, ${FF.longFrames} long`, `${FF.events} mousemoves (max ${GF(FF.eventMax)} px, ${FF.bigEvents} big)`, `raw (${GF(FF.raw[0])}, ${GF(FF.raw[1])}) turned (${GF(FF.turned[0])}, ${GF(FF.turned[1])})`, `peak ${FF.peakRate.toFixed(2)} px/ms`, `put right ${FF.kN}, past limit ${FF.pastLimit}, lock skips ${FF.lockSkips}`, "lock " + (document.pointerLockElement ? "nu" : "free")];
          FF.dropped > 0 && IF.push(`${FF.dropped} doubled spike copies dropped`), FF.cameraSets > 0 && IF.push(`${FF.cameraSets} camera sets`), FF.cameraSetsLost > 0 && IF.push(`${FF.cameraSetsLost} camera set records lost`), FF.lost > 0 && IF.push(`${FF.lost} records lost`), FF.suppressed > 0 && IF.push(`${FF.suppressed} outlier lines not shown`), (0, sF.i)("look", `1s: ${IF.join("; ")}`);
          const KF = [];
          FF.events > 0 && KF.push(`moves by pointer: ${Array.from(FF.pointers,(FF=>{let[cF,IF]=FF;return`${cF} ${IF}`})).join(", ")}`), "wasm" === oF.m.client && KF.push(`menu ${FF.menuFrames}, frozen ${FF.frozenFrames}, lockless ${FF.locklessFrames} frames`, `moves dropped: unpointed ${FF.unpointedDrops}, menu ${FF.menuDrops}, frozen ${FF.frozenDrops}`), KF.length > 0 && (!this.remote || FF.inputWorthLogging()) && (0, sF.i)("look", `1s input: ${KF.join("; ")}`)
        }
      }
      start(FF, cF) {
        if (oF.m.start(FF, null !== document.pointerLockElement), this.takes = cF, this.topicOn) {
          const {
            screen: cF
          } = window;
          (0, sF.i)("look", `start: ${FF} client, dpr ${window.devicePixelRatio}, screen ${cF.width}x${cF.height}, pointer lock ${document.pointerLockElement?"nu":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const FF of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(FF, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, sF.f)("look", (() => oF.m.dumpText()))
        }
      }
      outlier(FF) {
        const cF = this.tally;
        cF.outliers >= 20 ? cF.suppressed++ : (cF.outliers++, (0, sF.i)("look", FF))
      }
      eventOutlier(FF) {
        const cF = this.tally;
        cF.eventLines >= 10 ? cF.suppressed++ : (cF.eventLines++, (0, sF.i)("look", FF))
      }
      takeRecords() {
        if (null === this.takes) return;
        const FF = this.takes.look();
        if (FF.length >= rF) {
          this.counted(oF.e.stepsLost, FF[0]), this.counted(oF.e.droppedCopies, FF[1]);
          for (let cF = rF; cF + oF.h <= FF.length; cF += oF.h) this.record(FF, cF)
        }
        const cF = this.takes.cameraSets();
        if (cF.length >= KF.e) {
          this.counted(oF.e.cameraSetsLost, cF[0]);
          for (let FF = KF.e; FF + KF.g <= cF.length; FF += KF.g) oF.m.cameraSet(cF, FF), this.topicOn && (this.tally.cameraSets++, this.outlier(bF(cF, FF)))
        }
      }
      droppedCopy() {
        this.counted(oF.e.droppedCopies, 1)
      }
      counted(FF, cF) {
        if (0 === cF) return;
        if (oF.m.change(FF, cF), !this.topicOn) return;
        const IF = this.tally;
        FF === oF.e.droppedCopies ? IF.dropped += cF : FF === oF.e.stepsLost ? IF.lost += cF : IF.cameraSetsLost += cF
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let zF = null;

    function BF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return zF ??= new YF, zF.start(FF, cF), zF.record
    }

    function JF() {
      var FF;
      null === (FF = zF) || void 0 === FF || FF.endTake()
    }

    function SF() {
      var FF;
      null === (FF = zF) || void 0 === FF || FF.droppedCopy()
    }
    async function VF(FF) {
      var cF;
      null === (cF = zF) || void 0 === cF || cF.takeRecords();
      const {
        clientHintsRead: KF,
        debugDeviceLines: sF
      } = await IF.e(38).then((() => IF(36188)));
      await KF, oF.m.save({
        ...FF,
        device: sF()
      })
    }
  },
  6512: (FF, cF, IF) => {
    IF.d(cF, {
      $b: () => ZF,
      A: () => fF,
      Ab: () => qF,
      Db: () => dF,
      E: () => uF,
      Gb: () => jF,
      Hb: () => nF,
      I: () => iF,
      Ib: () => UF,
      Lb: () => XF,
      M: () => KF,
      N: () => AF,
      Nb: () => HF,
      P: () => RF,
      Qb: () => yF,
      S: () => vF,
      Sb: () => JF,
      V: () => kF,
      Vb: () => xF,
      Wb: () => CF,
      Z: () => QF,
      Zb: () => lF,
      _: () => GF,
      bb: () => rF,
      bc: () => OF,
      db: () => bF,
      e: () => VF,
      fc: () => hF,
      g: () => SF,
      gb: () => pF,
      h: () => gF,
      ic: () => mF,
      jb: () => oF,
      l: () => tF,
      lc: () => DF,
      mc: () => LF,
      n: () => EF,
      nb: () => BF,
      nc: () => NF,
      qb: () => zF,
      r: () => YF,
      rc: () => sF,
      sc: () => WF,
      t: () => eF,
      tb: () => aF,
      wb: () => PF,
      x: () => wF,
      y: () => MF,
      yb: () => TF
    });
    const KF = 32,
      sF = 33.333333333333336,
      AF = {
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
      uF = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      iF = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      bF = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      oF = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      rF = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      GF = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      kF = 14,
      QF = {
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
      YF = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      zF = 8,
      BF = 1,
      JF = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      SF = 6,
      VF = 1,
      tF = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      RF = {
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
      pF = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      fF = {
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
      MF = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      eF = 4,
      DF = 4,
      LF = 65535,
      CF = {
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
      xF = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      aF = 88,
      qF = 0,
      PF = 24,
      TF = 48,
      dF = 80,
      XF = {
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
      yF = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      lF = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      HF = {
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
      OF = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      UF = 65535,
      hF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      mF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      nF = 2,
      ZF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      jF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      NF = {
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
      wF = {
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
      EF = {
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
      gF = 8,
      WF = {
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
      vF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);