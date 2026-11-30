export const id = 182;
export const ids = [182];
export const modules = {
  41151: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      d: () => Ks
    });
    var Ts = fs(28);
    let ws = !1;

    function Ds() {
      return ws
    }

    function Ks(ss) {
      ws !== ss && (ws = ss, Ts.k.oU("replayViewer|videoExportChanged"))
    }
  },
  38403: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      h: () => ls,
      k: () => vs,
      l: () => Fs,
      n: () => ns
    });
    var Ts = fs(649),
      ws = fs(1932),
      Ds = fs(5932);
    class Ks {
      constructor(ss, Qs) {
        this.width = ss, this.gH = Qs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Qs)
      }
      push(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = this.data,
          Ts = this.next * this.width;
        for (let ws = 0; ws < this.width; ws++) fs[Ts + ws] = ss[Qs + ws];
        this.next = (this.next + 1) % this.gH, this.size = Math.min(this.size + 1, this.gH)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const fs = [],
          Ts = (this.next - this.size + this.gH) % this.gH;
        for (let ws = 0; ws < this.size; ws++) {
          const Ds = (Ts + ws) % this.gH * this.width;
          this.data[Ds + ss] >= Qs && fs.push(Array.from(this.data.subarray(Ds, Ds + this.width)))
        }
        return fs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const ls = 10,
      Fs = {
        idle: 0,
        QH: 1,
        oq: 2,
        Qm: 3,
        UM: 4
      },
      vs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Us = {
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
      Hs = 12e3,
      as = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      Bs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Os = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      As = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ms = ["nowMs", "change", "count"];

    function ys(ss) {
      return "js" === ss ? Us.jsClient : Us.wasmClient
    }
    class es {
      constructor() {
        this.steps = new Ks(ls, Hs), this.events = new Ks(Bs.length, Hs), this.frames = new Ks(Os.length, Hs), this.cameraSets = new Ks(Ds.i, 256), this.changes = new Ks(Ms.length, 256)
      }
    }
    const ns = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Bs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Qs) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ys(ss)) : Qs && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Us.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new es, null !== this.startedClient && this.changeAt(this.startedAtMs, ys(this.startedClient), 1))
      }
      step(ss, Qs) {
        var fs;
        ss[Qs + 6] !== Fs.UM && (null === (fs = this.rings) || void 0 === fs || fs.steps.push(ss, Qs))
      }
      cameraSet(ss, Qs) {
        var fs;
        null === (fs = this.rings) || void 0 === fs || fs.cameraSets.push(ss, Qs)
      }
      mouseMove(ss, Qs) {
        const fs = this.rings;
        if (null === fs) return;
        const Ts = this.sample;
        Ts[0] = ss.timeStamp, Ts[1] = performance.now(), Ts[2] = ss.movementX, Ts[3] = ss.movementY, Ts[4] = Qs ? 1 : 0, fs.events.push(Ts)
      }
      frame(ss, Qs, fs, Ts) {
        const ws = this.rings;
        if (null === ws || Ts === vs.none) return;
        const Ds = this.sample;
        Ds[0] = performance.now(), Ds[1] = ss, Ds[2] = Qs, Ds[3] = fs, Ds[4] = Ts, ws.frames.push(Ds)
      }
      change(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Qs)
      }
      changeAt(ss, Qs, fs) {
        const Ts = this.rings;
        if (null === Ts) return;
        const ws = this.sample;
        ws[0] = ss, ws[1] = Qs, ws[2] = fs, Ts.changes.push(ws)
      }
      dumpText() {
        var ss, Qs;
        const fs = this.rings;
        return [`look records (${this.startedClient}): ${as.join(",")}`, ...null !== (ss = null === fs || void 0 === fs ? void 0 : fs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${Bs.join(",")}`, ...null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.events.lines()) && void 0 !== Qs ? Qs : []].join("\n")
      }
      toJson(ss, Qs) {
        var fs;
        const ws = ss - 6e4,
          Ds = this.rings,
          Ks = function(ss, Qs) {
            var fs;
            let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.rows(Ts, ws)) && void 0 !== fs ? fs : [];
            return {
              columns: Qs,
              fromMs: 0 === Ds.length ? null : Ds[0][Ts],
              rows: Ds
            }
          };
        return {
          version: Ts.d,
          client: null !== (fs = this.startedClient) && void 0 !== fs ? fs : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ss,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          SM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Qs,
          outcomes: Fs,
          frameKinds: vs,
          changes: Us,
          lookSteps: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.steps, as),
          mouseMoves: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.events, Bs, 1),
          frames: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.frames, Os),
          cameraSets: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.cameraSets, As),
          pageChanges: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.changes, Ms)
        }
      }
      save(ss) {
        const Qs = JSON.stringify(this.toJson(performance.now(), ss));
        (0, ws.c)(new Blob([Qs], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  38397: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      LOOK_DEBUG_HEADER: () => Us,
      endLookDebugTake: () => ys,
      noteLookDroppedCopy: () => es,
      saveLookCapture: () => ns,
      startLookDebug: () => Ms
    });
    var Ts = fs(5932),
      ws = fs(4071),
      Ds = fs(2110);
    const Ks = new Map(Object.entries(Ts.o).map((ss => {
      let [Qs, fs] = ss;
      return [fs, Qs]
    })));

    function ls(ss) {
      return (0, Ds.s)(ss).toFixed(1)
    }

    function Fs(ss, Qs) {
      return `camera set by ${Ks.get(ss[Qs+1])}: heading ${`${ls(ss[Qs+2])} -> ${ls(ss[Qs+4])}`} deg, pitch ${`${ls(ss[Qs+3])} -> ${ls(ss[Qs+5])}`} deg, at ${ss[Qs].toFixed(1)} ms`
    }
    var vs = fs(38403);
    const Us = 2;

    function Hs(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function as(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class Bs {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.oq = 0, this.pastLimit = 0, this.lockSkips = 0, this.UM = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.oq > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.oq > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Os {
      constructor() {
        var ss = this;
        this.topicOn = (0, ws.o)("look"), this.remote = (0, ws.p)(), this.tally = new Bs, this.takes = null, this.started = !1, this.record = function(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (vs.n.step(Qs, fs), !ss.topicOn) return;
          const Ts = Qs[fs],
            ws = Qs[fs + 1],
            Ds = Qs[fs + 2],
            Ks = Qs[fs + 3],
            ls = Qs[fs + 4],
            Fs = Qs[fs + 5],
            Us = Qs[fs + 6],
            Bs = Qs[fs + 7],
            Os = Qs[fs + 8],
            As = Qs[fs + 9],
            Ms = ss.tally;
          switch (Ms.frames++, Us) {
            case vs.l.idle:
              return void Ms.idle++;
            case vs.l.UM:
              return void Ms.UM++;
            case vs.l.Qm:
              return Ms.lockSkips++, void(0 === Ds && 0 === Ks || ss.outlier(`lock skip dropped raw (${Hs(Ds)}, ${Hs(Ks)}) at ${as(Ts)} ms`))
          }
          Ms.looked++, Number.isFinite(ws) && (Ms.dtMin = Math.min(Ms.dtMin, ws), Ms.dtMax = Math.max(Ms.dtMax, ws), Ms.dtSum += ws, ws > 0 && (Ms.peakRate = Math.max(Ms.peakRate, Math.hypot(ls, Fs) / ws))), Ms.raw[0] += Ds, Ms.raw[1] += Ks, Ms.turned[0] += ls, Ms.turned[1] += Fs;
          const ys = Math.abs(Ds) > As || Math.abs(Ks) > As,
            es = `raw (${Hs(Ds)}, ${Hs(Ks)}) over ${as(ws)} ms, limit ${Hs(As)}, filter v (${Bs.toFixed(3)}, ${Os.toFixed(3)}) px/ms, at ${as(Ts)} ms`;
          Us === vs.l.oq ? (Ms.oq++, ss.outlier(`spike put right: ${es} -> turned (${Hs(ls)}, ${Hs(Fs)})`)) : ys ? (Ms.pastLimit++, ss.outlier(`kept past limit: ${es}`)) : ws > 50 && (Ms.longFrames++, ss.remote || ss.outlier(`long frame: ${es}, turned in full`))
        }, this.onMouseMove = ss => {
          const Qs = null !== document.pointerLockElement;
          if (vs.n.mouseMove(ss, Qs), !this.topicOn) return;
          const fs = this.tally,
            {
              movementX: Ts,
              movementY: ws
            } = ss;
          fs.events++;
          const Ds = Math.max(Math.abs(Ts), Math.abs(ws));
          fs.eventMax = Math.max(fs.eventMax, Ds), Ds >= 200 && (fs.bigEvents++, this.eventOutlier(`big mousemove (${Ts}, ${ws}) at ${as(ss.timeStamp)} ms, lock ${Qs?"Vl":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? vs.n.lockGained() : vs.n.change(vs.d.lockLost), this.topicOn && (0, ws.j)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${as(performance.now())} ms`)
        }, this.onLockError = () => {
          vs.n.change(vs.d.lockError), this.topicOn && (0, ws.j)("look", `pointer lock request failed at ${as(performance.now())} ms`)
        }, this.onVisibility = () => {
          vs.n.change("hidden" === document.visibilityState ? vs.d.hidden : vs.d.visible), this.topicOn && (0, ws.j)("look", `page ${document.visibilityState} at ${as(performance.now())} ms`)
        }, this.onFocus = () => {
          vs.n.change(vs.d.focus)
        }, this.onBlur = () => {
          vs.n.change(vs.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new Bs, !ss.moved() || this.remote && !ss.hasEvent()) return;
          const Qs = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            fs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===vs.n.client?`, ${ss.UM} carried`:""})`, `dt avg ${as(Qs)} min ${as(ss.dtMin)} max ${as(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Hs(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Hs(ss.raw[0])}, ${Hs(ss.raw[1])}) turned (${Hs(ss.turned[0])}, ${Hs(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.oq}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "Vl" : "free")];
          ss.dropped > 0 && fs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && fs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && fs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && fs.push(`${ss.lost} records lost`), ss.suppressed > 0 && fs.push(`${ss.suppressed} outlier lines not shown`), (0, ws.j)("look", `1s: ${fs.join("; ")}`)
        }
      }
      start(ss, Qs) {
        if (vs.n.start(ss, null !== document.pointerLockElement), this.takes = Qs, this.topicOn) {
          const {
            screen: Qs
          } = window;
          (0, ws.j)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${Qs.width}x${Qs.height}, pointer lock ${document.pointerLockElement?"Vl":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, ws.h)("look", (() => vs.n.dumpText())))
      }
      outlier(ss) {
        const Qs = this.tally;
        Qs.outliers >= 20 ? Qs.suppressed++ : (Qs.outliers++, (0, ws.j)("look", ss))
      }
      eventOutlier(ss) {
        const Qs = this.tally;
        Qs.eventLines >= 10 ? Qs.suppressed++ : (Qs.eventLines++, (0, ws.j)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= Us) {
          this.counted(vs.d.stepsLost, ss[0]), this.counted(vs.d.droppedCopies, ss[1]);
          for (let Qs = Us; Qs + vs.h <= ss.length; Qs += vs.h) this.record(ss, Qs)
        }
        const Qs = this.takes.cameraSets();
        if (Qs.length >= Ts.e) {
          this.counted(vs.d.cameraSetsLost, Qs[0]);
          for (let ss = Ts.e; ss + Ts.i <= Qs.length; ss += Ts.i) vs.n.cameraSet(Qs, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(Fs(Qs, ss)))
        }
      }
      droppedCopy() {
        this.counted(vs.d.droppedCopies, 1)
      }
      counted(ss, Qs) {
        if (0 === Qs) return;
        if (vs.n.change(ss, Qs), !this.topicOn) return;
        const fs = this.tally;
        ss === vs.d.droppedCopies ? fs.dropped += Qs : ss === vs.d.stepsLost ? fs.lost += Qs : fs.cameraSetsLost += Qs
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let As = null;

    function Ms(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return As ??= new Os, As.start(ss, Qs), As.record
    }

    function ys() {
      var ss;
      null === (ss = As) || void 0 === ss || ss.endTake()
    }

    function es() {
      var ss;
      null === (ss = As) || void 0 === ss || ss.droppedCopy()
    }
    async function ns(ss) {
      var Qs;
      null === (Qs = As) || void 0 === Qs || Qs.takeRecords();
      const {
        clientHintsRead: Ts,
        debugDeviceLines: ws
      } = await fs.e(35).then((() => fs(35578)));
      await Ts, vs.n.save({
        ...ss,
        device: ws()
      })
    }
  },
  41116: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(28),
      ws = fs(1369),
      Ds = fs(2526);
    const Ks = "Reconnecting";
    class ls {
      constructor(ss) {
        this.hooks = ss, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ss => {
          ss.persisted || this.leave()
        }, this.controller = new Ds.i((Qs => ss.reconnect(Qs)), {
          isSessionLive: () => !this.ended && ss.isLive(),
          onPhaseChanged: ss => {
            this.onPhaseChanged(ss)
          },
          onReconnected: Qs => {
            ss.onReconnected(Qs)
          },
          onGaveUp: Qs => {
            !this.ended && ss.isLive() && ss.onGaveUp(this.sessionBased, Qs)
          }
        })
      }
      onInitialInfo(ss, Qs) {
        this.graceMs = ss, this.sessionBased = Qs
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ss) {
        this.ended || this.controller.onConnectionLost(ss, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ss = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Qs = this.controller.heldToken;
        this.end(), ss && "" !== Qs && this.hooks.releaseSeat(Qs)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ss) {
        const Qs = (0, Ds.v)(ss);
        Qs !== this.stopped && (this.stopped = Qs, this.hooks.freeze(Qs));
        const fs = "frozen" === ss || "resuming" === ss && this.frozen;
        fs && !this.frozen ? (0, ws.p)(Ks, {
          overridesPause: !0
        }) : !fs && this.frozen && (0, ws.n)(Ks), this.frozen = fs, this.setListening("connected" !== ss), Ts.k.oU(Ds.u, fs ? "frozen" : ss)
      }
      setListening(ss) {
        ss !== this.listening && (this.listening = ss, ss ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  41118: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = fs(39702);
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ss, this.now = Qs, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ss;
          const Qs = this.now(),
            fs = Qs - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Qs;
          const ws = "visible" === document.visibilityState;
          !ws || fs && this.wasVisible || (this.resumedAt = Qs), this.wasVisible = ws, ws && null !== (ss = Ts.d.serverSilenceExcused) && void 0 !== ss && ss.call(Ts.d) ? this.lastHeardAt = Qs : ws && Qs - this.lastHeardAt > 12e3 && Qs - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Qs(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  41133: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => as,
      d: () => Bs
    });
    var Ts = fs(1887),
      ws = fs(192),
      Ds = fs(1854),
      Ks = fs(1993),
      ls = fs(1272),
      Fs = fs(128),
      vs = fs(1192);
    async function Us(ss, Qs) {
      const {
        "3PSIDMCPP": fs
      } = await (0, vs.postJsonWithMetricsCookiesAndJsonResponse)(`${ls.clientSideServerUrls.indexUrl}/index/app-attestation`, Qs, {
        retries: 0
      }, ss.getMetricsCookies());
      ss.setAppAttestedAuthJwt(fs)
    }
    async function Hs(ss) {
      if ("mobileAndroid" === Fs.siteUsed && await async function(ss) {
          try {
            return await Us(ss, {
              trafficCode: await ss.getTrafficCode()
            }), !0
          } catch (Qs) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Qs), !1
          }
        }(ss)) return !0;
      try {
        const {
          token: Qs
        } = await (0, Ks.c)();
        return await Us(ss, {
          appCheckToken: Qs
        }), !0
      } catch (Qs) {
        return Qs instanceof Ts.e && "failed" === Qs.code ? (console.warn("The app couldn't get an App Check token:", Qs), ss.markAppAttestationTried()) : console.error("Failed to attest the app:", Qs), !1
      }
    }
    async function as(ss, Qs) {
      return function(ss) {
        return "object" === typeof ss && null !== ss && ss.code === ws.e.VpnIp.code
      }(Qs) && function(ss) {
        return Ds.e.supports("appCheck") && ss.isLoggedIn() && !ss.hasTriedAppAttestation()
      }(ss) && await Hs(ss)
    }
    async function Bs(ss, Qs) {
      try {
        return await Qs()
      } catch (fs) {
        if (!await as(ss, fs)) throw fs
      }
      return Qs()
    }
  },
  41125: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      g: () => Us
    });
    var Ts = fs(192),
      ws = fs(2021),
      Ds = fs(1284),
      Ks = fs(10348);
    const ls = [250, 500, 1e3, 2e3, 1250],
      Fs = 406;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        code: Qs,
        message: fs
      } = ss, ws = Ts.e.duplicateLobbyNameError;
      return (Qs === ws.code || Qs === Fs) && (fs === ws.text || fs === ws.text + Ts.p)
    }
    async function Us(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.d;
      for (let ws = 0;; ws++) {
        let Ks;
        (0, Ds.p)(Qs);
        try {
          return await ss()
        } catch (Ts) {
          if (Ks = ls[ws], void 0 === Ks || !vs(Ts)) throw Ts
        }
        await fs(Ks, Qs)
      }
    }
    const Hs = new Set([Ts.e.duplicateLobbyNameError.code, Ts.e.lobbyCantBeCreated.code, Ts.e.roomDisposedEarlyError.code, Ts.e.roomDisposedLateError.code, Ts.e.serverRoomLimitReached.code]);

    function as(ss) {
      if (vs(ss)) return !0;
      const Qs = (0, Ks.h)(ss);
      return "number" === typeof Qs && Hs.has(Qs)
    }
  },
  10333: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      h: () => Fs
    });
    var Ts = fs(351);

    function ws(ss) {
      if (!ss.startsWith("{")) return ss;
      let Qs;
      try {
        Qs = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, Ts.Je)(ss)) return !1;
        const {
          params: Qs
        } = ss;
        return void 0 === Qs || "object" === typeof Qs && null !== Qs && Object.values(Qs).every((ss => "string" === typeof ss))
      }(Qs) ? Qs : ss
    }
    var Ds = fs(1260),
      Ks = fs(1326);

    function ls(ss) {
      return (0, Ds.A)(Ks.e.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function Fs(ss) {
      const Qs = ws(ss);
      return "string" === typeof Qs ? Qs : ls(Qs)
    }

    function vs(ss) {
      const Qs = ws(ss);
      return "string" === typeof Qs ? Qs : ls({
        translationKey: "moderation:kicked",
        params: {
          reason: ls(Qs)
        }
      })
    }
  },
  38565: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      f: () => Us,
      h: () => Bs,
      l: () => Hs
    });
    var Ts = fs(351),
      ws = fs(694),
      Ds = fs(709),
      Ks = fs(34);
    const ls = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Fs = "playSessionGameNameWithVariation",
      vs = "wasMatchmakePlayer";

    function Us() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o;
      (0, Ds.g)(ss, ls)
    }

    function Hs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).setItem(vs, !0)
    }

    function as() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o;
      return (0, Ds.d)(ss, ls)
    }

    function Bs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.o;
      const fs = (0, Ds.d)(Qs, ls),
        Us = function(ss) {
          const Qs = ss.getItem(Fs);
          return "string" !== typeof Qs ? null : Qs
        }(Qs),
        Hs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).getItem(vs)
        }(Qs);
      let as;
      return as = null !== fs && null !== Us && (0, Ds.e)(Qs, ls) && function(ss, Qs, fs) {
          const ws = (0, Ts.kc)(ss),
            Ds = (0, Ts.kc)(Qs),
            Ks = (0, Ts.ec)(ss),
            ls = (0, Ts.ec)(Qs);
          return !(ws !== Ds || !fs) || ws === Ds && Ks === ls
        }(Us, ss, Hs) ? fs : (0, ws.h)(), (0, Ds.i)(Qs, ls, as), Qs.setItem(Fs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).removeItem(vs)
        }(Qs), as
    }
  },
  38562: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => cs,
      g: () => Gs
    });
    var Ts = fs(1132),
      ws = fs(202),
      Ds = fs(349),
      Ks = fs(649),
      ls = fs(351),
      Fs = fs(1141),
      vs = fs(676),
      Us = fs(722),
      Hs = fs(5577),
      as = fs(101),
      Bs = fs(128),
      Os = fs(1921),
      As = fs(109),
      Ms = fs(38565),
      ys = fs(34),
      es = fs(701),
      ns = fs(656),
      Ns = fs(38164);

    function cs() {
      var ss, Qs;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (Qs = navigator.language) && void 0 !== Qs ? Qs : "none"], "en-Gb"]
    }

    function Gs(ss, Qs, fs, Gs, Cs) {
      const ks = (0, Ts.i)(Qs) ? (0, Ts.m)(Qs) : null,
        hs = ss.isLoggedIn() && void 0 !== (0, ws.b)(Ds.q, Bs.siteUsed) ? (0, ns.g)() : null,
        Zs = {
          cookies: (0, Os.getAllCookiesForGameNameWithVariation)(Qs),
          isMobile: (0, as.isMobile)(),
          isUsingCustomGameTexturePack: null !== ks && Cs(ks),
          generalCookies: {
            joinDiscord: !!ys.k.getItem("DiscordPressed"),
            newGo: Hs.c,
            ...ss.getMetricsCookies(),
            trafficCode: Gs,
            compliance: as.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, as.getBrowserName)(),
            version: (0, as.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, as.getPlatformType)(),
            deviceType: (0, As.d)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: fs,
          languages: cs(),
          version: Ks.d,
          siteUsed: Bs.siteUsed,
          subsiteUsed: Bs.subsiteUsed,
          playSessionId: (0, Ms.h)(Qs),
          visitSessionId: (0, es.getVisitSessionId)(),
          clientReason: vs.w.reason,
          budgetBasis: (0, Ns.f)(),
          ...null !== Us.w && {
            diagClaim: Us.w.claimId
          },
          ...null !== hs && {
            webGpuLoss: hs
          }
        };
      return null !== ks && (0, ls.Vc)(ks) ? (Zs.lobbyName = (0, Ts.h)(ks, (0, Ts.l)(Qs), fs), {
        roomName: `classic_${Fs.e}`,
        joinOptions: Zs
      }) : {
        roomName: Qs,
        joinOptions: Zs
      }
    }
  },
  41144: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Bs,
      d: () => as
    });
    const Ts = "ue:",
      ws = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Ds = "[A-Za-z0-9]{1,24}",
      Ks = 15,
      ls = new RegExp(`^${Ds}$`);
    new RegExp(`^${Ts}(${[...ws,"other"].join("|")}):(?:n|k(${Ds})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function Fs(ss, Qs, fs, Ds, Fs) {
      const vs = "string" === typeof ss && ws.includes(ss) ? ss : "other";
      let Us = "n";
      return "string" === typeof Qs ? Us = ls.test(Qs) ? `k${Qs}` : "n" : "number" === typeof fs && Number.isInteger(fs) && fs >= 0 && fs <= Ks && (Us = `b${fs}`), `${Ts}${vs}:${Us}:${Ds?1:0}${Fs?1:0}`
    }
    var vs = fs(1826),
      Us = fs(1925);
    let Hs = null;

    function as(ss) {
      const Qs = ss instanceof Element && ss !== document.body && ss !== document.documentElement && !(0, vs.n)(ss) && !ss.closest("#root");
      return {
        editable: (0, Us.e)(ss),
        outsideView: Qs
      }
    }

    function Bs(ss) {
      return Hs ??= function(ss) {
        try {
          const {
            editable: Qs,
            outsideView: fs
          } = as(ss.target), Ts = ss;
          return Fs(ss.type, Ts.code, Ts.button, Qs, fs)
        } catch {
          return Fs(null, null, null, !1, !1)
        }
      }(ss), Hs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);