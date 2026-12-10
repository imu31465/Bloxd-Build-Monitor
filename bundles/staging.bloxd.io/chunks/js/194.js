export const id = 194;
export const ids = [194];
export const modules = {
  43423: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      e: () => uN
    });
    var tN = eN(27);
    let ON = !1;

    function VN() {
      return ON
    }

    function uN(NN) {
      ON !== NN && (ON = NN, tN.k.dr("replayViewer|videoExportChanged"))
    }
  },
  40288: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      f: () => KN,
      h: () => FN,
      i: () => HN,
      k: () => XN
    });
    var tN = eN(748),
      ON = eN(2169),
      VN = eN(7217);
    class uN {
      constructor(NN, nN) {
        this.width = NN, this.capacity = nN, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(NN * nN)
      }
      push(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = this.data,
          tN = this.next * this.width;
        for (let ON = 0; ON < this.width; ON++) eN[tN + ON] = NN[nN + ON];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eN = [],
          tN = (this.next - this.size + this.capacity) % this.capacity;
        for (let ON = 0; ON < this.size; ON++) {
          const VN = (tN + ON) % this.capacity * this.width;
          this.data[VN + NN] >= nN && eN.push(Array.from(this.data.subarray(VN, VN + this.width)))
        }
        return eN
      }
      lines() {
        return this.rows().map((NN => NN.join(",")))
      }
    }
    const KN = 16,
      HN = {
        idle: 0,
        jr: 1,
        qm: 2,
        eW: 3,
        yT: 4
      },
      FN = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      fN = {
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
      rN = 12e3,
      dN = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LN = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      BN = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jN = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      TN = ["nowMs", "change", "count"];

    function hN(NN) {
      return "js" === NN ? fN.jsClient : fN.wasmClient
    }
    class RN {
      constructor() {
        this.steps = new uN(KN, rN), this.events = new uN(LN.length, rN), this.frames = new uN(BN.length, rN), this.cameraSets = new uN(VN.e, 256), this.changes = new uN(TN.length, 256)
      }
    }
    const XN = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LN.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(NN, nN) {
        this.startedClient = NN, this.startedAtMs = performance.now(), null !== this.rings ? this.change(hN(NN)) : nN && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(fN.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new RN, null !== this.startedClient && this.changeAt(this.startedAtMs, hN(this.startedClient), 1))
      }
      step(NN, nN) {
        var eN;
        NN[nN + 6] !== HN.yT && (null === (eN = this.rings) || void 0 === eN || eN.steps.push(NN, nN))
      }
      cameraSet(NN, nN) {
        var eN;
        null === (eN = this.rings) || void 0 === eN || eN.cameraSets.push(NN, nN)
      }
      mouseMove(NN, nN) {
        const eN = this.rings;
        if (null === eN) return;
        const tN = this.sample;
        tN[0] = NN.timeStamp, tN[1] = performance.now(), tN[2] = NN.movementX, tN[3] = NN.movementY, tN[4] = nN ? 1 : 0, eN.events.push(tN)
      }
      frame(NN, nN, eN, tN) {
        const ON = this.rings;
        if (null === ON || tN === FN.none) return;
        const VN = this.sample;
        VN[0] = performance.now(), VN[1] = NN, VN[2] = nN, VN[3] = eN, VN[4] = tN, ON.frames.push(VN)
      }
      change(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), NN, nN)
      }
      changeAt(NN, nN, eN) {
        const tN = this.rings;
        if (null === tN) return;
        const ON = this.sample;
        ON[0] = NN, ON[1] = nN, ON[2] = eN, tN.changes.push(ON)
      }
      dumpText() {
        var NN, nN;
        const eN = this.rings;
        return [`look records (${this.startedClient}): ${dN.join(",")}`, ...null !== (NN = null === eN || void 0 === eN ? void 0 : eN.steps.lines()) && void 0 !== NN ? NN : [], `mousemove events: ${LN.join(",")}`, ...null !== (nN = null === eN || void 0 === eN ? void 0 : eN.events.lines()) && void 0 !== nN ? nN : []].join("\n")
      }
      toJson(NN, nN) {
        var eN;
        const ON = NN - 6e4,
          VN = this.rings,
          uN = function(NN, nN) {
            var eN;
            let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const VN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.rows(tN, ON)) && void 0 !== eN ? eN : [];
            return {
              columns: nN,
              fromMs: 0 === VN.length ? null : VN[0][tN],
              rows: VN
            }
          };
        return {
          version: tN.b,
          client: null !== (eN = this.startedClient) && void 0 !== eN ? eN : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: NN,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Bh: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...nN,
          outcomes: HN,
          frameKinds: FN,
          changes: fN,
          lookSteps: uN(null === VN || void 0 === VN ? void 0 : VN.steps, dN),
          mouseMoves: uN(null === VN || void 0 === VN ? void 0 : VN.events, LN, 1),
          frames: uN(null === VN || void 0 === VN ? void 0 : VN.frames, BN),
          cameraSets: uN(null === VN || void 0 === VN ? void 0 : VN.cameraSets, jN),
          pageChanges: uN(null === VN || void 0 === VN ? void 0 : VN.changes, TN)
        }
      }
      save(NN) {
        const nN = JSON.stringify(this.toJson(performance.now(), NN));
        (0, ON.d)(new Blob([nN], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40282: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      LOOK_DEBUG_HEADER: () => fN,
      endLookDebugTake: () => hN,
      noteLookDroppedCopy: () => RN,
      saveLookCapture: () => XN,
      startLookDebug: () => TN
    });
    var tN = eN(7217),
      ON = eN(2892),
      VN = eN(2378);
    const uN = new Map(Object.entries(tN.i).map((NN => {
      let [nN, eN] = NN;
      return [eN, nN]
    })));

    function KN(NN) {
      return (0, VN.B)(NN).toFixed(1)
    }

    function HN(NN, nN) {
      return `camera set by ${uN.get(NN[nN+1])}: heading ${`${KN(NN[nN+2])} -> ${KN(NN[nN+4])}`} deg, pitch ${`${KN(NN[nN+3])} -> ${KN(NN[nN+5])}`} deg, at ${NN[nN].toFixed(1)} ms`
    }
    var FN = eN(40288);
    const fN = 2;

    function rN(NN) {
      return Number.isFinite(NN) ? String(Math.round(10 * NN) / 10) : String(NN)
    }

    function dN(NN) {
      return Number.isFinite(NN) ? NN.toFixed(1) : String(NN)
    }
    class LN {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.qm = 0, this.pastLimit = 0, this.lockSkips = 0, this.yT = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.qm > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.qm > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class BN {
      constructor() {
        var NN = this;
        this.topicOn = (0, ON.n)("look"), this.remote = (0, ON.p)(), this.tally = new LN, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (FN.k.step(nN, eN), !NN.topicOn) return;
          const tN = nN[eN],
            ON = nN[eN + 1],
            VN = nN[eN + 2],
            uN = nN[eN + 3],
            KN = nN[eN + 4],
            HN = nN[eN + 5],
            fN = nN[eN + 6],
            LN = nN[eN + 7],
            BN = nN[eN + 8],
            jN = nN[eN + 9],
            TN = NN.tally;
          switch (TN.frames++, TN.menuFrames += nN[eN + 10], TN.frozenFrames += nN[eN + 11], TN.locklessFrames += nN[eN + 12], TN.unpointedDrops += nN[eN + 13], TN.menuDrops += nN[eN + 14], TN.frozenDrops += nN[eN + 15], fN) {
            case FN.i.idle:
              return void TN.idle++;
            case FN.i.yT:
              return void TN.yT++;
            case FN.i.eW:
              return TN.lockSkips++, void(0 === VN && 0 === uN || NN.outlier(`lock skip dropped raw (${rN(VN)}, ${rN(uN)}) at ${dN(tN)} ms`))
          }
          TN.looked++, Number.isFinite(ON) && (TN.dtMin = Math.min(TN.dtMin, ON), TN.dtMax = Math.max(TN.dtMax, ON), TN.dtSum += ON, ON > 0 && (TN.peakRate = Math.max(TN.peakRate, Math.hypot(KN, HN) / ON))), TN.raw[0] += VN, TN.raw[1] += uN, 0 === VN && 0 === uN || TN.rawFrames++, TN.turned[0] += KN, TN.turned[1] += HN;
          const hN = Math.abs(VN) > jN || Math.abs(uN) > jN,
            RN = `raw (${rN(VN)}, ${rN(uN)}) over ${dN(ON)} ms, limit ${rN(jN)}, filter v (${LN.toFixed(3)}, ${BN.toFixed(3)}) px/ms, at ${dN(tN)} ms`;
          fN === FN.i.qm ? (TN.qm++, NN.outlier(`spike put right: ${RN} -> turned (${rN(KN)}, ${rN(HN)})`)) : hN ? (TN.pastLimit++, NN.outlier(`kept past limit: ${RN}`)) : ON > 50 && (TN.longFrames++, NN.remote || NN.outlier(`long frame: ${RN}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = NN => {
          this.pointerType = NN.pointerType, this.pointerMoved = "pointermove" === NN.type
        }, this.onMouseMove = NN => {
          var nN;
          const eN = null !== document.pointerLockElement;
          if (FN.k.mouseMove(NN, eN), !this.topicOn) return;
          const tN = this.tally,
            {
              movementX: ON,
              movementY: VN
            } = NN;
          tN.events++, tN.pointers.set(this.pointerType, (null !== (nN = tN.pointers.get(this.pointerType)) && void 0 !== nN ? nN : 0) + 1);
          const uN = Math.max(Math.abs(ON), Math.abs(VN));
          tN.eventMax = Math.max(tN.eventMax, uN), uN > 0 && ("touch" !== this.pointerType || this.pointerMoved) && tN.pointerMoves++, uN >= 200 && (tN.bigEvents++, this.eventOutlier(`big mousemove (${ON}, ${VN}) at ${dN(NN.timeStamp)} ms, lock ${eN?"held":"free"}`))
        }, this.onLockChange = () => {
          const NN = document.pointerLockElement;
          NN ? FN.k.lockGained() : FN.k.change(FN.d.lockLost), this.topicOn && (0, ON.l)("look", `pointer lock ${NN?`gained (${NN.tagName.toLowerCase()})`:"lost"} at ${dN(performance.now())} ms`)
        }, this.onLockError = () => {
          FN.k.change(FN.d.lockError), this.topicOn && (0, ON.l)("look", `pointer lock request failed at ${dN(performance.now())} ms`)
        }, this.onVisibility = () => {
          FN.k.change("hidden" === document.visibilityState ? FN.d.hidden : FN.d.visible), this.topicOn && (0, ON.l)("look", `page ${document.visibilityState} at ${dN(performance.now())} ms`)
        }, this.onFocus = () => {
          FN.k.change(FN.d.focus)
        }, this.onBlur = () => {
          FN.k.change(FN.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const NN = this.tally;
          if (this.tally = new LN, !NN.moved()) return;
          if (this.remote && !NN.hasEvent()) {
            const nN = performance.now();
            if (!NN.unlooked() || nN - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = nN
          }
          const nN = NN.looked > 0 ? NN.dtSum / NN.looked : NaN,
            eN = [`${NN.frames} frames (${NN.looked} looked, ${NN.idle} idle${"wasm"===FN.k.client?`, ${NN.yT} carried`:""})`, `dt avg ${dN(nN)} min ${dN(NN.dtMin)} max ${dN(NN.dtMax)}, ${NN.longFrames} long`, `${NN.events} mousemoves (max ${rN(NN.eventMax)} px, ${NN.bigEvents} big)`, `raw (${rN(NN.raw[0])}, ${rN(NN.raw[1])}) turned (${rN(NN.turned[0])}, ${rN(NN.turned[1])})`, `peak ${NN.peakRate.toFixed(2)} px/ms`, `put right ${NN.qm}, past limit ${NN.pastLimit}, lock skips ${NN.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          NN.dropped > 0 && eN.push(`${NN.dropped} doubled spike copies dropped`), NN.cameraSets > 0 && eN.push(`${NN.cameraSets} camera sets`), NN.cameraSetsLost > 0 && eN.push(`${NN.cameraSetsLost} camera set records lost`), NN.lost > 0 && eN.push(`${NN.lost} records lost`), NN.suppressed > 0 && eN.push(`${NN.suppressed} outlier lines not shown`), (0, ON.l)("look", `1s: ${eN.join("; ")}`);
          const tN = [];
          NN.events > 0 && tN.push(`moves by pointer: ${Array.from(NN.pointers,(NN=>{let[nN,eN]=NN;return`${nN} ${eN}`})).join(", ")}`), "wasm" === FN.k.client && tN.push(`menu ${NN.menuFrames}, frozen ${NN.frozenFrames}, lockless ${NN.locklessFrames} frames`, `moves dropped: unpointed ${NN.unpointedDrops}, menu ${NN.menuDrops}, frozen ${NN.frozenDrops}`), tN.length > 0 && (!this.remote || NN.inputWorthLogging()) && (0, ON.l)("look", `1s input: ${tN.join("; ")}`)
        }
      }
      start(NN, nN) {
        if (FN.k.start(NN, null !== document.pointerLockElement), this.takes = nN, this.topicOn) {
          const {
            screen: nN
          } = window;
          (0, ON.l)("look", `start: ${NN} client, dpr ${window.devicePixelRatio}, screen ${nN.width}x${nN.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const NN of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(NN, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, ON.k)("look", (() => FN.k.dumpText()))
        }
      }
      outlier(NN) {
        const nN = this.tally;
        nN.outliers >= 20 ? nN.suppressed++ : (nN.outliers++, (0, ON.l)("look", NN))
      }
      eventOutlier(NN) {
        const nN = this.tally;
        nN.eventLines >= 10 ? nN.suppressed++ : (nN.eventLines++, (0, ON.l)("look", NN))
      }
      takeRecords() {
        if (null === this.takes) return;
        const NN = this.takes.look();
        if (NN.length >= fN) {
          this.counted(FN.d.stepsLost, NN[0]), this.counted(FN.d.droppedCopies, NN[1]);
          for (let nN = fN; nN + FN.f <= NN.length; nN += FN.f) this.record(NN, nN)
        }
        const nN = this.takes.cameraSets();
        if (nN.length >= tN.d) {
          this.counted(FN.d.cameraSetsLost, nN[0]);
          for (let NN = tN.d; NN + tN.e <= nN.length; NN += tN.e) FN.k.cameraSet(nN, NN), this.topicOn && (this.tally.cameraSets++, this.outlier(HN(nN, NN)))
        }
      }
      droppedCopy() {
        this.counted(FN.d.droppedCopies, 1)
      }
      counted(NN, nN) {
        if (0 === nN) return;
        if (FN.k.change(NN, nN), !this.topicOn) return;
        const eN = this.tally;
        NN === FN.d.droppedCopies ? eN.dropped += nN : NN === FN.d.stepsLost ? eN.lost += nN : eN.cameraSetsLost += nN
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jN = null;

    function TN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jN ??= new BN, jN.start(NN, nN), jN.record
    }

    function hN() {
      var NN;
      null === (NN = jN) || void 0 === NN || NN.endTake()
    }

    function RN() {
      var NN;
      null === (NN = jN) || void 0 === NN || NN.droppedCopy()
    }
    async function XN(NN) {
      var nN;
      null === (nN = jN) || void 0 === nN || nN.takeRecords();
      const {
        clientHintsRead: tN,
        debugDeviceLines: ON
      } = await eN.e(38).then((() => eN(37156)));
      await tN, FN.k.save({
        ...NN,
        device: ON()
      })
    }
  },
  43387: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN
    });
    var tN = eN(27),
      ON = eN(1531),
      VN = eN(3207);
    const uN = "Reconnecting";
    class KN {
      constructor(NN) {
        this.hooks = NN, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = NN => {
          NN.persisted || this.leave()
        }, this.controller = new VN.h((nN => NN.reconnect(nN)), {
          isSessionLive: () => !this.ended && NN.isLive(),
          onPhaseChanged: NN => {
            this.onPhaseChanged(NN)
          },
          onReconnected: nN => {
            NN.onReconnected(nN)
          },
          onGaveUp: nN => {
            !this.ended && NN.isLive() && NN.onGaveUp(this.sessionBased, nN)
          }
        })
      }
      onInitialInfo(NN, nN) {
        this.graceMs = NN, this.sessionBased = nN
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(NN) {
        this.ended || this.controller.onConnectionLost(NN, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const NN = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          nN = this.controller.heldToken;
        this.end(), NN && "" !== nN && this.hooks.releaseSeat(nN)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(NN) {
        const nN = (0, VN.F)(NN);
        nN !== this.stopped && (this.stopped = nN, this.hooks.freeze(nN));
        const eN = "frozen" === NN || "resuming" === NN && this.frozen;
        eN && !this.frozen ? (0, ON.z)(uN, {
          overridesPause: !0
        }) : !eN && this.frozen && (0, ON.y)(uN), this.frozen = eN, this.setListening("connected" !== NN), tN.k.dr(VN.D, eN ? "frozen" : NN)
      }
      setListening(NN) {
        NN !== this.listening && (this.listening = NN, NN ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  43390: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41883);
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = NN, this.now = nN, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var NN;
          const nN = this.now(),
            eN = nN - this.lastCheckAt <= 2e3;
          this.lastCheckAt = nN;
          const ON = "visible" === document.visibilityState;
          !ON || eN && this.wasVisible || (this.resumedAt = nN), this.wasVisible = ON, ON && null !== (NN = tN.c.serverSilenceExcused) && void 0 !== NN && NN.call(tN.c) ? this.lastHeardAt = nN : ON && nN - this.lastHeardAt > 12e3 && nN - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = nN(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  43405: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      d: () => LN
    });
    var tN = eN(2130),
      ON = eN(888),
      VN = eN(2103),
      uN = eN(2263),
      KN = eN(1448),
      HN = eN(817),
      FN = eN(1375);
    async function fN(NN, nN) {
      const {
        "3PSIDMCPP": eN
      } = await (0, FN.postJsonWithMetricsCookiesAndJsonResponse)(`${KN.clientSideServerUrls.indexUrl}/index/app-attestation`, nN, {
        retries: 0
      }, NN.getMetricsCookies());
      NN.setAppAttestedAuthJwt(eN)
    }
    async function rN(NN) {
      if ("mobileAndroid" === HN.siteUsed && await async function(NN) {
          try {
            return await fN(NN, {
              trafficCode: await NN.getTrafficCode()
            }), !0
          } catch (nN) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", nN), !1
          }
        }(NN)) return !0;
      try {
        const {
          token: nN
        } = await (0, uN.b)();
        return await fN(NN, {
          appCheckToken: nN
        }), !0
      } catch (nN) {
        return nN instanceof tN.c && "failed" === nN.code ? (console.warn("The app couldn't get an App Check token:", nN), NN.markAppAttestationTried()) : console.error("Failed to attest the app:", nN), !1
      }
    }
    async function dN(NN, nN) {
      return function(NN) {
        return "object" === typeof NN && null !== NN && NN.code === ON.b.VpnIp.code
      }(nN) && function(NN) {
        return VN.appBridge.supports("appCheck") && NN.isLoggedIn() && !NN.hasTriedAppAttestation()
      }(NN) && await rN(NN)
    }
    async function LN(NN, nN) {
      try {
        return await nN()
      } catch (eN) {
        if (!await dN(NN, eN)) throw eN
      }
      return nN()
    }
  },
  43396: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN,
      h: () => fN
    });
    var tN = eN(888),
      ON = eN(2284),
      VN = eN(1459),
      uN = eN(11792);
    const KN = [250, 500, 1e3, 2e3, 1250],
      HN = 406;

    function FN(NN) {
      if ("object" !== typeof NN || null === NN) return !1;
      const {
        code: nN,
        message: eN
      } = NN, ON = tN.b.duplicateLobbyNameError;
      return (nN === ON.code || nN === HN) && (eN === ON.text || eN === ON.text + tN.f)
    }
    async function fN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ON.b;
      for (let ON = 0;; ON++) {
        let uN;
        (0, VN.u)(nN);
        try {
          return await NN()
        } catch (tN) {
          if (uN = KN[ON], void 0 === uN || !FN(tN)) throw tN
        }
        await eN(uN, nN)
      }
    }
    const rN = new Set([tN.b.duplicateLobbyNameError.code, tN.b.lobbyCantBeCreated.code, tN.b.roomDisposedEarlyError.code, tN.b.roomDisposedLateError.code, tN.b.serverRoomLimitReached.code]);

    function dN(NN) {
      if (FN(NN)) return !0;
      const nN = (0, uN.j)(NN);
      return "number" === typeof nN && rN.has(nN)
    }
  },
  11784: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      h: () => HN
    });
    var tN = eN(448);

    function ON(NN) {
      if (!NN.startsWith("{")) return NN;
      let nN;
      try {
        nN = JSON.parse(NN)
      } catch {
        return NN
      }
      return function(NN) {
        if (null === (0, tN.wf)(NN)) return !1;
        const {
          params: nN
        } = NN;
        return void 0 === nN || "object" === typeof nN && null !== nN && Object.values(nN).every((NN => "string" === typeof NN))
      }(nN) ? nN : NN
    }
    var VN = eN(1441),
      uN = eN(1485);

    function KN(NN) {
      return (0, VN.x)(uN.f.get().getCurrentLanguageCode(), NN.translationKey, NN.params)
    }

    function HN(NN) {
      const nN = ON(NN);
      return "string" === typeof nN ? nN : KN(nN)
    }

    function FN(NN) {
      const nN = ON(NN);
      return "string" === typeof nN ? nN : KN({
        translationKey: "moderation:kicked",
        params: {
          reason: KN(nN)
        }
      })
    }
  },
  40539: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      i: () => fN,
      j: () => LN,
      l: () => rN
    });
    var tN = eN(448),
      ON = eN(1071),
      VN = eN(1085),
      uN = eN(40);
    const KN = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      HN = "playSessionGameNameWithVariation",
      FN = "wasMatchmakePlayer";

    function fN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      (0, VN.k)(NN, KN)
    }

    function rN() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).setItem(FN, !0)
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      return (0, VN.e)(NN, KN)
    }

    function LN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN.i;
      const eN = (0, VN.e)(nN, KN),
        fN = function(NN) {
          const nN = NN.getItem(HN);
          return "string" !== typeof nN ? null : nN
        }(nN),
        rN = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).getItem(FN)
        }(nN);
      let dN;
      return dN = null !== eN && null !== fN && (0, VN.h)(nN, KN) && function(NN, nN, eN) {
          const ON = (0, tN.sc)(NN),
            VN = (0, tN.sc)(nN),
            uN = (0, tN.mc)(NN),
            KN = (0, tN.mc)(nN);
          return !(ON !== VN || !eN) || ON === VN && uN === KN
        }(fN, NN, rN) ? eN : (0, ON.g)(), (0, VN.n)(nN, KN, dN), nN.setItem(HN, NN),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).removeItem(FN)
        }(nN), dN
    }
  },
  40531: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => iN,
      g: () => wN
    });
    var tN = eN(757),
      ON = eN(145),
      VN = eN(1024),
      uN = eN(748),
      KN = eN(3708),
      HN = eN(448),
      FN = eN(762),
      fN = eN(1060),
      rN = eN(1100),
      dN = eN(6476),
      LN = eN(125),
      BN = eN(817),
      jN = eN(2152),
      TN = eN(787),
      hN = eN(40539),
      RN = eN(40),
      XN = eN(1079),
      YN = eN(1029),
      gN = eN(39967),
      JN = eN(1650);

    function iN() {
      var NN, nN;
      return [...null !== (NN = navigator.languages) && void 0 !== NN ? NN : [null !== (nN = navigator.language) && void 0 !== nN ? nN : "none"], "EN-gb"]
    }

    function wN(NN, nN, eN, wN, ZN) {
      const bN = (0, tN.k)(nN) ? (0, tN.o)(nN) : null,
        GN = NN.isLoggedIn() && void 0 !== (0, ON.c)(VN.l, BN.siteUsed) ? (0, YN.g)() : null,
        {
          review: sN
        } = (0, JN.b)(),
        cN = {
          cookies: (0, jN.getAllCookiesForGameNameWithVariation)(nN),
          isMobile: (0, LN.isMobile)(),
          isUsingCustomGameTexturePack: null !== bN && ZN(bN),
          generalCookies: {
            joinDiscord: !!RN.h.getItem("DiscordPressed"),
            newGo: dN.d,
            ...NN.getMetricsCookies(),
            trafficCode: wN,
            compliance: LN.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, LN.getBrowserName)(),
            version: (0, LN.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, LN.getPlatformType)(),
            deviceType: (0, TN.b)()
          },
          isLoggedIn: NN.isLoggedIn(),
          lobbyName: eN,
          languages: iN(),
          version: uN.b,
          siteUsed: BN.siteUsed,
          subsiteUsed: BN.subsiteUsed,
          playSessionId: (0, hN.j)(nN),
          visitSessionId: (0, XN.getVisitSessionId)(),
          clientReason: fN.q.reason,
          budgetBasis: (0, gN.h)(),
          utcOffsetMinutes: (0, KN.l)(),
          ...null !== rN.k && {
            diagClaim: rN.k.claimId
          },
          ...null !== GN && {
            webGpuLoss: GN
          },
          ...null !== sN && {
            review: sN
          }
        };
      return null !== bN && (0, HN.md)(bN) ? (cN.lobbyName = (0, tN.h)(bN, (0, tN.n)(nN), eN), {
        roomName: `classic_${FN.d}`,
        joinOptions: cN
      }) : {
        roomName: nN,
        joinOptions: cN
      }
    }
  },
  43417: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => LN,
      f: () => dN
    });
    const tN = "ue:",
      ON = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      VN = "[A-Za-z0-9]{1,24}",
      uN = 15,
      KN = new RegExp(`^${VN}$`);
    new RegExp(`^${tN}(${[...ON,"other"].join("|")}):(?:n|k(${VN})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function HN(NN, nN, eN, VN, HN) {
      const FN = "string" === typeof NN && ON.includes(NN) ? NN : "other";
      let fN = "n";
      return "string" === typeof nN ? fN = KN.test(nN) ? `k${nN}` : "n" : "number" === typeof eN && Number.isInteger(eN) && eN >= 0 && eN <= uN && (fN = `b${eN}`), `${tN}${FN}:${fN}:${VN?1:0}${HN?1:0}`
    }
    var FN = eN(2082),
      fN = eN(2161);
    let rN = null;

    function dN(NN) {
      const nN = NN instanceof Element && NN !== document.body && NN !== document.documentElement && !(0, FN.p)(NN) && !NN.closest("#root");
      return {
        editable: (0, fN.d)(NN),
        outsideView: nN
      }
    }

    function LN(NN) {
      return rN ??= function(NN) {
        try {
          const {
            editable: nN,
            outsideView: eN
          } = dN(NN.target), tN = NN;
          return HN(NN.type, tN.code, tN.button, nN, eN)
        } catch {
          return HN(null, null, null, !1, !1)
        }
      }(NN), rN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);