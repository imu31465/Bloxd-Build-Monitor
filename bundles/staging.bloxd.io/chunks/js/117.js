export const id = 117;
export const ids = [117];
export const modules = {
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
  6612: (ss, ds, xs) => {
    xs.d(ds, {
      $b: () => cs,
      Ab: () => ns,
      Bb: () => ks,
      D: () => Rs,
      Eb: () => ms,
      F: () => Ys,
      Fb: () => As,
      Ib: () => ls,
      J: () => Xs,
      Kb: () => zs,
      Lb: () => is,
      N: () => fs,
      Nb: () => vs,
      O: () => Gs,
      Ob: () => Hs,
      S: () => gs,
      Sb: () => as,
      T: () => jj,
      Tb: () => Ps,
      Ub: () => os,
      V: () => Ks,
      Vb: () => Is,
      Wb: () => Qs,
      Y: () => ws,
      Z: () => Ns,
      Zb: () => Ws,
      bb: () => qs,
      bc: () => Ms,
      cc: () => Bs,
      db: () => rs,
      dc: () => sj,
      e: () => ps,
      f: () => Os,
      g: () => Ds,
      gb: () => es,
      j: () => us,
      kb: () => Es,
      lb: () => Fs,
      mb: () => Vs,
      n: () => hs,
      pb: () => Us,
      qb: () => ys,
      r: () => Ls,
      s: () => bs,
      sb: () => Zs,
      tb: () => Ts,
      w: () => ts,
      xb: () => Cs,
      z: () => Ss
    });
    const fs = 32,
      Bs = 33.333333333333336,
      Gs = {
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
      Ys = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Xs = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Es = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      qs = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Ns = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Ks = 14,
      ws = {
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
      Ls = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Vs = 8,
      Fs = 1,
      is = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      Os = 6,
      ps = 1,
      us = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      gs = {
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
      es = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Rs = {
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
      Ss = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      bs = 4,
      Ws = 4,
      cs = 65535,
      Hs = {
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
      vs = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Us = 88,
      Ts = 0,
      ys = 24,
      Zs = 48,
      Cs = 80,
      As = {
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
      zs = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      as = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ls = {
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
      os = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ms = 65535,
      Is = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Qs = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ks = 2,
      Ps = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      ns = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Ms = {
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
      ts = {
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
      hs = {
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
      Ds = 8,
      sj = {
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
      jj = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);