export const id = 187;
export const ids = [187];
export const modules = {
  41483: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      f: () => WF
    });
    var HF = pF(23);
    let oF = !1;

    function vF() {
      return oF
    }

    function WF(FF) {
      oF !== FF && (oF = FF, HF.l.Hq("replayViewer|videoExportChanged"))
    }
  },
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
  41441: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF
    });
    var HF = pF(23),
      oF = pF(1433),
      vF = pF(2590);
    const WF = "Reconnecting";
    class tF {
      constructor(FF) {
        this.hooks = FF, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = FF => {
          FF.persisted || this.leave()
        }, this.controller = new vF.j((jF => FF.reconnect(jF)), {
          isSessionLive: () => !this.ended && FF.isLive(),
          onPhaseChanged: FF => {
            this.onPhaseChanged(FF)
          },
          onReconnected: jF => {
            FF.onReconnected(jF)
          },
          onGaveUp: jF => {
            !this.ended && FF.isLive() && FF.onGaveUp(this.sessionBased, jF)
          }
        })
      }
      onInitialInfo(FF, jF) {
        this.graceMs = FF, this.sessionBased = jF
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
          jF = this.controller.heldToken;
        this.end(), FF && "" !== jF && this.hooks.releaseSeat(jF)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(FF) {
        const jF = (0, vF.t)(FF);
        jF !== this.stopped && (this.stopped = jF, this.hooks.freeze(jF));
        const pF = "frozen" === FF || "resuming" === FF && this.frozen;
        pF && !this.frozen ? (0, oF.m)(WF, {
          overridesPause: !0
        }) : !pF && this.frozen && (0, oF.l)(WF), this.frozen = pF, this.setListening("connected" !== FF), HF.l.Hq(vF.r, pF ? "frozen" : FF)
      }
      setListening(FF) {
        FF !== this.listening && (this.listening = FF, FF ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  41446: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(39998);
    class oF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = FF, this.now = jF, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var FF;
          const jF = this.now(),
            pF = jF - this.lastCheckAt <= 2e3;
          this.lastCheckAt = jF;
          const oF = "visible" === document.visibilityState;
          !oF || pF && this.wasVisible || (this.resumedAt = jF), this.wasVisible = oF, oF && null !== (FF = HF.b.serverSilenceExcused) && void 0 !== FF && FF.call(HF.b) ? this.lastHeardAt = jF : oF && jF - this.lastHeardAt > 12e3 && jF - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = jF(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  41458: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      f: () => iF
    });
    var HF = pF(1985),
      oF = pF(182),
      vF = pF(1937),
      WF = pF(2074),
      tF = pF(1324),
      KF = pF(121),
      zF = pF(1252);
    async function CF(FF, jF) {
      const {
        "3PSIDMCPP": pF
      } = await (0, zF.postJsonWithMetricsCookiesAndJsonResponse)(`${tF.clientSideServerUrls.indexUrl}/index/app-attestation`, jF, {
        retries: 0
      }, FF.getMetricsCookies());
      FF.setAppAttestedAuthJwt(pF)
    }
    async function qF(FF) {
      if ("mobileAndroid" === KF.siteUsed && await async function(FF) {
          try {
            return await CF(FF, {
              trafficCode: await FF.getTrafficCode()
            }), !0
          } catch (jF) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", jF), !1
          }
        }(FF)) return !0;
      try {
        const {
          token: jF
        } = await (0, WF.c)();
        return await CF(FF, {
          appCheckToken: jF
        }), !0
      } catch (jF) {
        return jF instanceof HF.e && "failed" === jF.code ? (console.warn("The app couldn't get an App Check token:", jF), FF.markAppAttestationTried()) : console.error("Failed to attest the app:", jF), !1
      }
    }
    async function gF(FF, jF) {
      return function(FF) {
        return "object" === typeof FF && null !== FF && FF.code === oF.e.VpnIp.code
      }(jF) && function(FF) {
        return vF.c.supports("appCheck") && FF.isLoggedIn() && !FF.hasTriedAppAttestation()
      }(FF) && await qF(FF)
    }
    async function iF(FF, jF) {
      try {
        return await jF()
      } catch (pF) {
        if (!await gF(FF, pF)) throw pF
      }
      return jF()
    }
  },
  41454: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF,
      d: () => CF
    });
    var HF = pF(182),
      oF = pF(2108),
      vF = pF(1335),
      WF = pF(10479);
    const tF = [250, 500, 1e3, 2e3, 1250],
      KF = 406;

    function zF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const {
        code: jF,
        message: pF
      } = FF, oF = HF.e.duplicateLobbyNameError;
      return (jF === oF.code || jF === KF) && (pF === oF.text || pF === oF.text + HF.l)
    }
    async function CF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.e;
      for (let oF = 0;; oF++) {
        let WF;
        (0, vF.x)(jF);
        try {
          return await FF()
        } catch (HF) {
          if (WF = tF[oF], void 0 === WF || !zF(HF)) throw HF
        }
        await pF(WF, jF)
      }
    }
    const qF = new Set([HF.e.duplicateLobbyNameError.code, HF.e.lobbyCantBeCreated.code, HF.e.roomDisposedEarlyError.code, HF.e.roomDisposedLateError.code, HF.e.serverRoomLimitReached.code]);

    function gF(FF) {
      if (zF(FF)) return !0;
      const jF = (0, WF.i)(FF);
      return "number" === typeof jF && qF.has(jF)
    }
  },
  10475: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF,
      d: () => KF
    });
    var HF = pF(362);

    function oF(FF) {
      if (!FF.startsWith("{")) return FF;
      let jF;
      try {
        jF = JSON.parse(FF)
      } catch {
        return FF
      }
      return function(FF) {
        if (null === (0, HF.Ke)(FF)) return !1;
        const {
          params: jF
        } = FF;
        return void 0 === jF || "object" === typeof jF && null !== jF && Object.values(jF).every((FF => "string" === typeof FF))
      }(jF) ? jF : FF
    }
    var vF = pF(1314),
      WF = pF(1389);

    function tF(FF) {
      return (0, vF.v)(WF.h.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
    }

    function KF(FF) {
      const jF = oF(FF);
      return "string" === typeof jF ? jF : tF(jF)
    }

    function zF(FF) {
      const jF = oF(FF);
      return "string" === typeof jF ? jF : tF({
        translationKey: "moderation:kicked",
        params: {
          reason: tF(jF)
        }
      })
    }
  },
  38862: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      f: () => CF,
      g: () => iF,
      i: () => qF
    });
    var HF = pF(362),
      oF = pF(700),
      vF = pF(715),
      WF = pF(29);
    const tF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      KF = "playSessionGameNameWithVariation",
      zF = "wasMatchmakePlayer";

    function CF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l;
      (0, vF.i)(FF, tF)
    }

    function qF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).setItem(zF, !0)
    }

    function gF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l;
      return (0, vF.c)(FF, tF)
    }

    function iF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WF.l;
      const pF = (0, vF.c)(jF, tF),
        CF = function(FF) {
          const jF = FF.getItem(KF);
          return "string" !== typeof jF ? null : jF
        }(jF),
        qF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).getItem(zF)
        }(jF);
      let gF;
      return gF = null !== pF && null !== CF && (0, vF.f)(jF, tF) && function(FF, jF, pF) {
          const oF = (0, HF.Yb)(FF),
            vF = (0, HF.Yb)(jF),
            WF = (0, HF.Tb)(FF),
            tF = (0, HF.Tb)(jF);
          return !(oF !== vF || !pF) || oF === vF && WF === tF
        }(CF, FF, qF) ? pF : (0, oF.c)(), (0, vF.k)(jF, tF, gF), jF.setItem(KF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).removeItem(zF)
        }(jF), gF
    }
  },
  38854: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => bF,
      e: () => OF
    });
    var HF = pF(1200),
      oF = pF(192),
      vF = pF(358),
      WF = pF(657),
      tF = pF(3100),
      KF = pF(362),
      zF = pF(1209),
      CF = pF(691),
      qF = pF(739),
      gF = pF(5675),
      iF = pF(84),
      lF = pF(121),
      sF = pF(2007),
      ZF = pF(101),
      yF = pF(38862),
      JF = pF(29),
      RF = pF(708),
      DF = pF(663),
      hF = pF(38493);

    function bF() {
      var FF, jF;
      return [...null !== (FF = navigator.languages) && void 0 !== FF ? FF : [null !== (jF = navigator.language) && void 0 !== jF ? jF : "none"], "en-Gb"]
    }

    function OF(FF, jF, pF, OF, YF) {
      const XF = (0, HF.k)(jF) ? (0, HF.m)(jF) : null,
        QF = FF.isLoggedIn() && void 0 !== (0, oF.b)(vF.o, lF.siteUsed) ? (0, DF.c)() : null,
        mF = {
          cookies: (0, sF.getAllCookiesForGameNameWithVariation)(jF),
          isMobile: (0, iF.isMobile)(),
          isUsingCustomGameTexturePack: null !== XF && YF(XF),
          generalCookies: {
            joinDiscord: !!JF.j.getItem("DiscordPressed"),
            newGo: gF.c,
            ...FF.getMetricsCookies(),
            trafficCode: OF,
            compliance: iF.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, iF.getBrowserName)(),
            version: (0, iF.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, iF.getPlatformType)(),
            deviceType: (0, ZF.b)()
          },
          isLoggedIn: FF.isLoggedIn(),
          lobbyName: pF,
          languages: bF(),
          version: WF.e,
          siteUsed: lF.siteUsed,
          subsiteUsed: lF.subsiteUsed,
          playSessionId: (0, yF.g)(jF),
          visitSessionId: (0, RF.getVisitSessionId)(),
          clientReason: CF.t.reason,
          budgetBasis: (0, hF.h)(),
          utcOffsetMinutes: (0, tF.l)(),
          ...null !== qF.p && {
            diagClaim: qF.p.claimId
          },
          ...null !== QF && {
            webGpuLoss: QF
          }
        };
      return null !== XF && (0, KF.Sc)(XF) ? (mF.lobbyName = (0, HF.h)(XF, (0, HF.l)(jF), pF), {
        roomName: `classic_${zF.f}`,
        joinOptions: mF
      }) : {
        roomName: jF,
        joinOptions: mF
      }
    }
  },
  41476: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => iF,
      e: () => gF
    });
    const HF = "ue:",
      oF = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      vF = "[A-Za-z0-9]{1,24}",
      WF = 15,
      tF = new RegExp(`^${vF}$`);
    new RegExp(`^${HF}(${[...oF,"other"].join("|")}):(?:n|k(${vF})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function KF(FF, jF, pF, vF, KF) {
      const zF = "string" === typeof FF && oF.includes(FF) ? FF : "other";
      let CF = "n";
      return "string" === typeof jF ? CF = tF.test(jF) ? `k${jF}` : "n" : "number" === typeof pF && Number.isInteger(pF) && pF >= 0 && pF <= WF && (CF = `b${pF}`), `${HF}${zF}:${CF}:${vF?1:0}${KF?1:0}`
    }
    var zF = pF(1912),
      CF = pF(2015);
    let qF = null;

    function gF(FF) {
      const jF = FF instanceof Element && FF !== document.body && FF !== document.documentElement && !(0, zF.m)(FF) && !FF.closest("#root");
      return {
        editable: (0, CF.d)(FF),
        outsideView: jF
      }
    }

    function iF(FF) {
      return qF ??= function(FF) {
        try {
          const {
            editable: jF,
            outsideView: pF
          } = gF(FF.target), HF = FF;
          return KF(FF.type, HF.code, HF.button, jF, pF)
        } catch {
          return KF(null, null, null, !1, !1)
        }
      }(FF), qF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);