export const id = 121;
export const ids = [121];
export const modules = {
  39947: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => ne,
      i: () => re,
      j: () => Ye,
      k: () => pe
    });
    var le = je(742),
      Me = je(2132),
      ae = je(6839);
    class Re {
      constructor(ee, Qe) {
        this.width = ee, this.capacity = Qe, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Qe)
      }
      push(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = this.data,
          le = this.next * this.width;
        for (let Me = 0; Me < this.width; Me++) je[le + Me] = ee[Qe + Me];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const je = [],
          le = (this.next - this.size + this.capacity) % this.capacity;
        for (let Me = 0; Me < this.size; Me++) {
          const ae = (le + Me) % this.capacity * this.width;
          this.data[ae + ee] >= Qe && je.push(Array.from(this.data.subarray(ae, ae + this.width)))
        }
        return je
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const ne = 16,
      Ye = {
        idle: 0,
        fK: 1,
        BX: 2,
        vx: 3,
        UN: 4
      },
      re = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      oe = {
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
      Ke = 12e3,
      ie = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ae = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      we = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      fe = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ne = ["nowMs", "change", "count"];

    function Pe(ee) {
      return "js" === ee ? oe.jsClient : oe.wasmClient
    }
    class me {
      constructor() {
        this.steps = new Re(ne, Ke), this.events = new Re(Ae.length, Ke), this.frames = new Re(we.length, Ke), this.cameraSets = new Re(ae.e, 256), this.changes = new Re(Ne.length, 256)
      }
    }
    const pe = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ae.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Qe) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Pe(ee)) : Qe && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(oe.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new me, null !== this.startedClient && this.changeAt(this.startedAtMs, Pe(this.startedClient), 1))
      }
      step(ee, Qe) {
        var je;
        ee[Qe + 6] !== Ye.UN && (null === (je = this.rings) || void 0 === je || je.steps.push(ee, Qe))
      }
      cameraSet(ee, Qe) {
        var je;
        null === (je = this.rings) || void 0 === je || je.cameraSets.push(ee, Qe)
      }
      mouseMove(ee, Qe) {
        const je = this.rings;
        if (null === je) return;
        const le = this.sample;
        le[0] = ee.timeStamp, le[1] = performance.now(), le[2] = ee.movementX, le[3] = ee.movementY, le[4] = Qe ? 1 : 0, je.events.push(le)
      }
      frame(ee, Qe, je, le) {
        const Me = this.rings;
        if (null === Me || le === re.none) return;
        const ae = this.sample;
        ae[0] = performance.now(), ae[1] = ee, ae[2] = Qe, ae[3] = je, ae[4] = le, Me.frames.push(ae)
      }
      change(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Qe)
      }
      changeAt(ee, Qe, je) {
        const le = this.rings;
        if (null === le) return;
        const Me = this.sample;
        Me[0] = ee, Me[1] = Qe, Me[2] = je, le.changes.push(Me)
      }
      dumpText() {
        var ee, Qe;
        const je = this.rings;
        return [`look records (${this.startedClient}): ${ie.join(",")}`, ...null !== (ee = null === je || void 0 === je ? void 0 : je.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Ae.join(",")}`, ...null !== (Qe = null === je || void 0 === je ? void 0 : je.events.lines()) && void 0 !== Qe ? Qe : []].join("\n")
      }
      toJson(ee, Qe) {
        var je;
        const Me = ee - 6e4,
          ae = this.rings,
          Re = function(ee, Qe) {
            var je;
            let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ae = null !== (je = null === ee || void 0 === ee ? void 0 : ee.rows(le, Me)) && void 0 !== je ? je : [];
            return {
              columns: Qe,
              fromMs: 0 === ae.length ? null : ae[0][le],
              rows: ae
            }
          };
        return {
          version: le.b,
          client: null !== (je = this.startedClient) && void 0 !== je ? je : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ee,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          mP: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Qe,
          outcomes: Ye,
          frameKinds: re,
          changes: oe,
          lookSteps: Re(null === ae || void 0 === ae ? void 0 : ae.steps, ie),
          mouseMoves: Re(null === ae || void 0 === ae ? void 0 : ae.events, Ae, 1),
          frames: Re(null === ae || void 0 === ae ? void 0 : ae.frames, we),
          cameraSets: Re(null === ae || void 0 === ae ? void 0 : ae.cameraSets, fe),
          pageChanges: Re(null === ae || void 0 === ae ? void 0 : ae.changes, Ne)
        }
      }
      save(ee) {
        const Qe = JSON.stringify(this.toJson(performance.now(), ee));
        (0, Me.c)(new Blob([Qe], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39940: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      LOOK_DEBUG_HEADER: () => oe,
      endLookDebugTake: () => Pe,
      noteLookDroppedCopy: () => me,
      saveLookCapture: () => pe,
      startLookDebug: () => Ne
    });
    var le = je(6839),
      Me = je(4462),
      ae = je(2311);
    const Re = new Map(Object.entries(le.j).map((ee => {
      let [Qe, je] = ee;
      return [je, Qe]
    })));

    function ne(ee) {
      return (0, ae.E)(ee).toFixed(1)
    }

    function Ye(ee, Qe) {
      return `camera set by ${Re.get(ee[Qe+1])}: heading ${`${ne(ee[Qe+2])} -> ${ne(ee[Qe+4])}`} deg, pitch ${`${ne(ee[Qe+3])} -> ${ne(ee[Qe+5])}`} deg, at ${ee[Qe].toFixed(1)} ms`
    }
    var re = je(39947);
    const oe = 2;

    function Ke(ee) {
      return Number.isFinite(ee) ? String(Math.round(10 * ee) / 10) : String(ee)
    }

    function ie(ee) {
      return Number.isFinite(ee) ? ee.toFixed(1) : String(ee)
    }
    class Ae {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.BX = 0, this.pastLimit = 0, this.lockSkips = 0, this.UN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.BX > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.BX > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class we {
      constructor() {
        var ee = this;
        this.topicOn = (0, Me.v)("look"), this.remote = (0, Me.z)(), this.tally = new Ae, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (re.k.step(Qe, je), !ee.topicOn) return;
          const le = Qe[je],
            Me = Qe[je + 1],
            ae = Qe[je + 2],
            Re = Qe[je + 3],
            ne = Qe[je + 4],
            Ye = Qe[je + 5],
            oe = Qe[je + 6],
            Ae = Qe[je + 7],
            we = Qe[je + 8],
            fe = Qe[je + 9],
            Ne = ee.tally;
          switch (Ne.frames++, Ne.menuFrames += Qe[je + 10], Ne.frozenFrames += Qe[je + 11], Ne.locklessFrames += Qe[je + 12], Ne.unpointedDrops += Qe[je + 13], Ne.menuDrops += Qe[je + 14], Ne.frozenDrops += Qe[je + 15], oe) {
            case re.j.idle:
              return void Ne.idle++;
            case re.j.UN:
              return void Ne.UN++;
            case re.j.vx:
              return Ne.lockSkips++, void(0 === ae && 0 === Re || ee.outlier(`lock skip dropped raw (${Ke(ae)}, ${Ke(Re)}) at ${ie(le)} ms`))
          }
          Ne.looked++, Number.isFinite(Me) && (Ne.dtMin = Math.min(Ne.dtMin, Me), Ne.dtMax = Math.max(Ne.dtMax, Me), Ne.dtSum += Me, Me > 0 && (Ne.peakRate = Math.max(Ne.peakRate, Math.hypot(ne, Ye) / Me))), Ne.raw[0] += ae, Ne.raw[1] += Re, 0 === ae && 0 === Re || Ne.rawFrames++, Ne.turned[0] += ne, Ne.turned[1] += Ye;
          const Pe = Math.abs(ae) > fe || Math.abs(Re) > fe,
            me = `raw (${Ke(ae)}, ${Ke(Re)}) over ${ie(Me)} ms, limit ${Ke(fe)}, filter v (${Ae.toFixed(3)}, ${we.toFixed(3)}) px/ms, at ${ie(le)} ms`;
          oe === re.j.BX ? (Ne.BX++, ee.outlier(`spike put right: ${me} -> turned (${Ke(ne)}, ${Ke(Ye)})`)) : Pe ? (Ne.pastLimit++, ee.outlier(`kept past limit: ${me}`)) : Me > 50 && (Ne.longFrames++, ee.remote || ee.outlier(`long frame: ${me}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ee => {
          this.pointerType = ee.pointerType, this.pointerMoved = "pointermove" === ee.type
        }, this.onMouseMove = ee => {
          var Qe;
          const je = null !== document.pointerLockElement;
          if (re.k.mouseMove(ee, je), !this.topicOn) return;
          const le = this.tally,
            {
              movementX: Me,
              movementY: ae
            } = ee;
          le.events++, le.pointers.set(this.pointerType, (null !== (Qe = le.pointers.get(this.pointerType)) && void 0 !== Qe ? Qe : 0) + 1);
          const Re = Math.max(Math.abs(Me), Math.abs(ae));
          le.eventMax = Math.max(le.eventMax, Re), Re > 0 && ("touch" !== this.pointerType || this.pointerMoved) && le.pointerMoves++, Re >= 200 && (le.bigEvents++, this.eventOutlier(`big mousemove (${Me}, ${ae}) at ${ie(ee.timeStamp)} ms, lock ${je?"held":"free"}`))
        }, this.onLockChange = () => {
          const ee = document.pointerLockElement;
          ee ? re.k.lockGained() : re.k.change(re.e.lockLost), this.topicOn && (0, Me.p)("look", `pointer lock ${ee?`gained (${ee.tagName.toLowerCase()})`:"lost"} at ${ie(performance.now())} ms`)
        }, this.onLockError = () => {
          re.k.change(re.e.lockError), this.topicOn && (0, Me.p)("look", `pointer lock request failed at ${ie(performance.now())} ms`)
        }, this.onVisibility = () => {
          re.k.change("hidden" === document.visibilityState ? re.e.hidden : re.e.visible), this.topicOn && (0, Me.p)("look", `page ${document.visibilityState} at ${ie(performance.now())} ms`)
        }, this.onFocus = () => {
          re.k.change(re.e.focus)
        }, this.onBlur = () => {
          re.k.change(re.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ee = this.tally;
          if (this.tally = new Ae, !ee.moved()) return;
          if (this.remote && !ee.hasEvent()) {
            const Qe = performance.now();
            if (!ee.unlooked() || Qe - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Qe
          }
          const Qe = ee.looked > 0 ? ee.dtSum / ee.looked : NaN,
            je = [`${ee.frames} frames (${ee.looked} looked, ${ee.idle} idle${"wasm"===re.k.client?`, ${ee.UN} carried`:""})`, `dt avg ${ie(Qe)} min ${ie(ee.dtMin)} max ${ie(ee.dtMax)}, ${ee.longFrames} long`, `${ee.events} mousemoves (max ${Ke(ee.eventMax)} px, ${ee.bigEvents} big)`, `raw (${Ke(ee.raw[0])}, ${Ke(ee.raw[1])}) turned (${Ke(ee.turned[0])}, ${Ke(ee.turned[1])})`, `peak ${ee.peakRate.toFixed(2)} px/ms`, `put right ${ee.BX}, past limit ${ee.pastLimit}, lock skips ${ee.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ee.dropped > 0 && je.push(`${ee.dropped} doubled spike copies dropped`), ee.cameraSets > 0 && je.push(`${ee.cameraSets} camera sets`), ee.cameraSetsLost > 0 && je.push(`${ee.cameraSetsLost} camera set records lost`), ee.lost > 0 && je.push(`${ee.lost} records lost`), ee.suppressed > 0 && je.push(`${ee.suppressed} outlier lines not shown`), (0, Me.p)("look", `1s: ${je.join("; ")}`);
          const le = [];
          ee.events > 0 && le.push(`moves by pointer: ${Array.from(ee.pointers,(ee=>{let[Qe,je]=ee;return`${Qe} ${je}`})).join(", ")}`), "wasm" === re.k.client && le.push(`menu ${ee.menuFrames}, frozen ${ee.frozenFrames}, lockless ${ee.locklessFrames} frames`, `moves dropped: unpointed ${ee.unpointedDrops}, menu ${ee.menuDrops}, frozen ${ee.frozenDrops}`), le.length > 0 && (!this.remote || ee.inputWorthLogging()) && (0, Me.p)("look", `1s input: ${le.join("; ")}`)
        }
      }
      start(ee, Qe) {
        if (re.k.start(ee, null !== document.pointerLockElement), this.takes = Qe, this.topicOn) {
          const {
            screen: Qe
          } = window;
          (0, Me.p)("look", `start: ${ee} client, dpr ${window.devicePixelRatio}, screen ${Qe.width}x${Qe.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ee of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ee, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Me.l)("look", (() => re.k.dumpText()))
        }
      }
      outlier(ee) {
        const Qe = this.tally;
        Qe.outliers >= 20 ? Qe.suppressed++ : (Qe.outliers++, (0, Me.p)("look", ee))
      }
      eventOutlier(ee) {
        const Qe = this.tally;
        Qe.eventLines >= 10 ? Qe.suppressed++ : (Qe.eventLines++, (0, Me.p)("look", ee))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ee = this.takes.look();
        if (ee.length >= oe) {
          this.counted(re.e.stepsLost, ee[0]), this.counted(re.e.droppedCopies, ee[1]);
          for (let Qe = oe; Qe + re.f <= ee.length; Qe += re.f) this.record(ee, Qe)
        }
        const Qe = this.takes.cameraSets();
        if (Qe.length >= le.c) {
          this.counted(re.e.cameraSetsLost, Qe[0]);
          for (let ee = le.c; ee + le.e <= Qe.length; ee += le.e) re.k.cameraSet(Qe, ee), this.topicOn && (this.tally.cameraSets++, this.outlier(Ye(Qe, ee)))
        }
      }
      droppedCopy() {
        this.counted(re.e.droppedCopies, 1)
      }
      counted(ee, Qe) {
        if (0 === Qe) return;
        if (re.k.change(ee, Qe), !this.topicOn) return;
        const je = this.tally;
        ee === re.e.droppedCopies ? je.dropped += Qe : ee === re.e.stepsLost ? je.lost += Qe : je.cameraSetsLost += Qe
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let fe = null;

    function Ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return fe ??= new we, fe.start(ee, Qe), fe.record
    }

    function Pe() {
      var ee;
      null === (ee = fe) || void 0 === ee || ee.endTake()
    }

    function me() {
      var ee;
      null === (ee = fe) || void 0 === ee || ee.droppedCopy()
    }
    async function pe(ee) {
      var Qe;
      null === (Qe = fe) || void 0 === Qe || Qe.takeRecords();
      const {
        clientHintsRead: le,
        debugDeviceLines: Me
      } = await je.e(38).then((() => je(36845)));
      await le, re.k.save({
        ...ee,
        device: Me()
      })
    }
  },
  6839: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => he,
      B: () => Re,
      Bb: () => We,
      C: () => ne,
      D: () => le,
      Db: () => Ie,
      E: () => ae,
      F: () => ve,
      Fb: () => Ce,
      Ib: () => Pe,
      J: () => De,
      Kb: () => ze,
      Mb: () => Be,
      N: () => ie,
      Nb: () => ye,
      O: () => Ae,
      Q: () => Ke,
      Rb: () => Oe,
      S: () => oe,
      Tb: () => He,
      U: () => Ye,
      Ub: () => be,
      Vb: () => de,
      Wb: () => ge,
      Y: () => Se,
      Z: () => re,
      Zb: () => te,
      _b: () => xe,
      ac: () => Me,
      bb: () => Ne,
      c: () => pe,
      cc: () => Ze,
      e: () => me,
      eb: () => fe,
      i: () => ue,
      ib: () => Le,
      j: () => ce,
      jb: () => Ue,
      m: () => Ve,
      mb: () => qe,
      ob: () => Te,
      q: () => we,
      qb: () => Je,
      rb: () => Xe,
      t: () => Fe,
      ub: () => ke,
      w: () => Ee,
      yb: () => se,
      z: () => Ge
    });
    const le = 32,
      Me = 33.333333333333336,
      ae = {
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
      Re = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      ne = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Ye = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      re = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      oe = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Ke = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ie = 14,
      Ae = {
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
      we = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      fe = 8,
      Ne = 1,
      Pe = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      me = 6,
      pe = 1,
      ce = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      ve = {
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
      Se = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      he = {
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
      Ge = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Fe = 4,
      ge = 4,
      te = 65535,
      Be = {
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
      ze = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Le = 88,
      Te = 0,
      Ue = 24,
      qe = 48,
      Je = 80,
      We = {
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
      Ce = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      ye = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ie = {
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
      He = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      se = 65535,
      be = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      de = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ke = 2,
      Oe = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Xe = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      xe = {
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
      Ee = {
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
      Ve = {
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
      ue = 8,
      Ze = {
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
      De = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);