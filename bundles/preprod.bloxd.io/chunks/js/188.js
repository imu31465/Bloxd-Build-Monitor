export const id = 188;
export const ids = [188];
export const modules = {
  42293: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => eI
    });
    var WI = sI(35);
    let QI = !1;

    function TI() {
      return QI
    }

    function eI(II) {
      QI !== II && (QI = II, WI.m.QA("replayViewer|videoExportChanged"))
    }
  },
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
  42258: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(35),
      QI = sI(1587),
      TI = sI(2925);
    const eI = "Reconnecting";
    class gI {
      constructor(II) {
        this.hooks = II, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = II => {
          II.persisted || this.leave()
        }, this.controller = new TI.h((RI => II.reconnect(RI)), {
          isSessionLive: () => !this.ended && II.isLive(),
          onPhaseChanged: II => {
            this.onPhaseChanged(II)
          },
          onReconnected: RI => {
            II.onReconnected(RI)
          },
          onGaveUp: RI => {
            !this.ended && II.isLive() && II.onGaveUp(this.sessionBased, RI)
          }
        })
      }
      onInitialInfo(II, RI) {
        this.graceMs = II, this.sessionBased = RI
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(II) {
        this.ended || this.controller.onConnectionLost(II, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const II = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          RI = this.controller.heldToken;
        this.end(), II && "" !== RI && this.hooks.releaseSeat(RI)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(II) {
        const RI = (0, TI.v)(II);
        RI !== this.stopped && (this.stopped = RI, this.hooks.freeze(RI));
        const sI = "frozen" === II || "resuming" === II && this.frozen;
        sI && !this.frozen ? (0, QI.u)(eI, {
          overridesPause: !0
        }) : !sI && this.frozen && (0, QI.r)(eI), this.frozen = sI, this.setListening("connected" !== II), WI.m.QA(TI.r, sI ? "frozen" : II)
      }
      setListening(II) {
        II !== this.listening && (this.listening = II, II ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42265: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(40868);
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = II, this.now = RI, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var II;
          const RI = this.now(),
            sI = RI - this.lastCheckAt <= 2e3;
          this.lastCheckAt = RI;
          const QI = "visible" === document.visibilityState;
          !QI || sI && this.wasVisible || (this.resumedAt = RI), this.wasVisible = QI, QI && null !== (II = WI.c.serverSilenceExcused) && void 0 !== II && II.call(WI.c) ? this.lastHeardAt = RI : QI && RI - this.lastHeardAt > 12e3 && RI - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = RI(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42275: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      g: () => zI
    });
    var WI = sI(2169),
      QI = sI(237),
      TI = sI(2134),
      eI = sI(2298),
      gI = sI(1475),
      MI = sI(157),
      OI = sI(1394);
    async function lI(II, RI) {
      const {
        "3PSIDMCPP": sI
      } = await (0, OI.postJsonWithMetricsCookiesAndJsonResponse)(`${gI.clientSideServerUrls.indexUrl}/index/app-attestation`, RI, {
        retries: 0
      }, II.getMetricsCookies());
      II.setAppAttestedAuthJwt(sI)
    }
    async function AI(II) {
      if ("mobileAndroid" === MI.siteUsed && await async function(II) {
          try {
            return await lI(II, {
              trafficCode: await II.getTrafficCode()
            }), !0
          } catch (RI) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", RI), !1
          }
        }(II)) return !0;
      try {
        const {
          token: RI
        } = await (0, eI.b)();
        return await lI(II, {
          appCheckToken: RI
        }), !0
      } catch (RI) {
        return RI instanceof WI.e && "failed" === RI.code ? (console.warn("The app couldn't get an App Check token:", RI), II.markAppAttestationTried()) : console.error("Failed to attest the app:", RI), !1
      }
    }
    async function cI(II, RI) {
      return function(II) {
        return "object" === typeof II && null !== II && II.code === QI.e.VpnIp.code
      }(RI) && function(II) {
        return TI.appBridge.supports("appCheck") && II.isLoggedIn() && !II.hasTriedAppAttestation()
      }(II) && await AI(II)
    }
    async function zI(II, RI) {
      try {
        return await RI()
      } catch (sI) {
        if (!await cI(II, sI)) throw sI
      }
      return RI()
    }
  },
  42273: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      h: () => lI
    });
    var WI = sI(237),
      QI = sI(2322),
      TI = sI(1485),
      eI = sI(10959);
    const gI = [250, 500, 1e3, 2e3, 1250],
      MI = 406;

    function OI(II) {
      if ("object" !== typeof II || null === II) return !1;
      const {
        code: RI,
        message: sI
      } = II, QI = WI.e.duplicateLobbyNameError;
      return (RI === QI.code || RI === MI) && (sI === QI.text || sI === QI.text + WI.q)
    }
    async function lI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI.b;
      for (let QI = 0;; QI++) {
        let eI;
        (0, TI.z)(RI);
        try {
          return await II()
        } catch (WI) {
          if (eI = gI[QI], void 0 === eI || !OI(WI)) throw WI
        }
        await sI(eI, RI)
      }
    }
    const AI = new Set([WI.e.duplicateLobbyNameError.code, WI.e.lobbyCantBeCreated.code, WI.e.roomDisposedEarlyError.code, WI.e.roomDisposedLateError.code, WI.e.serverRoomLimitReached.code]);

    function cI(II) {
      if (OI(II)) return !0;
      const RI = (0, eI.g)(II);
      return "number" === typeof RI && AI.has(RI)
    }
  },
  10947: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      e: () => MI
    });
    var WI = sI(421);

    function QI(II) {
      if (!II.startsWith("{")) return II;
      let RI;
      try {
        RI = JSON.parse(II)
      } catch {
        return II
      }
      return function(II) {
        if (null === (0, WI.We)(II)) return !1;
        const {
          params: RI
        } = II;
        return void 0 === RI || "object" === typeof RI && null !== RI && Object.values(RI).every((II => "string" === typeof II))
      }(RI) ? RI : II
    }
    var TI = sI(1468),
      eI = sI(1525);

    function gI(II) {
      return (0, TI.B)(eI.e.get().getCurrentLanguageCode(), II.translationKey, II.params)
    }

    function MI(II) {
      const RI = QI(II);
      return "string" === typeof RI ? RI : gI(RI)
    }

    function OI(II) {
      const RI = QI(II);
      return "string" === typeof RI ? RI : gI({
        translationKey: "moderation:kicked",
        params: {
          reason: gI(RI)
        }
      })
    }
  },
  39601: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      e: () => lI,
      h: () => zI,
      l: () => AI
    });
    var WI = sI(421),
      QI = sI(786),
      TI = sI(803),
      eI = sI(43);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      MI = "playSessionGameNameWithVariation",
      OI = "wasMatchmakePlayer";

    function lI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      (0, TI.h)(II, gI)
    }

    function AI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).setItem(OI, !0)
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      return (0, TI.b)(II, gI)
    }

    function zI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.n;
      const sI = (0, TI.b)(RI, gI),
        lI = function(II) {
          const RI = II.getItem(MI);
          return "string" !== typeof RI ? null : RI
        }(RI),
        AI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).getItem(OI)
        }(RI);
      let cI;
      return cI = null !== sI && null !== lI && (0, TI.d)(RI, gI) && function(II, RI, sI) {
          const QI = (0, WI.gc)(II),
            TI = (0, WI.gc)(RI),
            eI = (0, WI.bc)(II),
            gI = (0, WI.bc)(RI);
          return !(QI !== TI || !sI) || QI === TI && eI === gI
        }(lI, II, AI) ? sI : (0, QI.h)(), (0, TI.i)(RI, gI, cI), RI.setItem(MI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).removeItem(OI)
        }(RI), cI
    }
  },
  39593: (II, RI, sI) => {
    sI.d(RI, {
      e: () => SI,
      g: () => HI
    });
    var WI = sI(1326),
      QI = sI(252),
      TI = sI(414),
      eI = sI(747),
      gI = sI(3411),
      MI = sI(421),
      OI = sI(1333),
      lI = sI(777),
      AI = sI(823),
      cI = sI(6017),
      zI = sI(117),
      JI = sI(157),
      qI = sI(2200),
      XI = sI(138),
      wI = sI(39601),
      EI = sI(43),
      kI = sI(795),
      bI = sI(754),
      xI = sI(39152);

    function SI() {
      var II, RI;
      return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (RI = navigator.language) && void 0 !== RI ? RI : "none"], "en-gb"]
    }

    function HI(II, RI, sI, HI, pI) {
      const vI = (0, WI.k)(RI) ? (0, WI.o)(RI) : null,
        KI = II.isLoggedIn() && void 0 !== (0, QI.c)(TI.l, JI.siteUsed) ? (0, bI.g)() : null,
        rI = {
          cookies: (0, qI.getAllCookiesForGameNameWithVariation)(RI),
          isMobile: (0, zI.isMobile)(),
          isUsingCustomGameTexturePack: null !== vI && pI(vI),
          generalCookies: {
            joinDiscord: !!EI.j.getItem("DiscordPressed"),
            newGo: cI.b,
            ...II.getMetricsCookies(),
            trafficCode: HI,
            compliance: zI.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, zI.getBrowserName)(),
            version: (0, zI.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, zI.getPlatformType)(),
            deviceType: (0, XI.e)()
          },
          isLoggedIn: II.isLoggedIn(),
          lobbyName: sI,
          languages: SI(),
          version: eI.e,
          siteUsed: JI.siteUsed,
          subsiteUsed: JI.subsiteUsed,
          playSessionId: (0, wI.h)(RI),
          visitSessionId: (0, kI.getVisitSessionId)(),
          clientReason: lI.v.reason,
          budgetBasis: (0, xI.l)(),
          utcOffsetMinutes: (0, gI.e)(),
          ...null !== AI.u && {
            diagClaim: AI.u.claimId
          },
          ...null !== KI && {
            webGpuLoss: KI
          }
        };
      return null !== vI && (0, MI.cd)(vI) ? (rI.lobbyName = (0, WI.g)(vI, (0, WI.l)(RI), sI), {
        roomName: `classic_${OI.d}`,
        joinOptions: rI
      }) : {
        roomName: RI,
        joinOptions: rI
      }
    }
  },
  42289: (II, RI, sI) => {
    sI.d(RI, {
      c: () => zI,
      d: () => cI
    });
    const WI = "ue:",
      QI = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      TI = "[A-Za-z0-9]{1,24}",
      eI = 15,
      gI = new RegExp(`^${TI}$`);
    new RegExp(`^${WI}(${[...QI,"other"].join("|")}):(?:n|k(${TI})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function MI(II, RI, sI, TI, MI) {
      const OI = "string" === typeof II && QI.includes(II) ? II : "other";
      let lI = "n";
      return "string" === typeof RI ? lI = gI.test(RI) ? `k${RI}` : "n" : "number" === typeof sI && Number.isInteger(sI) && sI >= 0 && sI <= eI && (lI = `b${sI}`), `${WI}${OI}:${lI}:${TI?1:0}${MI?1:0}`
    }
    var OI = sI(2113),
      lI = sI(2202);
    let AI = null;

    function cI(II) {
      const RI = II instanceof Element && II !== document.body && II !== document.documentElement && !(0, OI.r)(II) && !II.closest("#root");
      return {
        editable: (0, lI.e)(II),
        outsideView: RI
      }
    }

    function zI(II) {
      return AI ??= function(II) {
        try {
          const {
            editable: RI,
            outsideView: sI
          } = cI(II.target), WI = II;
          return MI(II.type, WI.code, WI.button, RI, sI)
        } catch {
          return MI(null, null, null, !1, !1)
        }
      }(II), AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);