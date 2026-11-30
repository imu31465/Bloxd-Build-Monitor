export const id = 182;
export const ids = [182];
export const modules = {
  41185: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      d: () => AC
    });
    var oC = lC(29);
    let aC = !1;

    function PC() {
      return aC
    }

    function AC(CC) {
      aC !== CC && (aC = CC, oC.h.zb("replayViewer|videoExportChanged"))
    }
  },
  38441: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      g: () => KC,
      i: () => vC,
      k: () => LC,
      l: () => RC
    });
    var oC = lC(710),
      aC = lC(2022),
      PC = lC(5932);
    class AC {
      constructor(CC, DC) {
        this.width = CC, this.mc = DC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * DC)
      }
      push(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = this.data,
          oC = this.next * this.width;
        for (let aC = 0; aC < this.width; aC++) lC[oC + aC] = CC[DC + aC];
        this.next = (this.next + 1) % this.mc, this.size = Math.min(this.size + 1, this.mc)
      }
      rows() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const lC = [],
          oC = (this.next - this.size + this.mc) % this.mc;
        for (let aC = 0; aC < this.size; aC++) {
          const PC = (oC + aC) % this.mc * this.width;
          this.data[PC + CC] >= DC && lC.push(Array.from(this.data.subarray(PC, PC + this.width)))
        }
        return lC
      }
      lines() {
        return this.rows().map((CC => CC.join(",")))
      }
    }
    const KC = 10,
      LC = {
        idle: 0,
        pb: 1,
        RV: 2,
        sV: 3,
        Uy: 4
      },
      vC = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      bC = {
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
      cC = 12e3,
      hC = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      kC = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      QC = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      rC = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      yC = ["nowMs", "change", "count"];

    function iC(CC) {
      return "js" === CC ? bC.jsClient : bC.wasmClient
    }
    class XC {
      constructor() {
        this.steps = new AC(KC, cC), this.events = new AC(kC.length, cC), this.frames = new AC(QC.length, cC), this.cameraSets = new AC(PC.d, 256), this.changes = new AC(yC.length, 256)
      }
    }
    const RC = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(kC.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(CC, DC) {
        this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(iC(CC)) : DC && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(bC.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new XC, null !== this.startedClient && this.changeAt(this.startedAtMs, iC(this.startedClient), 1))
      }
      step(CC, DC) {
        var lC;
        CC[DC + 6] !== LC.Uy && (null === (lC = this.rings) || void 0 === lC || lC.steps.push(CC, DC))
      }
      cameraSet(CC, DC) {
        var lC;
        null === (lC = this.rings) || void 0 === lC || lC.cameraSets.push(CC, DC)
      }
      mouseMove(CC, DC) {
        const lC = this.rings;
        if (null === lC) return;
        const oC = this.sample;
        oC[0] = CC.timeStamp, oC[1] = performance.now(), oC[2] = CC.movementX, oC[3] = CC.movementY, oC[4] = DC ? 1 : 0, lC.events.push(oC)
      }
      frame(CC, DC, lC, oC) {
        const aC = this.rings;
        if (null === aC || oC === vC.none) return;
        const PC = this.sample;
        PC[0] = performance.now(), PC[1] = CC, PC[2] = DC, PC[3] = lC, PC[4] = oC, aC.frames.push(PC)
      }
      change(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), CC, DC)
      }
      changeAt(CC, DC, lC) {
        const oC = this.rings;
        if (null === oC) return;
        const aC = this.sample;
        aC[0] = CC, aC[1] = DC, aC[2] = lC, oC.changes.push(aC)
      }
      dumpText() {
        var CC, DC;
        const lC = this.rings;
        return [`look records (${this.startedClient}): ${hC.join(",")}`, ...null !== (CC = null === lC || void 0 === lC ? void 0 : lC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${kC.join(",")}`, ...null !== (DC = null === lC || void 0 === lC ? void 0 : lC.events.lines()) && void 0 !== DC ? DC : []].join("\n")
      }
      toJson(CC, DC) {
        var lC;
        const aC = CC - 6e4,
          PC = this.rings,
          AC = function(CC, DC) {
            var lC;
            let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const PC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.rows(oC, aC)) && void 0 !== lC ? lC : [];
            return {
              columns: DC,
              fromMs: 0 === PC.length ? null : PC[0][oC],
              rows: PC
            }
          };
        return {
          version: oC.c,
          client: null !== (lC = this.startedClient) && void 0 !== lC ? lC : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: CC,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ki: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...DC,
          outcomes: LC,
          frameKinds: vC,
          changes: bC,
          lookSteps: AC(null === PC || void 0 === PC ? void 0 : PC.steps, hC),
          mouseMoves: AC(null === PC || void 0 === PC ? void 0 : PC.events, kC, 1),
          frames: AC(null === PC || void 0 === PC ? void 0 : PC.frames, QC),
          cameraSets: AC(null === PC || void 0 === PC ? void 0 : PC.cameraSets, rC),
          pageChanges: AC(null === PC || void 0 === PC ? void 0 : PC.changes, yC)
        }
      }
      save(CC) {
        const DC = JSON.stringify(this.toJson(performance.now(), CC));
        (0, aC.d)(new Blob([DC], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38432: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      LOOK_DEBUG_HEADER: () => bC,
      endLookDebugTake: () => iC,
      noteLookDroppedCopy: () => XC,
      saveLookCapture: () => RC,
      startLookDebug: () => yC
    });
    var oC = lC(5932),
      aC = lC(4101),
      PC = lC(2178);
    const AC = new Map(Object.entries(oC.h).map((CC => {
      let [DC, lC] = CC;
      return [lC, DC]
    })));

    function KC(CC) {
      return (0, PC.H)(CC).toFixed(1)
    }

    function LC(CC, DC) {
      return `camera set by ${AC.get(CC[DC+1])}: heading ${`${KC(CC[DC+2])} -> ${KC(CC[DC+4])}`} deg, pitch ${`${KC(CC[DC+3])} -> ${KC(CC[DC+5])}`} deg, at ${CC[DC].toFixed(1)} ms`
    }
    var vC = lC(38441);
    const bC = 2;

    function cC(CC) {
      return Number.isFinite(CC) ? String(Math.round(10 * CC) / 10) : String(CC)
    }

    function hC(CC) {
      return Number.isFinite(CC) ? CC.toFixed(1) : String(CC)
    }
    class kC {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.RV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Uy = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.RV > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.RV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class QC {
      constructor() {
        var CC = this;
        this.topicOn = (0, aC.s)("look"), this.remote = (0, aC.v)(), this.tally = new kC, this.takes = null, this.started = !1, this.record = function(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (vC.l.step(DC, lC), !CC.topicOn) return;
          const oC = DC[lC],
            aC = DC[lC + 1],
            PC = DC[lC + 2],
            AC = DC[lC + 3],
            KC = DC[lC + 4],
            LC = DC[lC + 5],
            bC = DC[lC + 6],
            kC = DC[lC + 7],
            QC = DC[lC + 8],
            rC = DC[lC + 9],
            yC = CC.tally;
          switch (yC.frames++, bC) {
            case vC.k.idle:
              return void yC.idle++;
            case vC.k.Uy:
              return void yC.Uy++;
            case vC.k.sV:
              return yC.lockSkips++, void(0 === PC && 0 === AC || CC.outlier(`lock skip dropped raw (${cC(PC)}, ${cC(AC)}) at ${hC(oC)} ms`))
          }
          yC.looked++, Number.isFinite(aC) && (yC.dtMin = Math.min(yC.dtMin, aC), yC.dtMax = Math.max(yC.dtMax, aC), yC.dtSum += aC, aC > 0 && (yC.peakRate = Math.max(yC.peakRate, Math.hypot(KC, LC) / aC))), yC.raw[0] += PC, yC.raw[1] += AC, yC.turned[0] += KC, yC.turned[1] += LC;
          const iC = Math.abs(PC) > rC || Math.abs(AC) > rC,
            XC = `raw (${cC(PC)}, ${cC(AC)}) over ${hC(aC)} ms, limit ${cC(rC)}, filter v (${kC.toFixed(3)}, ${QC.toFixed(3)}) px/ms, at ${hC(oC)} ms`;
          bC === vC.k.RV ? (yC.RV++, CC.outlier(`spike put right: ${XC} -> turned (${cC(KC)}, ${cC(LC)})`)) : iC ? (yC.pastLimit++, CC.outlier(`kept past limit: ${XC}`)) : aC > 50 && (yC.longFrames++, CC.remote || CC.outlier(`long frame: ${XC}, turned in full`))
        }, this.onMouseMove = CC => {
          const DC = null !== document.pointerLockElement;
          if (vC.l.mouseMove(CC, DC), !this.topicOn) return;
          const lC = this.tally,
            {
              movementX: oC,
              movementY: aC
            } = CC;
          lC.events++;
          const PC = Math.max(Math.abs(oC), Math.abs(aC));
          lC.eventMax = Math.max(lC.eventMax, PC), PC >= 200 && (lC.bigEvents++, this.eventOutlier(`big mousemove (${oC}, ${aC}) at ${hC(CC.timeStamp)} ms, lock ${DC?"eK":"free"}`))
        }, this.onLockChange = () => {
          const CC = document.pointerLockElement;
          CC ? vC.l.lockGained() : vC.l.change(vC.c.lockLost), this.topicOn && (0, aC.m)("look", `pointer lock ${CC?`gained (${CC.tagName.toLowerCase()})`:"lost"} at ${hC(performance.now())} ms`)
        }, this.onLockError = () => {
          vC.l.change(vC.c.lockError), this.topicOn && (0, aC.m)("look", `pointer lock request failed at ${hC(performance.now())} ms`)
        }, this.onVisibility = () => {
          vC.l.change("hidden" === document.visibilityState ? vC.c.hidden : vC.c.visible), this.topicOn && (0, aC.m)("look", `page ${document.visibilityState} at ${hC(performance.now())} ms`)
        }, this.onFocus = () => {
          vC.l.change(vC.c.focus)
        }, this.onBlur = () => {
          vC.l.change(vC.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const CC = this.tally;
          if (this.tally = new kC, !CC.moved() || this.remote && !CC.hasEvent()) return;
          const DC = CC.looked > 0 ? CC.dtSum / CC.looked : NaN,
            lC = [`${CC.frames} frames (${CC.looked} looked, ${CC.idle} idle${"wasm"===vC.l.client?`, ${CC.Uy} carried`:""})`, `dt avg ${hC(DC)} min ${hC(CC.dtMin)} max ${hC(CC.dtMax)}, ${CC.longFrames} long`, `${CC.events} mousemoves (max ${cC(CC.eventMax)} px, ${CC.bigEvents} big)`, `raw (${cC(CC.raw[0])}, ${cC(CC.raw[1])}) turned (${cC(CC.turned[0])}, ${cC(CC.turned[1])})`, `peak ${CC.peakRate.toFixed(2)} px/ms`, `put right ${CC.RV}, past limit ${CC.pastLimit}, lock skips ${CC.lockSkips}`, "lock " + (document.pointerLockElement ? "eK" : "free")];
          CC.dropped > 0 && lC.push(`${CC.dropped} doubled spike copies dropped`), CC.cameraSets > 0 && lC.push(`${CC.cameraSets} camera sets`), CC.cameraSetsLost > 0 && lC.push(`${CC.cameraSetsLost} camera set records lost`), CC.lost > 0 && lC.push(`${CC.lost} records lost`), CC.suppressed > 0 && lC.push(`${CC.suppressed} outlier lines not shown`), (0, aC.m)("look", `1s: ${lC.join("; ")}`)
        }
      }
      start(CC, DC) {
        if (vC.l.start(CC, null !== document.pointerLockElement), this.takes = DC, this.topicOn) {
          const {
            screen: DC
          } = window;
          (0, aC.m)("look", `start: ${CC} client, dpr ${window.devicePixelRatio}, screen ${DC.width}x${DC.height}, pointer lock ${document.pointerLockElement?"eK":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, aC.j)("look", (() => vC.l.dumpText())))
      }
      outlier(CC) {
        const DC = this.tally;
        DC.outliers >= 20 ? DC.suppressed++ : (DC.outliers++, (0, aC.m)("look", CC))
      }
      eventOutlier(CC) {
        const DC = this.tally;
        DC.eventLines >= 10 ? DC.suppressed++ : (DC.eventLines++, (0, aC.m)("look", CC))
      }
      takeRecords() {
        if (null === this.takes) return;
        const CC = this.takes.look();
        if (CC.length >= bC) {
          this.counted(vC.c.stepsLost, CC[0]), this.counted(vC.c.droppedCopies, CC[1]);
          for (let DC = bC; DC + vC.g <= CC.length; DC += vC.g) this.record(CC, DC)
        }
        const DC = this.takes.cameraSets();
        if (DC.length >= oC.b) {
          this.counted(vC.c.cameraSetsLost, DC[0]);
          for (let CC = oC.b; CC + oC.d <= DC.length; CC += oC.d) vC.l.cameraSet(DC, CC), this.topicOn && (this.tally.cameraSets++, this.outlier(LC(DC, CC)))
        }
      }
      droppedCopy() {
        this.counted(vC.c.droppedCopies, 1)
      }
      counted(CC, DC) {
        if (0 === DC) return;
        if (vC.l.change(CC, DC), !this.topicOn) return;
        const lC = this.tally;
        CC === vC.c.droppedCopies ? lC.dropped += DC : CC === vC.c.stepsLost ? lC.lost += DC : lC.cameraSetsLost += DC
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let rC = null;

    function yC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return rC ??= new QC, rC.start(CC, DC), rC.record
    }

    function iC() {
      var CC;
      null === (CC = rC) || void 0 === CC || CC.endTake()
    }

    function XC() {
      var CC;
      null === (CC = rC) || void 0 === CC || CC.droppedCopy()
    }
    async function RC(CC) {
      var DC;
      null === (DC = rC) || void 0 === DC || DC.takeRecords();
      const {
        clientHintsRead: oC,
        debugDeviceLines: aC
      } = await lC.e(35).then((() => lC(35686)));
      await oC, vC.l.save({
        ...CC,
        device: aC()
      })
    }
  },
  41146: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC
    });
    var oC = lC(29),
      aC = lC(1438),
      PC = lC(2636);
    const AC = "Reconnecting";
    class KC {
      constructor(CC) {
        this.hooks = CC, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = CC => {
          CC.persisted || this.leave()
        }, this.controller = new PC.i((DC => CC.reconnect(DC)), {
          isSessionLive: () => !this.ended && CC.isLive(),
          onPhaseChanged: CC => {
            this.onPhaseChanged(CC)
          },
          onReconnected: DC => {
            CC.onReconnected(DC)
          },
          onGaveUp: DC => {
            !this.ended && CC.isLive() && CC.onGaveUp(this.sessionBased, DC)
          }
        })
      }
      onInitialInfo(CC, DC) {
        this.graceMs = CC, this.sessionBased = DC
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(CC) {
        this.ended || this.controller.onConnectionLost(CC, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const CC = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          DC = this.controller.heldToken;
        this.end(), CC && "" !== DC && this.hooks.releaseSeat(DC)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(CC) {
        const DC = (0, PC.q)(CC);
        DC !== this.stopped && (this.stopped = DC, this.hooks.freeze(DC));
        const lC = "frozen" === CC || "resuming" === CC && this.frozen;
        lC && !this.frozen ? (0, aC.w)(AC, {
          overridesPause: !0
        }) : !lC && this.frozen && (0, aC.t)(AC), this.frozen = lC, this.setListening("connected" !== CC), oC.h.zb(PC.p, lC ? "frozen" : CC)
      }
      setListening(CC) {
        CC !== this.listening && (this.listening = CC, CC ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  41153: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(39776);
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = CC, this.now = DC, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var CC;
          const DC = this.now(),
            lC = DC - this.lastCheckAt <= 2e3;
          this.lastCheckAt = DC;
          const aC = "visible" === document.visibilityState;
          !aC || lC && this.wasVisible || (this.resumedAt = DC), this.wasVisible = aC, aC && null !== (CC = oC.b.serverSilenceExcused) && void 0 !== CC && CC.call(oC.b) ? this.lastHeardAt = DC : aC && DC - this.lastHeardAt > 12e3 && DC - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = DC(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  41170: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      g: () => kC
    });
    var oC = lC(1974),
      aC = lC(226),
      PC = lC(1941),
      AC = lC(2071),
      KC = lC(1321),
      LC = lC(157),
      vC = lC(1237);
    async function bC(CC, DC) {
      const {
        "3PSIDMCPP": lC
      } = await (0, vC.postJsonWithMetricsCookiesAndJsonResponse)(`${KC.clientSideServerUrls.indexUrl}/index/app-attestation`, DC, {
        retries: 0
      }, CC.getMetricsCookies());
      CC.setAppAttestedAuthJwt(lC)
    }
    async function cC(CC) {
      if ("mobileAndroid" === LC.siteUsed && await async function(CC) {
          try {
            return await bC(CC, {
              trafficCode: await CC.getTrafficCode()
            }), !0
          } catch (DC) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", DC), !1
          }
        }(CC)) return !0;
      try {
        const {
          token: DC
        } = await (0, AC.b)();
        return await bC(CC, {
          appCheckToken: DC
        }), !0
      } catch (DC) {
        return DC instanceof oC.e && "failed" === DC.code ? (console.warn("The app couldn't get an App Check token:", DC), CC.markAppAttestationTried()) : console.error("Failed to attest the app:", DC), !1
      }
    }
    async function hC(CC, DC) {
      return function(CC) {
        return "object" === typeof CC && null !== CC && CC.code === aC.b.VpnIp.code
      }(DC) && function(CC) {
        return PC.d.supports("appCheck") && CC.isLoggedIn() && !CC.hasTriedAppAttestation()
      }(CC) && await cC(CC)
    }
    async function kC(CC, DC) {
      try {
        return await DC()
      } catch (lC) {
        if (!await hC(CC, lC)) throw lC
      }
      return DC()
    }
  },
  41161: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      d: () => bC
    });
    var oC = lC(226),
      aC = lC(2096),
      PC = lC(1331),
      AC = lC(10335);
    const KC = [250, 500, 1e3, 2e3, 1250],
      LC = 406;

    function vC(CC) {
      if ("object" !== typeof CC || null === CC) return !1;
      const {
        code: DC,
        message: lC
      } = CC, aC = oC.b.duplicateLobbyNameError;
      return (DC === aC.code || DC === LC) && (lC === aC.text || lC === aC.text + oC.h)
    }
    async function bC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.b;
      for (let aC = 0;; aC++) {
        let AC;
        (0, PC.s)(DC);
        try {
          return await CC()
        } catch (oC) {
          if (AC = KC[aC], void 0 === AC || !vC(oC)) throw oC
        }
        await lC(AC, DC)
      }
    }
    const cC = new Set([oC.b.duplicateLobbyNameError.code, oC.b.lobbyCantBeCreated.code, oC.b.roomDisposedEarlyError.code, oC.b.roomDisposedLateError.code, oC.b.serverRoomLimitReached.code]);

    function hC(CC) {
      if (vC(CC)) return !0;
      const DC = (0, AC.g)(CC);
      return "number" === typeof DC && cC.has(DC)
    }
  },
  10321: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => LC
    });
    var oC = lC(382);

    function aC(CC) {
      if (!CC.startsWith("{")) return CC;
      let DC;
      try {
        DC = JSON.parse(CC)
      } catch {
        return CC
      }
      return function(CC) {
        if (null === (0, oC.Ge)(CC)) return !1;
        const {
          params: DC
        } = CC;
        return void 0 === DC || "object" === typeof DC && null !== DC && Object.values(DC).every((CC => "string" === typeof CC))
      }(DC) ? DC : CC
    }
    var PC = lC(1312),
      AC = lC(1386);

    function KC(CC) {
      return (0, PC.A)(AC.e.get().getCurrentLanguageCode(), CC.translationKey, CC.params)
    }

    function LC(CC) {
      const DC = aC(CC);
      return "string" === typeof DC ? DC : KC(DC)
    }

    function vC(CC) {
      const DC = aC(CC);
      return "string" === typeof DC ? DC : KC({
        translationKey: "moderation:kicked",
        params: {
          reason: KC(DC)
        }
      })
    }
  },
  38623: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      c: () => bC,
      d: () => kC,
      e: () => cC
    });
    var oC = lC(382),
      aC = lC(741),
      PC = lC(751),
      AC = lC(46);
    const KC = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      LC = "playSessionGameNameWithVariation",
      vC = "wasMatchmakePlayer";

    function bC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m;
      (0, PC.j)(CC, KC)
    }

    function cC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).setItem(vC, !0)
    }

    function hC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m;
      return (0, PC.c)(CC, KC)
    }

    function kC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.m;
      const lC = (0, PC.c)(DC, KC),
        bC = function(CC) {
          const DC = CC.getItem(LC);
          return "string" !== typeof DC ? null : DC
        }(DC),
        cC = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).getItem(vC)
        }(DC);
      let hC;
      return hC = null !== lC && null !== bC && (0, PC.g)(DC, KC) && function(CC, DC, lC) {
          const aC = (0, oC._b)(CC),
            PC = (0, oC._b)(DC),
            AC = (0, oC.Vb)(CC),
            KC = (0, oC.Vb)(DC);
          return !(aC !== PC || !lC) || aC === PC && AC === KC
        }(bC, CC, cC) ? lC : (0, aC.h)(), (0, PC.k)(DC, KC, hC), DC.setItem(LC, CC),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).removeItem(vC)
        }(DC), hC
    }
  },
  38617: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => xC,
      g: () => nC
    });
    var oC = lC(1180),
      aC = lC(235),
      PC = lC(378),
      AC = lC(710),
      KC = lC(382),
      LC = lC(1185),
      vC = lC(728),
      bC = lC(775),
      cC = lC(5573),
      hC = lC(125),
      kC = lC(157),
      QC = lC(2004),
      rC = lC(141),
      yC = lC(38623),
      iC = lC(46),
      XC = lC(748),
      RC = lC(714),
      EC = lC(38221);

    function xC() {
      var CC, DC;
      return [...null !== (CC = navigator.languages) && void 0 !== CC ? CC : [null !== (DC = navigator.language) && void 0 !== DC ? DC : "none"], "en-Gb"]
    }

    function nC(CC, DC, lC, nC, wC) {
      const uC = (0, oC.l)(DC) ? (0, oC.n)(DC) : null,
        jC = CC.isLoggedIn() && void 0 !== (0, aC.d)(PC.l, kC.siteUsed) ? (0, RC.i)() : null,
        SC = {
          cookies: (0, QC.getAllCookiesForGameNameWithVariation)(DC),
          isMobile: (0, hC.isMobile)(),
          isUsingCustomGameTexturePack: null !== uC && wC(uC),
          generalCookies: {
            joinDiscord: !!iC.i.getItem("DiscordPressed"),
            newGo: cC.e,
            ...CC.getMetricsCookies(),
            trafficCode: nC,
            compliance: hC.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, hC.getBrowserName)(),
            version: (0, hC.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, hC.getPlatformType)(),
            deviceType: (0, rC.c)()
          },
          isLoggedIn: CC.isLoggedIn(),
          lobbyName: lC,
          languages: xC(),
          version: AC.c,
          siteUsed: kC.siteUsed,
          subsiteUsed: kC.subsiteUsed,
          playSessionId: (0, yC.d)(DC),
          visitSessionId: (0, XC.getVisitSessionId)(),
          clientReason: vC.y.reason,
          budgetBasis: (0, EC.j)(),
          ...null !== bC.t && {
            diagClaim: bC.t.claimId
          },
          ...null !== jC && {
            webGpuLoss: jC
          }
        };
      return null !== uC && (0, KC.Sc)(uC) ? (SC.lobbyName = (0, oC.h)(uC, (0, oC.m)(DC), lC), {
        roomName: `classic_${LC.d}`,
        joinOptions: SC
      }) : {
        roomName: DC,
        joinOptions: SC
      }
    }
  },
  41178: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => kC,
      g: () => hC
    });
    const oC = "ue:",
      aC = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      PC = "[A-Za-z0-9]{1,24}",
      AC = 15,
      KC = new RegExp(`^${PC}$`);
    new RegExp(`^${oC}(${[...aC,"other"].join("|")}):(?:n|k(${PC})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function LC(CC, DC, lC, PC, LC) {
      const vC = "string" === typeof CC && aC.includes(CC) ? CC : "other";
      let bC = "n";
      return "string" === typeof DC ? bC = KC.test(DC) ? `k${DC}` : "n" : "number" === typeof lC && Number.isInteger(lC) && lC >= 0 && lC <= AC && (bC = `b${lC}`), `${oC}${vC}:${bC}:${PC?1:0}${LC?1:0}`
    }
    var vC = lC(1920),
      bC = lC(2011);
    let cC = null;

    function hC(CC) {
      const DC = CC instanceof Element && CC !== document.body && CC !== document.documentElement && !(0, vC.r)(CC) && !CC.closest("#root");
      return {
        editable: (0, bC.b)(CC),
        outsideView: DC
      }
    }

    function kC(CC) {
      return cC ??= function(CC) {
        try {
          const {
            editable: DC,
            outsideView: lC
          } = hC(CC.target), oC = CC;
          return LC(CC.type, oC.code, oC.button, DC, lC)
        } catch {
          return LC(null, null, null, !1, !1)
        }
      }(CC), cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);