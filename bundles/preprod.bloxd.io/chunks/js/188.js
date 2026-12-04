export const id = 188;
export const ids = [188];
export const modules = {
  42089: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => uF
    });
    var KF = IF(34);
    let sF = !1;

    function AF() {
      return sF
    }

    function uF(FF) {
      sF !== FF && (sF = FF, KF.k.YG("replayViewer|videoExportChanged"))
    }
  },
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
  42064: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(34),
      sF = IF(1496),
      AF = IF(2795);
    const uF = "Reconnecting";
    class iF {
      constructor(FF) {
        this.hooks = FF, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = FF => {
          FF.persisted || this.leave()
        }, this.controller = new AF.i((cF => FF.reconnect(cF)), {
          isSessionLive: () => !this.ended && FF.isLive(),
          onPhaseChanged: FF => {
            this.onPhaseChanged(FF)
          },
          onReconnected: cF => {
            FF.onReconnected(cF)
          },
          onGaveUp: cF => {
            !this.ended && FF.isLive() && FF.onGaveUp(this.sessionBased, cF)
          }
        })
      }
      onInitialInfo(FF, cF) {
        this.graceMs = FF, this.sessionBased = cF
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(FF) {
        this.ended || this.controller.onConnectionLost(FF, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const FF = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          cF = this.controller.heldToken;
        this.end(), FF && "" !== cF && this.hooks.releaseSeat(cF)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(FF) {
        const cF = (0, AF.s)(FF);
        cF !== this.stopped && (this.stopped = cF, this.hooks.freeze(cF));
        const IF = "frozen" === FF || "resuming" === FF && this.frozen;
        IF && !this.frozen ? (0, sF.s)(uF, {
          overridesPause: !0
        }) : !IF && this.frozen && (0, sF.r)(uF), this.frozen = IF, this.setListening("connected" !== FF), KF.k.YG(AF.r, IF ? "frozen" : FF)
      }
      setListening(FF) {
        FF !== this.listening && (this.listening = FF, FF ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42069: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(40689);
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = FF, this.now = cF, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var FF;
          const cF = this.now(),
            IF = cF - this.lastCheckAt <= 2e3;
          this.lastCheckAt = cF;
          const sF = "visible" === document.visibilityState;
          !sF || IF && this.wasVisible || (this.resumedAt = cF), this.wasVisible = sF, sF && null !== (FF = KF.b.serverSilenceExcused) && void 0 !== FF && FF.call(KF.b) ? this.lastHeardAt = cF : sF && cF - this.lastHeardAt > 12e3 && cF - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = cF(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42079: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      g: () => QF
    });
    var KF = IF(2004),
      sF = IF(879),
      AF = IF(1967),
      uF = IF(2119),
      iF = IF(1400),
      bF = IF(810),
      oF = IF(1322);
    async function rF(FF, cF) {
      const {
        "3PSIDMCPP": IF
      } = await (0, oF.postJsonWithMetricsCookiesAndJsonResponse)(`${iF.clientSideServerUrls.indexUrl}/index/app-attestation`, cF, {
        retries: 0
      }, FF.getMetricsCookies());
      FF.setAppAttestedAuthJwt(IF)
    }
    async function GF(FF) {
      if ("mobileAndroid" === bF.siteUsed && await async function(FF) {
          try {
            return await rF(FF, {
              trafficCode: await FF.getTrafficCode()
            }), !0
          } catch (cF) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", cF), !1
          }
        }(FF)) return !0;
      try {
        const {
          token: cF
        } = await (0, uF.e)();
        return await rF(FF, {
          appCheckToken: cF
        }), !0
      } catch (cF) {
        return cF instanceof KF.d && "failed" === cF.code ? (console.warn("The app couldn't get an App Check token:", cF), FF.markAppAttestationTried()) : console.error("Failed to attest the app:", cF), !1
      }
    }
    async function kF(FF, cF) {
      return function(FF) {
        return "object" === typeof FF && null !== FF && FF.code === sF.c.VpnIp.code
      }(cF) && function(FF) {
        return AF.appBridge.supports("appCheck") && FF.isLoggedIn() && !FF.hasTriedAppAttestation()
      }(FF) && await GF(FF)
    }
    async function QF(FF, cF) {
      try {
        return await cF()
      } catch (IF) {
        if (!await kF(FF, IF)) throw IF
      }
      return cF()
    }
  },
  42074: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      d: () => rF
    });
    var KF = IF(879),
      sF = IF(2140),
      AF = IF(1413),
      uF = IF(10942);
    const iF = [250, 500, 1e3, 2e3, 1250],
      bF = 406;

    function oF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const {
        code: cF,
        message: IF
      } = FF, sF = KF.c.duplicateLobbyNameError;
      return (cF === sF.code || cF === bF) && (IF === sF.text || IF === sF.text + KF.m)
    }
    async function rF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF.e;
      for (let sF = 0;; sF++) {
        let uF;
        (0, AF.y)(cF);
        try {
          return await FF()
        } catch (KF) {
          if (uF = iF[sF], void 0 === uF || !oF(KF)) throw KF
        }
        await IF(uF, cF)
      }
    }
    const GF = new Set([KF.c.duplicateLobbyNameError.code, KF.c.lobbyCantBeCreated.code, KF.c.roomDisposedEarlyError.code, KF.c.roomDisposedLateError.code, KF.c.serverRoomLimitReached.code]);

    function kF(FF) {
      if (oF(FF)) return !0;
      const cF = (0, uF.i)(FF);
      return "number" === typeof cF && GF.has(cF)
    }
  },
  10940: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      d: () => bF
    });
    var KF = IF(450);

    function sF(FF) {
      if (!FF.startsWith("{")) return FF;
      let cF;
      try {
        cF = JSON.parse(FF)
      } catch {
        return FF
      }
      return function(FF) {
        if (null === (0, KF.cf)(FF)) return !1;
        const {
          params: cF
        } = FF;
        return void 0 === cF || "object" === typeof cF && null !== cF && Object.values(cF).every((FF => "string" === typeof FF))
      }(cF) ? cF : FF
    }
    var AF = IF(1393),
      uF = IF(1442);

    function iF(FF) {
      return (0, AF.x)(uF.h.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
    }

    function bF(FF) {
      const cF = sF(FF);
      return "string" === typeof cF ? cF : iF(cF)
    }

    function oF(FF) {
      const cF = sF(FF);
      return "string" === typeof cF ? cF : iF({
        translationKey: "moderation:kicked",
        params: {
          reason: iF(cF)
        }
      })
    }
  },
  39494: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF,
      f: () => rF,
      j: () => QF,
      k: () => GF
    });
    var KF = IF(450),
      sF = IF(1046),
      AF = IF(1056),
      uF = IF(49);
    const iF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bF = "playSessionGameNameWithVariation",
      oF = "wasMatchmakePlayer";

    function rF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      (0, AF.e)(FF, iF)
    }

    function GF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).setItem(oF, !0)
    }

    function kF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      return (0, AF.c)(FF, iF)
    }

    function QF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.i;
      const IF = (0, AF.c)(cF, iF),
        rF = function(FF) {
          const cF = FF.getItem(bF);
          return "string" !== typeof cF ? null : cF
        }(cF),
        GF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).getItem(oF)
        }(cF);
      let kF;
      return kF = null !== IF && null !== rF && (0, AF.d)(cF, iF) && function(FF, cF, IF) {
          const sF = (0, KF.hc)(FF),
            AF = (0, KF.hc)(cF),
            uF = (0, KF.bc)(FF),
            iF = (0, KF.bc)(cF);
          return !(sF !== AF || !IF) || sF === AF && uF === iF
        }(rF, FF, GF) ? IF : (0, sF.e)(), (0, AF.i)(cF, iF, kF), cF.setItem(bF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).removeItem(oF)
        }(cF), kF
    }
  },
  39487: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => fF,
      g: () => MF
    });
    var KF = IF(759),
      sF = IF(147),
      AF = IF(1001),
      uF = IF(750),
      iF = IF(3316),
      bF = IF(450),
      oF = IF(766),
      rF = IF(1032),
      GF = IF(1066),
      kF = IF(5848),
      QF = IF(120),
      YF = IF(810),
      zF = IF(2029),
      BF = IF(785),
      JF = IF(39494),
      SF = IF(49),
      VF = IF(1048),
      tF = IF(1008),
      RF = IF(38993),
      pF = IF(1582);

    function fF() {
      var FF, cF;
      return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (cF = navigator.language) && void 0 !== cF ? cF : "none"], "en-gb"]
    }

    function MF(FF, cF, IF, MF, eF) {
      const DF = (0, KF.l)(cF) ? (0, KF.q)(cF) : null,
        LF = FF.isLoggedIn() && void 0 !== (0, sF.d)(AF.o, YF.siteUsed) ? (0, tF.f)() : null,
        {
          review: CF
        } = (0, pF.e)(),
        xF = {
          cookies: (0, zF.getAllCookiesForGameNameWithVariation)(cF),
          isMobile: (0, QF.isMobile)(),
          isUsingCustomGameTexturePack: null !== DF && eF(DF),
          generalCookies: {
            joinDiscord: !!SF.g.getItem("DiscordPressed"),
            newGo: kF.c,
            ...FF.getMetricsCookies(),
            trafficCode: MF,
            compliance: QF.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, QF.getBrowserName)(),
            version: (0, QF.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, QF.getPlatformType)(),
            deviceType: (0, BF.d)()
          },
          isLoggedIn: FF.isLoggedIn(),
          lobbyName: IF,
          languages: fF(),
          version: uF.e,
          siteUsed: YF.siteUsed,
          subsiteUsed: YF.subsiteUsed,
          playSessionId: (0, JF.j)(cF),
          visitSessionId: (0, VF.getVisitSessionId)(),
          clientReason: rF.t.reason,
          budgetBasis: (0, RF.h)(),
          utcOffsetMinutes: (0, iF.g)(),
          ...null !== GF.p && {
            diagClaim: GF.p.claimId
          },
          ...null !== LF && {
            webGpuLoss: LF
          },
          ...null !== CF && {
            review: CF
          }
        };
      return null !== DF && (0, bF.Yc)(DF) ? (xF.lobbyName = (0, KF.j)(DF, (0, KF.m)(cF), IF), {
        roomName: `classic_${oF.c}`,
        joinOptions: xF
      }) : {
        roomName: cF,
        joinOptions: xF
      }
    }
  },
  42084: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => QF,
      h: () => kF
    });
    const KF = "ue:",
      sF = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      AF = "[A-Za-z0-9]{1,24}",
      uF = 15,
      iF = new RegExp(`^${AF}$`);
    new RegExp(`^${KF}(${[...sF,"other"].join("|")}):(?:n|k(${AF})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function bF(FF, cF, IF, AF, bF) {
      const oF = "string" === typeof FF && sF.includes(FF) ? FF : "other";
      let rF = "n";
      return "string" === typeof cF ? rF = iF.test(cF) ? `k${cF}` : "n" : "number" === typeof IF && Number.isInteger(IF) && IF >= 0 && IF <= uF && (rF = `b${IF}`), `${KF}${oF}:${rF}:${AF?1:0}${bF?1:0}`
    }
    var oF = IF(1945),
      rF = IF(2032);
    let GF = null;

    function kF(FF) {
      const cF = FF instanceof Element && FF !== document.body && FF !== document.documentElement && !(0, oF.s)(FF) && !FF.closest("#root");
      return {
        editable: (0, rF.c)(FF),
        outsideView: cF
      }
    }

    function QF(FF) {
      return GF ??= function(FF) {
        try {
          const {
            editable: cF,
            outsideView: IF
          } = kF(FF.target), KF = FF;
          return bF(FF.type, KF.code, KF.button, cF, IF)
        } catch {
          return bF(null, null, null, !1, !1)
        }
      }(FF), GF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);