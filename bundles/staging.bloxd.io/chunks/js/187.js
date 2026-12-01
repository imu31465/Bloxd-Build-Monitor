export const id = 187;
export const ids = [187];
export const modules = {
  41420: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      e: () => Cr
    });
    var pr = tr(33);
    let sr = !1;

    function Kr() {
      return sr
    }

    function Cr(rr) {
      sr !== rr && (sr = rr, pr.l.qN("replayViewer|videoExportChanged"))
    }
  },
  38539: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => br,
      g: () => Sr,
      h: () => kr,
      l: () => wr
    });
    var pr = tr(677),
      sr = tr(2017),
      Kr = tr(6082);
    class Cr {
      constructor(rr, Lr) {
        this.width = rr, this.Ky = Lr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Lr)
      }
      push(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = this.data,
          pr = this.next * this.width;
        for (let sr = 0; sr < this.width; sr++) tr[pr + sr] = rr[Lr + sr];
        this.next = (this.next + 1) % this.Ky, this.size = Math.min(this.size + 1, this.Ky)
      }
      rows() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const tr = [],
          pr = (this.next - this.size + this.Ky) % this.Ky;
        for (let sr = 0; sr < this.size; sr++) {
          const Kr = (pr + sr) % this.Ky * this.width;
          this.data[Kr + rr] >= Lr && tr.push(Array.from(this.data.subarray(Kr, Kr + this.width)))
        }
        return tr
      }
      lines() {
        return this.rows().map((rr => rr.join(",")))
      }
    }
    const br = 10,
      kr = {
        idle: 0,
        eN: 1,
        JI: 2,
        mI: 3,
        Te: 4
      },
      Sr = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Rr = {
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
      Nr = 12e3,
      yr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      qr = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ar = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      er = ["nowMs", "change", "count"];

    function Zr(rr) {
      return "js" === rr ? Rr.jsClient : Rr.wasmClient
    }
    class vr {
      constructor() {
        this.steps = new Cr(br, Nr), this.events = new Cr(qr.length, Nr), this.frames = new Cr(Br.length, Nr), this.cameraSets = new Cr(Kr.e, 256), this.changes = new Cr(er.length, 256)
      }
    }
    const wr = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(qr.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(rr, Lr) {
        this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Zr(rr)) : Lr && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Rr.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new vr, null !== this.startedClient && this.changeAt(this.startedAtMs, Zr(this.startedClient), 1))
      }
      step(rr, Lr) {
        var tr;
        rr[Lr + 6] !== kr.Te && (null === (tr = this.rings) || void 0 === tr || tr.steps.push(rr, Lr))
      }
      cameraSet(rr, Lr) {
        var tr;
        null === (tr = this.rings) || void 0 === tr || tr.cameraSets.push(rr, Lr)
      }
      mouseMove(rr, Lr) {
        const tr = this.rings;
        if (null === tr) return;
        const pr = this.sample;
        pr[0] = rr.timeStamp, pr[1] = performance.now(), pr[2] = rr.movementX, pr[3] = rr.movementY, pr[4] = Lr ? 1 : 0, tr.events.push(pr)
      }
      frame(rr, Lr, tr, pr) {
        const sr = this.rings;
        if (null === sr || pr === Sr.none) return;
        const Kr = this.sample;
        Kr[0] = performance.now(), Kr[1] = rr, Kr[2] = Lr, Kr[3] = tr, Kr[4] = pr, sr.frames.push(Kr)
      }
      change(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), rr, Lr)
      }
      changeAt(rr, Lr, tr) {
        const pr = this.rings;
        if (null === pr) return;
        const sr = this.sample;
        sr[0] = rr, sr[1] = Lr, sr[2] = tr, pr.changes.push(sr)
      }
      dumpText() {
        var rr, Lr;
        const tr = this.rings;
        return [`look records (${this.startedClient}): ${yr.join(",")}`, ...null !== (rr = null === tr || void 0 === tr ? void 0 : tr.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${qr.join(",")}`, ...null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.events.lines()) && void 0 !== Lr ? Lr : []].join("\n")
      }
      toJson(rr, Lr) {
        var tr;
        const sr = rr - 6e4,
          Kr = this.rings,
          Cr = function(rr, Lr) {
            var tr;
            let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Kr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.rows(pr, sr)) && void 0 !== tr ? tr : [];
            return {
              columns: Lr,
              fromMs: 0 === Kr.length ? null : Kr[0][pr],
              rows: Kr
            }
          };
        return {
          version: pr.c,
          client: null !== (tr = this.startedClient) && void 0 !== tr ? tr : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: rr,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          aZ: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Lr,
          outcomes: kr,
          frameKinds: Sr,
          changes: Rr,
          lookSteps: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.steps, yr),
          mouseMoves: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.events, qr, 1),
          frames: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.frames, Br),
          cameraSets: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.cameraSets, ar),
          pageChanges: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.changes, er)
        }
      }
      save(rr) {
        const Lr = JSON.stringify(this.toJson(performance.now(), rr));
        (0, sr.b)(new Blob([Lr], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38535: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      LOOK_DEBUG_HEADER: () => Rr,
      endLookDebugTake: () => Zr,
      noteLookDroppedCopy: () => vr,
      saveLookCapture: () => wr,
      startLookDebug: () => er
    });
    var pr = tr(6082),
      sr = tr(4217),
      Kr = tr(2203);
    const Cr = new Map(Object.entries(pr.j).map((rr => {
      let [Lr, tr] = rr;
      return [tr, Lr]
    })));

    function br(rr) {
      return (0, Kr.B)(rr).toFixed(1)
    }

    function kr(rr, Lr) {
      return `camera set by ${Cr.get(rr[Lr+1])}: heading ${`${br(rr[Lr+2])} -> ${br(rr[Lr+4])}`} deg, pitch ${`${br(rr[Lr+3])} -> ${br(rr[Lr+5])}`} deg, at ${rr[Lr].toFixed(1)} ms`
    }
    var Sr = tr(38539);
    const Rr = 2;

    function Nr(rr) {
      return Number.isFinite(rr) ? String(Math.round(10 * rr) / 10) : String(rr)
    }

    function yr(rr) {
      return Number.isFinite(rr) ? rr.toFixed(1) : String(rr)
    }
    class qr {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.JI = 0, this.pastLimit = 0, this.lockSkips = 0, this.Te = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.JI > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.JI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Br {
      constructor() {
        var rr = this;
        this.topicOn = (0, sr.t)("look"), this.remote = (0, sr.u)(), this.tally = new qr, this.takes = null, this.started = !1, this.record = function(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Sr.l.step(Lr, tr), !rr.topicOn) return;
          const pr = Lr[tr],
            sr = Lr[tr + 1],
            Kr = Lr[tr + 2],
            Cr = Lr[tr + 3],
            br = Lr[tr + 4],
            kr = Lr[tr + 5],
            Rr = Lr[tr + 6],
            qr = Lr[tr + 7],
            Br = Lr[tr + 8],
            ar = Lr[tr + 9],
            er = rr.tally;
          switch (er.frames++, Rr) {
            case Sr.h.idle:
              return void er.idle++;
            case Sr.h.Te:
              return void er.Te++;
            case Sr.h.mI:
              return er.lockSkips++, void(0 === Kr && 0 === Cr || rr.outlier(`lock skip dropped raw (${Nr(Kr)}, ${Nr(Cr)}) at ${yr(pr)} ms`))
          }
          er.looked++, Number.isFinite(sr) && (er.dtMin = Math.min(er.dtMin, sr), er.dtMax = Math.max(er.dtMax, sr), er.dtSum += sr, sr > 0 && (er.peakRate = Math.max(er.peakRate, Math.hypot(br, kr) / sr))), er.raw[0] += Kr, er.raw[1] += Cr, er.turned[0] += br, er.turned[1] += kr;
          const Zr = Math.abs(Kr) > ar || Math.abs(Cr) > ar,
            vr = `raw (${Nr(Kr)}, ${Nr(Cr)}) over ${yr(sr)} ms, limit ${Nr(ar)}, filter v (${qr.toFixed(3)}, ${Br.toFixed(3)}) px/ms, at ${yr(pr)} ms`;
          Rr === Sr.h.JI ? (er.JI++, rr.outlier(`spike put right: ${vr} -> turned (${Nr(br)}, ${Nr(kr)})`)) : Zr ? (er.pastLimit++, rr.outlier(`kept past limit: ${vr}`)) : sr > 50 && (er.longFrames++, rr.remote || rr.outlier(`long frame: ${vr}, turned in full`))
        }, this.onMouseMove = rr => {
          const Lr = null !== document.pointerLockElement;
          if (Sr.l.mouseMove(rr, Lr), !this.topicOn) return;
          const tr = this.tally,
            {
              movementX: pr,
              movementY: sr
            } = rr;
          tr.events++;
          const Kr = Math.max(Math.abs(pr), Math.abs(sr));
          tr.eventMax = Math.max(tr.eventMax, Kr), Kr >= 200 && (tr.bigEvents++, this.eventOutlier(`big mousemove (${pr}, ${sr}) at ${yr(rr.timeStamp)} ms, lock ${Lr?"QS":"free"}`))
        }, this.onLockChange = () => {
          const rr = document.pointerLockElement;
          rr ? Sr.l.lockGained() : Sr.l.change(Sr.d.lockLost), this.topicOn && (0, sr.o)("look", `pointer lock ${rr?`gained (${rr.tagName.toLowerCase()})`:"lost"} at ${yr(performance.now())} ms`)
        }, this.onLockError = () => {
          Sr.l.change(Sr.d.lockError), this.topicOn && (0, sr.o)("look", `pointer lock request failed at ${yr(performance.now())} ms`)
        }, this.onVisibility = () => {
          Sr.l.change("hidden" === document.visibilityState ? Sr.d.hidden : Sr.d.visible), this.topicOn && (0, sr.o)("look", `page ${document.visibilityState} at ${yr(performance.now())} ms`)
        }, this.onFocus = () => {
          Sr.l.change(Sr.d.focus)
        }, this.onBlur = () => {
          Sr.l.change(Sr.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const rr = this.tally;
          if (this.tally = new qr, !rr.moved() || this.remote && !rr.hasEvent()) return;
          const Lr = rr.looked > 0 ? rr.dtSum / rr.looked : NaN,
            tr = [`${rr.frames} frames (${rr.looked} looked, ${rr.idle} idle${"wasm"===Sr.l.client?`, ${rr.Te} carried`:""})`, `dt avg ${yr(Lr)} min ${yr(rr.dtMin)} max ${yr(rr.dtMax)}, ${rr.longFrames} long`, `${rr.events} mousemoves (max ${Nr(rr.eventMax)} px, ${rr.bigEvents} big)`, `raw (${Nr(rr.raw[0])}, ${Nr(rr.raw[1])}) turned (${Nr(rr.turned[0])}, ${Nr(rr.turned[1])})`, `peak ${rr.peakRate.toFixed(2)} px/ms`, `put right ${rr.JI}, past limit ${rr.pastLimit}, lock skips ${rr.lockSkips}`, "lock " + (document.pointerLockElement ? "QS" : "free")];
          rr.dropped > 0 && tr.push(`${rr.dropped} doubled spike copies dropped`), rr.cameraSets > 0 && tr.push(`${rr.cameraSets} camera sets`), rr.cameraSetsLost > 0 && tr.push(`${rr.cameraSetsLost} camera set records lost`), rr.lost > 0 && tr.push(`${rr.lost} records lost`), rr.suppressed > 0 && tr.push(`${rr.suppressed} outlier lines not shown`), (0, sr.o)("look", `1s: ${tr.join("; ")}`)
        }
      }
      start(rr, Lr) {
        if (Sr.l.start(rr, null !== document.pointerLockElement), this.takes = Lr, this.topicOn) {
          const {
            screen: Lr
          } = window;
          (0, sr.o)("look", `start: ${rr} client, dpr ${window.devicePixelRatio}, screen ${Lr.width}x${Lr.height}, pointer lock ${document.pointerLockElement?"QS":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, sr.l)("look", (() => Sr.l.dumpText())))
      }
      outlier(rr) {
        const Lr = this.tally;
        Lr.outliers >= 20 ? Lr.suppressed++ : (Lr.outliers++, (0, sr.o)("look", rr))
      }
      eventOutlier(rr) {
        const Lr = this.tally;
        Lr.eventLines >= 10 ? Lr.suppressed++ : (Lr.eventLines++, (0, sr.o)("look", rr))
      }
      takeRecords() {
        if (null === this.takes) return;
        const rr = this.takes.look();
        if (rr.length >= Rr) {
          this.counted(Sr.d.stepsLost, rr[0]), this.counted(Sr.d.droppedCopies, rr[1]);
          for (let Lr = Rr; Lr + Sr.e <= rr.length; Lr += Sr.e) this.record(rr, Lr)
        }
        const Lr = this.takes.cameraSets();
        if (Lr.length >= pr.b) {
          this.counted(Sr.d.cameraSetsLost, Lr[0]);
          for (let rr = pr.b; rr + pr.e <= Lr.length; rr += pr.e) Sr.l.cameraSet(Lr, rr), this.topicOn && (this.tally.cameraSets++, this.outlier(kr(Lr, rr)))
        }
      }
      droppedCopy() {
        this.counted(Sr.d.droppedCopies, 1)
      }
      counted(rr, Lr) {
        if (0 === Lr) return;
        if (Sr.l.change(rr, Lr), !this.topicOn) return;
        const tr = this.tally;
        rr === Sr.d.droppedCopies ? tr.dropped += Lr : rr === Sr.d.stepsLost ? tr.lost += Lr : tr.cameraSetsLost += Lr
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let ar = null;

    function er(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return ar ??= new Br, ar.start(rr, Lr), ar.record
    }

    function Zr() {
      var rr;
      null === (rr = ar) || void 0 === rr || rr.endTake()
    }

    function vr() {
      var rr;
      null === (rr = ar) || void 0 === rr || rr.droppedCopy()
    }
    async function wr(rr) {
      var Lr;
      null === (Lr = ar) || void 0 === Lr || Lr.takeRecords();
      const {
        clientHintsRead: pr,
        debugDeviceLines: sr
      } = await tr.e(37).then((() => tr(35800)));
      await pr, Sr.l.save({
        ...rr,
        device: sr()
      })
    }
  },
  41391: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br
    });
    var pr = tr(33),
      sr = tr(1429),
      Kr = tr(2683);
    const Cr = "Reconnecting";
    class br {
      constructor(rr) {
        this.hooks = rr, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = rr => {
          rr.persisted || this.leave()
        }, this.controller = new Kr.i((Lr => rr.reconnect(Lr)), {
          isSessionLive: () => !this.ended && rr.isLive(),
          onPhaseChanged: rr => {
            this.onPhaseChanged(rr)
          },
          onReconnected: Lr => {
            rr.onReconnected(Lr)
          },
          onGaveUp: Lr => {
            !this.ended && rr.isLive() && rr.onGaveUp(this.sessionBased, Lr)
          }
        })
      }
      onInitialInfo(rr, Lr) {
        this.graceMs = rr, this.sessionBased = Lr
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(rr) {
        this.ended || this.controller.onConnectionLost(rr, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const rr = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Lr = this.controller.heldToken;
        this.end(), rr && "" !== Lr && this.hooks.releaseSeat(Lr)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(rr) {
        const Lr = (0, Kr.t)(rr);
        Lr !== this.stopped && (this.stopped = Lr, this.hooks.freeze(Lr));
        const tr = "frozen" === rr || "resuming" === rr && this.frozen;
        tr && !this.frozen ? (0, sr.u)(Cr, {
          overridesPause: !0
        }) : !tr && this.frozen && (0, sr.r)(Cr), this.frozen = tr, this.setListening("connected" !== rr), pr.l.qN(Kr.s, tr ? "frozen" : rr)
      }
      setListening(rr) {
        rr !== this.listening && (this.listening = rr, rr ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  41398: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(39917);
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = rr, this.now = Lr, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var rr;
          const Lr = this.now(),
            tr = Lr - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Lr;
          const sr = "visible" === document.visibilityState;
          !sr || tr && this.wasVisible || (this.resumedAt = Lr), this.wasVisible = sr, sr && null !== (rr = pr.c.serverSilenceExcused) && void 0 !== rr && rr.call(pr.c) ? this.lastHeardAt = Lr : sr && Lr - this.lastHeardAt > 12e3 && Lr - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Lr(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  41407: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      c: () => qr
    });
    var pr = tr(1968),
      sr = tr(192),
      Kr = tr(1928),
      Cr = tr(2092),
      br = tr(1330),
      kr = tr(144),
      Sr = tr(1244);
    async function Rr(rr, Lr) {
      const {
        "3PSIDMCPP": tr
      } = await (0, Sr.postJsonWithMetricsCookiesAndJsonResponse)(`${br.clientSideServerUrls.indexUrl}/index/app-attestation`, Lr, {
        retries: 0
      }, rr.getMetricsCookies());
      rr.setAppAttestedAuthJwt(tr)
    }
    async function Nr(rr) {
      if ("mobileAndroid" === kr.siteUsed && await async function(rr) {
          try {
            return await Rr(rr, {
              trafficCode: await rr.getTrafficCode()
            }), !0
          } catch (Lr) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Lr), !1
          }
        }(rr)) return !0;
      try {
        const {
          token: Lr
        } = await (0, Cr.d)();
        return await Rr(rr, {
          appCheckToken: Lr
        }), !0
      } catch (Lr) {
        return Lr instanceof pr.b && "failed" === Lr.code ? (console.warn("The app couldn't get an App Check token:", Lr), rr.markAppAttestationTried()) : console.error("Failed to attest the app:", Lr), !1
      }
    }
    async function yr(rr, Lr) {
      return function(rr) {
        return "object" === typeof rr && null !== rr && rr.code === sr.e.VpnIp.code
      }(Lr) && function(rr) {
        return Kr.b.supports("appCheck") && rr.isLoggedIn() && !rr.hasTriedAppAttestation()
      }(rr) && await Nr(rr)
    }
    async function qr(rr, Lr) {
      try {
        return await Lr()
      } catch (tr) {
        if (!await yr(rr, tr)) throw tr
      }
      return Lr()
    }
  },
  41405: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      f: () => Rr
    });
    var pr = tr(192),
      sr = tr(2114),
      Kr = tr(1344),
      Cr = tr(10360);
    const br = [250, 500, 1e3, 2e3, 1250],
      kr = 406;

    function Sr(rr) {
      if ("object" !== typeof rr || null === rr) return !1;
      const {
        code: Lr,
        message: tr
      } = rr, sr = pr.e.duplicateLobbyNameError;
      return (Lr === sr.code || Lr === kr) && (tr === sr.text || tr === sr.text + pr.q)
    }
    async function Rr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.c;
      for (let sr = 0;; sr++) {
        let Cr;
        (0, Kr.s)(Lr);
        try {
          return await rr()
        } catch (pr) {
          if (Cr = br[sr], void 0 === Cr || !Sr(pr)) throw pr
        }
        await tr(Cr, Lr)
      }
    }
    const Nr = new Set([pr.e.duplicateLobbyNameError.code, pr.e.lobbyCantBeCreated.code, pr.e.roomDisposedEarlyError.code, pr.e.roomDisposedLateError.code, pr.e.serverRoomLimitReached.code]);

    function yr(rr) {
      if (Sr(rr)) return !0;
      const Lr = (0, Cr.d)(rr);
      return "number" === typeof Lr && Nr.has(Lr)
    }
  },
  10351: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      e: () => kr
    });
    var pr = tr(388);

    function sr(rr) {
      if (!rr.startsWith("{")) return rr;
      let Lr;
      try {
        Lr = JSON.parse(rr)
      } catch {
        return rr
      }
      return function(rr) {
        if (null === (0, pr.df)(rr)) return !1;
        const {
          params: Lr
        } = rr;
        return void 0 === Lr || "object" === typeof Lr && null !== Lr && Object.values(Lr).every((rr => "string" === typeof rr))
      }(Lr) ? Lr : rr
    }
    var Kr = tr(1317),
      Cr = tr(1389);

    function br(rr) {
      return (0, Kr.v)(Cr.d.get().getCurrentLanguageCode(), rr.translationKey, rr.params)
    }

    function kr(rr) {
      const Lr = sr(rr);
      return "string" === typeof Lr ? Lr : br(Lr)
    }

    function Sr(rr) {
      const Lr = sr(rr);
      return "string" === typeof Lr ? Lr : br({
        translationKey: "moderation:kicked",
        params: {
          reason: br(Lr)
        }
      })
    }
  },
  38690: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      f: () => Rr,
      h: () => qr,
      i: () => Nr
    });
    var pr = tr(388),
      sr = tr(708),
      Kr = tr(719),
      Cr = tr(50);
    const br = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kr = "playSessionGameNameWithVariation",
      Sr = "wasMatchmakePlayer";

    function Rr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
      (0, Kr.m)(rr, br)
    }

    function Nr() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).setItem(Sr, !0)
    }

    function yr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
      return (0, Kr.e)(rr, br)
    }

    function qr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr.l;
      const tr = (0, Kr.e)(Lr, br),
        Rr = function(rr) {
          const Lr = rr.getItem(kr);
          return "string" !== typeof Lr ? null : Lr
        }(Lr),
        Nr = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).getItem(Sr)
        }(Lr);
      let yr;
      return yr = null !== tr && null !== Rr && (0, Kr.i)(Lr, br) && function(rr, Lr, tr) {
          const sr = (0, pr.ic)(rr),
            Kr = (0, pr.ic)(Lr),
            Cr = (0, pr.dc)(rr),
            br = (0, pr.dc)(Lr);
          return !(sr !== Kr || !tr) || sr === Kr && Cr === br
        }(Rr, rr, Nr) ? tr : (0, sr.h)(), (0, Kr.n)(Lr, br, yr), Lr.setItem(kr, rr),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).removeItem(Sr)
        }(Lr), yr
    }
  },
  38686: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => gr,
      e: () => cr
    });
    var pr = tr(1190),
      sr = tr(205),
      Kr = tr(384),
      Cr = tr(677),
      br = tr(3169),
      kr = tr(388),
      Sr = tr(1194),
      Rr = tr(693),
      Nr = tr(733),
      yr = tr(5653),
      qr = tr(107),
      Br = tr(144),
      ar = tr(1995),
      er = tr(122),
      Zr = tr(38690),
      vr = tr(50),
      wr = tr(713),
      xr = tr(679),
      jr = tr(38308);

    function gr() {
      var rr, Lr;
      return [...null !== (rr = navigator.languages) && void 0 !== rr ? rr : [null !== (Lr = navigator.language) && void 0 !== Lr ? Lr : "none"], "en-Gb"]
    }

    function cr(rr, Lr, tr, cr, lr) {
      const fr = (0, pr.g)(Lr) ? (0, pr.m)(Lr) : null,
        ur = rr.isLoggedIn() && void 0 !== (0, sr.c)(Kr.q, Br.siteUsed) ? (0, xr.e)() : null,
        Hr = {
          cookies: (0, ar.getAllCookiesForGameNameWithVariation)(Lr),
          isMobile: (0, qr.isMobile)(),
          isUsingCustomGameTexturePack: null !== fr && lr(fr),
          generalCookies: {
            joinDiscord: !!vr.h.getItem("DiscordPressed"),
            newGo: yr.e,
            ...rr.getMetricsCookies(),
            trafficCode: cr,
            compliance: qr.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, qr.getBrowserName)(),
            version: (0, qr.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, qr.getPlatformType)(),
            deviceType: (0, er.c)()
          },
          isLoggedIn: rr.isLoggedIn(),
          lobbyName: tr,
          languages: gr(),
          version: Cr.c,
          siteUsed: Br.siteUsed,
          subsiteUsed: Br.subsiteUsed,
          playSessionId: (0, Zr.h)(Lr),
          visitSessionId: (0, wr.getVisitSessionId)(),
          clientReason: Rr.v.reason,
          budgetBasis: (0, jr.h)(),
          utcOffsetMinutes: (0, br.j)(),
          ...null !== Nr.w && {
            diagClaim: Nr.w.claimId
          },
          ...null !== ur && {
            webGpuLoss: ur
          }
        };
      return null !== fr && (0, kr.ad)(fr) ? (Hr.lobbyName = (0, pr.e)(fr, (0, pr.j)(Lr), tr), {
        roomName: `classic_${Sr.d}`,
        joinOptions: Hr
      }) : {
        roomName: Lr,
        joinOptions: Hr
      }
    }
  },
  41417: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => qr,
      f: () => yr
    });
    const pr = "ue:",
      sr = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Kr = "[A-Za-z0-9]{1,24}",
      Cr = 15,
      br = new RegExp(`^${Kr}$`);
    new RegExp(`^${pr}(${[...sr,"other"].join("|")}):(?:n|k(${Kr})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function kr(rr, Lr, tr, Kr, kr) {
      const Sr = "string" === typeof rr && sr.includes(rr) ? rr : "other";
      let Rr = "n";
      return "string" === typeof Lr ? Rr = br.test(Lr) ? `k${Lr}` : "n" : "number" === typeof tr && Number.isInteger(tr) && tr >= 0 && tr <= Cr && (Rr = `b${tr}`), `${pr}${Sr}:${Rr}:${Kr?1:0}${kr?1:0}`
    }
    var Sr = tr(1914),
      Rr = tr(2003);
    let Nr = null;

    function yr(rr) {
      const Lr = rr instanceof Element && rr !== document.body && rr !== document.documentElement && !(0, Sr.s)(rr) && !rr.closest("#root");
      return {
        editable: (0, Rr.d)(rr),
        outsideView: Lr
      }
    }

    function qr(rr) {
      return Nr ??= function(rr) {
        try {
          const {
            editable: Lr,
            outsideView: tr
          } = yr(rr.target), pr = rr;
          return kr(rr.type, pr.code, pr.button, Lr, tr)
        } catch {
          return kr(null, null, null, !1, !1)
        }
      }(rr), Nr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);