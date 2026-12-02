export const id = 183;
export const ids = [183];
export const modules = {
  42032: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => IV
    });
    var tV = PV(32);
    let pV = !1;

    function fV() {
      return pV
    }

    function IV(VV) {
      pV !== VV && (pV = VV, tV.j.mZ("replayViewer|videoExportChanged"))
    }
  },
  39183: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      f: () => SV,
      g: () => jV,
      k: () => gV,
      n: () => sV
    });
    var tV = PV(676),
      pV = PV(2082),
      fV = PV(6234);
    class IV {
      constructor(VV, XV) {
        this.width = VV, this.yc = XV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * XV)
      }
      push(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = this.data,
          tV = this.next * this.width;
        for (let pV = 0; pV < this.width; pV++) PV[tV + pV] = VV[XV + pV];
        this.next = (this.next + 1) % this.yc, this.size = Math.min(this.size + 1, this.yc)
      }
      rows() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const PV = [],
          tV = (this.next - this.size + this.yc) % this.yc;
        for (let pV = 0; pV < this.size; pV++) {
          const fV = (tV + pV) % this.yc * this.width;
          this.data[fV + VV] >= XV && PV.push(Array.from(this.data.subarray(fV, fV + this.width)))
        }
        return PV
      }
      lines() {
        return this.rows().map((VV => VV.join(",")))
      }
    }
    const SV = 16,
      gV = {
        idle: 0,
        Pc: 1,
        dJ: 2,
        aJ: 3,
        Yw: 4
      },
      jV = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ZV = {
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
      cV = 12e3,
      bV = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      kV = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      LV = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      TV = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      wV = ["nowMs", "change", "count"];

    function nV(VV) {
      return "js" === VV ? ZV.jsClient : ZV.wasmClient
    }
    class eV {
      constructor() {
        this.steps = new IV(SV, cV), this.events = new IV(kV.length, cV), this.frames = new IV(LV.length, cV), this.cameraSets = new IV(fV.i, 256), this.changes = new IV(wV.length, 256)
      }
    }
    const sV = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(kV.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(VV, XV) {
        this.startedClient = VV, this.startedAtMs = performance.now(), null !== this.rings ? this.change(nV(VV)) : XV && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ZV.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eV, null !== this.startedClient && this.changeAt(this.startedAtMs, nV(this.startedClient), 1))
      }
      step(VV, XV) {
        var PV;
        VV[XV + 6] !== gV.Yw && (null === (PV = this.rings) || void 0 === PV || PV.steps.push(VV, XV))
      }
      cameraSet(VV, XV) {
        var PV;
        null === (PV = this.rings) || void 0 === PV || PV.cameraSets.push(VV, XV)
      }
      mouseMove(VV, XV) {
        const PV = this.rings;
        if (null === PV) return;
        const tV = this.sample;
        tV[0] = VV.timeStamp, tV[1] = performance.now(), tV[2] = VV.movementX, tV[3] = VV.movementY, tV[4] = XV ? 1 : 0, PV.events.push(tV)
      }
      frame(VV, XV, PV, tV) {
        const pV = this.rings;
        if (null === pV || tV === jV.none) return;
        const fV = this.sample;
        fV[0] = performance.now(), fV[1] = VV, fV[2] = XV, fV[3] = PV, fV[4] = tV, pV.frames.push(fV)
      }
      change(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), VV, XV)
      }
      changeAt(VV, XV, PV) {
        const tV = this.rings;
        if (null === tV) return;
        const pV = this.sample;
        pV[0] = VV, pV[1] = XV, pV[2] = PV, tV.changes.push(pV)
      }
      dumpText() {
        var VV, XV;
        const PV = this.rings;
        return [`look records (${this.startedClient}): ${bV.join(",")}`, ...null !== (VV = null === PV || void 0 === PV ? void 0 : PV.steps.lines()) && void 0 !== VV ? VV : [], `mousemove events: ${kV.join(",")}`, ...null !== (XV = null === PV || void 0 === PV ? void 0 : PV.events.lines()) && void 0 !== XV ? XV : []].join("\n")
      }
      toJson(VV, XV) {
        var PV;
        const pV = VV - 6e4,
          fV = this.rings,
          IV = function(VV, XV) {
            var PV;
            let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const fV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.rows(tV, pV)) && void 0 !== PV ? PV : [];
            return {
              columns: XV,
              fromMs: 0 === fV.length ? null : fV[0][tV],
              rows: fV
            }
          };
        return {
          version: tV.c,
          client: null !== (PV = this.startedClient) && void 0 !== PV ? PV : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: VV,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          jn: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...XV,
          outcomes: gV,
          frameKinds: jV,
          changes: ZV,
          lookSteps: IV(null === fV || void 0 === fV ? void 0 : fV.steps, bV),
          mouseMoves: IV(null === fV || void 0 === fV ? void 0 : fV.events, kV, 1),
          frames: IV(null === fV || void 0 === fV ? void 0 : fV.frames, LV),
          cameraSets: IV(null === fV || void 0 === fV ? void 0 : fV.cameraSets, TV),
          pageChanges: IV(null === fV || void 0 === fV ? void 0 : fV.changes, wV)
        }
      }
      save(VV) {
        const XV = JSON.stringify(this.toJson(performance.now(), VV));
        (0, pV.d)(new Blob([XV], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39179: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      LOOK_DEBUG_HEADER: () => ZV,
      endLookDebugTake: () => nV,
      noteLookDroppedCopy: () => eV,
      saveLookCapture: () => sV,
      startLookDebug: () => wV
    });
    var tV = PV(6234),
      pV = PV(4265),
      fV = PV(2263);
    const IV = new Map(Object.entries(tV.q).map((VV => {
      let [XV, PV] = VV;
      return [PV, XV]
    })));

    function SV(VV) {
      return (0, fV.G)(VV).toFixed(1)
    }

    function gV(VV, XV) {
      return `camera set by ${IV.get(VV[XV+1])}: heading ${`${SV(VV[XV+2])} -> ${SV(VV[XV+4])}`} deg, pitch ${`${SV(VV[XV+3])} -> ${SV(VV[XV+5])}`} deg, at ${VV[XV].toFixed(1)} ms`
    }
    var jV = PV(39183);
    const ZV = 2;

    function cV(VV) {
      return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
    }

    function bV(VV) {
      return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
    }
    class kV {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.dJ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Yw = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.dJ > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.dJ > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class LV {
      constructor() {
        var VV = this;
        this.topicOn = (0, pV.o)("look"), this.remote = (0, pV.s)(), this.tally = new kV, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (jV.n.step(XV, PV), !VV.topicOn) return;
          const tV = XV[PV],
            pV = XV[PV + 1],
            fV = XV[PV + 2],
            IV = XV[PV + 3],
            SV = XV[PV + 4],
            gV = XV[PV + 5],
            ZV = XV[PV + 6],
            kV = XV[PV + 7],
            LV = XV[PV + 8],
            TV = XV[PV + 9],
            wV = VV.tally;
          switch (wV.frames++, wV.menuFrames += XV[PV + 10], wV.frozenFrames += XV[PV + 11], wV.locklessFrames += XV[PV + 12], wV.unpointedDrops += XV[PV + 13], wV.menuDrops += XV[PV + 14], wV.frozenDrops += XV[PV + 15], ZV) {
            case jV.k.idle:
              return void wV.idle++;
            case jV.k.Yw:
              return void wV.Yw++;
            case jV.k.aJ:
              return wV.lockSkips++, void(0 === fV && 0 === IV || VV.outlier(`lock skip dropped raw (${cV(fV)}, ${cV(IV)}) at ${bV(tV)} ms`))
          }
          wV.looked++, Number.isFinite(pV) && (wV.dtMin = Math.min(wV.dtMin, pV), wV.dtMax = Math.max(wV.dtMax, pV), wV.dtSum += pV, pV > 0 && (wV.peakRate = Math.max(wV.peakRate, Math.hypot(SV, gV) / pV))), wV.raw[0] += fV, wV.raw[1] += IV, 0 === fV && 0 === IV || wV.rawFrames++, wV.turned[0] += SV, wV.turned[1] += gV;
          const nV = Math.abs(fV) > TV || Math.abs(IV) > TV,
            eV = `raw (${cV(fV)}, ${cV(IV)}) over ${bV(pV)} ms, limit ${cV(TV)}, filter v (${kV.toFixed(3)}, ${LV.toFixed(3)}) px/ms, at ${bV(tV)} ms`;
          ZV === jV.k.dJ ? (wV.dJ++, VV.outlier(`spike put right: ${eV} -> turned (${cV(SV)}, ${cV(gV)})`)) : nV ? (wV.pastLimit++, VV.outlier(`kept past limit: ${eV}`)) : pV > 50 && (wV.longFrames++, VV.remote || VV.outlier(`long frame: ${eV}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = VV => {
          this.pointerType = VV.pointerType, this.pointerMoved = "pointermove" === VV.type
        }, this.onMouseMove = VV => {
          var XV;
          const PV = null !== document.pointerLockElement;
          if (jV.n.mouseMove(VV, PV), !this.topicOn) return;
          const tV = this.tally,
            {
              movementX: pV,
              movementY: fV
            } = VV;
          tV.events++, tV.pointers.set(this.pointerType, (null !== (XV = tV.pointers.get(this.pointerType)) && void 0 !== XV ? XV : 0) + 1);
          const IV = Math.max(Math.abs(pV), Math.abs(fV));
          tV.eventMax = Math.max(tV.eventMax, IV), IV > 0 && ("touch" !== this.pointerType || this.pointerMoved) && tV.pointerMoves++, IV >= 200 && (tV.bigEvents++, this.eventOutlier(`big mousemove (${pV}, ${fV}) at ${bV(VV.timeStamp)} ms, lock ${PV?"Zg":"free"}`))
        }, this.onLockChange = () => {
          const VV = document.pointerLockElement;
          VV ? jV.n.lockGained() : jV.n.change(jV.b.lockLost), this.topicOn && (0, pV.i)("look", `pointer lock ${VV?`gained (${VV.tagName.toLowerCase()})`:"lost"} at ${bV(performance.now())} ms`)
        }, this.onLockError = () => {
          jV.n.change(jV.b.lockError), this.topicOn && (0, pV.i)("look", `pointer lock request failed at ${bV(performance.now())} ms`)
        }, this.onVisibility = () => {
          jV.n.change("hidden" === document.visibilityState ? jV.b.hidden : jV.b.visible), this.topicOn && (0, pV.i)("look", `page ${document.visibilityState} at ${bV(performance.now())} ms`)
        }, this.onFocus = () => {
          jV.n.change(jV.b.focus)
        }, this.onBlur = () => {
          jV.n.change(jV.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const VV = this.tally;
          if (this.tally = new kV, !VV.moved()) return;
          if (this.remote && !VV.hasEvent()) {
            const XV = performance.now();
            if (!VV.unlooked() || XV - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = XV
          }
          const XV = VV.looked > 0 ? VV.dtSum / VV.looked : NaN,
            PV = [`${VV.frames} frames (${VV.looked} looked, ${VV.idle} idle${"wasm"===jV.n.client?`, ${VV.Yw} carried`:""})`, `dt avg ${bV(XV)} min ${bV(VV.dtMin)} max ${bV(VV.dtMax)}, ${VV.longFrames} long`, `${VV.events} mousemoves (max ${cV(VV.eventMax)} px, ${VV.bigEvents} big)`, `raw (${cV(VV.raw[0])}, ${cV(VV.raw[1])}) turned (${cV(VV.turned[0])}, ${cV(VV.turned[1])})`, `peak ${VV.peakRate.toFixed(2)} px/ms`, `put right ${VV.dJ}, past limit ${VV.pastLimit}, lock skips ${VV.lockSkips}`, "lock " + (document.pointerLockElement ? "Zg" : "free")];
          VV.dropped > 0 && PV.push(`${VV.dropped} doubled spike copies dropped`), VV.cameraSets > 0 && PV.push(`${VV.cameraSets} camera sets`), VV.cameraSetsLost > 0 && PV.push(`${VV.cameraSetsLost} camera set records lost`), VV.lost > 0 && PV.push(`${VV.lost} records lost`), VV.suppressed > 0 && PV.push(`${VV.suppressed} outlier lines not shown`), (0, pV.i)("look", `1s: ${PV.join("; ")}`);
          const tV = [];
          VV.events > 0 && tV.push(`moves by pointer: ${Array.from(VV.pointers,(VV=>{let[XV,PV]=VV;return`${XV} ${PV}`})).join(", ")}`), "wasm" === jV.n.client && tV.push(`menu ${VV.menuFrames}, frozen ${VV.frozenFrames}, lockless ${VV.locklessFrames} frames`, `moves dropped: unpointed ${VV.unpointedDrops}, menu ${VV.menuDrops}, frozen ${VV.frozenDrops}`), tV.length > 0 && (!this.remote || VV.inputWorthLogging()) && (0, pV.i)("look", `1s input: ${tV.join("; ")}`)
        }
      }
      start(VV, XV) {
        if (jV.n.start(VV, null !== document.pointerLockElement), this.takes = XV, this.topicOn) {
          const {
            screen: XV
          } = window;
          (0, pV.i)("look", `start: ${VV} client, dpr ${window.devicePixelRatio}, screen ${XV.width}x${XV.height}, pointer lock ${document.pointerLockElement?"Zg":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const VV of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(VV, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, pV.e)("look", (() => jV.n.dumpText()))
        }
      }
      outlier(VV) {
        const XV = this.tally;
        XV.outliers >= 20 ? XV.suppressed++ : (XV.outliers++, (0, pV.i)("look", VV))
      }
      eventOutlier(VV) {
        const XV = this.tally;
        XV.eventLines >= 10 ? XV.suppressed++ : (XV.eventLines++, (0, pV.i)("look", VV))
      }
      takeRecords() {
        if (null === this.takes) return;
        const VV = this.takes.look();
        if (VV.length >= ZV) {
          this.counted(jV.b.stepsLost, VV[0]), this.counted(jV.b.droppedCopies, VV[1]);
          for (let XV = ZV; XV + jV.f <= VV.length; XV += jV.f) this.record(VV, XV)
        }
        const XV = this.takes.cameraSets();
        if (XV.length >= tV.e) {
          this.counted(jV.b.cameraSetsLost, XV[0]);
          for (let VV = tV.e; VV + tV.i <= XV.length; VV += tV.i) jV.n.cameraSet(XV, VV), this.topicOn && (this.tally.cameraSets++, this.outlier(gV(XV, VV)))
        }
      }
      droppedCopy() {
        this.counted(jV.b.droppedCopies, 1)
      }
      counted(VV, XV) {
        if (0 === XV) return;
        if (jV.n.change(VV, XV), !this.topicOn) return;
        const PV = this.tally;
        VV === jV.b.droppedCopies ? PV.dropped += XV : VV === jV.b.stepsLost ? PV.lost += XV : PV.cameraSetsLost += XV
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let TV = null;

    function wV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return TV ??= new LV, TV.start(VV, XV), TV.record
    }

    function nV() {
      var VV;
      null === (VV = TV) || void 0 === VV || VV.endTake()
    }

    function eV() {
      var VV;
      null === (VV = TV) || void 0 === VV || VV.droppedCopy()
    }
    async function sV(VV) {
      var XV;
      null === (XV = TV) || void 0 === XV || XV.takeRecords();
      const {
        clientHintsRead: tV,
        debugDeviceLines: pV
      } = await PV.e(37).then((() => PV(36193)));
      await tV, jV.n.save({
        ...VV,
        device: pV()
      })
    }
  },
  41994: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(32),
      pV = PV(1458),
      fV = PV(2804);
    const IV = "Reconnecting";
    class SV {
      constructor(VV) {
        this.hooks = VV, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = VV => {
          VV.persisted || this.leave()
        }, this.controller = new fV.h((XV => VV.reconnect(XV)), {
          isSessionLive: () => !this.ended && VV.isLive(),
          onPhaseChanged: VV => {
            this.onPhaseChanged(VV)
          },
          onReconnected: XV => {
            VV.onReconnected(XV)
          },
          onGaveUp: XV => {
            !this.ended && VV.isLive() && VV.onGaveUp(this.sessionBased, XV)
          }
        })
      }
      onInitialInfo(VV, XV) {
        this.graceMs = VV, this.sessionBased = XV
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(VV) {
        this.ended || this.controller.onConnectionLost(VV, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const VV = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          XV = this.controller.heldToken;
        this.end(), VV && "" !== XV && this.hooks.releaseSeat(XV)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(VV) {
        const XV = (0, fV.r)(VV);
        XV !== this.stopped && (this.stopped = XV, this.hooks.freeze(XV));
        const PV = "frozen" === VV || "resuming" === VV && this.frozen;
        PV && !this.frozen ? (0, pV.t)(IV, {
          overridesPause: !0
        }) : !PV && this.frozen && (0, pV.p)(IV), this.frozen = PV, this.setListening("connected" !== VV), tV.j.mZ(fV.q, PV ? "frozen" : VV)
      }
      setListening(VV) {
        VV !== this.listening && (this.listening = VV, VV ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42003: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(40581);
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = VV, this.now = XV, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var VV;
          const XV = this.now(),
            PV = XV - this.lastCheckAt <= 2e3;
          this.lastCheckAt = XV;
          const pV = "visible" === document.visibilityState;
          !pV || PV && this.wasVisible || (this.resumedAt = XV), this.wasVisible = pV, pV && null !== (VV = tV.c.serverSilenceExcused) && void 0 !== VV && VV.call(tV.c) ? this.lastHeardAt = XV : pV && XV - this.lastHeardAt > 12e3 && XV - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = XV(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42013: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => bV,
      e: () => kV
    });
    var tV = PV(2036),
      pV = PV(219),
      fV = PV(1999),
      IV = PV(2152),
      SV = PV(1351),
      gV = PV(146),
      jV = PV(1272);
    async function ZV(VV, XV) {
      const {
        "3PSIDMCPP": PV
      } = await (0, jV.postJsonWithMetricsCookiesAndJsonResponse)(`${SV.clientSideServerUrls.indexUrl}/index/app-attestation`, XV, {
        retries: 0
      }, VV.getMetricsCookies());
      VV.setAppAttestedAuthJwt(PV)
    }
    async function cV(VV) {
      if ("mobileAndroid" === gV.siteUsed && await async function(VV) {
          try {
            return await ZV(VV, {
              trafficCode: await VV.getTrafficCode()
            }), !0
          } catch (XV) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", XV), !1
          }
        }(VV)) return !0;
      try {
        const {
          token: XV
        } = await (0, IV.e)();
        return await ZV(VV, {
          appCheckToken: XV
        }), !0
      } catch (XV) {
        return XV instanceof tV.b && "failed" === XV.code ? (console.warn("The app couldn't get an App Check token:", XV), VV.markAppAttestationTried()) : console.error("Failed to attest the app:", XV), !1
      }
    }
    async function bV(VV, XV) {
      return function(VV) {
        return "object" === typeof VV && null !== VV && VV.code === pV.b.VpnIp.code
      }(XV) && function(VV) {
        return fV.appBridge.supports("appCheck") && VV.isLoggedIn() && !VV.hasTriedAppAttestation()
      }(VV) && await cV(VV)
    }
    async function kV(VV, XV) {
      try {
        return await XV()
      } catch (PV) {
        if (!await bV(VV, PV)) throw PV
      }
      return XV()
    }
  },
  42008: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => bV,
      g: () => ZV
    });
    var tV = PV(219),
      pV = PV(2185),
      fV = PV(1360),
      IV = PV(10700);
    const SV = [250, 500, 1e3, 2e3, 1250],
      gV = 406;

    function jV(VV) {
      if ("object" !== typeof VV || null === VV) return !1;
      const {
        code: XV,
        message: PV
      } = VV, pV = tV.b.duplicateLobbyNameError;
      return (XV === pV.code || XV === gV) && (PV === pV.text || PV === pV.text + tV.h)
    }
    async function ZV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.e;
      for (let pV = 0;; pV++) {
        let IV;
        (0, fV.v)(XV);
        try {
          return await VV()
        } catch (tV) {
          if (IV = SV[pV], void 0 === IV || !jV(tV)) throw tV
        }
        await PV(IV, XV)
      }
    }
    const cV = new Set([tV.b.duplicateLobbyNameError.code, tV.b.lobbyCantBeCreated.code, tV.b.roomDisposedEarlyError.code, tV.b.roomDisposedLateError.code, tV.b.serverRoomLimitReached.code]);

    function bV(VV) {
      if (jV(VV)) return !0;
      const XV = (0, IV.e)(VV);
      return "number" === typeof XV && cV.has(XV)
    }
  },
  10687: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      e: () => gV
    });
    var tV = PV(411);

    function pV(VV) {
      if (!VV.startsWith("{")) return VV;
      let XV;
      try {
        XV = JSON.parse(VV)
      } catch {
        return VV
      }
      return function(VV) {
        if (null === (0, tV.ef)(VV)) return !1;
        const {
          params: XV
        } = VV;
        return void 0 === XV || "object" === typeof XV && null !== XV && Object.values(XV).every((VV => "string" === typeof VV))
      }(XV) ? XV : VV
    }
    var fV = PV(1338),
      IV = PV(1406);

    function SV(VV) {
      return (0, fV.B)(IV.h.get().getCurrentLanguageCode(), VV.translationKey, VV.params)
    }

    function gV(VV) {
      const XV = pV(VV);
      return "string" === typeof XV ? XV : SV(XV)
    }

    function jV(VV) {
      const XV = pV(VV);
      return "string" === typeof XV ? XV : SV({
        translationKey: "moderation:kicked",
        params: {
          reason: SV(XV)
        }
      })
    }
  },
  39358: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      h: () => ZV,
      k: () => kV,
      l: () => cV
    });
    var tV = PV(411),
      pV = PV(715),
      fV = PV(725),
      IV = PV(42);
    const SV = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      gV = "playSessionGameNameWithVariation",
      jV = "wasMatchmakePlayer";

    function ZV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p;
      (0, fV.h)(VV, SV)
    }

    function cV() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).setItem(jV, !0)
    }

    function bV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p;
      return (0, fV.c)(VV, SV)
    }

    function kV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV.p;
      const PV = (0, fV.c)(XV, SV),
        ZV = function(VV) {
          const XV = VV.getItem(gV);
          return "string" !== typeof XV ? null : XV
        }(XV),
        cV = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).getItem(jV)
        }(XV);
      let bV;
      return bV = null !== PV && null !== ZV && (0, fV.d)(XV, SV) && function(VV, XV, PV) {
          const pV = (0, tV.bc)(VV),
            fV = (0, tV.bc)(XV),
            IV = (0, tV.Vb)(VV),
            SV = (0, tV.Vb)(XV);
          return !(pV !== fV || !PV) || pV === fV && IV === SV
        }(ZV, VV, cV) ? PV : (0, pV.f)(), (0, fV.l)(XV, SV, bV), XV.setItem(gV, VV),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).removeItem(jV)
        }(XV), bV
    }
  },
  39352: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => CV,
      d: () => lV
    });
    var tV = PV(1232),
      pV = PV(230),
      fV = PV(405),
      IV = PV(676),
      SV = PV(3314),
      gV = PV(411),
      jV = PV(1236),
      ZV = PV(701),
      cV = PV(749),
      bV = PV(5834),
      kV = PV(112),
      LV = PV(146),
      TV = PV(2068),
      wV = PV(124),
      nV = PV(39358),
      eV = PV(42),
      sV = PV(717),
      YV = PV(682),
      UV = PV(38967);

    function CV() {
      var VV, XV;
      return [...null !== (VV = navigator.languages) && void 0 !== VV ? VV : [null !== (XV = navigator.language) && void 0 !== XV ? XV : "none"], "en-Gb"]
    }

    function lV(VV, XV, PV, lV, EV) {
      const OV = (0, tV.k)(XV) ? (0, tV.p)(XV) : null,
        FV = VV.isLoggedIn() && void 0 !== (0, pV.b)(fV.p, LV.siteUsed) ? (0, YV.e)() : null,
        KV = {
          cookies: (0, TV.getAllCookiesForGameNameWithVariation)(XV),
          isMobile: (0, kV.isMobile)(),
          isUsingCustomGameTexturePack: null !== OV && EV(OV),
          generalCookies: {
            joinDiscord: !!eV.l.getItem("DiscordPressed"),
            newGo: bV.b,
            ...VV.getMetricsCookies(),
            trafficCode: lV,
            compliance: kV.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, kV.getBrowserName)(),
            version: (0, kV.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, kV.getPlatformType)(),
            deviceType: (0, wV.c)()
          },
          isLoggedIn: VV.isLoggedIn(),
          lobbyName: PV,
          languages: CV(),
          version: IV.c,
          siteUsed: LV.siteUsed,
          subsiteUsed: LV.subsiteUsed,
          playSessionId: (0, nV.k)(XV),
          visitSessionId: (0, sV.getVisitSessionId)(),
          clientReason: ZV.v.reason,
          budgetBasis: (0, UV.k)(),
          utcOffsetMinutes: (0, SV.j)(),
          ...null !== cV.p && {
            diagClaim: cV.p.claimId
          },
          ...null !== FV && {
            webGpuLoss: FV
          }
        };
      return null !== OV && (0, gV.Wc)(OV) ? (KV.lobbyName = (0, tV.h)(OV, (0, tV.l)(XV), PV), {
        roomName: `classic_${jV.f}`,
        joinOptions: KV
      }) : {
        roomName: XV,
        joinOptions: KV
      }
    }
  },
  42027: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => kV,
      c: () => bV
    });
    const tV = "ue:",
      pV = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      fV = "[A-Za-z0-9]{1,24}",
      IV = 15,
      SV = new RegExp(`^${fV}$`);
    new RegExp(`^${tV}(${[...pV,"other"].join("|")}):(?:n|k(${fV})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function gV(VV, XV, PV, fV, gV) {
      const jV = "string" === typeof VV && pV.includes(VV) ? VV : "other";
      let ZV = "n";
      return "string" === typeof XV ? ZV = SV.test(XV) ? `k${XV}` : "n" : "number" === typeof PV && Number.isInteger(PV) && PV >= 0 && PV <= IV && (ZV = `b${PV}`), `${tV}${jV}:${ZV}:${fV?1:0}${gV?1:0}`
    }
    var jV = PV(1975),
      ZV = PV(2077);
    let cV = null;

    function bV(VV) {
      const XV = VV instanceof Element && VV !== document.body && VV !== document.documentElement && !(0, jV.p)(VV) && !VV.closest("#root");
      return {
        editable: (0, ZV.d)(VV),
        outsideView: XV
      }
    }

    function kV(VV) {
      return cV ??= function(VV) {
        try {
          const {
            editable: XV,
            outsideView: PV
          } = bV(VV.target), tV = VV;
          return gV(VV.type, tV.code, tV.button, XV, PV)
        } catch {
          return gV(null, null, null, !1, !1)
        }
      }(VV), cV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);