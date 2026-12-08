export const id = 194;
export const ids = [194];
export const modules = {
  43148: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => SP
    });
    var AP = RP(23);
    let fP = !1;

    function sP() {
      return fP
    }

    function SP(PP) {
      fP !== PP && (fP = PP, AP.m.lg("replayViewer|videoExportChanged"))
    }
  },
  39974: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      f: () => GP,
      g: () => wP,
      h: () => lP,
      i: () => HP
    });
    var AP = RP(770),
      fP = RP(2179),
      sP = RP(6854);
    class SP {
      constructor(PP, JP) {
        this.width = PP, this.capacity = JP, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(PP * JP)
      }
      push(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = this.data,
          AP = this.next * this.width;
        for (let fP = 0; fP < this.width; fP++) RP[AP + fP] = PP[JP + fP];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const RP = [],
          AP = (this.next - this.size + this.capacity) % this.capacity;
        for (let fP = 0; fP < this.size; fP++) {
          const sP = (AP + fP) % this.capacity * this.width;
          this.data[sP + PP] >= JP && RP.push(Array.from(this.data.subarray(sP, sP + this.width)))
        }
        return RP
      }
      lines() {
        return this.rows().map((PP => PP.join(",")))
      }
    }
    const GP = 16,
      lP = {
        idle: 0,
        jg: 1,
        rC: 2,
        eC: 3,
        Wp: 4
      },
      wP = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      IP = {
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
      gP = 12e3,
      jP = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      vP = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      yP = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      zP = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      pP = ["nowMs", "change", "count"];

    function xP(PP) {
      return "js" === PP ? IP.jsClient : IP.wasmClient
    }
    class LP {
      constructor() {
        this.steps = new SP(GP, gP), this.events = new SP(vP.length, gP), this.frames = new SP(yP.length, gP), this.cameraSets = new SP(sP.g, 256), this.changes = new SP(pP.length, 256)
      }
    }
    const HP = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(vP.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(PP, JP) {
        this.startedClient = PP, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xP(PP)) : JP && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(IP.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new LP, null !== this.startedClient && this.changeAt(this.startedAtMs, xP(this.startedClient), 1))
      }
      step(PP, JP) {
        var RP;
        PP[JP + 6] !== lP.Wp && (null === (RP = this.rings) || void 0 === RP || RP.steps.push(PP, JP))
      }
      cameraSet(PP, JP) {
        var RP;
        null === (RP = this.rings) || void 0 === RP || RP.cameraSets.push(PP, JP)
      }
      mouseMove(PP, JP) {
        const RP = this.rings;
        if (null === RP) return;
        const AP = this.sample;
        AP[0] = PP.timeStamp, AP[1] = performance.now(), AP[2] = PP.movementX, AP[3] = PP.movementY, AP[4] = JP ? 1 : 0, RP.events.push(AP)
      }
      frame(PP, JP, RP, AP) {
        const fP = this.rings;
        if (null === fP || AP === wP.none) return;
        const sP = this.sample;
        sP[0] = performance.now(), sP[1] = PP, sP[2] = JP, sP[3] = RP, sP[4] = AP, fP.frames.push(sP)
      }
      change(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), PP, JP)
      }
      changeAt(PP, JP, RP) {
        const AP = this.rings;
        if (null === AP) return;
        const fP = this.sample;
        fP[0] = PP, fP[1] = JP, fP[2] = RP, AP.changes.push(fP)
      }
      dumpText() {
        var PP, JP;
        const RP = this.rings;
        return [`look records (${this.startedClient}): ${jP.join(",")}`, ...null !== (PP = null === RP || void 0 === RP ? void 0 : RP.steps.lines()) && void 0 !== PP ? PP : [], `mousemove events: ${vP.join(",")}`, ...null !== (JP = null === RP || void 0 === RP ? void 0 : RP.events.lines()) && void 0 !== JP ? JP : []].join("\n")
      }
      toJson(PP, JP) {
        var RP;
        const fP = PP - 6e4,
          sP = this.rings,
          SP = function(PP, JP) {
            var RP;
            let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const sP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.rows(AP, fP)) && void 0 !== RP ? RP : [];
            return {
              columns: JP,
              fromMs: 0 === sP.length ? null : sP[0][AP],
              rows: sP
            }
          };
        return {
          version: AP.c,
          client: null !== (RP = this.startedClient) && void 0 !== RP ? RP : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: PP,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          yx: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JP,
          outcomes: lP,
          frameKinds: wP,
          changes: IP,
          lookSteps: SP(null === sP || void 0 === sP ? void 0 : sP.steps, jP),
          mouseMoves: SP(null === sP || void 0 === sP ? void 0 : sP.events, vP, 1),
          frames: SP(null === sP || void 0 === sP ? void 0 : sP.frames, yP),
          cameraSets: SP(null === sP || void 0 === sP ? void 0 : sP.cameraSets, zP),
          pageChanges: SP(null === sP || void 0 === sP ? void 0 : sP.changes, pP)
        }
      }
      save(PP) {
        const JP = JSON.stringify(this.toJson(performance.now(), PP));
        (0, fP.e)(new Blob([JP], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39966: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      LOOK_DEBUG_HEADER: () => IP,
      endLookDebugTake: () => xP,
      noteLookDroppedCopy: () => LP,
      saveLookCapture: () => HP,
      startLookDebug: () => pP
    });
    var AP = RP(6854),
      fP = RP(4492),
      sP = RP(2356);
    const SP = new Map(Object.entries(AP.l).map((PP => {
      let [JP, RP] = PP;
      return [RP, JP]
    })));

    function GP(PP) {
      return (0, sP.I)(PP).toFixed(1)
    }

    function lP(PP, JP) {
      return `camera set by ${SP.get(PP[JP+1])}: heading ${`${GP(PP[JP+2])} -> ${GP(PP[JP+4])}`} deg, pitch ${`${GP(PP[JP+3])} -> ${GP(PP[JP+5])}`} deg, at ${PP[JP].toFixed(1)} ms`
    }
    var wP = RP(39974);
    const IP = 2;

    function gP(PP) {
      return Number.isFinite(PP) ? String(Math.round(10 * PP) / 10) : String(PP)
    }

    function jP(PP) {
      return Number.isFinite(PP) ? PP.toFixed(1) : String(PP)
    }
    class vP {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.rC = 0, this.pastLimit = 0, this.lockSkips = 0, this.Wp = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rC > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.rC > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class yP {
      constructor() {
        var PP = this;
        this.topicOn = (0, fP.h)("look"), this.remote = (0, fP.k)(), this.tally = new vP, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (wP.i.step(JP, RP), !PP.topicOn) return;
          const AP = JP[RP],
            fP = JP[RP + 1],
            sP = JP[RP + 2],
            SP = JP[RP + 3],
            GP = JP[RP + 4],
            lP = JP[RP + 5],
            IP = JP[RP + 6],
            vP = JP[RP + 7],
            yP = JP[RP + 8],
            zP = JP[RP + 9],
            pP = PP.tally;
          switch (pP.frames++, pP.menuFrames += JP[RP + 10], pP.frozenFrames += JP[RP + 11], pP.locklessFrames += JP[RP + 12], pP.unpointedDrops += JP[RP + 13], pP.menuDrops += JP[RP + 14], pP.frozenDrops += JP[RP + 15], IP) {
            case wP.h.idle:
              return void pP.idle++;
            case wP.h.Wp:
              return void pP.Wp++;
            case wP.h.eC:
              return pP.lockSkips++, void(0 === sP && 0 === SP || PP.outlier(`lock skip dropped raw (${gP(sP)}, ${gP(SP)}) at ${jP(AP)} ms`))
          }
          pP.looked++, Number.isFinite(fP) && (pP.dtMin = Math.min(pP.dtMin, fP), pP.dtMax = Math.max(pP.dtMax, fP), pP.dtSum += fP, fP > 0 && (pP.peakRate = Math.max(pP.peakRate, Math.hypot(GP, lP) / fP))), pP.raw[0] += sP, pP.raw[1] += SP, 0 === sP && 0 === SP || pP.rawFrames++, pP.turned[0] += GP, pP.turned[1] += lP;
          const xP = Math.abs(sP) > zP || Math.abs(SP) > zP,
            LP = `raw (${gP(sP)}, ${gP(SP)}) over ${jP(fP)} ms, limit ${gP(zP)}, filter v (${vP.toFixed(3)}, ${yP.toFixed(3)}) px/ms, at ${jP(AP)} ms`;
          IP === wP.h.rC ? (pP.rC++, PP.outlier(`spike put right: ${LP} -> turned (${gP(GP)}, ${gP(lP)})`)) : xP ? (pP.pastLimit++, PP.outlier(`kept past limit: ${LP}`)) : fP > 50 && (pP.longFrames++, PP.remote || PP.outlier(`long frame: ${LP}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = PP => {
          this.pointerType = PP.pointerType, this.pointerMoved = "pointermove" === PP.type
        }, this.onMouseMove = PP => {
          var JP;
          const RP = null !== document.pointerLockElement;
          if (wP.i.mouseMove(PP, RP), !this.topicOn) return;
          const AP = this.tally,
            {
              movementX: fP,
              movementY: sP
            } = PP;
          AP.events++, AP.pointers.set(this.pointerType, (null !== (JP = AP.pointers.get(this.pointerType)) && void 0 !== JP ? JP : 0) + 1);
          const SP = Math.max(Math.abs(fP), Math.abs(sP));
          AP.eventMax = Math.max(AP.eventMax, SP), SP > 0 && ("touch" !== this.pointerType || this.pointerMoved) && AP.pointerMoves++, SP >= 200 && (AP.bigEvents++, this.eventOutlier(`big mousemove (${fP}, ${sP}) at ${jP(PP.timeStamp)} ms, lock ${RP?"held":"free"}`))
        }, this.onLockChange = () => {
          const PP = document.pointerLockElement;
          PP ? wP.i.lockGained() : wP.i.change(wP.e.lockLost), this.topicOn && (0, fP.e)("look", `pointer lock ${PP?`gained (${PP.tagName.toLowerCase()})`:"lost"} at ${jP(performance.now())} ms`)
        }, this.onLockError = () => {
          wP.i.change(wP.e.lockError), this.topicOn && (0, fP.e)("look", `pointer lock request failed at ${jP(performance.now())} ms`)
        }, this.onVisibility = () => {
          wP.i.change("hidden" === document.visibilityState ? wP.e.hidden : wP.e.visible), this.topicOn && (0, fP.e)("look", `page ${document.visibilityState} at ${jP(performance.now())} ms`)
        }, this.onFocus = () => {
          wP.i.change(wP.e.focus)
        }, this.onBlur = () => {
          wP.i.change(wP.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const PP = this.tally;
          if (this.tally = new vP, !PP.moved()) return;
          if (this.remote && !PP.hasEvent()) {
            const JP = performance.now();
            if (!PP.unlooked() || JP - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = JP
          }
          const JP = PP.looked > 0 ? PP.dtSum / PP.looked : NaN,
            RP = [`${PP.frames} frames (${PP.looked} looked, ${PP.idle} idle${"wasm"===wP.i.client?`, ${PP.Wp} carried`:""})`, `dt avg ${jP(JP)} min ${jP(PP.dtMin)} max ${jP(PP.dtMax)}, ${PP.longFrames} long`, `${PP.events} mousemoves (max ${gP(PP.eventMax)} px, ${PP.bigEvents} big)`, `raw (${gP(PP.raw[0])}, ${gP(PP.raw[1])}) turned (${gP(PP.turned[0])}, ${gP(PP.turned[1])})`, `peak ${PP.peakRate.toFixed(2)} px/ms`, `put right ${PP.rC}, past limit ${PP.pastLimit}, lock skips ${PP.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          PP.dropped > 0 && RP.push(`${PP.dropped} doubled spike copies dropped`), PP.cameraSets > 0 && RP.push(`${PP.cameraSets} camera sets`), PP.cameraSetsLost > 0 && RP.push(`${PP.cameraSetsLost} camera set records lost`), PP.lost > 0 && RP.push(`${PP.lost} records lost`), PP.suppressed > 0 && RP.push(`${PP.suppressed} outlier lines not shown`), (0, fP.e)("look", `1s: ${RP.join("; ")}`);
          const AP = [];
          PP.events > 0 && AP.push(`moves by pointer: ${Array.from(PP.pointers,(PP=>{let[JP,RP]=PP;return`${JP} ${RP}`})).join(", ")}`), "wasm" === wP.i.client && AP.push(`menu ${PP.menuFrames}, frozen ${PP.frozenFrames}, lockless ${PP.locklessFrames} frames`, `moves dropped: unpointed ${PP.unpointedDrops}, menu ${PP.menuDrops}, frozen ${PP.frozenDrops}`), AP.length > 0 && (!this.remote || PP.inputWorthLogging()) && (0, fP.e)("look", `1s input: ${AP.join("; ")}`)
        }
      }
      start(PP, JP) {
        if (wP.i.start(PP, null !== document.pointerLockElement), this.takes = JP, this.topicOn) {
          const {
            screen: JP
          } = window;
          (0, fP.e)("look", `start: ${PP} client, dpr ${window.devicePixelRatio}, screen ${JP.width}x${JP.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const PP of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(PP, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, fP.d)("look", (() => wP.i.dumpText()))
        }
      }
      outlier(PP) {
        const JP = this.tally;
        JP.outliers >= 20 ? JP.suppressed++ : (JP.outliers++, (0, fP.e)("look", PP))
      }
      eventOutlier(PP) {
        const JP = this.tally;
        JP.eventLines >= 10 ? JP.suppressed++ : (JP.eventLines++, (0, fP.e)("look", PP))
      }
      takeRecords() {
        if (null === this.takes) return;
        const PP = this.takes.look();
        if (PP.length >= IP) {
          this.counted(wP.e.stepsLost, PP[0]), this.counted(wP.e.droppedCopies, PP[1]);
          for (let JP = IP; JP + wP.f <= PP.length; JP += wP.f) this.record(PP, JP)
        }
        const JP = this.takes.cameraSets();
        if (JP.length >= AP.d) {
          this.counted(wP.e.cameraSetsLost, JP[0]);
          for (let PP = AP.d; PP + AP.g <= JP.length; PP += AP.g) wP.i.cameraSet(JP, PP), this.topicOn && (this.tally.cameraSets++, this.outlier(lP(JP, PP)))
        }
      }
      droppedCopy() {
        this.counted(wP.e.droppedCopies, 1)
      }
      counted(PP, JP) {
        if (0 === JP) return;
        if (wP.i.change(PP, JP), !this.topicOn) return;
        const RP = this.tally;
        PP === wP.e.droppedCopies ? RP.dropped += JP : PP === wP.e.stepsLost ? RP.lost += JP : RP.cameraSetsLost += JP
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let zP = null;

    function pP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return zP ??= new yP, zP.start(PP, JP), zP.record
    }

    function xP() {
      var PP;
      null === (PP = zP) || void 0 === PP || PP.endTake()
    }

    function LP() {
      var PP;
      null === (PP = zP) || void 0 === PP || PP.droppedCopy()
    }
    async function HP(PP) {
      var JP;
      null === (JP = zP) || void 0 === JP || JP.takeRecords();
      const {
        clientHintsRead: AP,
        debugDeviceLines: fP
      } = await RP.e(38).then((() => RP(36846)));
      await AP, wP.i.save({
        ...PP,
        device: fP()
      })
    }
  },
  43109: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(23),
      fP = RP(1548),
      sP = RP(3107);
    const SP = "Reconnecting";
    class GP {
      constructor(PP) {
        this.hooks = PP, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = PP => {
          PP.persisted || this.leave()
        }, this.controller = new sP.g((JP => PP.reconnect(JP)), {
          isSessionLive: () => !this.ended && PP.isLive(),
          onPhaseChanged: PP => {
            this.onPhaseChanged(PP)
          },
          onReconnected: JP => {
            PP.onReconnected(JP)
          },
          onGaveUp: JP => {
            !this.ended && PP.isLive() && PP.onGaveUp(this.sessionBased, JP)
          }
        })
      }
      onInitialInfo(PP, JP) {
        this.graceMs = PP, this.sessionBased = JP
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(PP) {
        this.ended || this.controller.onConnectionLost(PP, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const PP = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          JP = this.controller.heldToken;
        this.end(), PP && "" !== JP && this.hooks.releaseSeat(JP)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(PP) {
        const JP = (0, sP.v)(PP);
        JP !== this.stopped && (this.stopped = JP, this.hooks.freeze(JP));
        const RP = "frozen" === PP || "resuming" === PP && this.frozen;
        RP && !this.frozen ? (0, fP.q)(SP, {
          overridesPause: !0
        }) : !RP && this.frozen && (0, fP.p)(SP), this.frozen = RP, this.setListening("connected" !== PP), AP.m.lg(sP.r, RP ? "frozen" : PP)
      }
      setListening(PP) {
        PP !== this.listening && (this.listening = PP, PP ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  43114: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(41605);
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = PP, this.now = JP, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var PP;
          const JP = this.now(),
            RP = JP - this.lastCheckAt <= 2e3;
          this.lastCheckAt = JP;
          const fP = "visible" === document.visibilityState;
          !fP || RP && this.wasVisible || (this.resumedAt = JP), this.wasVisible = fP, fP && null !== (PP = AP.b.serverSilenceExcused) && void 0 !== PP && PP.call(AP.b) ? this.lastHeardAt = JP : fP && JP - this.lastHeardAt > 12e3 && JP - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = JP(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  43128: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      d: () => vP
    });
    var AP = RP(2129),
      fP = RP(898),
      sP = RP(2084),
      SP = RP(2261),
      GP = RP(1453),
      lP = RP(832),
      wP = RP(1364);
    async function IP(PP, JP) {
      const {
        "3PSIDMCPP": RP
      } = await (0, wP.postJsonWithMetricsCookiesAndJsonResponse)(`${GP.clientSideServerUrls.indexUrl}/index/app-attestation`, JP, {
        retries: 0
      }, PP.getMetricsCookies());
      PP.setAppAttestedAuthJwt(RP)
    }
    async function gP(PP) {
      if ("mobileAndroid" === lP.siteUsed && await async function(PP) {
          try {
            return await IP(PP, {
              trafficCode: await PP.getTrafficCode()
            }), !0
          } catch (JP) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", JP), !1
          }
        }(PP)) return !0;
      try {
        const {
          token: JP
        } = await (0, SP.c)();
        return await IP(PP, {
          appCheckToken: JP
        }), !0
      } catch (JP) {
        return JP instanceof AP.b && "failed" === JP.code ? (console.warn("The app couldn't get an App Check token:", JP), PP.markAppAttestationTried()) : console.error("Failed to attest the app:", JP), !1
      }
    }
    async function jP(PP, JP) {
      return function(PP) {
        return "object" === typeof PP && null !== PP && PP.code === fP.b.VpnIp.code
      }(JP) && function(PP) {
        return sP.appBridge.supports("appCheck") && PP.isLoggedIn() && !PP.hasTriedAppAttestation()
      }(PP) && await gP(PP)
    }
    async function vP(PP, JP) {
      try {
        return await JP()
      } catch (RP) {
        if (!await jP(PP, RP)) throw RP
      }
      return JP()
    }
  },
  43120: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      d: () => IP
    });
    var AP = RP(898),
      fP = RP(2279),
      sP = RP(1471),
      SP = RP(11304);
    const GP = [250, 500, 1e3, 2e3, 1250],
      lP = 406;

    function wP(PP) {
      if ("object" !== typeof PP || null === PP) return !1;
      const {
        code: JP,
        message: RP
      } = PP, fP = AP.b.duplicateLobbyNameError;
      return (JP === fP.code || JP === lP) && (RP === fP.text || RP === fP.text + AP.j)
    }
    async function IP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.b;
      for (let fP = 0;; fP++) {
        let SP;
        (0, sP.u)(JP);
        try {
          return await PP()
        } catch (AP) {
          if (SP = GP[fP], void 0 === SP || !wP(AP)) throw AP
        }
        await RP(SP, JP)
      }
    }
    const gP = new Set([AP.b.duplicateLobbyNameError.code, AP.b.lobbyCantBeCreated.code, AP.b.roomDisposedEarlyError.code, AP.b.roomDisposedLateError.code, AP.b.serverRoomLimitReached.code]);

    function jP(PP) {
      if (wP(PP)) return !0;
      const JP = (0, SP.g)(PP);
      return "number" === typeof JP && gP.has(JP)
    }
  },
  11301: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      f: () => lP
    });
    var AP = RP(457);

    function fP(PP) {
      if (!PP.startsWith("{")) return PP;
      let JP;
      try {
        JP = JSON.parse(PP)
      } catch {
        return PP
      }
      return function(PP) {
        if (null === (0, AP.cf)(PP)) return !1;
        const {
          params: JP
        } = PP;
        return void 0 === JP || "object" === typeof JP && null !== JP && Object.values(JP).every((PP => "string" === typeof PP))
      }(JP) ? JP : PP
    }
    var sP = RP(1442),
      SP = RP(1486);

    function GP(PP) {
      return (0, sP.x)(SP.g.get().getCurrentLanguageCode(), PP.translationKey, PP.params)
    }

    function lP(PP) {
      const JP = fP(PP);
      return "string" === typeof JP ? JP : GP(JP)
    }

    function wP(PP) {
      const JP = fP(PP);
      return "string" === typeof JP ? JP : GP({
        translationKey: "moderation:kicked",
        params: {
          reason: GP(JP)
        }
      })
    }
  },
  40175: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      i: () => IP,
      m: () => vP,
      o: () => gP
    });
    var AP = RP(457),
      fP = RP(1066),
      sP = RP(1075),
      SP = RP(36);
    const GP = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      lP = "playSessionGameNameWithVariation",
      wP = "wasMatchmakePlayer";

    function IP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      (0, sP.h)(PP, GP)
    }

    function gP() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).setItem(wP, !0)
    }

    function jP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      return (0, sP.e)(PP, GP)
    }

    function vP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.j;
      const RP = (0, sP.e)(JP, GP),
        IP = function(PP) {
          const JP = PP.getItem(lP);
          return "string" !== typeof JP ? null : JP
        }(JP),
        gP = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).getItem(wP)
        }(JP);
      let jP;
      return jP = null !== RP && null !== IP && (0, sP.f)(JP, GP) && function(PP, JP, RP) {
          const fP = (0, AP.ec)(PP),
            sP = (0, AP.ec)(JP),
            SP = (0, AP.ac)(PP),
            GP = (0, AP.ac)(JP);
          return !(fP !== sP || !RP) || fP === sP && SP === GP
        }(IP, PP, gP) ? RP : (0, fP.d)(), (0, sP.k)(JP, GP, jP), JP.setItem(lP, PP),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).removeItem(wP)
        }(JP), jP
    }
  },
  40169: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => TP,
      g: () => hP
    });
    var AP = RP(779),
      fP = RP(151),
      sP = RP(1035),
      SP = RP(770),
      GP = RP(3565),
      lP = RP(457),
      wP = RP(784),
      IP = RP(1054),
      gP = RP(1102),
      jP = RP(6157),
      vP = RP(115),
      yP = RP(832),
      zP = RP(2160),
      pP = RP(805),
      xP = RP(40175),
      LP = RP(36),
      HP = RP(1070),
      ZP = RP(1040),
      nP = RP(39691),
      DP = RP(1637);

    function TP() {
      var PP, JP;
      return [...null !== (PP = navigator.languages) && void 0 !== PP ? PP : [null !== (JP = navigator.language) && void 0 !== JP ? JP : "none"], "en-Gb"]
    }

    function hP(PP, JP, RP, hP, aP) {
      const YP = (0, AP.o)(JP) ? (0, AP.u)(JP) : null,
        iP = PP.isLoggedIn() && void 0 !== (0, fP.b)(sP.q, yP.siteUsed) ? (0, ZP.i)() : null,
        {
          review: WP
        } = (0, DP.c)(),
        mP = {
          cookies: (0, zP.getAllCookiesForGameNameWithVariation)(JP),
          isMobile: (0, vP.isMobile)(),
          isUsingCustomGameTexturePack: null !== YP && aP(YP),
          generalCookies: {
            joinDiscord: !!LP.h.getItem("DiscordPressed"),
            newGo: jP.d,
            ...PP.getMetricsCookies(),
            trafficCode: hP,
            compliance: vP.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, vP.getBrowserName)(),
            version: (0, vP.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, vP.getPlatformType)(),
            deviceType: (0, pP.b)()
          },
          isLoggedIn: PP.isLoggedIn(),
          lobbyName: RP,
          languages: TP(),
          version: SP.c,
          siteUsed: yP.siteUsed,
          subsiteUsed: yP.subsiteUsed,
          playSessionId: (0, xP.m)(JP),
          visitSessionId: (0, HP.getVisitSessionId)(),
          clientReason: IP.v.reason,
          budgetBasis: (0, nP.h)(),
          utcOffsetMinutes: (0, GP.i)(),
          ...null !== gP.l && {
            diagClaim: gP.l.claimId
          },
          ...null !== iP && {
            webGpuLoss: iP
          },
          ...null !== WP && {
            review: WP
          }
        };
      return null !== YP && (0, lP.ed)(YP) ? (mP.lobbyName = (0, AP.l)(YP, (0, AP.s)(JP), RP), {
        roomName: `classic_${wP.d}`,
        joinOptions: mP
      }) : {
        roomName: JP,
        joinOptions: mP
      }
    }
  },
  43143: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => vP,
      f: () => jP
    });
    const AP = "ue:",
      fP = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      sP = "[A-Za-z0-9]{1,24}",
      SP = 15,
      GP = new RegExp(`^${sP}$`);
    new RegExp(`^${AP}(${[...fP,"other"].join("|")}):(?:n|k(${sP})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function lP(PP, JP, RP, sP, lP) {
      const wP = "string" === typeof PP && fP.includes(PP) ? PP : "other";
      let IP = "n";
      return "string" === typeof JP ? IP = GP.test(JP) ? `k${JP}` : "n" : "number" === typeof RP && Number.isInteger(RP) && RP >= 0 && RP <= SP && (IP = `b${RP}`), `${AP}${wP}:${IP}:${sP?1:0}${lP?1:0}`
    }
    var wP = RP(2064),
      IP = RP(2169);
    let gP = null;

    function jP(PP) {
      const JP = PP instanceof Element && PP !== document.body && PP !== document.documentElement && !(0, wP.p)(PP) && !PP.closest("#root");
      return {
        editable: (0, IP.d)(PP),
        outsideView: JP
      }
    }

    function vP(PP) {
      return gP ??= function(PP) {
        try {
          const {
            editable: JP,
            outsideView: RP
          } = jP(PP.target), AP = PP;
          return lP(PP.type, AP.code, AP.button, JP, RP)
        } catch {
          return lP(null, null, null, !1, !1)
        }
      }(PP), gP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);