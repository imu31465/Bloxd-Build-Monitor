export const id = 194;
export const ids = [194];
export const modules = {
  43409: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      c: () => bt
    });
    var Lt = ht(26);
    let Rt = !1;

    function At() {
      return Rt
    }

    function bt(tt) {
      Rt !== tt && (Rt = tt, Lt.m.bm("replayViewer|videoExportChanged"))
    }
  },
  40282: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      g: () => Ut,
      k: () => et,
      l: () => Gt,
      n: () => ot
    });
    var Lt = ht(732),
      Rt = ht(2187),
      At = ht(7145);
    class bt {
      constructor(tt, pt) {
        this.width = tt, this.capacity = pt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * pt)
      }
      push(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = this.data,
          Lt = this.next * this.width;
        for (let Rt = 0; Rt < this.width; Rt++) ht[Lt + Rt] = tt[pt + Rt];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const ht = [],
          Lt = (this.next - this.size + this.capacity) % this.capacity;
        for (let Rt = 0; Rt < this.size; Rt++) {
          const At = (Lt + Rt) % this.capacity * this.width;
          this.data[At + tt] >= pt && ht.push(Array.from(this.data.subarray(At, At + this.width)))
        }
        return ht
      }
      lines() {
        return this.rows().map((tt => tt.join(",")))
      }
    }
    const Ut = 16,
      Gt = {
        idle: 0,
        km: 1,
        uE: 2,
        bS: 3,
        WK: 4
      },
      et = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      kt = {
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
      mt = 12e3,
      Tt = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ot = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      rt = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ft = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Kt = ["nowMs", "change", "count"];

    function it(tt) {
      return "js" === tt ? kt.jsClient : kt.wasmClient
    }
    class qt {
      constructor() {
        this.steps = new bt(Ut, mt), this.events = new bt(Ot.length, mt), this.frames = new bt(rt.length, mt), this.cameraSets = new bt(At.e, 256), this.changes = new bt(Kt.length, 256)
      }
    }
    const ot = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ot.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(tt, pt) {
        this.startedClient = tt, this.startedAtMs = performance.now(), null !== this.rings ? this.change(it(tt)) : pt && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(kt.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qt, null !== this.startedClient && this.changeAt(this.startedAtMs, it(this.startedClient), 1))
      }
      step(tt, pt) {
        var ht;
        tt[pt + 6] !== Gt.WK && (null === (ht = this.rings) || void 0 === ht || ht.steps.push(tt, pt))
      }
      cameraSet(tt, pt) {
        var ht;
        null === (ht = this.rings) || void 0 === ht || ht.cameraSets.push(tt, pt)
      }
      mouseMove(tt, pt) {
        const ht = this.rings;
        if (null === ht) return;
        const Lt = this.sample;
        Lt[0] = tt.timeStamp, Lt[1] = performance.now(), Lt[2] = tt.movementX, Lt[3] = tt.movementY, Lt[4] = pt ? 1 : 0, ht.events.push(Lt)
      }
      frame(tt, pt, ht, Lt) {
        const Rt = this.rings;
        if (null === Rt || Lt === et.none) return;
        const At = this.sample;
        At[0] = performance.now(), At[1] = tt, At[2] = pt, At[3] = ht, At[4] = Lt, Rt.frames.push(At)
      }
      change(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), tt, pt)
      }
      changeAt(tt, pt, ht) {
        const Lt = this.rings;
        if (null === Lt) return;
        const Rt = this.sample;
        Rt[0] = tt, Rt[1] = pt, Rt[2] = ht, Lt.changes.push(Rt)
      }
      dumpText() {
        var tt, pt;
        const ht = this.rings;
        return [`look records (${this.startedClient}): ${Tt.join(",")}`, ...null !== (tt = null === ht || void 0 === ht ? void 0 : ht.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ot.join(",")}`, ...null !== (pt = null === ht || void 0 === ht ? void 0 : ht.events.lines()) && void 0 !== pt ? pt : []].join("\n")
      }
      toJson(tt, pt) {
        var ht;
        const Rt = tt - 6e4,
          At = this.rings,
          bt = function(tt, pt) {
            var ht;
            let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const At = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.rows(Lt, Rt)) && void 0 !== ht ? ht : [];
            return {
              columns: pt,
              fromMs: 0 === At.length ? null : At[0][Lt],
              rows: At
            }
          };
        return {
          version: Lt.b,
          client: null !== (ht = this.startedClient) && void 0 !== ht ? ht : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: tt,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          oi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...pt,
          outcomes: Gt,
          frameKinds: et,
          changes: kt,
          lookSteps: bt(null === At || void 0 === At ? void 0 : At.steps, Tt),
          mouseMoves: bt(null === At || void 0 === At ? void 0 : At.events, Ot, 1),
          frames: bt(null === At || void 0 === At ? void 0 : At.frames, rt),
          cameraSets: bt(null === At || void 0 === At ? void 0 : At.cameraSets, ft),
          pageChanges: bt(null === At || void 0 === At ? void 0 : At.changes, Kt)
        }
      }
      save(tt) {
        const pt = JSON.stringify(this.toJson(performance.now(), tt));
        (0, Rt.b)(new Blob([pt], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40273: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      LOOK_DEBUG_HEADER: () => kt,
      endLookDebugTake: () => it,
      noteLookDroppedCopy: () => qt,
      saveLookCapture: () => ot,
      startLookDebug: () => Kt
    });
    var Lt = ht(7145),
      Rt = ht(2792),
      At = ht(2345);
    const bt = new Map(Object.entries(Lt.k).map((tt => {
      let [pt, ht] = tt;
      return [ht, pt]
    })));

    function Ut(tt) {
      return (0, At.u)(tt).toFixed(1)
    }

    function Gt(tt, pt) {
      return `camera set by ${bt.get(tt[pt+1])}: heading ${`${Ut(tt[pt+2])} -> ${Ut(tt[pt+4])}`} deg, pitch ${`${Ut(tt[pt+3])} -> ${Ut(tt[pt+5])}`} deg, at ${tt[pt].toFixed(1)} ms`
    }
    var et = ht(40282);
    const kt = 2;

    function mt(tt) {
      return Number.isFinite(tt) ? String(Math.round(10 * tt) / 10) : String(tt)
    }

    function Tt(tt) {
      return Number.isFinite(tt) ? tt.toFixed(1) : String(tt)
    }
    class Ot {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.uE = 0, this.pastLimit = 0, this.lockSkips = 0, this.WK = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uE > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.uE > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class rt {
      constructor() {
        var tt = this;
        this.topicOn = (0, Rt.m)("look"), this.remote = (0, Rt.q)(), this.tally = new Ot, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (et.n.step(pt, ht), !tt.topicOn) return;
          const Lt = pt[ht],
            Rt = pt[ht + 1],
            At = pt[ht + 2],
            bt = pt[ht + 3],
            Ut = pt[ht + 4],
            Gt = pt[ht + 5],
            kt = pt[ht + 6],
            Ot = pt[ht + 7],
            rt = pt[ht + 8],
            ft = pt[ht + 9],
            Kt = tt.tally;
          switch (Kt.frames++, Kt.menuFrames += pt[ht + 10], Kt.frozenFrames += pt[ht + 11], Kt.locklessFrames += pt[ht + 12], Kt.unpointedDrops += pt[ht + 13], Kt.menuDrops += pt[ht + 14], Kt.frozenDrops += pt[ht + 15], kt) {
            case et.l.idle:
              return void Kt.idle++;
            case et.l.WK:
              return void Kt.WK++;
            case et.l.bS:
              return Kt.lockSkips++, void(0 === At && 0 === bt || tt.outlier(`lock skip dropped raw (${mt(At)}, ${mt(bt)}) at ${Tt(Lt)} ms`))
          }
          Kt.looked++, Number.isFinite(Rt) && (Kt.dtMin = Math.min(Kt.dtMin, Rt), Kt.dtMax = Math.max(Kt.dtMax, Rt), Kt.dtSum += Rt, Rt > 0 && (Kt.peakRate = Math.max(Kt.peakRate, Math.hypot(Ut, Gt) / Rt))), Kt.raw[0] += At, Kt.raw[1] += bt, 0 === At && 0 === bt || Kt.rawFrames++, Kt.turned[0] += Ut, Kt.turned[1] += Gt;
          const it = Math.abs(At) > ft || Math.abs(bt) > ft,
            qt = `raw (${mt(At)}, ${mt(bt)}) over ${Tt(Rt)} ms, limit ${mt(ft)}, filter v (${Ot.toFixed(3)}, ${rt.toFixed(3)}) px/ms, at ${Tt(Lt)} ms`;
          kt === et.l.uE ? (Kt.uE++, tt.outlier(`spike put right: ${qt} -> turned (${mt(Ut)}, ${mt(Gt)})`)) : it ? (Kt.pastLimit++, tt.outlier(`kept past limit: ${qt}`)) : Rt > 50 && (Kt.longFrames++, tt.remote || tt.outlier(`long frame: ${qt}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = tt => {
          this.pointerType = tt.pointerType, this.pointerMoved = "pointermove" === tt.type
        }, this.onMouseMove = tt => {
          var pt;
          const ht = null !== document.pointerLockElement;
          if (et.n.mouseMove(tt, ht), !this.topicOn) return;
          const Lt = this.tally,
            {
              movementX: Rt,
              movementY: At
            } = tt;
          Lt.events++, Lt.pointers.set(this.pointerType, (null !== (pt = Lt.pointers.get(this.pointerType)) && void 0 !== pt ? pt : 0) + 1);
          const bt = Math.max(Math.abs(Rt), Math.abs(At));
          Lt.eventMax = Math.max(Lt.eventMax, bt), bt > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Lt.pointerMoves++, bt >= 200 && (Lt.bigEvents++, this.eventOutlier(`big mousemove (${Rt}, ${At}) at ${Tt(tt.timeStamp)} ms, lock ${ht?"held":"free"}`))
        }, this.onLockChange = () => {
          const tt = document.pointerLockElement;
          tt ? et.n.lockGained() : et.n.change(et.d.lockLost), this.topicOn && (0, Rt.j)("look", `pointer lock ${tt?`gained (${tt.tagName.toLowerCase()})`:"lost"} at ${Tt(performance.now())} ms`)
        }, this.onLockError = () => {
          et.n.change(et.d.lockError), this.topicOn && (0, Rt.j)("look", `pointer lock request failed at ${Tt(performance.now())} ms`)
        }, this.onVisibility = () => {
          et.n.change("hidden" === document.visibilityState ? et.d.hidden : et.d.visible), this.topicOn && (0, Rt.j)("look", `page ${document.visibilityState} at ${Tt(performance.now())} ms`)
        }, this.onFocus = () => {
          et.n.change(et.d.focus)
        }, this.onBlur = () => {
          et.n.change(et.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const tt = this.tally;
          if (this.tally = new Ot, !tt.moved()) return;
          if (this.remote && !tt.hasEvent()) {
            const pt = performance.now();
            if (!tt.unlooked() || pt - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = pt
          }
          const pt = tt.looked > 0 ? tt.dtSum / tt.looked : NaN,
            ht = [`${tt.frames} frames (${tt.looked} looked, ${tt.idle} idle${"wasm"===et.n.client?`, ${tt.WK} carried`:""})`, `dt avg ${Tt(pt)} min ${Tt(tt.dtMin)} max ${Tt(tt.dtMax)}, ${tt.longFrames} long`, `${tt.events} mousemoves (max ${mt(tt.eventMax)} px, ${tt.bigEvents} big)`, `raw (${mt(tt.raw[0])}, ${mt(tt.raw[1])}) turned (${mt(tt.turned[0])}, ${mt(tt.turned[1])})`, `peak ${tt.peakRate.toFixed(2)} px/ms`, `put right ${tt.uE}, past limit ${tt.pastLimit}, lock skips ${tt.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          tt.dropped > 0 && ht.push(`${tt.dropped} doubled spike copies dropped`), tt.cameraSets > 0 && ht.push(`${tt.cameraSets} camera sets`), tt.cameraSetsLost > 0 && ht.push(`${tt.cameraSetsLost} camera set records lost`), tt.lost > 0 && ht.push(`${tt.lost} records lost`), tt.suppressed > 0 && ht.push(`${tt.suppressed} outlier lines not shown`), (0, Rt.j)("look", `1s: ${ht.join("; ")}`);
          const Lt = [];
          tt.events > 0 && Lt.push(`moves by pointer: ${Array.from(tt.pointers,(tt=>{let[pt,ht]=tt;return`${pt} ${ht}`})).join(", ")}`), "wasm" === et.n.client && Lt.push(`menu ${tt.menuFrames}, frozen ${tt.frozenFrames}, lockless ${tt.locklessFrames} frames`, `moves dropped: unpointed ${tt.unpointedDrops}, menu ${tt.menuDrops}, frozen ${tt.frozenDrops}`), Lt.length > 0 && (!this.remote || tt.inputWorthLogging()) && (0, Rt.j)("look", `1s input: ${Lt.join("; ")}`)
        }
      }
      start(tt, pt) {
        if (et.n.start(tt, null !== document.pointerLockElement), this.takes = pt, this.topicOn) {
          const {
            screen: pt
          } = window;
          (0, Rt.j)("look", `start: ${tt} client, dpr ${window.devicePixelRatio}, screen ${pt.width}x${pt.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const tt of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(tt, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Rt.g)("look", (() => et.n.dumpText()))
        }
      }
      outlier(tt) {
        const pt = this.tally;
        pt.outliers >= 20 ? pt.suppressed++ : (pt.outliers++, (0, Rt.j)("look", tt))
      }
      eventOutlier(tt) {
        const pt = this.tally;
        pt.eventLines >= 10 ? pt.suppressed++ : (pt.eventLines++, (0, Rt.j)("look", tt))
      }
      takeRecords() {
        if (null === this.takes) return;
        const tt = this.takes.look();
        if (tt.length >= kt) {
          this.counted(et.d.stepsLost, tt[0]), this.counted(et.d.droppedCopies, tt[1]);
          for (let pt = kt; pt + et.g <= tt.length; pt += et.g) this.record(tt, pt)
        }
        const pt = this.takes.cameraSets();
        if (pt.length >= Lt.c) {
          this.counted(et.d.cameraSetsLost, pt[0]);
          for (let tt = Lt.c; tt + Lt.e <= pt.length; tt += Lt.e) et.n.cameraSet(pt, tt), this.topicOn && (this.tally.cameraSets++, this.outlier(Gt(pt, tt)))
        }
      }
      droppedCopy() {
        this.counted(et.d.droppedCopies, 1)
      }
      counted(tt, pt) {
        if (0 === pt) return;
        if (et.n.change(tt, pt), !this.topicOn) return;
        const ht = this.tally;
        tt === et.d.droppedCopies ? ht.dropped += pt : tt === et.d.stepsLost ? ht.lost += pt : ht.cameraSetsLost += pt
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let ft = null;

    function Kt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return ft ??= new rt, ft.start(tt, pt), ft.record
    }

    function it() {
      var tt;
      null === (tt = ft) || void 0 === tt || tt.endTake()
    }

    function qt() {
      var tt;
      null === (tt = ft) || void 0 === tt || tt.droppedCopy()
    }
    async function ot(tt) {
      var pt;
      null === (pt = ft) || void 0 === pt || pt.takeRecords();
      const {
        clientHintsRead: Lt,
        debugDeviceLines: Rt
      } = await ht.e(38).then((() => ht(37132)));
      await Lt, et.n.save({
        ...tt,
        device: Rt()
      })
    }
  },
  43373: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(26),
      Rt = ht(1516),
      At = ht(3120);
    const bt = "Reconnecting";
    class Ut {
      constructor(tt) {
        this.hooks = tt, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = tt => {
          tt.persisted || this.leave()
        }, this.controller = new At.g((pt => tt.reconnect(pt)), {
          isSessionLive: () => !this.ended && tt.isLive(),
          onPhaseChanged: tt => {
            this.onPhaseChanged(tt)
          },
          onReconnected: pt => {
            tt.onReconnected(pt)
          },
          onGaveUp: pt => {
            !this.ended && tt.isLive() && tt.onGaveUp(this.sessionBased, pt)
          }
        })
      }
      onInitialInfo(tt, pt) {
        this.graceMs = tt, this.sessionBased = pt
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(tt) {
        this.ended || this.controller.onConnectionLost(tt, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const tt = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          pt = this.controller.heldToken;
        this.end(), tt && "" !== pt && this.hooks.releaseSeat(pt)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(tt) {
        const pt = (0, At.y)(tt);
        pt !== this.stopped && (this.stopped = pt, this.hooks.freeze(pt));
        const ht = "frozen" === tt || "resuming" === tt && this.frozen;
        ht && !this.frozen ? (0, Rt.x)(bt, {
          overridesPause: !0
        }) : !ht && this.frozen && (0, Rt.u)(bt), this.frozen = ht, this.setListening("connected" !== tt), Lt.m.bm(At.v, ht ? "frozen" : tt)
      }
      setListening(tt) {
        tt !== this.listening && (this.listening = tt, tt ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  43376: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(41887);
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = tt, this.now = pt, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var tt;
          const pt = this.now(),
            ht = pt - this.lastCheckAt <= 2e3;
          this.lastCheckAt = pt;
          const Rt = "visible" === document.visibilityState;
          !Rt || ht && this.wasVisible || (this.resumedAt = pt), this.wasVisible = Rt, Rt && null !== (tt = Lt.e.serverSilenceExcused) && void 0 !== tt && tt.call(Lt.e) ? this.lastHeardAt = pt : Rt && pt - this.lastHeardAt > 12e3 && pt - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = pt(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  43385: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      e: () => Ot
    });
    var Lt = ht(2132),
      Rt = ht(864),
      At = ht(2102),
      bt = ht(2249),
      Ut = ht(1429),
      Gt = ht(781),
      et = ht(1348);
    async function kt(tt, pt) {
      const {
        "3PSIDMCPP": ht
      } = await (0, et.postJsonWithMetricsCookiesAndJsonResponse)(`${Ut.clientSideServerUrls.indexUrl}/index/app-attestation`, pt, {
        retries: 0
      }, tt.getMetricsCookies());
      tt.setAppAttestedAuthJwt(ht)
    }
    async function mt(tt) {
      if ("mobileAndroid" === Gt.siteUsed && await async function(tt) {
          try {
            return await kt(tt, {
              trafficCode: await tt.getTrafficCode()
            }), !0
          } catch (pt) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", pt), !1
          }
        }(tt)) return !0;
      try {
        const {
          token: pt
        } = await (0, bt.c)();
        return await kt(tt, {
          appCheckToken: pt
        }), !0
      } catch (pt) {
        return pt instanceof Lt.e && "failed" === pt.code ? (console.warn("The app couldn't get an App Check token:", pt), tt.markAppAttestationTried()) : console.error("Failed to attest the app:", pt), !1
      }
    }
    async function Tt(tt, pt) {
      return function(tt) {
        return "object" === typeof tt && null !== tt && tt.code === Rt.c.VpnIp.code
      }(pt) && function(tt) {
        return At.appBridge.supports("appCheck") && tt.isLoggedIn() && !tt.hasTriedAppAttestation()
      }(tt) && await mt(tt)
    }
    async function Ot(tt, pt) {
      try {
        return await pt()
      } catch (ht) {
        if (!await Tt(tt, ht)) throw ht
      }
      return pt()
    }
  },
  43379: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      f: () => kt
    });
    var Lt = ht(864),
      Rt = ht(2270),
      At = ht(1434),
      bt = ht(11613);
    const Ut = [250, 500, 1e3, 2e3, 1250],
      Gt = 406;

    function et(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        code: pt,
        message: ht
      } = tt, Rt = Lt.c.duplicateLobbyNameError;
      return (pt === Rt.code || pt === Gt) && (ht === Rt.text || ht === Rt.text + Lt.j)
    }
    async function kt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.d;
      for (let Rt = 0;; Rt++) {
        let bt;
        (0, At.s)(pt);
        try {
          return await tt()
        } catch (Lt) {
          if (bt = Ut[Rt], void 0 === bt || !et(Lt)) throw Lt
        }
        await ht(bt, pt)
      }
    }
    const mt = new Set([Lt.c.duplicateLobbyNameError.code, Lt.c.lobbyCantBeCreated.code, Lt.c.roomDisposedEarlyError.code, Lt.c.roomDisposedLateError.code, Lt.c.serverRoomLimitReached.code]);

    function Tt(tt) {
      if (et(tt)) return !0;
      const pt = (0, bt.f)(tt);
      return "number" === typeof pt && mt.has(pt)
    }
  },
  11607: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      e: () => Gt
    });
    var Lt = ht(432);

    function Rt(tt) {
      if (!tt.startsWith("{")) return tt;
      let pt;
      try {
        pt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, Lt.$e)(tt)) return !1;
        const {
          params: pt
        } = tt;
        return void 0 === pt || "object" === typeof pt && null !== pt && Object.values(pt).every((tt => "string" === typeof tt))
      }(pt) ? pt : tt
    }
    var At = ht(1418),
      bt = ht(1460);

    function Ut(tt) {
      return (0, At.w)(bt.f.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Gt(tt) {
      const pt = Rt(tt);
      return "string" === typeof pt ? pt : Ut(pt)
    }

    function et(tt) {
      const pt = Rt(tt);
      return "string" === typeof pt ? pt : Ut({
        translationKey: "moderation:kicked",
        params: {
          reason: Ut(pt)
        }
      })
    }
  },
  40510: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      f: () => kt,
      j: () => Ot,
      m: () => mt
    });
    var Lt = ht(432),
      Rt = ht(1033),
      At = ht(1040),
      bt = ht(39);
    const Ut = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gt = "playSessionGameNameWithVariation",
      et = "wasMatchmakePlayer";

    function kt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      (0, At.l)(tt, Ut)
    }

    function mt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      return (0, At.e)(tt, Ut)
    }

    function Ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
      const ht = (0, At.e)(pt, Ut),
        kt = function(tt) {
          const pt = tt.getItem(Gt);
          return "string" !== typeof pt ? null : pt
        }(pt),
        mt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
        }(pt);
      let Tt;
      return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
          const Rt = (0, Lt.gc)(tt),
            At = (0, Lt.gc)(pt),
            bt = (0, Lt._b)(tt),
            Ut = (0, Lt._b)(pt);
          return !(Rt !== At || !ht) || Rt === At && bt === Ut
        }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
        }(pt), Tt
    }
  },
  40506: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Bt,
      e: () => Dt
    });
    var Lt = ht(741),
      Rt = ht(131),
      At = ht(991),
      bt = ht(732),
      Ut = ht(3636),
      Gt = ht(432),
      et = ht(743),
      kt = ht(1026),
      mt = ht(1056),
      Tt = ht(6429),
      Ot = ht(97),
      rt = ht(781),
      ft = ht(2169),
      Kt = ht(764),
      it = ht(40510),
      qt = ht(39),
      ot = ht(1036),
      It = ht(998),
      Qt = ht(39987),
      Yt = ht(1613);

    function Bt() {
      var tt, pt;
      return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (pt = navigator.language) && void 0 !== pt ? pt : "none"], "EN-gb"]
    }

    function Dt(tt, pt, ht, Dt, Mt) {
      const Ct = (0, Lt.j)(pt) ? (0, Lt.o)(pt) : null,
        jt = tt.isLoggedIn() && void 0 !== (0, Rt.b)(At.l, rt.siteUsed) ? (0, It.f)() : null,
        {
          review: lt
        } = (0, Yt.d)(),
        Xt = {
          cookies: (0, ft.getAllCookiesForGameNameWithVariation)(pt),
          isMobile: (0, Ot.isMobile)(),
          isUsingCustomGameTexturePack: null !== Ct && Mt(Ct),
          generalCookies: {
            joinDiscord: !!qt.g.getItem("DiscordPressed"),
            newGo: Tt.e,
            ...tt.getMetricsCookies(),
            trafficCode: Dt,
            compliance: Ot.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Ot.getBrowserName)(),
            version: (0, Ot.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Ot.getPlatformType)(),
            deviceType: (0, Kt.d)()
          },
          isLoggedIn: tt.isLoggedIn(),
          lobbyName: ht,
          languages: Bt(),
          version: bt.b,
          siteUsed: rt.siteUsed,
          subsiteUsed: rt.subsiteUsed,
          playSessionId: (0, it.j)(pt),
          visitSessionId: (0, ot.getVisitSessionId)(),
          clientReason: kt.p.reason,
          budgetBasis: (0, Qt.j)(),
          utcOffsetMinutes: (0, Ut.e)(),
          ...null !== mt.j && {
            diagClaim: mt.j.claimId
          },
          ...null !== jt && {
            webGpuLoss: jt
          },
          ...null !== lt && {
            review: lt
          }
        };
      return null !== Ct && (0, Gt.Rc)(Ct) ? (Xt.lobbyName = (0, Lt.f)(Ct, (0, Lt.m)(pt), ht), {
        roomName: `classic_${et.f}`,
        joinOptions: Xt
      }) : {
        roomName: pt,
        joinOptions: Xt
      }
    }
  },
  43400: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ot,
      f: () => Tt
    });
    const Lt = "ue:",
      Rt = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      At = "[A-Za-z0-9]{1,24}",
      bt = 15,
      Ut = new RegExp(`^${At}$`);
    new RegExp(`^${Lt}(${[...Rt,"other"].join("|")}):(?:n|k(${At})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function Gt(tt, pt, ht, At, Gt) {
      const et = "string" === typeof tt && Rt.includes(tt) ? tt : "other";
      let kt = "n";
      return "string" === typeof pt ? kt = Ut.test(pt) ? `k${pt}` : "n" : "number" === typeof ht && Number.isInteger(ht) && ht >= 0 && ht <= bt && (kt = `b${ht}`), `${Lt}${et}:${kt}:${At?1:0}${Gt?1:0}`
    }
    var et = ht(2071),
      kt = ht(2178);
    let mt = null;

    function Tt(tt) {
      const pt = tt instanceof Element && tt !== document.body && tt !== document.documentElement && !(0, et.l)(tt) && !tt.closest("#root");
      return {
        editable: (0, kt.d)(tt),
        outsideView: pt
      }
    }

    function Ot(tt) {
      return mt ??= function(tt) {
        try {
          const {
            editable: pt,
            outsideView: ht
          } = Tt(tt.target), Lt = tt;
          return Gt(tt.type, Lt.code, Lt.button, pt, ht)
        } catch {
          return Gt(null, null, null, !1, !1)
        }
      }(tt), mt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);