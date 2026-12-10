export const id = 194;
export const ids = [194];
export const modules = {
  43128: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => Es
    });
    var us = Gs(25);
    let ns = !1;

    function cs() {
      return ns
    }

    function Es(ss) {
      ns !== ss && (ns = ss, us.j.bo("replayViewer|videoExportChanged"))
    }
  },
  40160: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      f: () => Ks,
      i: () => os,
      k: () => bs,
      o: () => Cs
    });
    var us = Gs(710),
      ns = Gs(2110),
      cs = Gs(7080);
    class Es {
      constructor(ss, ws) {
        this.width = ss, this.capacity = ws, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * ws)
      }
      push(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = this.data,
          us = this.next * this.width;
        for (let ns = 0; ns < this.width; ns++) Gs[us + ns] = ss[ws + ns];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Gs = [],
          us = (this.next - this.size + this.capacity) % this.capacity;
        for (let ns = 0; ns < this.size; ns++) {
          const cs = (us + ns) % this.capacity * this.width;
          this.data[cs + ss] >= ws && Gs.push(Array.from(this.data.subarray(cs, cs + this.width)))
        }
        return Gs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Ks = 16,
      bs = {
        idle: 0,
        Uo: 1,
        EY: 2,
        JY: 3,
        Lq: 4
      },
      os = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Zs = {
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
      Us = 12e3,
      Ps = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      xs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      qs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ks = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Qs = ["nowMs", "change", "count"];

    function Ms(ss) {
      return "js" === ss ? Zs.jsClient : Zs.wasmClient
    }
    class ls {
      constructor() {
        this.steps = new Es(Ks, Us), this.events = new Es(xs.length, Us), this.frames = new Es(qs.length, Us), this.cameraSets = new Es(cs.h, 256), this.changes = new Es(Qs.length, 256)
      }
    }
    const Cs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(xs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, ws) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : ws && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Zs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ls, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
      }
      step(ss, ws) {
        var Gs;
        ss[ws + 6] !== bs.Lq && (null === (Gs = this.rings) || void 0 === Gs || Gs.steps.push(ss, ws))
      }
      cameraSet(ss, ws) {
        var Gs;
        null === (Gs = this.rings) || void 0 === Gs || Gs.cameraSets.push(ss, ws)
      }
      mouseMove(ss, ws) {
        const Gs = this.rings;
        if (null === Gs) return;
        const us = this.sample;
        us[0] = ss.timeStamp, us[1] = performance.now(), us[2] = ss.movementX, us[3] = ss.movementY, us[4] = ws ? 1 : 0, Gs.events.push(us)
      }
      frame(ss, ws, Gs, us) {
        const ns = this.rings;
        if (null === ns || us === os.none) return;
        const cs = this.sample;
        cs[0] = performance.now(), cs[1] = ss, cs[2] = ws, cs[3] = Gs, cs[4] = us, ns.frames.push(cs)
      }
      change(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, ws)
      }
      changeAt(ss, ws, Gs) {
        const us = this.rings;
        if (null === us) return;
        const ns = this.sample;
        ns[0] = ss, ns[1] = ws, ns[2] = Gs, us.changes.push(ns)
      }
      dumpText() {
        var ss, ws;
        const Gs = this.rings;
        return [`look records (${this.startedClient}): ${Ps.join(",")}`, ...null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${xs.join(",")}`, ...null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.events.lines()) && void 0 !== ws ? ws : []].join("\n")
      }
      toJson(ss, ws) {
        var Gs;
        const ns = ss - 6e4,
          cs = this.rings,
          Es = function(ss, ws) {
            var Gs;
            let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const cs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.rows(us, ns)) && void 0 !== Gs ? Gs : [];
            return {
              columns: ws,
              fromMs: 0 === cs.length ? null : cs[0][us],
              rows: cs
            }
          };
        return {
          version: us.e,
          client: null !== (Gs = this.startedClient) && void 0 !== Gs ? Gs : "not started",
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
          Dk: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ws,
          outcomes: bs,
          frameKinds: os,
          changes: Zs,
          lookSteps: Es(null === cs || void 0 === cs ? void 0 : cs.steps, Ps),
          mouseMoves: Es(null === cs || void 0 === cs ? void 0 : cs.events, xs, 1),
          frames: Es(null === cs || void 0 === cs ? void 0 : cs.frames, qs),
          cameraSets: Es(null === cs || void 0 === cs ? void 0 : cs.cameraSets, ks),
          pageChanges: Es(null === cs || void 0 === cs ? void 0 : cs.changes, Qs)
        }
      }
      save(ss) {
        const ws = JSON.stringify(this.toJson(performance.now(), ss));
        (0, ns.b)(new Blob([ws], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40153: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      LOOK_DEBUG_HEADER: () => Zs,
      endLookDebugTake: () => Ms,
      noteLookDroppedCopy: () => ls,
      saveLookCapture: () => Cs,
      startLookDebug: () => Qs
    });
    var us = Gs(7080),
      ns = Gs(2745),
      cs = Gs(2269);
    const Es = new Map(Object.entries(us.n).map((ss => {
      let [ws, Gs] = ss;
      return [Gs, ws]
    })));

    function Ks(ss) {
      return (0, cs.E)(ss).toFixed(1)
    }

    function bs(ss, ws) {
      return `camera set by ${Es.get(ss[ws+1])}: heading ${`${Ks(ss[ws+2])} -> ${Ks(ss[ws+4])}`} deg, pitch ${`${Ks(ss[ws+3])} -> ${Ks(ss[ws+5])}`} deg, at ${ss[ws].toFixed(1)} ms`
    }
    var os = Gs(40160);
    const Zs = 2;

    function Us(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function Ps(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class xs {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.EY = 0, this.pastLimit = 0, this.lockSkips = 0, this.Lq = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.EY > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.EY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class qs {
      constructor() {
        var ss = this;
        this.topicOn = (0, ns.p)("look"), this.remote = (0, ns.q)(), this.tally = new xs, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (os.o.step(ws, Gs), !ss.topicOn) return;
          const us = ws[Gs],
            ns = ws[Gs + 1],
            cs = ws[Gs + 2],
            Es = ws[Gs + 3],
            Ks = ws[Gs + 4],
            bs = ws[Gs + 5],
            Zs = ws[Gs + 6],
            xs = ws[Gs + 7],
            qs = ws[Gs + 8],
            ks = ws[Gs + 9],
            Qs = ss.tally;
          switch (Qs.frames++, Qs.menuFrames += ws[Gs + 10], Qs.frozenFrames += ws[Gs + 11], Qs.locklessFrames += ws[Gs + 12], Qs.unpointedDrops += ws[Gs + 13], Qs.menuDrops += ws[Gs + 14], Qs.frozenDrops += ws[Gs + 15], Zs) {
            case os.k.idle:
              return void Qs.idle++;
            case os.k.Lq:
              return void Qs.Lq++;
            case os.k.JY:
              return Qs.lockSkips++, void(0 === cs && 0 === Es || ss.outlier(`lock skip dropped raw (${Us(cs)}, ${Us(Es)}) at ${Ps(us)} ms`))
          }
          Qs.looked++, Number.isFinite(ns) && (Qs.dtMin = Math.min(Qs.dtMin, ns), Qs.dtMax = Math.max(Qs.dtMax, ns), Qs.dtSum += ns, ns > 0 && (Qs.peakRate = Math.max(Qs.peakRate, Math.hypot(Ks, bs) / ns))), Qs.raw[0] += cs, Qs.raw[1] += Es, 0 === cs && 0 === Es || Qs.rawFrames++, Qs.turned[0] += Ks, Qs.turned[1] += bs;
          const Ms = Math.abs(cs) > ks || Math.abs(Es) > ks,
            ls = `raw (${Us(cs)}, ${Us(Es)}) over ${Ps(ns)} ms, limit ${Us(ks)}, filter v (${xs.toFixed(3)}, ${qs.toFixed(3)}) px/ms, at ${Ps(us)} ms`;
          Zs === os.k.EY ? (Qs.EY++, ss.outlier(`spike put right: ${ls} -> turned (${Us(Ks)}, ${Us(bs)})`)) : Ms ? (Qs.pastLimit++, ss.outlier(`kept past limit: ${ls}`)) : ns > 50 && (Qs.longFrames++, ss.remote || ss.outlier(`long frame: ${ls}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ss => {
          this.pointerType = ss.pointerType, this.pointerMoved = "pointermove" === ss.type
        }, this.onMouseMove = ss => {
          var ws;
          const Gs = null !== document.pointerLockElement;
          if (os.o.mouseMove(ss, Gs), !this.topicOn) return;
          const us = this.tally,
            {
              movementX: ns,
              movementY: cs
            } = ss;
          us.events++, us.pointers.set(this.pointerType, (null !== (ws = us.pointers.get(this.pointerType)) && void 0 !== ws ? ws : 0) + 1);
          const Es = Math.max(Math.abs(ns), Math.abs(cs));
          us.eventMax = Math.max(us.eventMax, Es), Es > 0 && ("touch" !== this.pointerType || this.pointerMoved) && us.pointerMoves++, Es >= 200 && (us.bigEvents++, this.eventOutlier(`big mousemove (${ns}, ${cs}) at ${Ps(ss.timeStamp)} ms, lock ${Gs?"held":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? os.o.lockGained() : os.o.change(os.e.lockLost), this.topicOn && (0, ns.l)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${Ps(performance.now())} ms`)
        }, this.onLockError = () => {
          os.o.change(os.e.lockError), this.topicOn && (0, ns.l)("look", `pointer lock request failed at ${Ps(performance.now())} ms`)
        }, this.onVisibility = () => {
          os.o.change("hidden" === document.visibilityState ? os.e.hidden : os.e.visible), this.topicOn && (0, ns.l)("look", `page ${document.visibilityState} at ${Ps(performance.now())} ms`)
        }, this.onFocus = () => {
          os.o.change(os.e.focus)
        }, this.onBlur = () => {
          os.o.change(os.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new xs, !ss.moved()) return;
          if (this.remote && !ss.hasEvent()) {
            const ws = performance.now();
            if (!ss.unlooked() || ws - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ws
          }
          const ws = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            Gs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===os.o.client?`, ${ss.Lq} carried`:""})`, `dt avg ${Ps(ws)} min ${Ps(ss.dtMin)} max ${Ps(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Us(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Us(ss.raw[0])}, ${Us(ss.raw[1])}) turned (${Us(ss.turned[0])}, ${Us(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.EY}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ss.dropped > 0 && Gs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && Gs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && Gs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && Gs.push(`${ss.lost} records lost`), ss.suppressed > 0 && Gs.push(`${ss.suppressed} outlier lines not shown`), (0, ns.l)("look", `1s: ${Gs.join("; ")}`);
          const us = [];
          ss.events > 0 && us.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[ws,Gs]=ss;return`${ws} ${Gs}`})).join(", ")}`), "wasm" === os.o.client && us.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unpointed ${ss.unpointedDrops}, menu ${ss.menuDrops}, frozen ${ss.frozenDrops}`), us.length > 0 && (!this.remote || ss.inputWorthLogging()) && (0, ns.l)("look", `1s input: ${us.join("; ")}`)
        }
      }
      start(ss, ws) {
        if (os.o.start(ss, null !== document.pointerLockElement), this.takes = ws, this.topicOn) {
          const {
            screen: ws
          } = window;
          (0, ns.l)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${ws.width}x${ws.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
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
          this.topicOn && !this.remote && (0, ns.i)("look", (() => os.o.dumpText()))
        }
      }
      outlier(ss) {
        const ws = this.tally;
        ws.outliers >= 20 ? ws.suppressed++ : (ws.outliers++, (0, ns.l)("look", ss))
      }
      eventOutlier(ss) {
        const ws = this.tally;
        ws.eventLines >= 10 ? ws.suppressed++ : (ws.eventLines++, (0, ns.l)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= Zs) {
          this.counted(os.e.stepsLost, ss[0]), this.counted(os.e.droppedCopies, ss[1]);
          for (let ws = Zs; ws + os.f <= ss.length; ws += os.f) this.record(ss, ws)
        }
        const ws = this.takes.cameraSets();
        if (ws.length >= us.e) {
          this.counted(os.e.cameraSetsLost, ws[0]);
          for (let ss = us.e; ss + us.h <= ws.length; ss += us.h) os.o.cameraSet(ws, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(bs(ws, ss)))
        }
      }
      droppedCopy() {
        this.counted(os.e.droppedCopies, 1)
      }
      counted(ss, ws) {
        if (0 === ws) return;
        if (os.o.change(ss, ws), !this.topicOn) return;
        const Gs = this.tally;
        ss === os.e.droppedCopies ? Gs.dropped += ws : ss === os.e.stepsLost ? Gs.lost += ws : Gs.cameraSetsLost += ws
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let ks = null;

    function Qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return ks ??= new qs, ks.start(ss, ws), ks.record
    }

    function Ms() {
      var ss;
      null === (ss = ks) || void 0 === ss || ss.endTake()
    }

    function ls() {
      var ss;
      null === (ss = ks) || void 0 === ss || ss.droppedCopy()
    }
    async function Cs(ss) {
      var ws;
      null === (ws = ks) || void 0 === ws || ws.takeRecords();
      const {
        clientHintsRead: us,
        debugDeviceLines: ns
      } = await Gs.e(38).then((() => Gs(37037)));
      await us, os.o.save({
        ...ss,
        device: ns()
      })
    }
  },
  43098: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(25),
      ns = Gs(1490),
      cs = Gs(3084);
    const Es = "Reconnecting";
    class Ks {
      constructor(ss) {
        this.hooks = ss, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ss => {
          ss.persisted || this.leave()
        }, this.controller = new cs.d((ws => ss.reconnect(ws)), {
          isSessionLive: () => !this.ended && ss.isLive(),
          onPhaseChanged: ss => {
            this.onPhaseChanged(ss)
          },
          onReconnected: ws => {
            ss.onReconnected(ws)
          },
          onGaveUp: ws => {
            !this.ended && ss.isLive() && ss.onGaveUp(this.sessionBased, ws)
          }
        })
      }
      onInitialInfo(ss, ws) {
        this.graceMs = ss, this.sessionBased = ws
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
          ws = this.controller.heldToken;
        this.end(), ss && "" !== ws && this.hooks.releaseSeat(ws)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ss) {
        const ws = (0, cs.x)(ss);
        ws !== this.stopped && (this.stopped = ws, this.hooks.freeze(ws));
        const Gs = "frozen" === ss || "resuming" === ss && this.frozen;
        Gs && !this.frozen ? (0, ns.x)(Es, {
          overridesPause: !0
        }) : !Gs && this.frozen && (0, ns.t)(Es), this.frozen = Gs, this.setListening("connected" !== ss), us.j.bo(cs.t, Gs ? "frozen" : ss)
      }
      setListening(ss) {
        ss !== this.listening && (this.listening = ss, ss ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  43106: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(41667);
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ss, this.now = ws, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ss;
          const ws = this.now(),
            Gs = ws - this.lastCheckAt <= 2e3;
          this.lastCheckAt = ws;
          const ns = "visible" === document.visibilityState;
          !ns || Gs && this.wasVisible || (this.resumedAt = ws), this.wasVisible = ns, ns && null !== (ss = us.e.serverSilenceExcused) && void 0 !== ss && ss.call(us.e) ? this.lastHeardAt = ws : ns && ws - this.lastHeardAt > 12e3 && ws - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ws(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  43114: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      g: () => xs
    });
    var us = Gs(2066),
      ns = Gs(838),
      cs = Gs(2045),
      Es = Gs(2170),
      Ks = Gs(1396),
      bs = Gs(763),
      os = Gs(1315);
    async function Zs(ss, ws) {
      const {
        "3PSIDMCPP": Gs
      } = await (0, os.postJsonWithMetricsCookiesAndJsonResponse)(`${Ks.clientSideServerUrls.indexUrl}/index/app-attestation`, ws, {
        retries: 0
      }, ss.getMetricsCookies());
      ss.setAppAttestedAuthJwt(Gs)
    }
    async function Us(ss) {
      if ("mobileAndroid" === bs.siteUsed && await async function(ss) {
          try {
            return await Zs(ss, {
              trafficCode: await ss.getTrafficCode()
            }), !0
          } catch (ws) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", ws), !1
          }
        }(ss)) return !0;
      try {
        const {
          token: ws
        } = await (0, Es.e)();
        return await Zs(ss, {
          appCheckToken: ws
        }), !0
      } catch (ws) {
        return ws instanceof us.e && "failed" === ws.code ? (console.warn("The app couldn't get an App Check token:", ws), ss.markAppAttestationTried()) : console.error("Failed to attest the app:", ws), !1
      }
    }
    async function Ps(ss, ws) {
      return function(ss) {
        return "object" === typeof ss && null !== ss && ss.code === ns.e.VpnIp.code
      }(ws) && function(ss) {
        return cs.appBridge.supports("appCheck") && ss.isLoggedIn() && !ss.hasTriedAppAttestation()
      }(ss) && await Us(ss)
    }
    async function xs(ss, ws) {
      try {
        return await ws()
      } catch (Gs) {
        if (!await Ps(ss, Gs)) throw Gs
      }
      return ws()
    }
  },
  43108: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      f: () => Zs
    });
    var us = Gs(838),
      ns = Gs(2193),
      cs = Gs(1412),
      Es = Gs(11514);
    const Ks = [250, 500, 1e3, 2e3, 1250],
      bs = 406;

    function os(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        code: ws,
        message: Gs
      } = ss, ns = us.e.duplicateLobbyNameError;
      return (ws === ns.code || ws === bs) && (Gs === ns.text || Gs === ns.text + us.n)
    }
    async function Zs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.d;
      for (let ns = 0;; ns++) {
        let Es;
        (0, cs.u)(ws);
        try {
          return await ss()
        } catch (us) {
          if (Es = Ks[ns], void 0 === Es || !os(us)) throw us
        }
        await Gs(Es, ws)
      }
    }
    const Us = new Set([us.e.duplicateLobbyNameError.code, us.e.lobbyCantBeCreated.code, us.e.roomDisposedEarlyError.code, us.e.roomDisposedLateError.code, us.e.serverRoomLimitReached.code]);

    function Ps(ss) {
      if (os(ss)) return !0;
      const ws = (0, Es.i)(ss);
      return "number" === typeof ws && Us.has(ws)
    }
  },
  11508: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      i: () => bs
    });
    var us = Gs(418);

    function ns(ss) {
      if (!ss.startsWith("{")) return ss;
      let ws;
      try {
        ws = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, us.We)(ss)) return !1;
        const {
          params: ws
        } = ss;
        return void 0 === ws || "object" === typeof ws && null !== ws && Object.values(ws).every((ss => "string" === typeof ss))
      }(ws) ? ws : ss
    }
    var cs = Gs(1389),
      Es = Gs(1436);

    function Ks(ss) {
      return (0, cs.z)(Es.f.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function bs(ss) {
      const ws = ns(ss);
      return "string" === typeof ws ? ws : Ks(ws)
    }

    function os(ss) {
      const ws = ns(ss);
      return "string" === typeof ws ? ws : Ks({
        translationKey: "moderation:kicked",
        params: {
          reason: Ks(ws)
        }
      })
    }
  },
  40365: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      d: () => Zs,
      h: () => xs,
      j: () => Us
    });
    var us = Gs(418),
      ns = Gs(997),
      cs = Gs(1009),
      Es = Gs(41);
    const Ks = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bs = "playSessionGameNameWithVariation",
      os = "wasMatchmakePlayer";

    function Zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      (0, cs.k)(ss, Ks)
    }

    function Us() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).setItem(os, !0)
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      return (0, cs.e)(ss, Ks)
    }

    function xs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.h;
      const Gs = (0, cs.e)(ws, Ks),
        Zs = function(ss) {
          const ws = ss.getItem(bs);
          return "string" !== typeof ws ? null : ws
        }(ws),
        Us = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).getItem(os)
        }(ws);
      let Ps;
      return Ps = null !== Gs && null !== Zs && (0, cs.g)(ws, Ks) && function(ss, ws, Gs) {
          const ns = (0, us.ac)(ss),
            cs = (0, us.ac)(ws),
            Es = (0, us.Wb)(ss),
            Ks = (0, us.Wb)(ws);
          return !(ns !== cs || !Gs) || ns === cs && Es === Ks
        }(Zs, ss, Us) ? Gs : (0, ns.e)(), (0, cs.l)(ws, Ks, Ps), ws.setItem(bs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).removeItem(os)
        }(ws), Ps
    }
  },
  40362: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ds,
      g: () => ys
    });
    var us = Gs(716),
      ns = Gs(129),
      cs = Gs(961),
      Es = Gs(710),
      Ks = Gs(3584),
      bs = Gs(418),
      os = Gs(725),
      Zs = Gs(987),
      Us = Gs(1033),
      Ps = Gs(6326),
      xs = Gs(100),
      qs = Gs(763),
      ks = Gs(2090),
      Qs = Gs(750),
      Ms = Gs(40365),
      ls = Gs(41),
      Cs = Gs(1005),
      ms = Gs(967),
      gs = Gs(39848),
      rs = Gs(1593);

    function Ds() {
      var ss, ws;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (ws = navigator.language) && void 0 !== ws ? ws : "none"], "EN-gb"]
    }

    function ys(ss, ws, Gs, ys, Fs) {
      const zs = (0, us.l)(ws) ? (0, us.o)(ws) : null,
        Os = ss.isLoggedIn() && void 0 !== (0, ns.b)(cs.j, qs.siteUsed) ? (0, ms.h)() : null,
        {
          review: Is
        } = (0, rs.b)(),
        es = {
          cookies: (0, ks.getAllCookiesForGameNameWithVariation)(ws),
          isMobile: (0, xs.isMobile)(),
          isUsingCustomGameTexturePack: null !== zs && Fs(zs),
          generalCookies: {
            joinDiscord: !!ls.f.getItem("DiscordPressed"),
            newGo: Ps.e,
            ...ss.getMetricsCookies(),
            trafficCode: ys,
            compliance: xs.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, xs.getBrowserName)(),
            version: (0, xs.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, xs.getPlatformType)(),
            deviceType: (0, Qs.b)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: Gs,
          languages: Ds(),
          version: Es.e,
          siteUsed: qs.siteUsed,
          subsiteUsed: qs.subsiteUsed,
          playSessionId: (0, Ms.h)(ws),
          visitSessionId: (0, Cs.getVisitSessionId)(),
          clientReason: Zs.o.reason,
          budgetBasis: (0, gs.h)(),
          utcOffsetMinutes: (0, Ks.h)(),
          ...null !== Us.o && {
            diagClaim: Us.o.claimId
          },
          ...null !== Os && {
            webGpuLoss: Os
          },
          ...null !== Is && {
            review: Is
          }
        };
      return null !== zs && (0, bs.Uc)(zs) ? (es.lobbyName = (0, us.h)(zs, (0, us.m)(ws), Gs), {
        roomName: `classic_${os.g}`,
        joinOptions: es
      }) : {
        roomName: ws,
        joinOptions: es
      }
    }
  },
  43121: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs,
      i: () => Ps
    });
    const us = "ue:",
      ns = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      cs = "[A-Za-z0-9]{1,24}",
      Es = 15,
      Ks = new RegExp(`^${cs}$`);
    new RegExp(`^${us}(${[...ns,"other"].join("|")}):(?:n|k(${cs})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function bs(ss, ws, Gs, cs, bs) {
      const os = "string" === typeof ss && ns.includes(ss) ? ss : "other";
      let Zs = "n";
      return "string" === typeof ws ? Zs = Ks.test(ws) ? `k${ws}` : "n" : "number" === typeof Gs && Number.isInteger(Gs) && Gs >= 0 && Gs <= Es && (Zs = `b${Gs}`), `${us}${os}:${Zs}:${cs?1:0}${bs?1:0}`
    }
    var os = Gs(2016),
      Zs = Gs(2099);
    let Us = null;

    function Ps(ss) {
      const ws = ss instanceof Element && ss !== document.body && ss !== document.documentElement && !(0, os.p)(ss) && !ss.closest("#root");
      return {
        editable: (0, Zs.e)(ss),
        outsideView: ws
      }
    }

    function xs(ss) {
      return Us ??= function(ss) {
        try {
          const {
            editable: ws,
            outsideView: Gs
          } = Ps(ss.target), us = ss;
          return bs(ss.type, us.code, us.button, ws, Gs)
        } catch {
          return bs(null, null, null, !1, !1)
        }
      }(ss), Us
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);