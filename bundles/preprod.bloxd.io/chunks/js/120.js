export const id = 120;
export const ids = [120];
export const modules = {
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
  6817: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $b: () => Rb,
      A: () => zb,
      Ab: () => Bb,
      B: () => Sb,
      E: () => rb,
      Eb: () => ib,
      F: () => Yb,
      Fb: () => pb,
      Gb: () => Kb,
      I: () => Hb,
      J: () => sb,
      Jb: () => hb,
      K: () => db,
      M: () => wb,
      Mb: () => Wb,
      Q: () => Xb,
      Qb: () => Cb,
      Sb: () => ub,
      Tb: () => cb,
      U: () => Fb,
      V: () => Ab,
      Vb: () => Jb,
      W: () => fb,
      Wb: () => eb,
      Xb: () => Ub,
      _: () => xb,
      _b: () => Vb,
      b: () => lb,
      cb: () => mb,
      e: () => ab,
      gb: () => kb,
      h: () => vb,
      hb: () => Tb,
      ib: () => Mb,
      j: () => Nb,
      kb: () => jb,
      mb: () => Ib,
      n: () => nb,
      o: () => Gb,
      ob: () => ob,
      p: () => gb,
      pb: () => Eb,
      rb: () => Db,
      t: () => Zb,
      tb: () => yb,
      vb: () => qb,
      wb: () => Ob,
      x: () => Pb,
      xb: () => tb
    });
    const Yb = 32,
      Vb = 33.333333333333336,
      Hb = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      Sb = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      rb = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      fb = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      mb = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Ab = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Fb = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      wb = 14,
      Xb = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      Gb = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Tb = 8,
      kb = 1,
      ib = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ab = 6,
      lb = 1,
      Nb = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      sb = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      xb = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      zb = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Pb = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      gb = 4,
      Jb = 4,
      eb = 65535,
      Kb = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      pb = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mb = 88,
      ob = 0,
      jb = 24,
      Ib = 48,
      Eb = 80,
      Ob = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Bb = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      hb = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      tb = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Cb = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      qb = 65535,
      ub = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      cb = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      yb = 2,
      Wb = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Db = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Ub = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      Zb = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      nb = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      vb = 8,
      Rb = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      db = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);