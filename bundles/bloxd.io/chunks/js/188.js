export const id = 188;
export const ids = [188];
export const modules = {
  42404: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Ys
    });
    var fs = xs(19);
    let Bs = !1;

    function Gs() {
      return Bs
    }

    function Ys(ss) {
      Bs !== ss && (Bs = ss, fs.k.EE("replayViewer|videoExportChanged"))
    }
  },
  39452: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      g: () => Xs,
      i: () => Es,
      m: () => rs,
      o: () => ps
    });
    var fs = xs(750),
      Bs = xs(2116),
      Gs = xs(6612);
    class Ys {
      constructor(ss, ds) {
        this.width = ss, this.capacity = ds, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * ds)
      }
      push(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = this.data,
          fs = this.next * this.width;
        for (let Bs = 0; Bs < this.width; Bs++) xs[fs + Bs] = ss[ds + Bs];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const xs = [],
          fs = (this.next - this.size + this.capacity) % this.capacity;
        for (let Bs = 0; Bs < this.size; Bs++) {
          const Gs = (fs + Bs) % this.capacity * this.width;
          this.data[Gs + ss] >= ds && xs.push(Array.from(this.data.subarray(Gs, Gs + this.width)))
        }
        return xs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Xs = 16,
      rs = {
        idle: 0,
        KE: 1,
        B3: 2,
        K3: 3,
        SL: 4
      },
      Es = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      qs = {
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
      Ns = 12e3,
      Ks = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      ws = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Ls = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Vs = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Fs = ["nowMs", "change", "count"];

    function is(ss) {
      return "js" === ss ? qs.jsClient : qs.wasmClient
    }
    class Os {
      constructor() {
        this.steps = new Ys(Xs, Ns), this.events = new Ys(ws.length, Ns), this.frames = new Ys(Ls.length, Ns), this.cameraSets = new Ys(Gs.f, 256), this.changes = new Ys(Fs.length, 256)
      }
    }
    const ps = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(ws.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, ds) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(is(ss)) : ds && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(qs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Os, null !== this.startedClient && this.changeAt(this.startedAtMs, is(this.startedClient), 1))
      }
      step(ss, ds) {
        var xs;
        ss[ds + 6] !== rs.SL && (null === (xs = this.rings) || void 0 === xs || xs.steps.push(ss, ds))
      }
      cameraSet(ss, ds) {
        var xs;
        null === (xs = this.rings) || void 0 === xs || xs.cameraSets.push(ss, ds)
      }
      mouseMove(ss, ds) {
        const xs = this.rings;
        if (null === xs) return;
        const fs = this.sample;
        fs[0] = ss.timeStamp, fs[1] = performance.now(), fs[2] = ss.movementX, fs[3] = ss.movementY, fs[4] = ds ? 1 : 0, xs.events.push(fs)
      }
      frame(ss, ds, xs, fs) {
        const Bs = this.rings;
        if (null === Bs || fs === Es.none) return;
        const Gs = this.sample;
        Gs[0] = performance.now(), Gs[1] = ss, Gs[2] = ds, Gs[3] = xs, Gs[4] = fs, Bs.frames.push(Gs)
      }
      change(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, ds)
      }
      changeAt(ss, ds, xs) {
        const fs = this.rings;
        if (null === fs) return;
        const Bs = this.sample;
        Bs[0] = ss, Bs[1] = ds, Bs[2] = xs, fs.changes.push(Bs)
      }
      dumpText() {
        var ss, ds;
        const xs = this.rings;
        return [`look records (${this.startedClient}): ${Ks.join(",")}`, ...null !== (ss = null === xs || void 0 === xs ? void 0 : xs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${ws.join(",")}`, ...null !== (ds = null === xs || void 0 === xs ? void 0 : xs.events.lines()) && void 0 !== ds ? ds : []].join("\n")
      }
      toJson(ss, ds) {
        var xs;
        const Bs = ss - 6e4,
          Gs = this.rings,
          Ys = function(ss, ds) {
            var xs;
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Gs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.rows(fs, Bs)) && void 0 !== xs ? xs : [];
            return {
              columns: ds,
              fromMs: 0 === Gs.length ? null : Gs[0][fs],
              rows: Gs
            }
          };
        return {
          version: fs.b,
          client: null !== (xs = this.startedClient) && void 0 !== xs ? xs : "not started",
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
          FV: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ds,
          outcomes: rs,
          frameKinds: Es,
          changes: qs,
          lookSteps: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.steps, Ks),
          mouseMoves: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.events, ws, 1),
          frames: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.frames, Ls),
          cameraSets: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.cameraSets, Vs),
          pageChanges: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.changes, Fs)
        }
      }
      save(ss) {
        const ds = JSON.stringify(this.toJson(performance.now(), ss));
        (0, Bs.d)(new Blob([ds], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39444: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      LOOK_DEBUG_HEADER: () => qs,
      endLookDebugTake: () => is,
      noteLookDroppedCopy: () => Os,
      saveLookCapture: () => ps,
      startLookDebug: () => Fs
    });
    var fs = xs(6612),
      Bs = xs(4348),
      Gs = xs(2304);
    const Ys = new Map(Object.entries(fs.j).map((ss => {
      let [ds, xs] = ss;
      return [xs, ds]
    })));

    function Xs(ss) {
      return (0, Gs.I)(ss).toFixed(1)
    }

    function rs(ss, ds) {
      return `camera set by ${Ys.get(ss[ds+1])}: heading ${`${Xs(ss[ds+2])} -> ${Xs(ss[ds+4])}`} deg, pitch ${`${Xs(ss[ds+3])} -> ${Xs(ss[ds+5])}`} deg, at ${ss[ds].toFixed(1)} ms`
    }
    var Es = xs(39452);
    const qs = 2;

    function Ns(ss) {
      return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
    }

    function Ks(ss) {
      return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
    }
    class ws {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.B3 = 0, this.pastLimit = 0, this.lockSkips = 0, this.SL = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.B3 > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.B3 > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Ls {
      constructor() {
        var ss = this;
        this.topicOn = (0, Bs.p)("look"), this.remote = (0, Bs.q)(), this.tally = new ws, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Es.o.step(ds, xs), !ss.topicOn) return;
          const fs = ds[xs],
            Bs = ds[xs + 1],
            Gs = ds[xs + 2],
            Ys = ds[xs + 3],
            Xs = ds[xs + 4],
            rs = ds[xs + 5],
            qs = ds[xs + 6],
            ws = ds[xs + 7],
            Ls = ds[xs + 8],
            Vs = ds[xs + 9],
            Fs = ss.tally;
          switch (Fs.frames++, Fs.menuFrames += ds[xs + 10], Fs.frozenFrames += ds[xs + 11], Fs.locklessFrames += ds[xs + 12], Fs.unpointedDrops += ds[xs + 13], Fs.menuDrops += ds[xs + 14], Fs.frozenDrops += ds[xs + 15], qs) {
            case Es.m.idle:
              return void Fs.idle++;
            case Es.m.SL:
              return void Fs.SL++;
            case Es.m.K3:
              return Fs.lockSkips++, void(0 === Gs && 0 === Ys || ss.outlier(`lock skip dropped raw (${Ns(Gs)}, ${Ns(Ys)}) at ${Ks(fs)} ms`))
          }
          Fs.looked++, Number.isFinite(Bs) && (Fs.dtMin = Math.min(Fs.dtMin, Bs), Fs.dtMax = Math.max(Fs.dtMax, Bs), Fs.dtSum += Bs, Bs > 0 && (Fs.peakRate = Math.max(Fs.peakRate, Math.hypot(Xs, rs) / Bs))), Fs.raw[0] += Gs, Fs.raw[1] += Ys, 0 === Gs && 0 === Ys || Fs.rawFrames++, Fs.turned[0] += Xs, Fs.turned[1] += rs;
          const is = Math.abs(Gs) > Vs || Math.abs(Ys) > Vs,
            Os = `raw (${Ns(Gs)}, ${Ns(Ys)}) over ${Ks(Bs)} ms, limit ${Ns(Vs)}, filter v (${ws.toFixed(3)}, ${Ls.toFixed(3)}) px/ms, at ${Ks(fs)} ms`;
          qs === Es.m.B3 ? (Fs.B3++, ss.outlier(`spike put right: ${Os} -> turned (${Ns(Xs)}, ${Ns(rs)})`)) : is ? (Fs.pastLimit++, ss.outlier(`kept past limit: ${Os}`)) : Bs > 50 && (Fs.longFrames++, ss.remote || ss.outlier(`long frame: ${Os}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ss => {
          this.pointerType = ss.pointerType, this.pointerMoved = "pointermove" === ss.type
        }, this.onMouseMove = ss => {
          var ds;
          const xs = null !== document.pointerLockElement;
          if (Es.o.mouseMove(ss, xs), !this.topicOn) return;
          const fs = this.tally,
            {
              movementX: Bs,
              movementY: Gs
            } = ss;
          fs.events++, fs.pointers.set(this.pointerType, (null !== (ds = fs.pointers.get(this.pointerType)) && void 0 !== ds ? ds : 0) + 1);
          const Ys = Math.max(Math.abs(Bs), Math.abs(Gs));
          fs.eventMax = Math.max(fs.eventMax, Ys), Ys > 0 && ("touch" !== this.pointerType || this.pointerMoved) && fs.pointerMoves++, Ys >= 200 && (fs.bigEvents++, this.eventOutlier(`big mousemove (${Bs}, ${Gs}) at ${Ks(ss.timeStamp)} ms, lock ${xs?"er":"free"}`))
        }, this.onLockChange = () => {
          const ss = document.pointerLockElement;
          ss ? Es.o.lockGained() : Es.o.change(Es.c.lockLost), this.topicOn && (0, Bs.k)("look", `pointer lock ${ss?`gained (${ss.tagName.toLowerCase()})`:"lost"} at ${Ks(performance.now())} ms`)
        }, this.onLockError = () => {
          Es.o.change(Es.c.lockError), this.topicOn && (0, Bs.k)("look", `pointer lock request failed at ${Ks(performance.now())} ms`)
        }, this.onVisibility = () => {
          Es.o.change("hidden" === document.visibilityState ? Es.c.hidden : Es.c.visible), this.topicOn && (0, Bs.k)("look", `page ${document.visibilityState} at ${Ks(performance.now())} ms`)
        }, this.onFocus = () => {
          Es.o.change(Es.c.focus)
        }, this.onBlur = () => {
          Es.o.change(Es.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ss = this.tally;
          if (this.tally = new ws, !ss.moved()) return;
          if (this.remote && !ss.hasEvent()) {
            const ds = performance.now();
            if (!ss.unlooked() || ds - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ds
          }
          const ds = ss.looked > 0 ? ss.dtSum / ss.looked : NaN,
            xs = [`${ss.frames} frames (${ss.looked} looked, ${ss.idle} idle${"wasm"===Es.o.client?`, ${ss.SL} carried`:""})`, `dt avg ${Ks(ds)} min ${Ks(ss.dtMin)} max ${Ks(ss.dtMax)}, ${ss.longFrames} long`, `${ss.events} mousemoves (max ${Ns(ss.eventMax)} px, ${ss.bigEvents} big)`, `raw (${Ns(ss.raw[0])}, ${Ns(ss.raw[1])}) turned (${Ns(ss.turned[0])}, ${Ns(ss.turned[1])})`, `peak ${ss.peakRate.toFixed(2)} px/ms`, `put right ${ss.B3}, past limit ${ss.pastLimit}, lock skips ${ss.lockSkips}`, "lock " + (document.pointerLockElement ? "er" : "free")];
          ss.dropped > 0 && xs.push(`${ss.dropped} doubled spike copies dropped`), ss.cameraSets > 0 && xs.push(`${ss.cameraSets} camera sets`), ss.cameraSetsLost > 0 && xs.push(`${ss.cameraSetsLost} camera set records lost`), ss.lost > 0 && xs.push(`${ss.lost} records lost`), ss.suppressed > 0 && xs.push(`${ss.suppressed} outlier lines not shown`), (0, Bs.k)("look", `1s: ${xs.join("; ")}`);
          const fs = [];
          ss.events > 0 && fs.push(`moves by pointer: ${Array.from(ss.pointers,(ss=>{let[ds,xs]=ss;return`${ds} ${xs}`})).join(", ")}`), "wasm" === Es.o.client && fs.push(`menu ${ss.menuFrames}, frozen ${ss.frozenFrames}, lockless ${ss.locklessFrames} frames`, `moves dropped: unpointed ${ss.unpointedDrops}, menu ${ss.menuDrops}, frozen ${ss.frozenDrops}`), fs.length > 0 && (!this.remote || ss.inputWorthLogging()) && (0, Bs.k)("look", `1s input: ${fs.join("; ")}`)
        }
      }
      start(ss, ds) {
        if (Es.o.start(ss, null !== document.pointerLockElement), this.takes = ds, this.topicOn) {
          const {
            screen: ds
          } = window;
          (0, Bs.k)("look", `start: ${ss} client, dpr ${window.devicePixelRatio}, screen ${ds.width}x${ds.height}, pointer lock ${document.pointerLockElement?"er":"free"}`)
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
          this.topicOn && !this.remote && (0, Bs.h)("look", (() => Es.o.dumpText()))
        }
      }
      outlier(ss) {
        const ds = this.tally;
        ds.outliers >= 20 ? ds.suppressed++ : (ds.outliers++, (0, Bs.k)("look", ss))
      }
      eventOutlier(ss) {
        const ds = this.tally;
        ds.eventLines >= 10 ? ds.suppressed++ : (ds.eventLines++, (0, Bs.k)("look", ss))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ss = this.takes.look();
        if (ss.length >= qs) {
          this.counted(Es.c.stepsLost, ss[0]), this.counted(Es.c.droppedCopies, ss[1]);
          for (let ds = qs; ds + Es.g <= ss.length; ds += Es.g) this.record(ss, ds)
        }
        const ds = this.takes.cameraSets();
        if (ds.length >= fs.e) {
          this.counted(Es.c.cameraSetsLost, ds[0]);
          for (let ss = fs.e; ss + fs.f <= ds.length; ss += fs.f) Es.o.cameraSet(ds, ss), this.topicOn && (this.tally.cameraSets++, this.outlier(rs(ds, ss)))
        }
      }
      droppedCopy() {
        this.counted(Es.c.droppedCopies, 1)
      }
      counted(ss, ds) {
        if (0 === ds) return;
        if (Es.o.change(ss, ds), !this.topicOn) return;
        const xs = this.tally;
        ss === Es.c.droppedCopies ? xs.dropped += ds : ss === Es.c.stepsLost ? xs.lost += ds : xs.cameraSetsLost += ds
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Vs = null;

    function Fs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Vs ??= new Ls, Vs.start(ss, ds), Vs.record
    }

    function is() {
      var ss;
      null === (ss = Vs) || void 0 === ss || ss.endTake()
    }

    function Os() {
      var ss;
      null === (ss = Vs) || void 0 === ss || ss.droppedCopy()
    }
    async function ps(ss) {
      var ds;
      null === (ds = Vs) || void 0 === ds || ds.takeRecords();
      const {
        clientHintsRead: fs,
        debugDeviceLines: Bs
      } = await xs.e(38).then((() => xs(36413)));
      await fs, Es.o.save({
        ...ss,
        device: Bs()
      })
    }
  },
  42368: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(19),
      Bs = xs(1530),
      Gs = xs(2893);
    const Ys = "Reconnecting";
    class Xs {
      constructor(ss) {
        this.hooks = ss, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ss => {
          ss.persisted || this.leave()
        }, this.controller = new Gs.g((ds => ss.reconnect(ds)), {
          isSessionLive: () => !this.ended && ss.isLive(),
          onPhaseChanged: ss => {
            this.onPhaseChanged(ss)
          },
          onReconnected: ds => {
            ss.onReconnected(ds)
          },
          onGaveUp: ds => {
            !this.ended && ss.isLive() && ss.onGaveUp(this.sessionBased, ds)
          }
        })
      }
      onInitialInfo(ss, ds) {
        this.graceMs = ss, this.sessionBased = ds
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
          ds = this.controller.heldToken;
        this.end(), ss && "" !== ds && this.hooks.releaseSeat(ds)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ss) {
        const ds = (0, Gs.w)(ss);
        ds !== this.stopped && (this.stopped = ds, this.hooks.freeze(ds));
        const xs = "frozen" === ss || "resuming" === ss && this.frozen;
        xs && !this.frozen ? (0, Bs.r)(Ys, {
          overridesPause: !0
        }) : !xs && this.frozen && (0, Bs.q)(Ys), this.frozen = xs, this.setListening("connected" !== ss), fs.k.EE(Gs.t, xs ? "frozen" : ss)
      }
      setListening(ss) {
        ss !== this.listening && (this.listening = ss, ss ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42374: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(40912);
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ss, this.now = ds, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ss;
          const ds = this.now(),
            xs = ds - this.lastCheckAt <= 2e3;
          this.lastCheckAt = ds;
          const Bs = "visible" === document.visibilityState;
          !Bs || xs && this.wasVisible || (this.resumedAt = ds), this.wasVisible = Bs, Bs && null !== (ss = fs.e.serverSilenceExcused) && void 0 !== ss && ss.call(fs.e) ? this.lastHeardAt = ds : Bs && ds - this.lastHeardAt > 12e3 && ds - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = ds(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42380: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      d: () => ws
    });
    var fs = xs(2076),
      Bs = xs(856),
      Gs = xs(2037),
      Ys = xs(2195),
      Xs = xs(1429),
      rs = xs(803),
      Es = xs(1339);
    async function qs(ss, ds) {
      const {
        "3PSIDMCPP": xs
      } = await (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${Xs.clientSideServerUrls.indexUrl}/index/app-attestation`, ds, {
        retries: 0
      }, ss.getMetricsCookies());
      ss.setAppAttestedAuthJwt(xs)
    }
    async function Ns(ss) {
      if ("mobileAndroid" === rs.siteUsed && await async function(ss) {
          try {
            return await qs(ss, {
              trafficCode: await ss.getTrafficCode()
            }), !0
          } catch (ds) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", ds), !1
          }
        }(ss)) return !0;
      try {
        const {
          token: ds
        } = await (0, Ys.b)();
        return await qs(ss, {
          appCheckToken: ds
        }), !0
      } catch (ds) {
        return ds instanceof fs.b && "failed" === ds.code ? (console.warn("The app couldn't get an App Check token:", ds), ss.markAppAttestationTried()) : console.error("Failed to attest the app:", ds), !1
      }
    }
    async function Ks(ss, ds) {
      return function(ss) {
        return "object" === typeof ss && null !== ss && ss.code === Bs.d.VpnIp.code
      }(ds) && function(ss) {
        return Gs.appBridge.supports("appCheck") && ss.isLoggedIn() && !ss.hasTriedAppAttestation()
      }(ss) && await Ns(ss)
    }
    async function ws(ss, ds) {
      try {
        return await ds()
      } catch (xs) {
        if (!await Ks(ss, xs)) throw xs
      }
      return ds()
    }
  },
  42378: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      f: () => qs
    });
    var fs = xs(856),
      Bs = xs(2221),
      Gs = xs(1446),
      Ys = xs(10988);
    const Xs = [250, 500, 1e3, 2e3, 1250],
      rs = 406;

    function Es(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        code: ds,
        message: xs
      } = ss, Bs = fs.d.duplicateLobbyNameError;
      return (ds === Bs.code || ds === rs) && (xs === Bs.text || xs === Bs.text + fs.l)
    }
    async function qs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.e;
      for (let Bs = 0;; Bs++) {
        let Ys;
        (0, Gs.t)(ds);
        try {
          return await ss()
        } catch (fs) {
          if (Ys = Xs[Bs], void 0 === Ys || !Es(fs)) throw fs
        }
        await xs(Ys, ds)
      }
    }
    const Ns = new Set([fs.d.duplicateLobbyNameError.code, fs.d.lobbyCantBeCreated.code, fs.d.roomDisposedEarlyError.code, fs.d.roomDisposedLateError.code, fs.d.serverRoomLimitReached.code]);

    function Ks(ss) {
      if (Es(ss)) return !0;
      const ds = (0, Ys.i)(ss);
      return "number" === typeof ds && Ns.has(ds)
    }
  },
  10980: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      f: () => rs
    });
    var fs = xs(456);

    function Bs(ss) {
      if (!ss.startsWith("{")) return ss;
      let ds;
      try {
        ds = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, fs.Ye)(ss)) return !1;
        const {
          params: ds
        } = ss;
        return void 0 === ds || "object" === typeof ds && null !== ds && Object.values(ds).every((ss => "string" === typeof ss))
      }(ds) ? ds : ss
    }
    var Gs = xs(1418),
      Ys = xs(1477);

    function Xs(ss) {
      return (0, Gs.B)(Ys.h.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function rs(ss) {
      const ds = Bs(ss);
      return "string" === typeof ds ? ds : Xs(ds)
    }

    function Es(ss) {
      const ds = Bs(ss);
      return "string" === typeof ds ? ds : Xs({
        translationKey: "moderation:kicked",
        params: {
          reason: Xs(ds)
        }
      })
    }
  },
  39642: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      e: () => qs,
      f: () => ws,
      g: () => Ns
    });
    var fs = xs(456),
      Bs = xs(1026),
      Gs = xs(1037),
      Ys = xs(31);
    const Xs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rs = "playSessionGameNameWithVariation",
      Es = "wasMatchmakePlayer";

    function qs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      (0, Gs.k)(ss, Xs)
    }

    function Ns() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).setItem(Es, !0)
    }

    function Ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      return (0, Gs.d)(ss, Xs)
    }

    function ws(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.m;
      const xs = (0, Gs.d)(ds, Xs),
        qs = function(ss) {
          const ds = ss.getItem(rs);
          return "string" !== typeof ds ? null : ds
        }(ds),
        Ns = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).getItem(Es)
        }(ds);
      let Ks;
      return Ks = null !== xs && null !== qs && (0, Gs.h)(ds, Xs) && function(ss, ds, xs) {
          const Bs = (0, fs.rc)(ss),
            Gs = (0, fs.rc)(ds),
            Ys = (0, fs.mc)(ss),
            Xs = (0, fs.mc)(ds);
          return !(Bs !== Gs || !xs) || Bs === Gs && Ys === Xs
        }(qs, ss, Ns) ? xs : (0, Bs.f)(), (0, Gs.m)(ds, Xs, Ks), ds.setItem(rs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).removeItem(Es)
        }(ds), Ks
    }
  },
  39636: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Rs,
      e: () => Ss
    });
    var fs = xs(755),
      Bs = xs(139),
      Gs = xs(989),
      Ys = xs(750),
      Xs = xs(3385),
      rs = xs(456),
      Es = xs(763),
      qs = xs(1015),
      Ns = xs(1052),
      Ks = xs(5932),
      ws = xs(117),
      Ls = xs(803),
      Vs = xs(2102),
      Fs = xs(788),
      is = xs(39642),
      Os = xs(31),
      ps = xs(1034),
      us = xs(994),
      gs = xs(39141),
      es = xs(1621);

    function Rs() {
      var ss, ds;
      return [...null !== (ss = navigator.languages) && void 0 !== ss ? ss : [null !== (ds = navigator.language) && void 0 !== ds ? ds : "none"], "En-Gb"]
    }

    function Ss(ss, ds, xs, Ss, bs) {
      const Ws = (0, fs.l)(ds) ? (0, fs.n)(ds) : null,
        cs = ss.isLoggedIn() && void 0 !== (0, Bs.b)(Gs.m, Ls.siteUsed) ? (0, us.c)() : null,
        {
          review: Hs
        } = (0, es.d)(),
        vs = {
          cookies: (0, Vs.getAllCookiesForGameNameWithVariation)(ds),
          isMobile: (0, ws.isMobile)(),
          isUsingCustomGameTexturePack: null !== Ws && bs(Ws),
          generalCookies: {
            joinDiscord: !!Os.i.getItem("DiscordPressed"),
            newGo: Ks.b,
            ...ss.getMetricsCookies(),
            trafficCode: Ss,
            compliance: ws.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ws.getBrowserName)(),
            version: (0, ws.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ws.getPlatformType)(),
            deviceType: (0, Fs.d)()
          },
          isLoggedIn: ss.isLoggedIn(),
          lobbyName: xs,
          languages: Rs(),
          version: Ys.b,
          siteUsed: Ls.siteUsed,
          subsiteUsed: Ls.subsiteUsed,
          playSessionId: (0, is.f)(ds),
          visitSessionId: (0, ps.getVisitSessionId)(),
          clientReason: qs.r.reason,
          budgetBasis: (0, gs.h)(),
          utcOffsetMinutes: (0, Xs.l)(),
          ...null !== Ns.r && {
            diagClaim: Ns.r.claimId
          },
          ...null !== cs && {
            webGpuLoss: cs
          },
          ...null !== Hs && {
            review: Hs
          }
        };
      return null !== Ws && (0, rs.kd)(Ws) ? (vs.lobbyName = (0, fs.k)(Ws, (0, fs.m)(ds), xs), {
        roomName: `classic_${Es.f}`,
        joinOptions: vs
      }) : {
        roomName: ds,
        joinOptions: vs
      }
    }
  },
  42396: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => ws,
      d: () => Ks
    });
    const fs = "ue:",
      Bs = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Gs = "[A-Za-z0-9]{1,24}",
      Ys = 15,
      Xs = new RegExp(`^${Gs}$`);
    new RegExp(`^${fs}(${[...Bs,"other"].join("|")}):(?:n|k(${Gs})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function rs(ss, ds, xs, Gs, rs) {
      const Es = "string" === typeof ss && Bs.includes(ss) ? ss : "other";
      let qs = "n";
      return "string" === typeof ds ? qs = Xs.test(ds) ? `k${ds}` : "n" : "number" === typeof xs && Number.isInteger(xs) && xs >= 0 && xs <= Ys && (qs = `b${xs}`), `${fs}${Es}:${qs}:${Gs?1:0}${rs?1:0}`
    }
    var Es = xs(2017),
      qs = xs(2106);
    let Ns = null;

    function Ks(ss) {
      const ds = ss instanceof Element && ss !== document.body && ss !== document.documentElement && !(0, Es.s)(ss) && !ss.closest("#root");
      return {
        editable: (0, qs.c)(ss),
        outsideView: ds
      }
    }

    function ws(ss) {
      return Ns ??= function(ss) {
        try {
          const {
            editable: ds,
            outsideView: xs
          } = Ks(ss.target), fs = ss;
          return rs(ss.type, fs.code, fs.button, ds, xs)
        } catch {
          return rs(null, null, null, !1, !1)
        }
      }(ss), Ns
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);