export const id = 117;
export const ids = [117];
export const modules = {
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
  6665: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => Ts,
      C: () => Os,
      Cb: () => ys,
      D: () => ks,
      F: () => Es,
      Gb: () => gs,
      J: () => Ss,
      K: () => CC,
      Kb: () => Ms,
      M: () => Ds,
      N: () => qs,
      O: () => xs,
      Ob: () => Fs,
      Pb: () => as,
      Q: () => ps,
      Rb: () => Us,
      S: () => zs,
      Tb: () => Is,
      V: () => us,
      Wb: () => Ws,
      Y: () => hs,
      _b: () => rs,
      ab: () => Hs,
      b: () => Xs,
      bb: () => Bs,
      bc: () => Zs,
      cc: () => Vs,
      e: () => ws,
      ec: () => Gs,
      fb: () => cs,
      g: () => ms,
      gc: () => ds,
      j: () => As,
      jb: () => Ks,
      jc: () => os,
      l: () => Ns,
      lb: () => bs,
      lc: () => sC,
      n: () => fs,
      nb: () => Rs,
      pb: () => Ys,
      q: () => ls,
      r: () => es,
      sb: () => Qs,
      v: () => vs,
      wb: () => is,
      y: () => ns,
      z: () => Ps,
      zb: () => Ls
    });
    const ks = 32,
      os = 33.333333333333336,
      Es = {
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
      Ps = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Os = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      zs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      hs = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      ps = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      xs = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Ds = 14,
      qs = {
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
      fs = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Hs = 8,
      Ts = 1,
      Ms = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ws = 6,
      Xs = 1,
      As = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Ss = {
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
      us = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      ns = {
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
      vs = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ls = 4,
      Vs = 4,
      Gs = 65535,
      as = {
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
      Fs = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Bs = 88,
      bs = 0,
      cs = 24,
      Ks = 48,
      Rs = 80,
      Ls = {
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
      gs = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Us = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ys = {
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
      Ws = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      is = 65535,
      rs = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Zs = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Qs = 2,
      Is = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ys = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ds = {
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
      es = {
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
      Ns = {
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
      ms = 8,
      sC = {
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
      CC = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);