export const id = 188;
export const ids = [188];
export const modules = {
  42175: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => bs
    });
    var Ps = qs(28);
    let as = !1;

    function Ys() {
      return as
    }

    function bs(ss) {
      as !== ss && (as = ss, Ps.l.ez("replayViewer|videoExportChanged"))
    }
  },
  39214: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      g: () => gs,
      i: () => Fs,
      l: () => vs,
      p: () => Gs
    });
    var Ps = qs(774),
      as = qs(2126),
      Ys = qs(6512);
    class bs {
      constructor(ss, Ms) {
        this.width = ss, this.capacity = Ms, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Ms)
      }
      push(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = this.data,
          Ps = this.next * this.width;
        for (let as = 0; as < this.width; as++) qs[Ps + as] = ss[Ms + as];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const qs = [],
          Ps = (this.next - this.size + this.capacity) % this.capacity;
        for (let as = 0; as < this.size; as++) {
          const Ys = (Ps + as) % this.capacity * this.width;
          this.data[Ys + ss] >= Ms && qs.push(Array.from(this.data.subarray(Ys, Ys + this.width)))
        }
        return qs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const gs = 16,
      vs = {
        idle: 0,
        uz: 1,
        mC: 2,
        vN: 3,
        EJ: 4
      },
      Fs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      zs = {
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
      Xs = 12e3,
      ds = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      os = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Bs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Os = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      is = ["nowMs", "change", "count"];

    function Ds(ss) {
      return "js" === ss ? zs.jsClient : zs.wasmClient
    }
    class ts {
      constructor() {
        this.steps = new bs(gs, Xs), this.events = new bs(os.length, Xs), this.frames = new bs(Bs.length, Xs), this.cameraSets = new bs(Ys.f, 256), this.changes = new bs(is.length, 256)
      }
    }
    const Gs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(os.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Ms) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ds(ss)) : Ms && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(zs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ts, null !== this.startedClient && this.changeAt(this.startedAtMs, Ds(this.startedClient), 1))
      }
      step(ss, Ms) {
        var qs;
        ss[Ms + 6] !== vs.EJ && (null === (qs = this.rings) || void 0 === qs || qs.steps.push(ss, Ms))
      }
      cameraSet(ss, Ms) {
        var qs;
        null === (qs = this.rings) || void 0 === qs || qs.cameraSets.push(ss, Ms)
      }
      mouseMove(ss, Ms) {
        const qs = this.rings;
        if (null === qs) return;
        const Ps = this.sample;
        Ps[0] = ss.timeStamp, Ps[1] = performance.now(), Ps[2] = ss.movementX, Ps[3] = ss.movementY, Ps[4] = Ms ? 1 : 0, qs.events.push(Ps)
      }
      frame(ss, Ms, qs, Ps) {
        const as = this.rings;
        if (null === as || Ps === Fs.none) return;
        const Ys = this.sample;
        Ys[0] = performance.now(), Ys[1] = ss, Ys[2] = Ms, Ys[3] = qs, Ys[4] = Ps, as.frames.push(Ys)
      }
      change(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Ms)
      }
      changeAt(ss, Ms, qs) {
        const Ps = this.rings;
        if (null === Ps) return;
        const as = this.sample;
        as[0] = ss, as[1] = Ms, as[2] = qs, Ps.changes.push(as)
      }
      dumpText() {
        var ss, Ms;
        const qs = this.rings;
        return [`look records (${this.startedClient}): ${ds.join(",")}`, ...null !== (ss = null === qs || void 0 === qs ? void 0 : qs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${os.join(",")}`, ...null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.events.lines()) && void 0 !== Ms ? Ms : []].join("\n")
      }
      toJson(ss, Ms) {
        var qs;
        const as = ss - 6e4,
          Ys = this.rings,
          bs = function(ss, Ms) {
            var qs;
            let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ys = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.rows(Ps, as)) && void 0 !== qs ? qs : [];
            return {
              columns: Ms,
              fromMs: 0 === Ys.length ? null : Ys[0][Ps],
              rows: Ys
            }
          };
        return {
          version: Ps.b,
          client: null !== (qs = this.startedClient) && void 0 !== qs ? qs : "not started",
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
          Fi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Ms,
          outcomes: vs,
          frameKinds: Fs,
          changes: zs,
          lookSteps: bs(null === Ys || void 0 === Ys ? void 0 : Ys.steps, ds),
          mouseMoves: bs(null === Ys || void 0 === Ys ? void 0 : Ys.events, os, 1),
          frames: bs(null === Ys || void 0 === Ys ? void 0 : Ys.frames, Bs),
          cameraSets: bs(null === Ys || void 0 === Ys ? void 0 : Ys.cameraSets, Os),
          pageChanges: bs(null === Ys || void 0 === Ys ? void 0 : Ys.changes, is)
        }
      }
      save(ss) {
        const Ms = JSON.stringify(this.toJson(performance.now(), ss));
        (0, as.d)(new Blob([Ms], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39210: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      LOOK_DEBUG_HEADER: () => zs,
      endLookDebugTake: () => Ds,
      noteLookDroppedCopy: () => ts,
      saveLookCapture: () => Gs,
      startLookDebug: () => is
    });
    var Ps = qs(6512),
      as = qs(4321),
      Ys = qs(2326);
    const bs = new Map(Object.entries(Ps.j).map((ss => {
      let [Ms, qs] = ss;
      return [qs, Ms]
    })));

    function gs(ss) {
      return (0, Ys.C)(ss).toFixed(1)
    }

    function vs(ss, Ms) {
      return `camera set by ${bs.get(ss[Ms+1])}: heading ${`${gs(ss[Ms+2])} -> ${gs(ss[Ms+4])}`} deg, pitch ${`${gs(ss[Ms+3])} -> ${gs(ss[Ms+5])}`} deg, at ${ss[Ms].toFixed(1)} ms`
    }
    var Fs = qs(39214);
    const zs = 2;

    function Xs(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function ds(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class os {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.mC = 0, this.pastLimit = 0, this.lockSkips = 0, this.EJ = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.mC > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.mC > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Bs {
      constructor() {
        var ss = this;
        this.topicOn = (0, as.r)("look"), this.remote = (0, as.v)(), this.tally = new os, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Fs.p.step(Ms, qs), !ss.topicOn) return;
          const Ps = Ms[qs],
            as = Ms[qs + 1],
            Ys = Ms[qs + 2],
            bs = Ms[qs + 3],
            gs = Ms[qs + 4],
            vs = Ms[qs + 5],
            zs = Ms[qs + 6],
            os = Ms[qs + 7],
            Bs = Ms[qs + 8],
            Os = Ms[qs + 9],
            is = ss.tally;
          switch (is.frames++, is.menuFrames += Ms[qs + 10], is.frozenFrames += Ms[qs + 11], is.locklessFrames += Ms[qs + 12], is.unpointedDrops += Ms[qs + 13], is.menuDrops += Ms[qs + 14], is.frozenDrops += Ms[qs + 15], zs) {
            case Fs.l.idle:
              return void is.idle++;
            case Fs.l.EJ:
              return void is.EJ++;
            case Fs.l.vN:
              return is.lockSkips++, void(0 === Ys && 0 === bs || ss.outlier(`lock skip dropped raw (${Xs(Ys)}, ${Xs(bs)}) at ${ds(Ps)} ms`))
          }
          is.looked++, Number.isFinite(as) && (is.dtMin = Math.min(is.dtMin, as), is.dtMax = Math.max(is.dtMax, as), is.dtSum += as, as > 0 && (is.peakRate = Math.max(is.peakRate, Math.hypot(gs, vs) / as))), is.raw[0] += Ys, is.raw[1] += bs, 0 === Ys && 0 === bs || is.rawFrames++, is.turned[0] += gs, is.turned[1] += vs;
          const Ds = Math.abs(Ys) > Os || Math.abs(bs) > Os,
            ts = `raw (${Xs(Ys)}, ${Xs(bs)}) over ${ds(as)} ms, limit ${Xs(Os)}, filter v (${os.toFixed(3)}, ${Bs.toFixed(3)}) px/ms, at ${ds(Ps)} ms`;
          zs === Fs.l.mC ? (is.mC++, ss.outlier(`spike put right: ${ts} -> turned (${Xs(gs)}, ${Xs(vs)})`)) : Ds ? (is.pastLimit++, ss.outlier(`kept past limit: ${ts}`)) : as > 50 && (is.longFrames++, ss.remote || ss.outlier(`long frame: ${ts}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ss => {
          this.pointerType = ss.pointerType, this.pointerMoved = "pointermove" === ss.type
        }, this.onMouseMove = ss => {
          var Ms;
          const qs = null !== document.pointerLockElement;
          if (Fs.p.mouseMove(ss, qs), !this.topicOn) return;
          const Ps = this.tally,
            {
              movementX: as,
              movementY: Ys
            } = ss;
          Ps.events++, Ps.pointers.set(this.pointerType, (null !== (Ms = Ps.pointers.get(this.pointerType)) && void 0 !== Ms ? Ms : 0) + 1);
          const bs = Math.max(Math.abs(as), Math.abs(Ys));
          Ps.eventMax = Math.max(Ps.eventMax, bs), bs > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Ps.pointerMoves++, bs >= 200 && (Ps.bigEvents++, this.eventOutlier(`big mousemove (${as}, ${Ys}) at ${ds(ss.timeStamp)} ms, lock ${qs?"fb":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? Fs.p.lockGained() : Fs.p.change(Fs.d.lockLost), this.topicOn && (0, as.k)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${ds(performance.now())} ms`)
        }, this.onLockError = () => {
          Fs.p.change(Fs.d.lockError), this.topicOn && (0, as.k)("look", `pointer lock request failed at ${ds(performance.now())} ms`)
        }, this.onVisibility = () => {
          Fs.p.change("hidden" === document.visibilityState ? Fs.d.hidden : Fs.d.visible), this.topicOn && (0, as.k)("look", `page ${document.visibilityState} at ${ds(performance.now())} ms`)
        }, this.onFocus = () => {
          Fs.p.change(Fs.d.focus)
        }, this.onBlur = () => {
          Fs.p.change(Fs.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new os, !ss.moved()) return;
          if (this.remote && !ss.hasEvent()) {
            const Ms = performance.now();
            if (!ss.unlooked() || Ms - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Ms
          }
          const Ms = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            qs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===Fs.p.client?`, ${ss.EJ} carried`:""})`, `dt avg ${ds(Ms)} min ${ds(ss.dtMin)} max ${ds(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Xs(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Xs(ss.raw[0])}, ${Xs(ss.raw[1])}) turned (${Xs(ss.turned[0])}, ${Xs(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.mC}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "fb" : "free")];
          ss.dropped > 0 && qs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && qs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && qs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && qs.push(`${ss.lost} records lost`), ss.suppressed > 0 && qs.push(`${ss.suppressed} outlier lines not shown`), (0, as.k)("look", `1s: ${qs.join("; ")}`);
          const Ps = [];
          ss.events > 0 && Ps.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[Ms,qs]=ss;return`${Ms} ${qs}`})).join(", ")}`), "wasm" === Fs.p.client && Ps.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unpointed ${ss.unpointedDrops}, menu ${ss.menuDrops}, frozen ${ss.frozenDrops}`), Ps.length > 0 && (!this.remote || ss.inputWorthLogging()) && (0, as.k)("look", `1s input: ${Ps.join("; ")}`)
        }
      }
      start(ss, Ms) {
        if (Fs.p.start(ss, null !== document.pointerLockElement), this.takes = Ms, this.topicOn) {
          const {
            screen: Ms
          } = window;
          (0, as.k)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${Ms.width}x${Ms.height}, pointer lock ${document.pointerLockElement?"fb":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ss of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ss, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, as.h)("look", (() => Fs.p.dumpText()))
        }
      }
      outlier(ss) {
        const Ms = this.tally;
        Ms.outliers >= 20 ? Ms.suppressed++ : (Ms.outliers++, (0, as.k)("look", ss))
      }
      eventOutlier(ss) {
        const Ms = this.tally;
        Ms.eventLines >= 10 ? Ms.suppressed++ : (Ms.eventLines++, (0, as.k)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= zs) {
          this.counted(Fs.d.stepsLost, ss[0]), this.counted(Fs.d.droppedCopies, ss[1]);
          for (let Ms = zs; Ms + Fs.g <= ss.length; Ms += Fs.g) this.record(ss, Ms)
        }
        const Ms = this.takes.cameraSets();
        if (Ms.length >= Ps.e) {
          this.counted(Fs.d.cameraSetsLost, Ms[0]);
          for (let ss = Ps.e; ss + Ps.f <= Ms.length; ss += Ps.f) Fs.p.cameraSet(Ms, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(vs(Ms, ss)))
        }
      }
      droppedCopy() {
        this.counted(Fs.d.droppedCopies, 1)
      }
      counted(ss, Ms) {
        if (0 === Ms) return;
        if (Fs.p.change(ss, Ms), !this.topicOn) return;
        const qs = this.tally;
        ss === Fs.d.droppedCopies ? qs.dropped += Ms : ss === Fs.d.stepsLost ? qs.lost += Ms : qs.cameraSetsLost += Ms
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Os = null;

    function is(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Os ??= new Bs, Os.start(ss, Ms), Os.record
    }

    function Ds() {
      var ss;
      null === (ss = Os) || void 0 === ss || ss.endTake()
    }

    function ts() {
      var ss;
      null === (ss = Os) || void 0 === ss || ss.droppedCopy()
    }
    async function Gs(ss) {
      var Ms;
      null === (Ms = Os) || void 0 === Ms || Ms.takeRecords();
      const {
        clientHintsRead: Ps,
        debugDeviceLines: as
      } = await qs.e(38).then((() => qs(36197)));
      await Ps, Fs.p.save({
        ...ss,
        device: as()
      })
    }
  },
  42146: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(28),
      as = qs(1567),
      Ys = qs(2861);
    const bs = "Reconnecting";
    class gs {
      constructor(ss) {
        this.hooks = ss, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ss => {
          ss.persisted || this.leave()
        }, this.controller = new Ys.j((Ms => ss.reconnect(Ms)), {
          isSessionLive: () => !this.ended && ss.isLive(),
          onPhaseChanged: ss => {
            this.onPhaseChanged(ss)
          },
          onReconnected: Ms => {
            ss.onReconnected(Ms)
          },
          onGaveUp: Ms => {
            !this.ended && ss.isLive() && ss.onGaveUp(this.sessionBased, Ms)
          }
        })
      }
      onInitialInfo(ss, Ms) {
        this.graceMs = ss, this.sessionBased = Ms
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
          Ms = this.controller.heldToken;
        this.end(), ss && "" !== Ms && this.hooks.releaseSeat(Ms)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ss) {
        const Ms = (0, Ys.v)(ss);
        Ms !== this.stopped && (this.stopped = Ms, this.hooks.freeze(Ms));
        const qs = "frozen" === ss || "resuming" === ss && this.frozen;
        qs && !this.frozen ? (0, as.x)(bs, {
          overridesPause: !0
        }) : !qs && this.frozen && (0, as.u)(bs), this.frozen = qs, this.setListening("connected" !== ss), Ps.l.ez(Ys.t, qs ? "frozen" : ss)
      }
      setListening(ss) {
        ss !== this.listening && (this.listening = ss, ss ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42149: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(40741);
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ss, this.now = Ms, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ss;
          const Ms = this.now(),
            qs = Ms - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Ms;
          const as = "visible" === document.visibilityState;
          !as || qs && this.wasVisible || (this.resumedAt = Ms), this.wasVisible = as, as && null !== (ss = Ps.e.serverSilenceExcused) && void 0 !== ss && ss.call(Ps.e) ? this.lastHeardAt = Ms : as && Ms - this.lastHeardAt > 12e3 && Ms - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Ms(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42158: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      g: () => os
    });
    var Ps = qs(2083),
      as = qs(902),
      Ys = qs(2059),
      bs = qs(2212),
      gs = qs(1480),
      vs = qs(830),
      Fs = qs(1377);
    async function zs(ss, Ms) {
      const {
        "3PSIDMCPP": qs
      } = await (0, Fs.postJsonWithMetricsCookiesAndJsonResponse)(`${gs.clientSideServerUrls.indexUrl}/index/app-attestation`, Ms, {
        retries: 0
      }, ss.getMetricsCookies());
      ss.setAppAttestedAuthJwt(qs)
    }
    async function Xs(ss) {
      if ("mobileAndroid" === vs.siteUsed && await async function(ss) {
          try {
            return await zs(ss, {
              trafficCode: await ss.getTrafficCode()
            }), !0
          } catch (Ms) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Ms), !1
          }
        }(ss)) return !0;
      try {
        const {
          token: Ms
        } = await (0, bs.c)();
        return await zs(ss, {
          appCheckToken: Ms
        }), !0
      } catch (Ms) {
        return Ms instanceof Ps.d && "failed" === Ms.code ? (console.warn("The app couldn't get an App Check token:", Ms), ss.markAppAttestationTried()) : console.error("Failed to attest the app:", Ms), !1
      }
    }
    async function ds(ss, Ms) {
      return function(ss) {
        return "object" === typeof ss && null !== ss && ss.code === as.b.VpnIp.code
      }(Ms) && function(ss) {
        return Ys.appBridge.supports("appCheck") && ss.isLoggedIn() && !ss.hasTriedAppAttestation()
      }(ss) && await Xs(ss)
    }
    async function os(ss, Ms) {
      try {
        return await Ms()
      } catch (qs) {
        if (!await ds(ss, qs)) throw qs
      }
      return Ms()
    }
  },
  42156: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ds,
      f: () => zs
    });
    var Ps = qs(902),
      as = qs(2243),
      Ys = qs(1492),
      bs = qs(10910);
    const gs = [250, 500, 1e3, 2e3, 1250],
      vs = 406;

    function Fs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        code: Ms,
        message: qs
      } = ss, as = Ps.b.duplicateLobbyNameError;
      return (Ms === as.code || Ms === vs) && (qs === as.text || qs === as.text + Ps.m)
    }
    async function zs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.e;
      for (let as = 0;; as++) {
        let bs;
        (0, Ys.r)(Ms);
        try {
          return await ss()
        } catch (Ps) {
          if (bs = gs[as], void 0 === bs || !Fs(Ps)) throw Ps
        }
        await qs(bs, Ms)
      }
    }
    const Xs = new Set([Ps.b.duplicateLobbyNameError.code, Ps.b.lobbyCantBeCreated.code, Ps.b.roomDisposedEarlyError.code, Ps.b.roomDisposedLateError.code, Ps.b.serverRoomLimitReached.code]);

    function ds(ss) {
      if (Fs(ss)) return !0;
      const Ms = (0, bs.f)(ss);
      return "number" === typeof Ms && Xs.has(Ms)
    }
  },
  10905: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      h: () => vs
    });
    var Ps = qs(450);

    function as(ss) {
      if (!ss.startsWith("{")) return ss;
      let Ms;
      try {
        Ms = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, Ps._e)(ss)) return !1;
        const {
          params: Ms
        } = ss;
        return void 0 === Ms || "object" === typeof Ms && null !== Ms && Object.values(Ms).every((ss => "string" === typeof ss))
      }(Ms) ? Ms : ss
    }
    var Ys = qs(1467),
      bs = qs(1511);

    function gs(ss) {
      return (0, Ys.B)(bs.f.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function vs(ss) {
      const Ms = as(ss);
      return "string" === typeof Ms ? Ms : gs(Ms)
    }

    function Fs(ss) {
      const Ms = as(ss);
      return "string" === typeof Ms ? Ms : gs({
        translationKey: "moderation:kicked",
        params: {
          reason: gs(Ms)
        }
      })
    }
  },
  39448: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      e: () => zs,
      h: () => os,
      l: () => Xs
    });
    var Ps = qs(450),
      as = qs(1065),
      Ys = qs(1075),
      bs = qs(36);
    const gs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      vs = "playSessionGameNameWithVariation",
      Fs = "wasMatchmakePlayer";

    function zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      (0, Ys.j)(ss, gs)
    }

    function Xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).setItem(Fs, !0)
    }

    function ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      return (0, Ys.b)(ss, gs)
    }

    function os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.l;
      const qs = (0, Ys.b)(Ms, gs),
        zs = function(ss) {
          const Ms = ss.getItem(vs);
          return "string" !== typeof Ms ? null : Ms
        }(Ms),
        Xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).getItem(Fs)
        }(Ms);
      let ds;
      return ds = null !== qs && null !== zs && (0, Ys.f)(Ms, gs) && function(ss, Ms, qs) {
          const as = (0, Ps.mc)(ss),
            Ys = (0, Ps.mc)(Ms),
            bs = (0, Ps.hc)(ss),
            gs = (0, Ps.hc)(Ms);
          return !(as !== Ys || !qs) || as === Ys && bs === gs
        }(zs, ss, Xs) ? qs : (0, as.f)(), (0, Ys.n)(Ms, gs, ds), Ms.setItem(vs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).removeItem(Fs)
        }(Ms), ds
    }
  },
  39439: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ws,
      e: () => Es
    });
    var Ps = qs(782),
      as = qs(110),
      Ys = qs(1018),
      bs = qs(774),
      gs = qs(3353),
      vs = qs(450),
      Fs = qs(785),
      zs = qs(1048),
      Xs = qs(1087),
      ds = qs(5872),
      os = qs(90),
      Bs = qs(830),
      Os = qs(2114),
      is = qs(800),
      Ds = qs(39448),
      ts = qs(36),
      Gs = qs(1072),
      Zs = qs(1027),
      Us = qs(38915),
      Qs = qs(1654);

    function Ws() {
      var ss, Ms;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (Ms = navigator.language) && void 0 !== Ms ? Ms : "none"], "en-gb"]
    }

    function Es(ss, Ms, qs, Es, cs) {
      const Ss = (0, Ps.o)(Ms) ? (0, Ps.u)(Ms) : null,
        ps = ss.isLoggedIn() && void 0 !== (0, as.b)(Ys.s, Bs.siteUsed) ? (0, Zs.f)() : null,
        {
          review: Hs
        } = (0, Qs.e)(),
        Ks = {
          cookies: (0, Os.getAllCookiesForGameNameWithVariation)(Ms),
          isMobile: (0, os.isMobile)(),
          isUsingCustomGameTexturePack: null !== Ss && cs(Ss),
          generalCookies: {
            joinDiscord: !!ts.h.getItem("DiscordPressed"),
            newGo: ds.b,
            ...ss.getMetricsCookies(),
            trafficCode: Es,
            compliance: os.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, os.getBrowserName)(),
            version: (0, os.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, os.getPlatformType)(),
            deviceType: (0, is.c)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: qs,
          languages: Ws(),
          version: bs.b,
          siteUsed: Bs.siteUsed,
          subsiteUsed: Bs.subsiteUsed,
          playSessionId: (0, Ds.h)(Ms),
          visitSessionId: (0, Gs.getVisitSessionId)(),
          clientReason: zs.z.reason,
          budgetBasis: (0, Us.e)(),
          utcOffsetMinutes: (0, gs.d)(),
          ...null !== Xs.m && {
            diagClaim: Xs.m.claimId
          },
          ...null !== ps && {
            webGpuLoss: ps
          },
          ...null !== Hs && {
            review: Hs
          }
        };
      return null !== Ss && (0, vs.cd)(Ss) ? (Ks.lobbyName = (0, Ps.m)(Ss, (0, Ps.q)(Ms), qs), {
        roomName: `classic_${Fs.d}`,
        joinOptions: Ks
      }) : {
        roomName: Ms,
        joinOptions: Ks
      }
    }
  },
  42170: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => os,
      h: () => ds
    });
    const Ps = "ue:",
      as = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Ys = "[A-Za-z0-9]{1,24}",
      bs = 15,
      gs = new RegExp(`^${Ys}$`);
    new RegExp(`^${Ps}(${[...as,"other"].join("|")}):(?:n|k(${Ys})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function vs(ss, Ms, qs, Ys, vs) {
      const Fs = "string" === typeof ss && as.includes(ss) ? ss : "other";
      let zs = "n";
      return "string" === typeof Ms ? zs = gs.test(Ms) ? `k${Ms}` : "n" : "number" === typeof qs && Number.isInteger(qs) && qs >= 0 && qs <= bs && (zs = `b${qs}`), `${Ps}${Fs}:${zs}:${Ys?1:0}${vs?1:0}`
    }
    var Fs = qs(2036),
      zs = qs(2117);
    let Xs = null;

    function ds(ss) {
      const Ms = ss instanceof Element && ss !== document.body && ss !== document.documentElement && !(0, Fs.s)(ss) && !ss.closest("#root");
      return {
        editable: (0, zs.e)(ss),
        outsideView: Ms
      }
    }

    function os(ss) {
      return Xs ??= function(ss) {
        try {
          const {
            editable: Ms,
            outsideView: qs
          } = ds(ss.target), Ps = ss;
          return vs(ss.type, Ps.code, Ps.button, Ms, qs)
        } catch {
          return vs(null, null, null, !1, !1)
        }
      }(ss), Xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);