export const id = 187;
export const ids = [187];
export const modules = {
  41652: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => Ne
    });
    var Be = Pe(26);
    let fe = !1;

    function Ee() {
      return fe
    }

    function Ne(ee) {
      fe !== ee && (fe = ee, Be.i.cU("replayViewer|videoExportChanged"))
    }
  },
  38830: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      i: () => Qe,
      k: () => ge,
      m: () => Fe,
      q: () => Ze
    });
    var Be = Pe(669),
      fe = Pe(2047),
      Ee = Pe(5949);
    class Ne {
      constructor(ee, Me) {
        this.width = ee, this.TK = Me, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Me)
      }
      push(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = this.data,
          Be = this.next * this.width;
        for (let fe = 0; fe < this.width; fe++) Pe[Be + fe] = ee[Me + fe];
        this.next = (this.next + 1) % this.TK, this.size = Math.min(this.size + 1, this.TK)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Pe = [],
          Be = (this.next - this.size + this.TK) % this.TK;
        for (let fe = 0; fe < this.size; fe++) {
          const Ee = (Be + fe) % this.TK * this.width;
          this.data[Ee + ee] >= Me && Pe.push(Array.from(this.data.subarray(Ee, Ee + this.width)))
        }
        return Pe
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const Qe = 10,
      Fe = {
        idle: 0,
        hU: 1,
        UW: 2,
        iW: 3,
        rO: 4
      },
      ge = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ue = {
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
      Ke = 12e3,
      ke = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      ie = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      de = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      me = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Oe = ["nowMs", "change", "count"];

    function Re(ee) {
      return "js" === ee ? Ue.jsClient : Ue.wasmClient
    }
    class ue {
      constructor() {
        this.steps = new Ne(Qe, Ke), this.events = new Ne(ie.length, Ke), this.frames = new Ne(de.length, Ke), this.cameraSets = new Ne(Ee.g, 256), this.changes = new Ne(Oe.length, 256)
      }
    }
    const Ze = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(ie.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Me) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Re(ee)) : Me && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ue.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ue, null !== this.startedClient && this.changeAt(this.startedAtMs, Re(this.startedClient), 1))
      }
      step(ee, Me) {
        var Pe;
        ee[Me + 6] !== Fe.rO && (null === (Pe = this.rings) || void 0 === Pe || Pe.steps.push(ee, Me))
      }
      cameraSet(ee, Me) {
        var Pe;
        null === (Pe = this.rings) || void 0 === Pe || Pe.cameraSets.push(ee, Me)
      }
      mouseMove(ee, Me) {
        const Pe = this.rings;
        if (null === Pe) return;
        const Be = this.sample;
        Be[0] = ee.timeStamp, Be[1] = performance.now(), Be[2] = ee.movementX, Be[3] = ee.movementY, Be[4] = Me ? 1 : 0, Pe.events.push(Be)
      }
      frame(ee, Me, Pe, Be) {
        const fe = this.rings;
        if (null === fe || Be === ge.none) return;
        const Ee = this.sample;
        Ee[0] = performance.now(), Ee[1] = ee, Ee[2] = Me, Ee[3] = Pe, Ee[4] = Be, fe.frames.push(Ee)
      }
      change(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Me)
      }
      changeAt(ee, Me, Pe) {
        const Be = this.rings;
        if (null === Be) return;
        const fe = this.sample;
        fe[0] = ee, fe[1] = Me, fe[2] = Pe, Be.changes.push(fe)
      }
      dumpText() {
        var ee, Me;
        const Pe = this.rings;
        return [`look records (${this.startedClient}): ${ke.join(",")}`, ...null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${ie.join(",")}`, ...null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.events.lines()) && void 0 !== Me ? Me : []].join("\n")
      }
      toJson(ee, Me) {
        var Pe;
        const fe = ee - 6e4,
          Ee = this.rings,
          Ne = function(ee, Me) {
            var Pe;
            let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ee = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.rows(Be, fe)) && void 0 !== Pe ? Pe : [];
            return {
              columns: Me,
              fromMs: 0 === Ee.length ? null : Ee[0][Be],
              rows: Ee
            }
          };
        return {
          version: Be.d,
          client: null !== (Pe = this.startedClient) && void 0 !== Pe ? Pe : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ee,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ER: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Me,
          outcomes: Fe,
          frameKinds: ge,
          changes: Ue,
          lookSteps: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.steps, ke),
          mouseMoves: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.events, ie, 1),
          frames: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.frames, de),
          cameraSets: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.cameraSets, me),
          pageChanges: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.changes, Oe)
        }
      }
      save(ee) {
        const Me = JSON.stringify(this.toJson(performance.now(), ee));
        (0, fe.d)(new Blob([Me], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38826: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      LOOK_DEBUG_HEADER: () => Ue,
      endLookDebugTake: () => Re,
      noteLookDroppedCopy: () => ue,
      saveLookCapture: () => Ze,
      startLookDebug: () => Oe
    });
    var Be = Pe(5949),
      fe = Pe(4115),
      Ee = Pe(2239);
    const Ne = new Map(Object.entries(Be.k).map((ee => {
      let [Me, Pe] = ee;
      return [Pe, Me]
    })));

    function Qe(ee) {
      return (0, Ee.F)(ee).toFixed(1)
    }

    function Fe(ee, Me) {
      return `camera set by ${Ne.get(ee[Me+1])}: heading ${`${Qe(ee[Me+2])} -> ${Qe(ee[Me+4])}`} deg, pitch ${`${Qe(ee[Me+3])} -> ${Qe(ee[Me+5])}`} deg, at ${ee[Me].toFixed(1)} ms`
    }
    var ge = Pe(38830);
    const Ue = 2;

    function Ke(ee) {
      return Number.isFinite(ee) ? String(Math.round(10 * ee) / 10) : String(ee)
    }

    function ke(ee) {
      return Number.isFinite(ee) ? ee.toFixed(1) : String(ee)
    }
    class ie {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.rO = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class de {
      constructor() {
        var ee = this;
        this.topicOn = (0, fe.o)("look"), this.remote = (0, fe.s)(), this.tally = new ie, this.takes = null, this.started = !1, this.record = function(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (ge.q.step(Me, Pe), !ee.topicOn) return;
          const Be = Me[Pe],
            fe = Me[Pe + 1],
            Ee = Me[Pe + 2],
            Ne = Me[Pe + 3],
            Qe = Me[Pe + 4],
            Fe = Me[Pe + 5],
            Ue = Me[Pe + 6],
            ie = Me[Pe + 7],
            de = Me[Pe + 8],
            me = Me[Pe + 9],
            Oe = ee.tally;
          switch (Oe.frames++, Ue) {
            case ge.m.idle:
              return void Oe.idle++;
            case ge.m.rO:
              return void Oe.rO++;
            case ge.m.iW:
              return Oe.lockSkips++, void(0 === Ee && 0 === Ne || ee.outlier(`lock skip dropped raw (${Ke(Ee)}, ${Ke(Ne)}) at ${ke(Be)} ms`))
          }
          Oe.looked++, Number.isFinite(fe) && (Oe.dtMin = Math.min(Oe.dtMin, fe), Oe.dtMax = Math.max(Oe.dtMax, fe), Oe.dtSum += fe, fe > 0 && (Oe.peakRate = Math.max(Oe.peakRate, Math.hypot(Qe, Fe) / fe))), Oe.raw[0] += Ee, Oe.raw[1] += Ne, Oe.turned[0] += Qe, Oe.turned[1] += Fe;
          const Re = Math.abs(Ee) > me || Math.abs(Ne) > me,
            ue = `raw (${Ke(Ee)}, ${Ke(Ne)}) over ${ke(fe)} ms, limit ${Ke(me)}, filter v (${ie.toFixed(3)}, ${de.toFixed(3)}) px/ms, at ${ke(Be)} ms`;
          Ue === ge.m.UW ? (Oe.UW++, ee.outlier(`spike put right: ${ue} -> turned (${Ke(Qe)}, ${Ke(Fe)})`)) : Re ? (Oe.pastLimit++, ee.outlier(`kept past limit: ${ue}`)) : fe > 50 && (Oe.longFrames++, ee.remote || ee.outlier(`long frame: ${ue}, turned in full`))
        }, this.onMouseMove = ee => {
          const Me = null !== document.pointerLockElement;
          if (ge.q.mouseMove(ee, Me), !this.topicOn) return;
          const Pe = this.tally,
            {
              movementX: Be,
              movementY: fe
            } = ee;
          Pe.events++;
          const Ee = Math.max(Math.abs(Be), Math.abs(fe));
          Pe.eventMax = Math.max(Pe.eventMax, Ee), Ee >= 200 && (Pe.bigEvents++, this.eventOutlier(`big mousemove (${Be}, ${fe}) at ${ke(ee.timeStamp)} ms, lock ${Me?"Gg":"free"}`))
        }, this.onLockChange = () => {
          const ee = document.pointerLockElement;
          ee ? ge.q.lockGained() : ge.q.change(ge.e.lockLost), this.topicOn && (0, fe.j)("look", `pointer lock ${ee?`gained (${ee.tagName.toLowerCase()})`:"lost"} at ${ke(performance.now())} ms`)
        }, this.onLockError = () => {
          ge.q.change(ge.e.lockError), this.topicOn && (0, fe.j)("look", `pointer lock request failed at ${ke(performance.now())} ms`)
        }, this.onVisibility = () => {
          ge.q.change("hidden" === document.visibilityState ? ge.e.hidden : ge.e.visible), this.topicOn && (0, fe.j)("look", `page ${document.visibilityState} at ${ke(performance.now())} ms`)
        }, this.onFocus = () => {
          ge.q.change(ge.e.focus)
        }, this.onBlur = () => {
          ge.q.change(ge.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ee = this.tally;
          if (this.tally = new ie, !ee.moved() || this.remote && !ee.hasEvent()) return;
          const Me = ee.looked > 0 ? ee.dtSum / ee.looked : NaN,
            Pe = [`${ee.frames} frames (${ee.looked} looked, ${ee.idle} idle${"wasm"===ge.q.client?`, ${ee.rO} carried`:""})`, `dt avg ${ke(Me)} min ${ke(ee.dtMin)} max ${ke(ee.dtMax)}, ${ee.longFrames} long`, `${ee.events} mousemoves (max ${Ke(ee.eventMax)} px, ${ee.bigEvents} big)`, `raw (${Ke(ee.raw[0])}, ${Ke(ee.raw[1])}) turned (${Ke(ee.turned[0])}, ${Ke(ee.turned[1])})`, `peak ${ee.peakRate.toFixed(2)} px/ms`, `put right ${ee.UW}, past limit ${ee.pastLimit}, lock skips ${ee.lockSkips}`, "lock " + (document.pointerLockElement ? "Gg" : "free")];
          ee.dropped > 0 && Pe.push(`${ee.dropped} doubled spike copies dropped`), ee.cameraSets > 0 && Pe.push(`${ee.cameraSets} camera sets`), ee.cameraSetsLost > 0 && Pe.push(`${ee.cameraSetsLost} camera set records lost`), ee.lost > 0 && Pe.push(`${ee.lost} records lost`), ee.suppressed > 0 && Pe.push(`${ee.suppressed} outlier lines not shown`), (0, fe.j)("look", `1s: ${Pe.join("; ")}`)
        }
      }
      start(ee, Me) {
        if (ge.q.start(ee, null !== document.pointerLockElement), this.takes = Me, this.topicOn) {
          const {
            screen: Me
          } = window;
          (0, fe.j)("look", `start: ${ee} client, dpr ${window.devicePixelRatio}, screen ${Me.width}x${Me.height}, pointer lock ${document.pointerLockElement?"Gg":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, fe.g)("look", (() => ge.q.dumpText())))
      }
      outlier(ee) {
        const Me = this.tally;
        Me.outliers >= 20 ? Me.suppressed++ : (Me.outliers++, (0, fe.j)("look", ee))
      }
      eventOutlier(ee) {
        const Me = this.tally;
        Me.eventLines >= 10 ? Me.suppressed++ : (Me.eventLines++, (0, fe.j)("look", ee))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ee = this.takes.look();
        if (ee.length >= Ue) {
          this.counted(ge.e.stepsLost, ee[0]), this.counted(ge.e.droppedCopies, ee[1]);
          for (let Me = Ue; Me + ge.i <= ee.length; Me += ge.i) this.record(ee, Me)
        }
        const Me = this.takes.cameraSets();
        if (Me.length >= Be.c) {
          this.counted(ge.e.cameraSetsLost, Me[0]);
          for (let ee = Be.c; ee + Be.g <= Me.length; ee += Be.g) ge.q.cameraSet(Me, ee), this.topicOn && (this.tally.cameraSets++, this.outlier(Fe(Me, ee)))
        }
      }
      droppedCopy() {
        this.counted(ge.e.droppedCopies, 1)
      }
      counted(ee, Me) {
        if (0 === Me) return;
        if (ge.q.change(ee, Me), !this.topicOn) return;
        const Pe = this.tally;
        ee === ge.e.droppedCopies ? Pe.dropped += Me : ee === ge.e.stepsLost ? Pe.lost += Me : Pe.cameraSetsLost += Me
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let me = null;

    function Oe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return me ??= new de, me.start(ee, Me), me.record
    }

    function Re() {
      var ee;
      null === (ee = me) || void 0 === ee || ee.endTake()
    }

    function ue() {
      var ee;
      null === (ee = me) || void 0 === ee || ee.droppedCopy()
    }
    async function Ze(ee) {
      var Me;
      null === (Me = me) || void 0 === Me || Me.takeRecords();
      const {
        clientHintsRead: Be,
        debugDeviceLines: fe
      } = await Pe.e(37).then((() => Pe(35959)));
      await Be, ge.q.save({
        ...ee,
        device: fe()
      })
    }
  },
  41621: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe
    });
    var Be = Pe(26),
      fe = Pe(1465),
      Ee = Pe(2672);
    const Ne = "Reconnecting";
    class Qe {
      constructor(ee) {
        this.hooks = ee, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ee => {
          ee.persisted || this.leave()
        }, this.controller = new Ee.f((Me => ee.reconnect(Me)), {
          isSessionLive: () => !this.ended && ee.isLive(),
          onPhaseChanged: ee => {
            this.onPhaseChanged(ee)
          },
          onReconnected: Me => {
            ee.onReconnected(Me)
          },
          onGaveUp: Me => {
            !this.ended && ee.isLive() && ee.onGaveUp(this.sessionBased, Me)
          }
        })
      }
      onInitialInfo(ee, Me) {
        this.graceMs = ee, this.sessionBased = Me
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ee) {
        this.ended || this.controller.onConnectionLost(ee, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ee = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Me = this.controller.heldToken;
        this.end(), ee && "" !== Me && this.hooks.releaseSeat(Me)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ee) {
        const Me = (0, Ee.t)(ee);
        Me !== this.stopped && (this.stopped = Me, this.hooks.freeze(Me));
        const Pe = "frozen" === ee || "resuming" === ee && this.frozen;
        Pe && !this.frozen ? (0, fe.y)(Ne, {
          overridesPause: !0
        }) : !Pe && this.frozen && (0, fe.v)(Ne), this.frozen = Pe, this.setListening("connected" !== ee), Be.i.cU(Ee.q, Pe ? "frozen" : ee)
      }
      setListening(ee) {
        ee !== this.listening && (this.listening = ee, ee ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  41629: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(40179);
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ee, this.now = Me, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ee;
          const Me = this.now(),
            Pe = Me - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Me;
          const fe = "visible" === document.visibilityState;
          !fe || Pe && this.wasVisible || (this.resumedAt = Me), this.wasVisible = fe, fe && null !== (ee = Be.d.serverSilenceExcused) && void 0 !== ee && ee.call(Be.d) ? this.lastHeardAt = Me : fe && Me - this.lastHeardAt > 12e3 && Me - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Me(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  41639: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      f: () => ie
    });
    var Be = Pe(1995),
      fe = Pe(219),
      Ee = Pe(1962),
      Ne = Pe(2117),
      Qe = Pe(1363),
      Fe = Pe(151),
      ge = Pe(1276);
    async function Ue(ee, Me) {
      const {
        "3PSIDMCPP": Pe
      } = await (0, ge.postJsonWithMetricsCookiesAndJsonResponse)(`${Qe.clientSideServerUrls.indexUrl}/index/app-attestation`, Me, {
        retries: 0
      }, ee.getMetricsCookies());
      ee.setAppAttestedAuthJwt(Pe)
    }
    async function Ke(ee) {
      if ("mobileAndroid" === Fe.siteUsed && await async function(ee) {
          try {
            return await Ue(ee, {
              trafficCode: await ee.getTrafficCode()
            }), !0
          } catch (Me) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Me), !1
          }
        }(ee)) return !0;
      try {
        const {
          token: Me
        } = await (0, Ne.c)();
        return await Ue(ee, {
          appCheckToken: Me
        }), !0
      } catch (Me) {
        return Me instanceof Be.c && "failed" === Me.code ? (console.warn("The app couldn't get an App Check token:", Me), ee.markAppAttestationTried()) : console.error("Failed to attest the app:", Me), !1
      }
    }
    async function ke(ee, Me) {
      return function(ee) {
        return "object" === typeof ee && null !== ee && ee.code === fe.c.VpnIp.code
      }(Me) && function(ee) {
        return Ee.e.supports("appCheck") && ee.isLoggedIn() && !ee.hasTriedAppAttestation()
      }(ee) && await Ke(ee)
    }
    async function ie(ee, Me) {
      try {
        return await Me()
      } catch (Pe) {
        if (!await ke(ee, Pe)) throw Pe
      }
      return Me()
    }
  },
  41635: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke,
      c: () => Ue
    });
    var Be = Pe(219),
      fe = Pe(2150),
      Ee = Pe(1378),
      Ne = Pe(10404);
    const Qe = [250, 500, 1e3, 2e3, 1250],
      Fe = 406;

    function ge(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const {
        code: Me,
        message: Pe
      } = ee, fe = Be.c.duplicateLobbyNameError;
      return (Me === fe.code || Me === Fe) && (Pe === fe.text || Pe === fe.text + Be.l)
    }
    async function Ue(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.b;
      for (let fe = 0;; fe++) {
        let Ne;
        (0, Ee.u)(Me);
        try {
          return await ee()
        } catch (Be) {
          if (Ne = Qe[fe], void 0 === Ne || !ge(Be)) throw Be
        }
        await Pe(Ne, Me)
      }
    }
    const Ke = new Set([Be.c.duplicateLobbyNameError.code, Be.c.lobbyCantBeCreated.code, Be.c.roomDisposedEarlyError.code, Be.c.roomDisposedLateError.code, Be.c.serverRoomLimitReached.code]);

    function ke(ee) {
      if (ge(ee)) return !0;
      const Me = (0, Ne.g)(ee);
      return "number" === typeof Me && Ke.has(Me)
    }
  },
  10391: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      e: () => Fe
    });
    var Be = Pe(349);

    function fe(ee) {
      if (!ee.startsWith("{")) return ee;
      let Me;
      try {
        Me = JSON.parse(ee)
      } catch {
        return ee
      }
      return function(ee) {
        if (null === (0, Be.Pe)(ee)) return !1;
        const {
          params: Me
        } = ee;
        return void 0 === Me || "object" === typeof Me && null !== Me && Object.values(Me).every((ee => "string" === typeof ee))
      }(Me) ? Me : ee
    }
    var Ee = Pe(1355),
      Ne = Pe(1415);

    function Qe(ee) {
      return (0, Ee.v)(Ne.e.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
    }

    function Fe(ee) {
      const Me = fe(ee);
      return "string" === typeof Me ? Me : Qe(Me)
    }

    function ge(ee) {
      const Me = fe(ee);
      return "string" === typeof Me ? Me : Qe({
        translationKey: "moderation:kicked",
        params: {
          reason: Qe(Me)
        }
      })
    }
  },
  38992: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      f: () => Ue,
      h: () => ie,
      k: () => Ke
    });
    var Be = Pe(349),
      fe = Pe(704),
      Ee = Pe(719),
      Ne = Pe(36);
    const Qe = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Fe = "playSessionGameNameWithVariation",
      ge = "wasMatchmakePlayer";

    function Ue() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l;
      (0, Ee.f)(ee, Qe)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).setItem(ge, !0)
    }

    function ke() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l;
      return (0, Ee.c)(ee, Qe)
    }

    function ie(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne.l;
      const Pe = (0, Ee.c)(Me, Qe),
        Ue = function(ee) {
          const Me = ee.getItem(Fe);
          return "string" !== typeof Me ? null : Me
        }(Me),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).getItem(ge)
        }(Me);
      let ke;
      return ke = null !== Pe && null !== Ue && (0, Ee.d)(Me, Qe) && function(ee, Me, Pe) {
          const fe = (0, Be.Sb)(ee),
            Ee = (0, Be.Sb)(Me),
            Ne = (0, Be.Mb)(ee),
            Qe = (0, Be.Mb)(Me);
          return !(fe !== Ee || !Pe) || fe === Ee && Ne === Qe
        }(Ue, ee, Ke) ? Pe : (0, fe.d)(), (0, Ee.h)(Me, Qe, ke), Me.setItem(Fe, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).removeItem(ge)
        }(Me), ke
    }
  },
  38984: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      f: () => De
    });
    var Be = Pe(1211),
      fe = Pe(228),
      Ee = Pe(347),
      Ne = Pe(669),
      Qe = Pe(3112),
      Fe = Pe(349),
      ge = Pe(1218),
      Ue = Pe(696),
      Ke = Pe(740),
      ke = Pe(5509),
      ie = Pe(105),
      de = Pe(151),
      me = Pe(2034),
      Oe = Pe(126),
      Re = Pe(38992),
      ue = Pe(36),
      Ze = Pe(712),
      Se = Pe(675),
      re = Pe(38601);

    function Ie() {
      var ee, Me;
      return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Me = navigator.language) && void 0 !== Me ? Me : "none"], "en-Gb"]
    }

    function De(ee, Me, Pe, De, be) {
      const ve = (0, Be.m)(Me) ? (0, Be.s)(Me) : null,
        ne = ee.isLoggedIn() && void 0 !== (0, fe.c)(Ee.o, de.siteUsed) ? (0, Se.f)() : null,
        Ae = {
          cookies: (0, me.getAllCookiesForGameNameWithVariation)(Me),
          isMobile: (0, ie.isMobile)(),
          isUsingCustomGameTexturePack: null !== ve && be(ve),
          generalCookies: {
            joinDiscord: !!ue.k.getItem("DiscordPressed"),
            newGo: ke.e,
            ...ee.getMetricsCookies(),
            trafficCode: De,
            compliance: ie.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ie.getBrowserName)(),
            version: (0, ie.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ie.getPlatformType)(),
            deviceType: (0, Oe.b)()
          },
          isLoggedIn: ee.isLoggedIn(),
          lobbyName: Pe,
          languages: Ie(),
          version: Ne.d,
          siteUsed: de.siteUsed,
          subsiteUsed: de.subsiteUsed,
          playSessionId: (0, Re.h)(Me),
          visitSessionId: (0, Ze.getVisitSessionId)(),
          clientReason: Ue.v.reason,
          budgetBasis: (0, re.f)(),
          utcOffsetMinutes: (0, Qe.j)(),
          ...null !== Ke.o && {
            diagClaim: Ke.o.claimId
          },
          ...null !== ne && {
            webGpuLoss: ne
          }
        };
      return null !== ve && (0, Fe.Fc)(ve) ? (Ae.lobbyName = (0, Be.i)(ve, (0, Be.p)(Me), Pe), {
        roomName: `classic_${ge.f}`,
        joinOptions: Ae
      }) : {
        roomName: Me,
        joinOptions: Ae
      }
    }
  },
  41650: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie,
      e: () => ke
    });
    const Be = "ue:",
      fe = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Ee = "[A-Za-z0-9]{1,24}",
      Ne = 15,
      Qe = new RegExp(`^${Ee}$`);
    new RegExp(`^${Be}(${[...fe,"other"].join("|")}):(?:n|k(${Ee})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function Fe(ee, Me, Pe, Ee, Fe) {
      const ge = "string" === typeof ee && fe.includes(ee) ? ee : "other";
      let Ue = "n";
      return "string" === typeof Me ? Ue = Qe.test(Me) ? `k${Me}` : "n" : "number" === typeof Pe && Number.isInteger(Pe) && Pe >= 0 && Pe <= Ne && (Ue = `b${Pe}`), `${Be}${ge}:${Ue}:${Ee?1:0}${Fe?1:0}`
    }
    var ge = Pe(1938),
      Ue = Pe(2041);
    let Ke = null;

    function ke(ee) {
      const Me = ee instanceof Element && ee !== document.body && ee !== document.documentElement && !(0, ge.q)(ee) && !ee.closest("#root");
      return {
        editable: (0, Ue.d)(ee),
        outsideView: Me
      }
    }

    function ie(ee) {
      return Ke ??= function(ee) {
        try {
          const {
            editable: Me,
            outsideView: Pe
          } = ke(ee.target), Be = ee;
          return Fe(ee.type, Be.code, Be.button, Me, Pe)
        } catch {
          return Fe(null, null, null, !1, !1)
        }
      }(ee), Ke
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);