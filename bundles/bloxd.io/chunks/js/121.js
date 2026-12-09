export const id = 121;
export const ids = [121];
export const modules = {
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
  7145: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => Gt,
      $b: () => nt,
      Ab: () => Vt,
      B: () => Bt,
      Bb: () => xt,
      E: () => bt,
      Eb: () => yt,
      G: () => Ut,
      H: () => Lt,
      Ib: () => gt,
      K: () => At,
      Mb: () => vt,
      N: () => Qt,
      Qb: () => Ft,
      R: () => tp,
      T: () => Tt,
      Ub: () => it,
      W: () => Ot,
      Wb: () => Xt,
      X: () => mt,
      Z: () => kt,
      Zb: () => lt,
      c: () => ot,
      db: () => Yt,
      dc: () => Ht,
      e: () => qt,
      g: () => St,
      gb: () => et,
      hc: () => Zt,
      ib: () => Kt,
      ic: () => Nt,
      jc: () => wt,
      k: () => It,
      lc: () => Ct,
      m: () => Et,
      mb: () => ft,
      pc: () => jt,
      q: () => rt,
      qb: () => st,
      qc: () => ct,
      rb: () => Wt,
      s: () => Mt,
      sb: () => ut,
      sc: () => Rt,
      ub: () => dt,
      w: () => zt,
      wc: () => Jt,
      yb: () => Pt,
      z: () => Dt
    });
    const Lt = 32,
      Rt = 33.333333333333336,
      At = {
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
      bt = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ut = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Gt = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      et = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      kt = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      mt = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Tt = 14,
      Ot = {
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
      rt = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      ft = 8,
      Kt = 1,
      it = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      qt = 6,
      ot = 1,
      It = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Qt = {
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
      Yt = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Bt = {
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
      Dt = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Mt = 4,
      Ct = 4,
      jt = 65535,
      lt = {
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
      Xt = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      st = 88,
      dt = 0,
      Wt = 24,
      ut = 48,
      Pt = 80,
      gt = {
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
      Ft = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      nt = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      vt = {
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
      Zt = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      yt = 65535,
      Nt = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      wt = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      xt = 2,
      Ht = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Vt = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ct = {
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
      zt = {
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
      Et = {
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
      St = 8,
      Jt = {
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
      tp = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);