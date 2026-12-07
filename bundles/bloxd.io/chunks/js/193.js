export const id = 193;
export const ids = [193];
export const modules = {
  42765: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => Sb
    });
    var Yb = Qb(30);
    let Vb = !1;

    function Hb() {
      return Vb
    }

    function Sb(bb) {
      Vb !== bb && (Vb = bb, Yb.i.YF("replayViewer|videoExportChanged"))
    }
  },
  39730: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => rb,
      i: () => mb,
      j: () => fb,
      k: () => lb
    });
    var Yb = Qb(753),
      Vb = Qb(2184),
      Hb = Qb(6817);
    class Sb {
      constructor(bb, Lb) {
        this.width = bb, this.capacity = Lb, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(bb * Lb)
      }
      push(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = this.data,
          Yb = this.next * this.width;
        for (let Vb = 0; Vb < this.width; Vb++) Qb[Yb + Vb] = bb[Lb + Vb];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Qb = [],
          Yb = (this.next - this.size + this.capacity) % this.capacity;
        for (let Vb = 0; Vb < this.size; Vb++) {
          const Hb = (Yb + Vb) % this.capacity * this.width;
          this.data[Hb + bb] >= Lb && Qb.push(Array.from(this.data.subarray(Hb, Hb + this.width)))
        }
        return Qb
      }
      lines() {
        return this.rows().map((bb => bb.join(",")))
      }
    }
    const rb = 16,
      fb = {
        idle: 0,
        SF: 1,
        S_: 2,
        m_: 3,
        Gk: 4
      },
      mb = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ab = {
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
      Fb = 12e3,
      wb = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Xb = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Gb = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Tb = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      kb = ["nowMs", "change", "count"];

    function ib(bb) {
      return "js" === bb ? Ab.jsClient : Ab.wasmClient
    }
    class ab {
      constructor() {
        this.steps = new Sb(rb, Fb), this.events = new Sb(Xb.length, Fb), this.frames = new Sb(Gb.length, Fb), this.cameraSets = new Sb(Hb.e, 256), this.changes = new Sb(kb.length, 256)
      }
    }
    const lb = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Xb.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(bb, Lb) {
        this.startedClient = bb, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ib(bb)) : Lb && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ab.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ab, null !== this.startedClient && this.changeAt(this.startedAtMs, ib(this.startedClient), 1))
      }
      step(bb, Lb) {
        var Qb;
        bb[Lb + 6] !== fb.Gk && (null === (Qb = this.rings) || void 0 === Qb || Qb.steps.push(bb, Lb))
      }
      cameraSet(bb, Lb) {
        var Qb;
        null === (Qb = this.rings) || void 0 === Qb || Qb.cameraSets.push(bb, Lb)
      }
      mouseMove(bb, Lb) {
        const Qb = this.rings;
        if (null === Qb) return;
        const Yb = this.sample;
        Yb[0] = bb.timeStamp, Yb[1] = performance.now(), Yb[2] = bb.movementX, Yb[3] = bb.movementY, Yb[4] = Lb ? 1 : 0, Qb.events.push(Yb)
      }
      frame(bb, Lb, Qb, Yb) {
        const Vb = this.rings;
        if (null === Vb || Yb === mb.none) return;
        const Hb = this.sample;
        Hb[0] = performance.now(), Hb[1] = bb, Hb[2] = Lb, Hb[3] = Qb, Hb[4] = Yb, Vb.frames.push(Hb)
      }
      change(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), bb, Lb)
      }
      changeAt(bb, Lb, Qb) {
        const Yb = this.rings;
        if (null === Yb) return;
        const Vb = this.sample;
        Vb[0] = bb, Vb[1] = Lb, Vb[2] = Qb, Yb.changes.push(Vb)
      }
      dumpText() {
        var bb, Lb;
        const Qb = this.rings;
        return [`look records (${this.startedClient}): ${wb.join(",")}`, ...null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.steps.lines()) && void 0 !== bb ? bb : [], `mousemove events: ${Xb.join(",")}`, ...null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.events.lines()) && void 0 !== Lb ? Lb : []].join("\n")
      }
      toJson(bb, Lb) {
        var Qb;
        const Vb = bb - 6e4,
          Hb = this.rings,
          Sb = function(bb, Lb) {
            var Qb;
            let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Hb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.rows(Yb, Vb)) && void 0 !== Qb ? Qb : [];
            return {
              columns: Lb,
              fromMs: 0 === Hb.length ? null : Hb[0][Yb],
              rows: Hb
            }
          };
        return {
          version: Yb.e,
          client: null !== (Qb = this.startedClient) && void 0 !== Qb ? Qb : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: bb,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          fi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Lb,
          outcomes: fb,
          frameKinds: mb,
          changes: Ab,
          lookSteps: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.steps, wb),
          mouseMoves: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.events, Xb, 1),
          frames: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.frames, Gb),
          cameraSets: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.cameraSets, Tb),
          pageChanges: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.changes, kb)
        }
      }
      save(bb) {
        const Lb = JSON.stringify(this.toJson(performance.now(), bb));
        (0, Vb.b)(new Blob([Lb], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39721: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      LOOK_DEBUG_HEADER: () => Ab,
      endLookDebugTake: () => ib,
      noteLookDroppedCopy: () => ab,
      saveLookCapture: () => lb,
      startLookDebug: () => kb
    });
    var Yb = Qb(6817),
      Vb = Qb(4419),
      Hb = Qb(2364);
    const Sb = new Map(Object.entries(Yb.j).map((bb => {
      let [Lb, Qb] = bb;
      return [Qb, Lb]
    })));

    function rb(bb) {
      return (0, Hb.H)(bb).toFixed(1)
    }

    function fb(bb, Lb) {
      return `camera set by ${Sb.get(bb[Lb+1])}: heading ${`${rb(bb[Lb+2])} -> ${rb(bb[Lb+4])}`} deg, pitch ${`${rb(bb[Lb+3])} -> ${rb(bb[Lb+5])}`} deg, at ${bb[Lb].toFixed(1)} ms`
    }
    var mb = Qb(39730);
    const Ab = 2;

    function Fb(bb) {
      return Number.isFinite(bb) ? String(Math.round(10 * bb) / 10) : String(bb)
    }

    function wb(bb) {
      return Number.isFinite(bb) ? bb.toFixed(1) : String(bb)
    }
    class Xb {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.S_ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Gk = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.S_ > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.S_ > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Gb {
      constructor() {
        var bb = this;
        this.topicOn = (0, Vb.p)("look"), this.remote = (0, Vb.r)(), this.tally = new Xb, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (mb.k.step(Lb, Qb), !bb.topicOn) return;
          const Yb = Lb[Qb],
            Vb = Lb[Qb + 1],
            Hb = Lb[Qb + 2],
            Sb = Lb[Qb + 3],
            rb = Lb[Qb + 4],
            fb = Lb[Qb + 5],
            Ab = Lb[Qb + 6],
            Xb = Lb[Qb + 7],
            Gb = Lb[Qb + 8],
            Tb = Lb[Qb + 9],
            kb = bb.tally;
          switch (kb.frames++, kb.menuFrames += Lb[Qb + 10], kb.frozenFrames += Lb[Qb + 11], kb.locklessFrames += Lb[Qb + 12], kb.unpointedDrops += Lb[Qb + 13], kb.menuDrops += Lb[Qb + 14], kb.frozenDrops += Lb[Qb + 15], Ab) {
            case mb.j.idle:
              return void kb.idle++;
            case mb.j.Gk:
              return void kb.Gk++;
            case mb.j.m_:
              return kb.lockSkips++, void(0 === Hb && 0 === Sb || bb.outlier(`lock skip dropped raw (${Fb(Hb)}, ${Fb(Sb)}) at ${wb(Yb)} ms`))
          }
          kb.looked++, Number.isFinite(Vb) && (kb.dtMin = Math.min(kb.dtMin, Vb), kb.dtMax = Math.max(kb.dtMax, Vb), kb.dtSum += Vb, Vb > 0 && (kb.peakRate = Math.max(kb.peakRate, Math.hypot(rb, fb) / Vb))), kb.raw[0] += Hb, kb.raw[1] += Sb, 0 === Hb && 0 === Sb || kb.rawFrames++, kb.turned[0] += rb, kb.turned[1] += fb;
          const ib = Math.abs(Hb) > Tb || Math.abs(Sb) > Tb,
            ab = `raw (${Fb(Hb)}, ${Fb(Sb)}) over ${wb(Vb)} ms, limit ${Fb(Tb)}, filter v (${Xb.toFixed(3)}, ${Gb.toFixed(3)}) px/ms, at ${wb(Yb)} ms`;
          Ab === mb.j.S_ ? (kb.S_++, bb.outlier(`spike put right: ${ab} -> turned (${Fb(rb)}, ${Fb(fb)})`)) : ib ? (kb.pastLimit++, bb.outlier(`kept past limit: ${ab}`)) : Vb > 50 && (kb.longFrames++, bb.remote || bb.outlier(`long frame: ${ab}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = bb => {
          this.pointerType = bb.pointerType, this.pointerMoved = "pointermove" === bb.type
        }, this.onMouseMove = bb => {
          var Lb;
          const Qb = null !== document.pointerLockElement;
          if (mb.k.mouseMove(bb, Qb), !this.topicOn) return;
          const Yb = this.tally,
            {
              movementX: Vb,
              movementY: Hb
            } = bb;
          Yb.events++, Yb.pointers.set(this.pointerType, (null !== (Lb = Yb.pointers.get(this.pointerType)) && void 0 !== Lb ? Lb : 0) + 1);
          const Sb = Math.max(Math.abs(Vb), Math.abs(Hb));
          Yb.eventMax = Math.max(Yb.eventMax, Sb), Sb > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Yb.pointerMoves++, Sb >= 200 && (Yb.bigEvents++, this.eventOutlier(`big mousemove (${Vb}, ${Hb}) at ${wb(bb.timeStamp)} ms, lock ${Qb?"zA":"free"}`))
        }, this.onLockChange = () => {
          const bb = document.pointerLockElement;
          bb ? mb.k.lockGained() : mb.k.change(mb.d.lockLost), this.topicOn && (0, Vb.j)("look", `pointer lock ${bb?`gained (${bb.tagName.toLowerCase()})`:"lost"} at ${wb(performance.now())} ms`)
        }, this.onLockError = () => {
          mb.k.change(mb.d.lockError), this.topicOn && (0, Vb.j)("look", `pointer lock request failed at ${wb(performance.now())} ms`)
        }, this.onVisibility = () => {
          mb.k.change("hidden" === document.visibilityState ? mb.d.hidden : mb.d.visible), this.topicOn && (0, Vb.j)("look", `page ${document.visibilityState} at ${wb(performance.now())} ms`)
        }, this.onFocus = () => {
          mb.k.change(mb.d.focus)
        }, this.onBlur = () => {
          mb.k.change(mb.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const bb = this.tally;
          if (this.tally = new Xb, !bb.moved()) return;
          if (this.remote && !bb.hasEvent()) {
            const Lb = performance.now();
            if (!bb.unlooked() || Lb - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Lb
          }
          const Lb = bb.looked > 0 ? bb.dtSum / bb.looked : NaN,
            Qb = [`${bb.frames} frames (${bb.looked} looked, ${bb.idle} idle${"wasm"===mb.k.client?`, ${bb.Gk} carried`:""})`, `dt avg ${wb(Lb)} min ${wb(bb.dtMin)} max ${wb(bb.dtMax)}, ${bb.longFrames} long`, `${bb.events} mousemoves (max ${Fb(bb.eventMax)} px, ${bb.bigEvents} big)`, `raw (${Fb(bb.raw[0])}, ${Fb(bb.raw[1])}) turned (${Fb(bb.turned[0])}, ${Fb(bb.turned[1])})`, `peak ${bb.peakRate.toFixed(2)} px/ms`, `put right ${bb.S_}, past limit ${bb.pastLimit}, lock skips ${bb.lockSkips}`, "lock " + (document.pointerLockElement ? "zA" : "free")];
          bb.dropped > 0 && Qb.push(`${bb.dropped} doubled spike copies dropped`), bb.cameraSets > 0 && Qb.push(`${bb.cameraSets} camera sets`), bb.cameraSetsLost > 0 && Qb.push(`${bb.cameraSetsLost} camera set records lost`), bb.lost > 0 && Qb.push(`${bb.lost} records lost`), bb.suppressed > 0 && Qb.push(`${bb.suppressed} outlier lines not shown`), (0, Vb.j)("look", `1s: ${Qb.join("; ")}`);
          const Yb = [];
          bb.events > 0 && Yb.push(`moves by pointer: ${Array.from(bb.pointers,(bb=>{let[Lb,Qb]=bb;return`${Lb} ${Qb}`})).join(", ")}`), "wasm" === mb.k.client && Yb.push(`menu ${bb.menuFrames}, frozen ${bb.frozenFrames}, lockless ${bb.locklessFrames} frames`, `moves dropped: unpointed ${bb.unpointedDrops}, menu ${bb.menuDrops}, frozen ${bb.frozenDrops}`), Yb.length > 0 && (!this.remote || bb.inputWorthLogging()) && (0, Vb.j)("look", `1s input: ${Yb.join("; ")}`)
        }
      }
      start(bb, Lb) {
        if (mb.k.start(bb, null !== document.pointerLockElement), this.takes = Lb, this.topicOn) {
          const {
            screen: Lb
          } = window;
          (0, Vb.j)("look", `start: ${bb} client, dpr ${window.devicePixelRatio}, screen ${Lb.width}x${Lb.height}, pointer lock ${document.pointerLockElement?"zA":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const bb of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(bb, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Vb.f)("look", (() => mb.k.dumpText()))
        }
      }
      outlier(bb) {
        const Lb = this.tally;
        Lb.outliers >= 20 ? Lb.suppressed++ : (Lb.outliers++, (0, Vb.j)("look", bb))
      }
      eventOutlier(bb) {
        const Lb = this.tally;
        Lb.eventLines >= 10 ? Lb.suppressed++ : (Lb.eventLines++, (0, Vb.j)("look", bb))
      }
      takeRecords() {
        if (null === this.takes) return;
        const bb = this.takes.look();
        if (bb.length >= Ab) {
          this.counted(mb.d.stepsLost, bb[0]), this.counted(mb.d.droppedCopies, bb[1]);
          for (let Lb = Ab; Lb + mb.f <= bb.length; Lb += mb.f) this.record(bb, Lb)
        }
        const Lb = this.takes.cameraSets();
        if (Lb.length >= Yb.b) {
          this.counted(mb.d.cameraSetsLost, Lb[0]);
          for (let bb = Yb.b; bb + Yb.e <= Lb.length; bb += Yb.e) mb.k.cameraSet(Lb, bb), this.topicOn && (this.tally.cameraSets++, this.outlier(fb(Lb, bb)))
        }
      }
      droppedCopy() {
        this.counted(mb.d.droppedCopies, 1)
      }
      counted(bb, Lb) {
        if (0 === Lb) return;
        if (mb.k.change(bb, Lb), !this.topicOn) return;
        const Qb = this.tally;
        bb === mb.d.droppedCopies ? Qb.dropped += Lb : bb === mb.d.stepsLost ? Qb.lost += Lb : Qb.cameraSetsLost += Lb
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Tb = null;

    function kb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Tb ??= new Gb, Tb.start(bb, Lb), Tb.record
    }

    function ib() {
      var bb;
      null === (bb = Tb) || void 0 === bb || bb.endTake()
    }

    function ab() {
      var bb;
      null === (bb = Tb) || void 0 === bb || bb.droppedCopy()
    }
    async function lb(bb) {
      var Lb;
      null === (Lb = Tb) || void 0 === Lb || Lb.takeRecords();
      const {
        clientHintsRead: Yb,
        debugDeviceLines: Vb
      } = await Qb.e(38).then((() => Qb(36545)));
      await Yb, mb.k.save({
        ...bb,
        device: Vb()
      })
    }
  },
  42719: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = Qb(30),
      Vb = Qb(1577),
      Hb = Qb(3054);
    const Sb = "Reconnecting";
    class rb {
      constructor(bb) {
        this.hooks = bb, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = bb => {
          bb.persisted || this.leave()
        }, this.controller = new Hb.d((Lb => bb.reconnect(Lb)), {
          isSessionLive: () => !this.ended && bb.isLive(),
          onPhaseChanged: bb => {
            this.onPhaseChanged(bb)
          },
          onReconnected: Lb => {
            bb.onReconnected(Lb)
          },
          onGaveUp: Lb => {
            !this.ended && bb.isLive() && bb.onGaveUp(this.sessionBased, Lb)
          }
        })
      }
      onInitialInfo(bb, Lb) {
        this.graceMs = bb, this.sessionBased = Lb
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(bb) {
        this.ended || this.controller.onConnectionLost(bb, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const bb = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Lb = this.controller.heldToken;
        this.end(), bb && "" !== Lb && this.hooks.releaseSeat(Lb)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(bb) {
        const Lb = (0, Hb.x)(bb);
        Lb !== this.stopped && (this.stopped = Lb, this.hooks.freeze(Lb));
        const Qb = "frozen" === bb || "resuming" === bb && this.frozen;
        Qb && !this.frozen ? (0, Vb.A)(Sb, {
          overridesPause: !0
        }) : !Qb && this.frozen && (0, Vb.y)(Sb), this.frozen = Qb, this.setListening("connected" !== bb), Yb.i.YF(Hb.w, Qb ? "frozen" : bb)
      }
      setListening(bb) {
        bb !== this.listening && (this.listening = bb, bb ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42725: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(41283);
    class Vb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = bb, this.now = Lb, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var bb;
          const Lb = this.now(),
            Qb = Lb - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Lb;
          const Vb = "visible" === document.visibilityState;
          !Vb || Qb && this.wasVisible || (this.resumedAt = Lb), this.wasVisible = Vb, Vb && null !== (bb = Yb.d.serverSilenceExcused) && void 0 !== bb && bb.call(Yb.d) ? this.lastHeardAt = Lb : Vb && Lb - this.lastHeardAt > 12e3 && Lb - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Lb(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42740: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      d: () => Xb
    });
    var Yb = Qb(2151),
      Vb = Qb(901),
      Hb = Qb(2113),
      Sb = Qb(2264),
      rb = Qb(1484),
      fb = Qb(810),
      mb = Qb(1403);
    async function Ab(bb, Lb) {
      const {
        "3PSIDMCPP": Qb
      } = await (0, mb.postJsonWithMetricsCookiesAndJsonResponse)(`${rb.clientSideServerUrls.indexUrl}/index/app-attestation`, Lb, {
        retries: 0
      }, bb.getMetricsCookies());
      bb.setAppAttestedAuthJwt(Qb)
    }
    async function Fb(bb) {
      if ("mobileAndroid" === fb.siteUsed && await async function(bb) {
          try {
            return await Ab(bb, {
              trafficCode: await bb.getTrafficCode()
            }), !0
          } catch (Lb) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Lb), !1
          }
        }(bb)) return !0;
      try {
        const {
          token: Lb
        } = await (0, Sb.e)();
        return await Ab(bb, {
          appCheckToken: Lb
        }), !0
      } catch (Lb) {
        return Lb instanceof Yb.b && "failed" === Lb.code ? (console.warn("The app couldn't get an App Check token:", Lb), bb.markAppAttestationTried()) : console.error("Failed to attest the app:", Lb), !1
      }
    }
    async function wb(bb, Lb) {
      return function(bb) {
        return "object" === typeof bb && null !== bb && bb.code === Vb.d.VpnIp.code
      }(Lb) && function(bb) {
        return Hb.appBridge.supports("appCheck") && bb.isLoggedIn() && !bb.hasTriedAppAttestation()
      }(bb) && await Fb(bb)
    }
    async function Xb(bb, Lb) {
      try {
        return await Lb()
      } catch (Qb) {
        if (!await wb(bb, Qb)) throw Qb
      }
      return Lb()
    }
  },
  42733: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      g: () => Ab
    });
    var Yb = Qb(901),
      Vb = Qb(2288),
      Hb = Qb(1497),
      Sb = Qb(11149);
    const rb = [250, 500, 1e3, 2e3, 1250],
      fb = 406;

    function mb(bb) {
      if ("object" !== typeof bb || null === bb) return !1;
      const {
        code: Lb,
        message: Qb
      } = bb, Vb = Yb.d.duplicateLobbyNameError;
      return (Lb === Vb.code || Lb === fb) && (Qb === Vb.text || Qb === Vb.text + Yb.h)
    }
    async function Ab(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.e;
      for (let Vb = 0;; Vb++) {
        let Sb;
        (0, Hb.t)(Lb);
        try {
          return await bb()
        } catch (Yb) {
          if (Sb = rb[Vb], void 0 === Sb || !mb(Yb)) throw Yb
        }
        await Qb(Sb, Lb)
      }
    }
    const Fb = new Set([Yb.d.duplicateLobbyNameError.code, Yb.d.lobbyCantBeCreated.code, Yb.d.roomDisposedEarlyError.code, Yb.d.roomDisposedLateError.code, Yb.d.serverRoomLimitReached.code]);

    function wb(bb) {
      if (mb(bb)) return !0;
      const Lb = (0, Sb.k)(bb);
      return "number" === typeof Lb && Fb.has(Lb)
    }
  },
  11147: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      g: () => fb
    });
    var Yb = Qb(445);

    function Vb(bb) {
      if (!bb.startsWith("{")) return bb;
      let Lb;
      try {
        Lb = JSON.parse(bb)
      } catch {
        return bb
      }
      return function(bb) {
        if (null === (0, Yb.Ge)(bb)) return !1;
        const {
          params: Lb
        } = bb;
        return void 0 === Lb || "object" === typeof Lb && null !== Lb && Object.values(Lb).every((bb => "string" === typeof bb))
      }(Lb) ? Lb : bb
    }
    var Hb = Qb(1477),
      Sb = Qb(1518);

    function rb(bb) {
      return (0, Hb.A)(Sb.f.get().getCurrentLanguageCode(), bb.translationKey, bb.params)
    }

    function fb(bb) {
      const Lb = Vb(bb);
      return "string" === typeof Lb ? Lb : rb(Lb)
    }

    function mb(bb) {
      const Lb = Vb(bb);
      return "string" === typeof Lb ? Lb : rb({
        translationKey: "moderation:kicked",
        params: {
          reason: rb(Lb)
        }
      })
    }
  },
  39928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => Ab,
      j: () => Xb,
      n: () => Fb
    });
    var Yb = Qb(445),
      Vb = Qb(1060),
      Hb = Qb(1074),
      Sb = Qb(40);
    const rb = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fb = "playSessionGameNameWithVariation",
      mb = "wasMatchmakePlayer";

    function Ab() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      (0, Hb.l)(bb, rb)
    }

    function Fb() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).setItem(mb, !0)
    }

    function wb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      return (0, Hb.e)(bb, rb)
    }

    function Xb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.m;
      const Qb = (0, Hb.e)(Lb, rb),
        Ab = function(bb) {
          const Lb = bb.getItem(fb);
          return "string" !== typeof Lb ? null : Lb
        }(Lb),
        Fb = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).getItem(mb)
        }(Lb);
      let wb;
      return wb = null !== Qb && null !== Ab && (0, Hb.h)(Lb, rb) && function(bb, Lb, Qb) {
          const Vb = (0, Yb.dc)(bb),
            Hb = (0, Yb.dc)(Lb),
            Sb = (0, Yb.Zb)(bb),
            rb = (0, Yb.Zb)(Lb);
          return !(Vb !== Hb || !Qb) || Vb === Hb && Sb === rb
        }(Ab, bb, Fb) ? Qb : (0, Vb.d)(), (0, Hb.p)(Lb, rb, wb), Lb.setItem(fb, bb),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).removeItem(mb)
        }(Lb), wb
    }
  },
  39924: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => zb,
      c: () => Pb
    });
    var Yb = Qb(760),
      Vb = Qb(134),
      Hb = Qb(1024),
      Sb = Qb(753),
      rb = Qb(3503),
      fb = Qb(445),
      mb = Qb(765),
      Ab = Qb(1050),
      Fb = Qb(1091),
      wb = Qb(6096),
      Xb = Qb(111),
      Gb = Qb(810),
      Tb = Qb(2169),
      kb = Qb(787),
      ib = Qb(39928),
      ab = Qb(40),
      lb = Qb(1066),
      Nb = Qb(1031),
      sb = Qb(39379),
      xb = Qb(1676);

    function zb() {
      var bb, Lb;
      return [...null !== (bb = navigator.languages) && void 0 !== bb ? bb : [null !== (Lb = navigator.language) && void 0 !== Lb ? Lb : "none"], "En-GB"]
    }

    function Pb(bb, Lb, Qb, Pb, gb) {
      const Jb = (0, Yb.l)(Lb) ? (0, Yb.s)(Lb) : null,
        eb = bb.isLoggedIn() && void 0 !== (0, Vb.b)(Hb.o, Gb.siteUsed) ? (0, Nb.h)() : null,
        {
          review: Kb
        } = (0, xb.e)(),
        pb = {
          cookies: (0, Tb.getAllCookiesForGameNameWithVariation)(Lb),
          isMobile: (0, Xb.isMobile)(),
          isUsingCustomGameTexturePack: null !== Jb && gb(Jb),
          generalCookies: {
            joinDiscord: !!ab.j.getItem("DiscordPressed"),
            newGo: wb.e,
            ...bb.getMetricsCookies(),
            trafficCode: Pb,
            compliance: Xb.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Xb.getBrowserName)(),
            version: (0, Xb.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Xb.getPlatformType)(),
            deviceType: (0, kb.b)()
          },
          isLoggedIn: bb.isLoggedIn(),
          lobbyName: Qb,
          languages: zb(),
          version: Sb.e,
          siteUsed: Gb.siteUsed,
          subsiteUsed: Gb.subsiteUsed,
          playSessionId: (0, ib.j)(Lb),
          visitSessionId: (0, lb.getVisitSessionId)(),
          clientReason: Ab.x.reason,
          budgetBasis: (0, sb.i)(),
          utcOffsetMinutes: (0, rb.i)(),
          ...null !== Fb.r && {
            diagClaim: Fb.r.claimId
          },
          ...null !== eb && {
            webGpuLoss: eb
          },
          ...null !== Kb && {
            review: Kb
          }
        };
      return null !== Jb && (0, fb.Oc)(Jb) ? (pb.lobbyName = (0, Yb.h)(Jb, (0, Yb.o)(Lb), Qb), {
        roomName: `classic_${mb.c}`,
        joinOptions: pb
      }) : {
        roomName: Lb,
        joinOptions: pb
      }
    }
  },
  42756: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Xb,
      h: () => wb
    });
    const Yb = "ue:",
      Vb = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Hb = "[A-Za-z0-9]{1,24}",
      Sb = 15,
      rb = new RegExp(`^${Hb}$`);
    new RegExp(`^${Yb}(${[...Vb,"other"].join("|")}):(?:n|k(${Hb})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function fb(bb, Lb, Qb, Hb, fb) {
      const mb = "string" === typeof bb && Vb.includes(bb) ? bb : "other";
      let Ab = "n";
      return "string" === typeof Lb ? Ab = rb.test(Lb) ? `k${Lb}` : "n" : "number" === typeof Qb && Number.isInteger(Qb) && Qb >= 0 && Qb <= Sb && (Ab = `b${Qb}`), `${Yb}${mb}:${Ab}:${Hb?1:0}${fb?1:0}`
    }
    var mb = Qb(2087),
      Ab = Qb(2173);
    let Fb = null;

    function wb(bb) {
      const Lb = bb instanceof Element && bb !== document.body && bb !== document.documentElement && !(0, mb.t)(bb) && !bb.closest("#root");
      return {
        editable: (0, Ab.b)(bb),
        outsideView: Lb
      }
    }

    function Xb(bb) {
      return Fb ??= function(bb) {
        try {
          const {
            editable: Lb,
            outsideView: Qb
          } = wb(bb.target), Yb = bb;
          return fb(bb.type, Yb.code, Yb.button, Lb, Qb)
        } catch {
          return fb(null, null, null, !1, !1)
        }
      }(bb), Fb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);