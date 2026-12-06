export const id = 188;
export const ids = [188];
export const modules = {
  42242: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => Ps
    });
    var ks = ts(14);
    let os = !1;

    function Es() {
      return os
    }

    function Ps(ss) {
      os !== ss && (os = ss, ks.j.vx("replayViewer|videoExportChanged"))
    }
  },
  39346: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      f: () => Os,
      g: () => hs,
      i: () => zs,
      k: () => Xs
    });
    var ks = ts(715),
      os = ts(2097),
      Es = ts(6665);
    class Ps {
      constructor(ss, Cs) {
        this.width = ss, this.capacity = Cs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Cs)
      }
      push(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = this.data,
          ks = this.next * this.width;
        for (let os = 0; os < this.width; os++) ts[ks + os] = ss[Cs + os];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const ts = [],
          ks = (this.next - this.size + this.capacity) % this.capacity;
        for (let os = 0; os < this.size; os++) {
          const Es = (ks + os) % this.capacity * this.width;
          this.data[Es + ss] >= Cs && ts.push(Array.from(this.data.subarray(Es, Es + this.width)))
        }
        return ts
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Os = 16,
      zs = {
        idle: 0,
        Gx: 1,
        uY: 2,
        aY: 3,
        iT: 4
      },
      hs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ps = {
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
      xs = 12e3,
      Ds = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      qs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      fs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Hs = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ts = ["nowMs", "change", "count"];

    function Ms(ss) {
      return "js" === ss ? ps.jsClient : ps.wasmClient
    }
    class ws {
      constructor() {
        this.steps = new Ps(Os, xs), this.events = new Ps(qs.length, xs), this.frames = new Ps(fs.length, xs), this.cameraSets = new Ps(Es.e, 256), this.changes = new Ps(Ts.length, 256)
      }
    }
    const Xs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(qs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Cs) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : Cs && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ps.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ws, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
      }
      step(ss, Cs) {
        var ts;
        ss[Cs + 6] !== zs.iT && (null === (ts = this.rings) || void 0 === ts || ts.steps.push(ss, Cs))
      }
      cameraSet(ss, Cs) {
        var ts;
        null === (ts = this.rings) || void 0 === ts || ts.cameraSets.push(ss, Cs)
      }
      mouseMove(ss, Cs) {
        const ts = this.rings;
        if (null === ts) return;
        const ks = this.sample;
        ks[0] = ss.timeStamp, ks[1] = performance.now(), ks[2] = ss.movementX, ks[3] = ss.movementY, ks[4] = Cs ? 1 : 0, ts.events.push(ks)
      }
      frame(ss, Cs, ts, ks) {
        const os = this.rings;
        if (null === os || ks === hs.none) return;
        const Es = this.sample;
        Es[0] = performance.now(), Es[1] = ss, Es[2] = Cs, Es[3] = ts, Es[4] = ks, os.frames.push(Es)
      }
      change(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Cs)
      }
      changeAt(ss, Cs, ts) {
        const ks = this.rings;
        if (null === ks) return;
        const os = this.sample;
        os[0] = ss, os[1] = Cs, os[2] = ts, ks.changes.push(os)
      }
      dumpText() {
        var ss, Cs;
        const ts = this.rings;
        return [`look records (${this.startedClient}): ${Ds.join(",")}`, ...null !== (ss = null === ts || void 0 === ts ? void 0 : ts.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${qs.join(",")}`, ...null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.events.lines()) && void 0 !== Cs ? Cs : []].join("\n")
      }
      toJson(ss, Cs) {
        var ts;
        const os = ss - 6e4,
          Es = this.rings,
          Ps = function(ss, Cs) {
            var ts;
            let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Es = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.rows(ks, os)) && void 0 !== ts ? ts : [];
            return {
              columns: Cs,
              fromMs: 0 === Es.length ? null : Es[0][ks],
              rows: Es
            }
          };
        return {
          version: ks.e,
          client: null !== (ts = this.startedClient) && void 0 !== ts ? ts : "not started",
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
          bM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Cs,
          outcomes: zs,
          frameKinds: hs,
          changes: ps,
          lookSteps: Ps(null === Es || void 0 === Es ? void 0 : Es.steps, Ds),
          mouseMoves: Ps(null === Es || void 0 === Es ? void 0 : Es.events, qs, 1),
          frames: Ps(null === Es || void 0 === Es ? void 0 : Es.frames, fs),
          cameraSets: Ps(null === Es || void 0 === Es ? void 0 : Es.cameraSets, Hs),
          pageChanges: Ps(null === Es || void 0 === Es ? void 0 : Es.changes, Ts)
        }
      }
      save(ss) {
        const Cs = JSON.stringify(this.toJson(performance.now(), ss));
        (0, os.c)(new Blob([Cs], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39342: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      LOOK_DEBUG_HEADER: () => ps,
      endLookDebugTake: () => Ms,
      noteLookDroppedCopy: () => ws,
      saveLookCapture: () => Xs,
      startLookDebug: () => Ts
    });
    var ks = ts(6665),
      os = ts(4391),
      Es = ts(2291);
    const Ps = new Map(Object.entries(ks.j).map((ss => {
      let [Cs, ts] = ss;
      return [ts, Cs]
    })));

    function Os(ss) {
      return (0, Es.C)(ss).toFixed(1)
    }

    function zs(ss, Cs) {
      return `camera set by ${Ps.get(ss[Cs+1])}: heading ${`${Os(ss[Cs+2])} -> ${Os(ss[Cs+4])}`} deg, pitch ${`${Os(ss[Cs+3])} -> ${Os(ss[Cs+5])}`} deg, at ${ss[Cs].toFixed(1)} ms`
    }
    var hs = ts(39346);
    const ps = 2;

    function xs(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function Ds(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class qs {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.uY = 0, this.pastLimit = 0, this.lockSkips = 0, this.iT = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uY > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.uY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class fs {
      constructor() {
        var ss = this;
        this.topicOn = (0, os.p)("look"), this.remote = (0, os.s)(), this.tally = new qs, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (hs.k.step(Cs, ts), !ss.topicOn) return;
          const ks = Cs[ts],
            os = Cs[ts + 1],
            Es = Cs[ts + 2],
            Ps = Cs[ts + 3],
            Os = Cs[ts + 4],
            zs = Cs[ts + 5],
            ps = Cs[ts + 6],
            qs = Cs[ts + 7],
            fs = Cs[ts + 8],
            Hs = Cs[ts + 9],
            Ts = ss.tally;
          switch (Ts.frames++, Ts.menuFrames += Cs[ts + 10], Ts.frozenFrames += Cs[ts + 11], Ts.locklessFrames += Cs[ts + 12], Ts.unpointedDrops += Cs[ts + 13], Ts.menuDrops += Cs[ts + 14], Ts.frozenDrops += Cs[ts + 15], ps) {
            case hs.i.idle:
              return void Ts.idle++;
            case hs.i.iT:
              return void Ts.iT++;
            case hs.i.aY:
              return Ts.lockSkips++, void(0 === Es && 0 === Ps || ss.outlier(`lock skip dropped raw (${xs(Es)}, ${xs(Ps)}) at ${Ds(ks)} ms`))
          }
          Ts.looked++, Number.isFinite(os) && (Ts.dtMin = Math.min(Ts.dtMin, os), Ts.dtMax = Math.max(Ts.dtMax, os), Ts.dtSum += os, os > 0 && (Ts.peakRate = Math.max(Ts.peakRate, Math.hypot(Os, zs) / os))), Ts.raw[0] += Es, Ts.raw[1] += Ps, 0 === Es && 0 === Ps || Ts.rawFrames++, Ts.turned[0] += Os, Ts.turned[1] += zs;
          const Ms = Math.abs(Es) > Hs || Math.abs(Ps) > Hs,
            ws = `raw (${xs(Es)}, ${xs(Ps)}) over ${Ds(os)} ms, limit ${xs(Hs)}, filter v (${qs.toFixed(3)}, ${fs.toFixed(3)}) px/ms, at ${Ds(ks)} ms`;
          ps === hs.i.uY ? (Ts.uY++, ss.outlier(`spike put right: ${ws} -> turned (${xs(Os)}, ${xs(zs)})`)) : Ms ? (Ts.pastLimit++, ss.outlier(`kept past limit: ${ws}`)) : os > 50 && (Ts.longFrames++, ss.remote || ss.outlier(`long frame: ${ws}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ss => {
          this.pointerType = ss.pointerType, this.pointerMoved = "pointermove" === ss.type
        }, this.onMouseMove = ss => {
          var Cs;
          const ts = null !== document.pointerLockElement;
          if (hs.k.mouseMove(ss, ts), !this.topicOn) return;
          const ks = this.tally,
            {
              movementX: os,
              movementY: Es
            } = ss;
          ks.events++, ks.pointers.set(this.pointerType, (null !== (Cs = ks.pointers.get(this.pointerType)) && void 0 !== Cs ? Cs : 0) + 1);
          const Ps = Math.max(Math.abs(os), Math.abs(Es));
          ks.eventMax = Math.max(ks.eventMax, Ps), Ps > 0 && ("touch" !== this.pointerType || this.pointerMoved) && ks.pointerMoves++, Ps >= 200 && (ks.bigEvents++, this.eventOutlier(`big mousemove (${os}, ${Es}) at ${Ds(ss.timeStamp)} ms, lock ${ts?"hO":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? hs.k.lockGained() : hs.k.change(hs.e.lockLost), this.topicOn && (0, os.k)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${Ds(performance.now())} ms`)
        }, this.onLockError = () => {
          hs.k.change(hs.e.lockError), this.topicOn && (0, os.k)("look", `pointer lock request failed at ${Ds(performance.now())} ms`)
        }, this.onVisibility = () => {
          hs.k.change("hidden" === document.visibilityState ? hs.e.hidden : hs.e.visible), this.topicOn && (0, os.k)("look", `page ${document.visibilityState} at ${Ds(performance.now())} ms`)
        }, this.onFocus = () => {
          hs.k.change(hs.e.focus)
        }, this.onBlur = () => {
          hs.k.change(hs.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new qs, !ss.moved()) return;
          if (this.remote && !ss.hasEvent()) {
            const Cs = performance.now();
            if (!ss.unlooked() || Cs - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Cs
          }
          const Cs = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            ts = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===hs.k.client?`, ${ss.iT} carried`:""})`, `dt avg ${Ds(Cs)} min ${Ds(ss.dtMin)} max ${Ds(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${xs(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${xs(ss.raw[0])}, ${xs(ss.raw[1])}) turned (${xs(ss.turned[0])}, ${xs(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.uY}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "hO" : "free")];
          ss.dropped > 0 && ts.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && ts.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && ts.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && ts.push(`${ss.lost} records lost`), ss.suppressed > 0 && ts.push(`${ss.suppressed} outlier lines not shown`), (0, os.k)("look", `1s: ${ts.join("; ")}`);
          const ks = [];
          ss.events > 0 && ks.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[Cs,ts]=ss;return`${Cs} ${ts}`})).join(", ")}`), "wasm" === hs.k.client && ks.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unpointed ${ss.unpointedDrops}, menu ${ss.menuDrops}, frozen ${ss.frozenDrops}`), ks.length > 0 && (!this.remote || ss.inputWorthLogging()) && (0, os.k)("look", `1s input: ${ks.join("; ")}`)
        }
      }
      start(ss, Cs) {
        if (hs.k.start(ss, null !== document.pointerLockElement), this.takes = Cs, this.topicOn) {
          const {
            screen: Cs
          } = window;
          (0, os.k)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${Cs.width}x${Cs.height}, pointer lock ${document.pointerLockElement?"hO":"free"}`)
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
          this.topicOn && !this.remote && (0, os.g)("look", (() => hs.k.dumpText()))
        }
      }
      outlier(ss) {
        const Cs = this.tally;
        Cs.outliers >= 20 ? Cs.suppressed++ : (Cs.outliers++, (0, os.k)("look", ss))
      }
      eventOutlier(ss) {
        const Cs = this.tally;
        Cs.eventLines >= 10 ? Cs.suppressed++ : (Cs.eventLines++, (0, os.k)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= ps) {
          this.counted(hs.e.stepsLost, ss[0]), this.counted(hs.e.droppedCopies, ss[1]);
          for (let Cs = ps; Cs + hs.f <= ss.length; Cs += hs.f) this.record(ss, Cs)
        }
        const Cs = this.takes.cameraSets();
        if (Cs.length >= ks.b) {
          this.counted(hs.e.cameraSetsLost, Cs[0]);
          for (let ss = ks.b; ss + ks.e <= Cs.length; ss += ks.e) hs.k.cameraSet(Cs, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(zs(Cs, ss)))
        }
      }
      droppedCopy() {
        this.counted(hs.e.droppedCopies, 1)
      }
      counted(ss, Cs) {
        if (0 === Cs) return;
        if (hs.k.change(ss, Cs), !this.topicOn) return;
        const ts = this.tally;
        ss === hs.e.droppedCopies ? ts.dropped += Cs : ss === hs.e.stepsLost ? ts.lost += Cs : ts.cameraSetsLost += Cs
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Hs = null;

    function Ts(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Hs ??= new fs, Hs.start(ss, Cs), Hs.record
    }

    function Ms() {
      var ss;
      null === (ss = Hs) || void 0 === ss || ss.endTake()
    }

    function ws() {
      var ss;
      null === (ss = Hs) || void 0 === ss || ss.droppedCopy()
    }
    async function Xs(ss) {
      var Cs;
      null === (Cs = Hs) || void 0 === Cs || Cs.takeRecords();
      const {
        clientHintsRead: ks,
        debugDeviceLines: os
      } = await ts.e(38).then((() => ts(36272)));
      await ks, hs.k.save({
        ...ss,
        device: os()
      })
    }
  },
  42202: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os
    });
    var ks = ts(14),
      os = ts(1528),
      Es = ts(2887);
    const Ps = "Reconnecting";
    class Os {
      constructor(ss) {
        this.hooks = ss, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ss => {
          ss.persisted || this.leave()
        }, this.controller = new Es.i((Cs => ss.reconnect(Cs)), {
          isSessionLive: () => !this.ended && ss.isLive(),
          onPhaseChanged: ss => {
            this.onPhaseChanged(ss)
          },
          onReconnected: Cs => {
            ss.onReconnected(Cs)
          },
          onGaveUp: Cs => {
            !this.ended && ss.isLive() && ss.onGaveUp(this.sessionBased, Cs)
          }
        })
      }
      onInitialInfo(ss, Cs) {
        this.graceMs = ss, this.sessionBased = Cs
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
          Cs = this.controller.heldToken;
        this.end(), ss && "" !== Cs && this.hooks.releaseSeat(Cs)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ss) {
        const Cs = (0, Es.u)(ss);
        Cs !== this.stopped && (this.stopped = Cs, this.hooks.freeze(Cs));
        const ts = "frozen" === ss || "resuming" === ss && this.frozen;
        ts && !this.frozen ? (0, os.t)(Ps, {
          overridesPause: !0
        }) : !ts && this.frozen && (0, os.p)(Ps), this.frozen = ts, this.setListening("connected" !== ss), ks.j.vx(Es.q, ts ? "frozen" : ss)
      }
      setListening(ss) {
        ss !== this.listening && (this.listening = ss, ss ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42211: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40771);
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ss, this.now = Cs, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ss;
          const Cs = this.now(),
            ts = Cs - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Cs;
          const os = "visible" === document.visibilityState;
          !os || ts && this.wasVisible || (this.resumedAt = Cs), this.wasVisible = os, os && null !== (ss = ks.d.serverSilenceExcused) && void 0 !== ss && ss.call(ks.d) ? this.lastHeardAt = Cs : os && Cs - this.lastHeardAt > 12e3 && Cs - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Cs(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42224: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      h: () => qs
    });
    var ks = ts(2057),
      os = ts(831),
      Es = ts(2030),
      Ps = ts(2182),
      Os = ts(1438),
      zs = ts(763),
      hs = ts(1350);
    async function ps(ss, Cs) {
      const {
        "3PSIDMCPP": ts
      } = await (0, hs.postJsonWithMetricsCookiesAndJsonResponse)(`${Os.clientSideServerUrls.indexUrl}/index/app-attestation`, Cs, {
        retries: 0
      }, ss.getMetricsCookies());
      ss.setAppAttestedAuthJwt(ts)
    }
    async function xs(ss) {
      if ("mobileAndroid" === zs.siteUsed && await async function(ss) {
          try {
            return await ps(ss, {
              trafficCode: await ss.getTrafficCode()
            }), !0
          } catch (Cs) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Cs), !1
          }
        }(ss)) return !0;
      try {
        const {
          token: Cs
        } = await (0, Ps.c)();
        return await ps(ss, {
          appCheckToken: Cs
        }), !0
      } catch (Cs) {
        return Cs instanceof ks.e && "failed" === Cs.code ? (console.warn("The app couldn't get an App Check token:", Cs), ss.markAppAttestationTried()) : console.error("Failed to attest the app:", Cs), !1
      }
    }
    async function Ds(ss, Cs) {
      return function(ss) {
        return "object" === typeof ss && null !== ss && ss.code === os.b.VpnIp.code
      }(Cs) && function(ss) {
        return Es.appBridge.supports("appCheck") && ss.isLoggedIn() && !ss.hasTriedAppAttestation()
      }(ss) && await xs(ss)
    }
    async function qs(ss, Cs) {
      try {
        return await Cs()
      } catch (ts) {
        if (!await Ds(ss, ts)) throw ts
      }
      return Cs()
    }
  },
  42215: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      i: () => ps
    });
    var ks = ts(831),
      os = ts(2202),
      Es = ts(1444),
      Ps = ts(11156);
    const Os = [250, 500, 1e3, 2e3, 1250],
      zs = 406;

    function hs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        code: Cs,
        message: ts
      } = ss, os = ks.b.duplicateLobbyNameError;
      return (Cs === os.code || Cs === zs) && (ts === os.text || ts === os.text + ks.l)
    }
    async function ps(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.e;
      for (let os = 0;; os++) {
        let Ps;
        (0, Es.x)(Cs);
        try {
          return await ss()
        } catch (ks) {
          if (Ps = Os[os], void 0 === Ps || !hs(ks)) throw ks
        }
        await ts(Ps, Cs)
      }
    }
    const xs = new Set([ks.b.duplicateLobbyNameError.code, ks.b.lobbyCantBeCreated.code, ks.b.roomDisposedEarlyError.code, ks.b.roomDisposedLateError.code, ks.b.serverRoomLimitReached.code]);

    function Ds(ss) {
      if (hs(ss)) return !0;
      const Cs = (0, Ps.i)(ss);
      return "number" === typeof Cs && xs.has(Cs)
    }
  },
  11152: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      f: () => zs
    });
    var ks = ts(404);

    function os(ss) {
      if (!ss.startsWith("{")) return ss;
      let Cs;
      try {
        Cs = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, ks.hf)(ss)) return !1;
        const {
          params: Cs
        } = ss;
        return void 0 === Cs || "object" === typeof Cs && null !== Cs && Object.values(Cs).every((ss => "string" === typeof ss))
      }(Cs) ? Cs : ss
    }
    var Es = ts(1428),
      Ps = ts(1464);

    function Os(ss) {
      return (0, Es.z)(Ps.g.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function zs(ss) {
      const Cs = os(ss);
      return "string" === typeof Cs ? Cs : Os(Cs)
    }

    function hs(ss) {
      const Cs = os(ss);
      return "string" === typeof Cs ? Cs : Os({
        translationKey: "moderation:kicked",
        params: {
          reason: Os(Cs)
        }
      })
    }
  },
  39560: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      g: () => ps,
      i: () => qs,
      k: () => xs
    });
    var ks = ts(404),
      os = ts(1007),
      Es = ts(1020),
      Ps = ts(21);
    const Os = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      zs = "playSessionGameNameWithVariation",
      hs = "wasMatchmakePlayer";

    function ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      (0, Es.j)(ss, Os)
    }

    function xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).setItem(hs, !0)
    }

    function Ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      return (0, Es.e)(ss, Os)
    }

    function qs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.m;
      const ts = (0, Es.e)(Cs, Os),
        ps = function(ss) {
          const Cs = ss.getItem(zs);
          return "string" !== typeof Cs ? null : Cs
        }(Cs),
        xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).getItem(hs)
        }(Cs);
      let Ds;
      return Ds = null !== ts && null !== ps && (0, Es.i)(Cs, Os) && function(ss, Cs, ts) {
          const os = (0, ks.mc)(ss),
            Es = (0, ks.mc)(Cs),
            Ps = (0, ks.ic)(ss),
            Os = (0, ks.ic)(Cs);
          return !(os !== Es || !ts) || os === Es && Ps === Os
        }(ps, ss, xs) ? ts : (0, os.i)(), (0, Es.n)(Cs, Os, Ds), Cs.setItem(zs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).removeItem(hs)
        }(Cs), Ds
    }
  },
  39553: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ns,
      g: () => vs
    });
    var ks = ts(717),
      os = ts(110),
      Es = ts(966),
      Ps = ts(715),
      Os = ts(3379),
      zs = ts(404),
      hs = ts(720),
      ps = ts(994),
      xs = ts(1034),
      Ds = ts(5963),
      qs = ts(91),
      fs = ts(763),
      Hs = ts(2083),
      Ts = ts(740),
      Ms = ts(39560),
      ws = ts(21),
      Xs = ts(1016),
      As = ts(968),
      Ss = ts(39072),
      us = ts(1619);

    function ns() {
      var ss, Cs;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (Cs = navigator.language) && void 0 !== Cs ? Cs : "none"], "en-gb"]
    }

    function vs(ss, Cs, ts, vs, ls) {
      const Vs = (0, ks.j)(Cs) ? (0, ks.p)(Cs) : null,
        Gs = ss.isLoggedIn() && void 0 !== (0, os.b)(Es.m, fs.siteUsed) ? (0, As.d)() : null,
        {
          review: as
        } = (0, us.b)(),
        Fs = {
          cookies: (0, Hs.getAllCookiesForGameNameWithVariation)(Cs),
          isMobile: (0, qs.isMobile)(),
          isUsingCustomGameTexturePack: null !== Vs && ls(Vs),
          generalCookies: {
            joinDiscord: !!ws.i.getItem("DiscordPressed"),
            newGo: Ds.c,
            ...ss.getMetricsCookies(),
            trafficCode: vs,
            compliance: qs.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, qs.getBrowserName)(),
            version: (0, qs.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, qs.getPlatformType)(),
            deviceType: (0, Ts.e)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: ts,
          languages: ns(),
          version: Ps.e,
          siteUsed: fs.siteUsed,
          subsiteUsed: fs.subsiteUsed,
          playSessionId: (0, Ms.i)(Cs),
          visitSessionId: (0, Xs.getVisitSessionId)(),
          clientReason: ps.t.reason,
          budgetBasis: (0, Ss.g)(),
          utcOffsetMinutes: (0, Os.g)(),
          ...null !== xs.s && {
            diagClaim: xs.s.claimId
          },
          ...null !== Gs && {
            webGpuLoss: Gs
          },
          ...null !== as && {
            review: as
          }
        };
      return null !== Vs && (0, zs.dd)(Vs) ? (Fs.lobbyName = (0, ks.i)(Vs, (0, ks.n)(Cs), ts), {
        roomName: `classic_${hs.e}`,
        joinOptions: Fs
      }) : {
        roomName: Cs,
        joinOptions: Fs
      }
    }
  },
  42236: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => qs,
      e: () => Ds
    });
    const ks = "ue:",
      os = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Es = "[A-Za-z0-9]{1,24}",
      Ps = 15,
      Os = new RegExp(`^${Es}$`);
    new RegExp(`^${ks}(${[...os,"other"].join("|")}):(?:n|k(${Es})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function zs(ss, Cs, ts, Es, zs) {
      const hs = "string" === typeof ss && os.includes(ss) ? ss : "other";
      let ps = "n";
      return "string" === typeof Cs ? ps = Os.test(Cs) ? `k${Cs}` : "n" : "number" === typeof ts && Number.isInteger(ts) && ts >= 0 && ts <= Ps && (ps = `b${ts}`), `${ks}${hs}:${ps}:${Es?1:0}${zs?1:0}`
    }
    var hs = ts(2018),
      ps = ts(2086);
    let xs = null;

    function Ds(ss) {
      const Cs = ss instanceof Element && ss !== document.body && ss !== document.documentElement && !(0, hs.t)(ss) && !ss.closest("#root");
      return {
        editable: (0, ps.e)(ss),
        outsideView: Cs
      }
    }

    function qs(ss) {
      return xs ??= function(ss) {
        try {
          const {
            editable: Cs,
            outsideView: ts
          } = Ds(ss.target), ks = ss;
          return zs(ss.type, ks.code, ks.button, Cs, ts)
        } catch {
          return zs(null, null, null, !1, !1)
        }
      }(ss), xs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);