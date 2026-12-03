export const id = 188;
export const ids = [188];
export const modules = {
  42438: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => pU
    });
    var tU = FU(25);
    let aU = !1;

    function gU() {
      return aU
    }

    function pU(UU) {
      aU !== UU && (aU = UU, tU.h.ao("replayViewer|videoExportChanged"))
    }
  },
  39620: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      d: () => nU,
      e: () => dU,
      g: () => NU,
      k: () => CU
    });
    var tU = FU(726),
      aU = FU(2170),
      gU = FU(6434);
    class pU {
      constructor(UU, uU) {
        this.width = UU, this.capacity = uU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * uU)
      }
      push(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = this.data,
          tU = this.next * this.width;
        for (let aU = 0; aU < this.width; aU++) FU[tU + aU] = UU[uU + aU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FU = [],
          tU = (this.next - this.size + this.capacity) % this.capacity;
        for (let aU = 0; aU < this.size; aU++) {
          const gU = (tU + aU) % this.capacity * this.width;
          this.data[gU + UU] >= uU && FU.push(Array.from(this.data.subarray(gU, gU + this.width)))
        }
        return FU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const nU = 16,
      NU = {
        idle: 0,
        oo: 1,
        Iw: 2,
        Xw: 3,
        fe: 4
      },
      dU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      AU = {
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
      oU = 12e3,
      WU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      KU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      xU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      LU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eU = ["nowMs", "change", "count"];

    function bU(UU) {
      return "js" === UU ? AU.jsClient : AU.wasmClient
    }
    class qU {
      constructor() {
        this.steps = new pU(nU, oU), this.events = new pU(KU.length, oU), this.frames = new pU(xU.length, oU), this.cameraSets = new pU(gU.h, 256), this.changes = new pU(eU.length, 256)
      }
    }
    const CU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(KU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, uU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : uU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(AU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
      }
      step(UU, uU) {
        var FU;
        UU[uU + 6] !== NU.fe && (null === (FU = this.rings) || void 0 === FU || FU.steps.push(UU, uU))
      }
      cameraSet(UU, uU) {
        var FU;
        null === (FU = this.rings) || void 0 === FU || FU.cameraSets.push(UU, uU)
      }
      mouseMove(UU, uU) {
        const FU = this.rings;
        if (null === FU) return;
        const tU = this.sample;
        tU[0] = UU.timeStamp, tU[1] = performance.now(), tU[2] = UU.movementX, tU[3] = UU.movementY, tU[4] = uU ? 1 : 0, FU.events.push(tU)
      }
      frame(UU, uU, FU, tU) {
        const aU = this.rings;
        if (null === aU || tU === dU.none) return;
        const gU = this.sample;
        gU[0] = performance.now(), gU[1] = UU, gU[2] = uU, gU[3] = FU, gU[4] = tU, aU.frames.push(gU)
      }
      change(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, uU)
      }
      changeAt(UU, uU, FU) {
        const tU = this.rings;
        if (null === tU) return;
        const aU = this.sample;
        aU[0] = UU, aU[1] = uU, aU[2] = FU, tU.changes.push(aU)
      }
      dumpText() {
        var UU, uU;
        const FU = this.rings;
        return [`look records (${this.startedClient}): ${WU.join(",")}`, ...null !== (UU = null === FU || void 0 === FU ? void 0 : FU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${KU.join(",")}`, ...null !== (uU = null === FU || void 0 === FU ? void 0 : FU.events.lines()) && void 0 !== uU ? uU : []].join("\n")
      }
      toJson(UU, uU) {
        var FU;
        const aU = UU - 6e4,
          gU = this.rings,
          pU = function(UU, uU) {
            var FU;
            let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const gU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.rows(tU, aU)) && void 0 !== FU ? FU : [];
            return {
              columns: uU,
              fromMs: 0 === gU.length ? null : gU[0][tU],
              rows: gU
            }
          };
        return {
          version: tU.c,
          client: null !== (FU = this.startedClient) && void 0 !== FU ? FU : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: UU,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ib: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...uU,
          outcomes: NU,
          frameKinds: dU,
          changes: AU,
          lookSteps: pU(null === gU || void 0 === gU ? void 0 : gU.steps, WU),
          mouseMoves: pU(null === gU || void 0 === gU ? void 0 : gU.events, KU, 1),
          frames: pU(null === gU || void 0 === gU ? void 0 : gU.frames, xU),
          cameraSets: pU(null === gU || void 0 === gU ? void 0 : gU.cameraSets, LU),
          pageChanges: pU(null === gU || void 0 === gU ? void 0 : gU.changes, eU)
        }
      }
      save(UU) {
        const uU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, aU.e)(new Blob([uU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39618: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      LOOK_DEBUG_HEADER: () => AU,
      endLookDebugTake: () => bU,
      noteLookDroppedCopy: () => qU,
      saveLookCapture: () => CU,
      startLookDebug: () => eU
    });
    var tU = FU(6434),
      aU = FU(4437),
      gU = FU(2358);
    const pU = new Map(Object.entries(tU.p).map((UU => {
      let [uU, FU] = UU;
      return [FU, uU]
    })));

    function nU(UU) {
      return (0, gU.E)(UU).toFixed(1)
    }

    function NU(UU, uU) {
      return `camera set by ${pU.get(UU[uU+1])}: heading ${`${nU(UU[uU+2])} -> ${nU(UU[uU+4])}`} deg, pitch ${`${nU(UU[uU+3])} -> ${nU(UU[uU+5])}`} deg, at ${UU[uU].toFixed(1)} ms`
    }
    var dU = FU(39620);
    const AU = 2;

    function oU(UU) {
      return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
    }

    function WU(UU) {
      return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
    }
    class KU {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Iw = 0, this.pastLimit = 0, this.lockSkips = 0, this.fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Iw > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Iw > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class xU {
      constructor() {
        var UU = this;
        this.topicOn = (0, aU.q)("look"), this.remote = (0, aU.s)(), this.tally = new KU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (dU.k.step(uU, FU), !UU.topicOn) return;
          const tU = uU[FU],
            aU = uU[FU + 1],
            gU = uU[FU + 2],
            pU = uU[FU + 3],
            nU = uU[FU + 4],
            NU = uU[FU + 5],
            AU = uU[FU + 6],
            KU = uU[FU + 7],
            xU = uU[FU + 8],
            LU = uU[FU + 9],
            eU = UU.tally;
          switch (eU.frames++, eU.menuFrames += uU[FU + 10], eU.frozenFrames += uU[FU + 11], eU.locklessFrames += uU[FU + 12], eU.unpointedDrops += uU[FU + 13], eU.menuDrops += uU[FU + 14], eU.frozenDrops += uU[FU + 15], AU) {
            case dU.g.idle:
              return void eU.idle++;
            case dU.g.fe:
              return void eU.fe++;
            case dU.g.Xw:
              return eU.lockSkips++, void(0 === gU && 0 === pU || UU.outlier(`lock skip dropped raw (${oU(gU)}, ${oU(pU)}) at ${WU(tU)} ms`))
          }
          eU.looked++, Number.isFinite(aU) && (eU.dtMin = Math.min(eU.dtMin, aU), eU.dtMax = Math.max(eU.dtMax, aU), eU.dtSum += aU, aU > 0 && (eU.peakRate = Math.max(eU.peakRate, Math.hypot(nU, NU) / aU))), eU.raw[0] += gU, eU.raw[1] += pU, 0 === gU && 0 === pU || eU.rawFrames++, eU.turned[0] += nU, eU.turned[1] += NU;
          const bU = Math.abs(gU) > LU || Math.abs(pU) > LU,
            qU = `raw (${oU(gU)}, ${oU(pU)}) over ${WU(aU)} ms, limit ${oU(LU)}, filter v (${KU.toFixed(3)}, ${xU.toFixed(3)}) px/ms, at ${WU(tU)} ms`;
          AU === dU.g.Iw ? (eU.Iw++, UU.outlier(`spike put right: ${qU} -> turned (${oU(nU)}, ${oU(NU)})`)) : bU ? (eU.pastLimit++, UU.outlier(`kept past limit: ${qU}`)) : aU > 50 && (eU.longFrames++, UU.remote || UU.outlier(`long frame: ${qU}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = UU => {
          this.pointerType = UU.pointerType, this.pointerMoved = "pointermove" === UU.type
        }, this.onMouseMove = UU => {
          var uU;
          const FU = null !== document.pointerLockElement;
          if (dU.k.mouseMove(UU, FU), !this.topicOn) return;
          const tU = this.tally,
            {
              movementX: aU,
              movementY: gU
            } = UU;
          tU.events++, tU.pointers.set(this.pointerType, (null !== (uU = tU.pointers.get(this.pointerType)) && void 0 !== uU ? uU : 0) + 1);
          const pU = Math.max(Math.abs(aU), Math.abs(gU));
          tU.eventMax = Math.max(tU.eventMax, pU), pU > 0 && ("touch" !== this.pointerType || this.pointerMoved) && tU.pointerMoves++, pU >= 200 && (tU.bigEvents++, this.eventOutlier(`big mousemove (${aU}, ${gU}) at ${WU(UU.timeStamp)} ms, lock ${FU?"ld":"free"}`))
        }, this.onLockChange = () => {
          const UU = document.pointerLockElement;
          UU ? dU.k.lockGained() : dU.k.change(dU.c.lockLost), this.topicOn && (0, aU.l)("look", `pointer lock ${UU?`gained (${UU.tagName.toLowerCase()})`:"lost"} at ${WU(performance.now())} ms`)
        }, this.onLockError = () => {
          dU.k.change(dU.c.lockError), this.topicOn && (0, aU.l)("look", `pointer lock request failed at ${WU(performance.now())} ms`)
        }, this.onVisibility = () => {
          dU.k.change("hidden" === document.visibilityState ? dU.c.hidden : dU.c.visible), this.topicOn && (0, aU.l)("look", `page ${document.visibilityState} at ${WU(performance.now())} ms`)
        }, this.onFocus = () => {
          dU.k.change(dU.c.focus)
        }, this.onBlur = () => {
          dU.k.change(dU.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const UU = this.tally;
          if (this.tally = new KU, !UU.moved()) return;
          if (this.remote && !UU.hasEvent()) {
            const uU = performance.now();
            if (!UU.unlooked() || uU - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = uU
          }
          const uU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
            FU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===dU.k.client?`, ${UU.fe} carried`:""})`, `dt avg ${WU(uU)} min ${WU(UU.dtMin)} max ${WU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${oU(UU.eventMax)} px, ${UU.bigEvents} big)`, `raw (${oU(UU.raw[0])}, ${oU(UU.raw[1])}) turned (${oU(UU.turned[0])}, ${oU(UU.turned[1])})`, `peak ${UU.peakRate.toFixed(2)} px/ms`, `put right ${UU.Iw}, past limit ${UU.pastLimit}, lock skips ${UU.lockSkips}`, "lock " + (document.pointerLockElement ? "ld" : "free")];
          UU.dropped > 0 && FU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && FU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && FU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && FU.push(`${UU.lost} records lost`), UU.suppressed > 0 && FU.push(`${UU.suppressed} outlier lines not shown`), (0, aU.l)("look", `1s: ${FU.join("; ")}`);
          const tU = [];
          UU.events > 0 && tU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[uU,FU]=UU;return`${uU} ${FU}`})).join(", ")}`), "wasm" === dU.k.client && tU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unpointed ${UU.unpointedDrops}, menu ${UU.menuDrops}, frozen ${UU.frozenDrops}`), tU.length > 0 && (!this.remote || UU.inputWorthLogging()) && (0, aU.l)("look", `1s input: ${tU.join("; ")}`)
        }
      }
      start(UU, uU) {
        if (dU.k.start(UU, null !== document.pointerLockElement), this.takes = uU, this.topicOn) {
          const {
            screen: uU
          } = window;
          (0, aU.l)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${uU.width}x${uU.height}, pointer lock ${document.pointerLockElement?"ld":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, aU.k)("look", (() => dU.k.dumpText()))
        }
      }
      outlier(UU) {
        const uU = this.tally;
        uU.outliers >= 20 ? uU.suppressed++ : (uU.outliers++, (0, aU.l)("look", UU))
      }
      eventOutlier(UU) {
        const uU = this.tally;
        uU.eventLines >= 10 ? uU.suppressed++ : (uU.eventLines++, (0, aU.l)("look", UU))
      }
      takeRecords() {
        if (null === this.takes) return;
        const UU = this.takes.look();
        if (UU.length >= AU) {
          this.counted(dU.c.stepsLost, UU[0]), this.counted(dU.c.droppedCopies, UU[1]);
          for (let uU = AU; uU + dU.d <= UU.length; uU += dU.d) this.record(UU, uU)
        }
        const uU = this.takes.cameraSets();
        if (uU.length >= tU.e) {
          this.counted(dU.c.cameraSetsLost, uU[0]);
          for (let UU = tU.e; UU + tU.h <= uU.length; UU += tU.h) dU.k.cameraSet(uU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(NU(uU, UU)))
        }
      }
      droppedCopy() {
        this.counted(dU.c.droppedCopies, 1)
      }
      counted(UU, uU) {
        if (0 === uU) return;
        if (dU.k.change(UU, uU), !this.topicOn) return;
        const FU = this.tally;
        UU === dU.c.droppedCopies ? FU.dropped += uU : UU === dU.c.stepsLost ? FU.lost += uU : FU.cameraSetsLost += uU
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let LU = null;

    function eU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return LU ??= new xU, LU.start(UU, uU), LU.record
    }

    function bU() {
      var UU;
      null === (UU = LU) || void 0 === UU || UU.endTake()
    }

    function qU() {
      var UU;
      null === (UU = LU) || void 0 === UU || UU.droppedCopy()
    }
    async function CU(UU) {
      var uU;
      null === (uU = LU) || void 0 === uU || uU.takeRecords();
      const {
        clientHintsRead: tU,
        debugDeviceLines: aU
      } = await FU.e(38).then((() => FU(36495)));
      await tU, dU.k.save({
        ...UU,
        device: aU()
      })
    }
  },
  42409: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(25),
      aU = FU(1565),
      gU = FU(2922);
    const pU = "Reconnecting";
    class nU {
      constructor(UU) {
        this.hooks = UU, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = UU => {
          UU.persisted || this.leave()
        }, this.controller = new gU.k((uU => UU.reconnect(uU)), {
          isSessionLive: () => !this.ended && UU.isLive(),
          onPhaseChanged: UU => {
            this.onPhaseChanged(UU)
          },
          onReconnected: uU => {
            UU.onReconnected(uU)
          },
          onGaveUp: uU => {
            !this.ended && UU.isLive() && UU.onGaveUp(this.sessionBased, uU)
          }
        })
      }
      onInitialInfo(UU, uU) {
        this.graceMs = UU, this.sessionBased = uU
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(UU) {
        this.ended || this.controller.onConnectionLost(UU, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const UU = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          uU = this.controller.heldToken;
        this.end(), UU && "" !== uU && this.hooks.releaseSeat(uU)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(UU) {
        const uU = (0, gU.v)(UU);
        uU !== this.stopped && (this.stopped = uU, this.hooks.freeze(uU));
        const FU = "frozen" === UU || "resuming" === UU && this.frozen;
        FU && !this.frozen ? (0, aU.y)(pU, {
          overridesPause: !0
        }) : !FU && this.frozen && (0, aU.w)(pU), this.frozen = FU, this.setListening("connected" !== UU), tU.h.ao(gU.t, FU ? "frozen" : UU)
      }
      setListening(UU) {
        UU !== this.listening && (this.listening = UU, UU ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42413: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(41010);
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = UU, this.now = uU, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var UU;
          const uU = this.now(),
            FU = uU - this.lastCheckAt <= 2e3;
          this.lastCheckAt = uU;
          const aU = "visible" === document.visibilityState;
          !aU || FU && this.wasVisible || (this.resumedAt = uU), this.wasVisible = aU, aU && null !== (UU = tU.c.serverSilenceExcused) && void 0 !== UU && UU.call(tU.c) ? this.lastHeardAt = uU : aU && uU - this.lastHeardAt > 12e3 && uU - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = uU(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42417: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      f: () => KU
    });
    var tU = FU(2123),
      aU = FU(221),
      gU = FU(2085),
      pU = FU(2242),
      nU = FU(1437),
      NU = FU(147),
      dU = FU(1345);
    async function AU(UU, uU) {
      const {
        "3PSIDMCPP": FU
      } = await (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${nU.clientSideServerUrls.indexUrl}/index/app-attestation`, uU, {
        retries: 0
      }, UU.getMetricsCookies());
      UU.setAppAttestedAuthJwt(FU)
    }
    async function oU(UU) {
      if ("mobileAndroid" === NU.siteUsed && await async function(UU) {
          try {
            return await AU(UU, {
              trafficCode: await UU.getTrafficCode()
            }), !0
          } catch (uU) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", uU), !1
          }
        }(UU)) return !0;
      try {
        const {
          token: uU
        } = await (0, pU.c)();
        return await AU(UU, {
          appCheckToken: uU
        }), !0
      } catch (uU) {
        return uU instanceof tU.e && "failed" === uU.code ? (console.warn("The app couldn't get an App Check token:", uU), UU.markAppAttestationTried()) : console.error("Failed to attest the app:", uU), !1
      }
    }
    async function WU(UU, uU) {
      return function(UU) {
        return "object" === typeof UU && null !== UU && UU.code === aU.d.VpnIp.code
      }(uU) && function(UU) {
        return gU.appBridge.supports("appCheck") && UU.isLoggedIn() && !UU.hasTriedAppAttestation()
      }(UU) && await oU(UU)
    }
    async function KU(UU, uU) {
      try {
        return await uU()
      } catch (FU) {
        if (!await WU(UU, FU)) throw FU
      }
      return uU()
    }
  },
  42415: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      e: () => AU
    });
    var tU = FU(221),
      aU = FU(2273),
      gU = FU(1448),
      pU = FU(10951);
    const nU = [250, 500, 1e3, 2e3, 1250],
      NU = 406;

    function dU(UU) {
      if ("object" !== typeof UU || null === UU) return !1;
      const {
        code: uU,
        message: FU
      } = UU, aU = tU.d.duplicateLobbyNameError;
      return (uU === aU.code || uU === NU) && (FU === aU.text || FU === aU.text + tU.j)
    }
    async function AU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.e;
      for (let aU = 0;; aU++) {
        let pU;
        (0, gU.r)(uU);
        try {
          return await UU()
        } catch (tU) {
          if (pU = nU[aU], void 0 === pU || !dU(tU)) throw tU
        }
        await FU(pU, uU)
      }
    }
    const oU = new Set([tU.d.duplicateLobbyNameError.code, tU.d.lobbyCantBeCreated.code, tU.d.roomDisposedEarlyError.code, tU.d.roomDisposedLateError.code, tU.d.serverRoomLimitReached.code]);

    function WU(UU) {
      if (dU(UU)) return !0;
      const uU = (0, pU.g)(UU);
      return "number" === typeof uU && oU.has(uU)
    }
  },
  10942: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      i: () => NU
    });
    var tU = FU(384);

    function aU(UU) {
      if (!UU.startsWith("{")) return UU;
      let uU;
      try {
        uU = JSON.parse(UU)
      } catch {
        return UU
      }
      return function(UU) {
        if (null === (0, tU.Le)(UU)) return !1;
        const {
          params: uU
        } = UU;
        return void 0 === uU || "object" === typeof uU && null !== uU && Object.values(uU).every((UU => "string" === typeof UU))
      }(uU) ? uU : UU
    }
    var gU = FU(1424),
      pU = FU(1498);

    function nU(UU) {
      return (0, gU.x)(pU.h.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
    }

    function NU(UU) {
      const uU = aU(UU);
      return "string" === typeof uU ? uU : nU(uU)
    }

    function dU(UU) {
      const uU = aU(UU);
      return "string" === typeof uU ? uU : nU({
        translationKey: "moderation:kicked",
        params: {
          reason: nU(uU)
        }
      })
    }
  },
  39794: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      g: () => AU,
      k: () => KU,
      o: () => oU
    });
    var tU = FU(384),
      aU = FU(761),
      gU = FU(768),
      pU = FU(34);
    const nU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      NU = "playSessionGameNameWithVariation",
      dU = "wasMatchmakePlayer";

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      (0, gU.g)(UU, nU)
    }

    function oU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
    }

    function WU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      return (0, gU.d)(UU, nU)
    }

    function KU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
      const FU = (0, gU.d)(uU, nU),
        AU = function(UU) {
          const uU = UU.getItem(NU);
          return "string" !== typeof uU ? null : uU
        }(uU),
        oU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
        }(uU);
      let WU;
      return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
          const aU = (0, tU.Yb)(UU),
            gU = (0, tU.Yb)(uU),
            pU = (0, tU.Ub)(UU),
            nU = (0, tU.Ub)(uU);
          return !(aU !== gU || !FU) || aU === gU && pU === nU
        }(AU, UU, oU) ? FU : (0, aU.h)(), (0, gU.k)(uU, nU, WU), uU.setItem(NU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).removeItem(dU)
        }(uU), WU
    }
  },
  39786: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => sU,
      c: () => GU
    });
    var tU = FU(1299),
      aU = FU(229),
      gU = FU(380),
      pU = FU(726),
      nU = FU(3409),
      NU = FU(384),
      dU = FU(1307),
      AU = FU(755),
      oU = FU(781),
      WU = FU(6039),
      KU = FU(101),
      xU = FU(147),
      LU = FU(2155),
      eU = FU(121),
      bU = FU(39794),
      qU = FU(34),
      CU = FU(763),
      vU = FU(735),
      iU = FU(39287);

    function sU() {
      var UU, uU;
      return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (uU = navigator.language) && void 0 !== uU ? uU : "none"], "en-gb"]
    }

    function GU(UU, uU, FU, GU, PU) {
      const hU = (0, tU.g)(uU) ? (0, tU.o)(uU) : null,
        EU = UU.isLoggedIn() && void 0 !== (0, aU.b)(gU.o, xU.siteUsed) ? (0, vU.e)() : null,
        yU = {
          cookies: (0, LU.getAllCookiesForGameNameWithVariation)(uU),
          isMobile: (0, KU.isMobile)(),
          isUsingCustomGameTexturePack: null !== hU && PU(hU),
          generalCookies: {
            joinDiscord: !!qU.g.getItem("DiscordPressed"),
            newGo: WU.b,
            ...UU.getMetricsCookies(),
            trafficCode: GU,
            compliance: KU.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, KU.getBrowserName)(),
            version: (0, KU.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, KU.getPlatformType)(),
            deviceType: (0, eU.d)()
          },
          isLoggedIn: UU.isLoggedIn(),
          lobbyName: FU,
          languages: sU(),
          version: pU.c,
          siteUsed: xU.siteUsed,
          subsiteUsed: xU.subsiteUsed,
          playSessionId: (0, bU.k)(uU),
          visitSessionId: (0, CU.getVisitSessionId)(),
          clientReason: AU.x.reason,
          budgetBasis: (0, iU.f)(),
          utcOffsetMinutes: (0, nU.k)(),
          ...null !== oU.s && {
            diagClaim: oU.s.claimId
          },
          ...null !== EU && {
            webGpuLoss: EU
          }
        };
      return null !== hU && (0, NU.Nc)(hU) ? (yU.lobbyName = (0, tU.f)(hU, (0, tU.k)(uU), FU), {
        roomName: `classic_${dU.f}`,
        joinOptions: yU
      }) : {
        roomName: uU,
        joinOptions: yU
      }
    }
  },
  42430: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => KU,
      e: () => WU
    });
    const tU = "ue:",
      aU = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      gU = "[A-Za-z0-9]{1,24}",
      pU = 15,
      nU = new RegExp(`^${gU}$`);
    new RegExp(`^${tU}(${[...aU,"other"].join("|")}):(?:n|k(${gU})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function NU(UU, uU, FU, gU, NU) {
      const dU = "string" === typeof UU && aU.includes(UU) ? UU : "other";
      let AU = "n";
      return "string" === typeof uU ? AU = nU.test(uU) ? `k${uU}` : "n" : "number" === typeof FU && Number.isInteger(FU) && FU >= 0 && FU <= pU && (AU = `b${FU}`), `${tU}${dU}:${AU}:${gU?1:0}${NU?1:0}`
    }
    var dU = FU(2060),
      AU = FU(2163);
    let oU = null;

    function WU(UU) {
      const uU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, dU.o)(UU) && !UU.closest("#root");
      return {
        editable: (0, AU.e)(UU),
        outsideView: uU
      }
    }

    function KU(UU) {
      return oU ??= function(UU) {
        try {
          const {
            editable: uU,
            outsideView: FU
          } = WU(UU.target), tU = UU;
          return NU(UU.type, tU.code, tU.button, uU, FU)
        } catch {
          return NU(null, null, null, !1, !1)
        }
      }(UU), oU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);