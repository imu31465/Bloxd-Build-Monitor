export const id = 121;
export const ids = [121];
export const modules = {
  40288: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      f: () => KN,
      h: () => FN,
      i: () => HN,
      k: () => XN
    });
    var tN = eN(748),
      ON = eN(2169),
      VN = eN(7217);
    class uN {
      constructor(NN, nN) {
        this.width = NN, this.capacity = nN, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(NN * nN)
      }
      push(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = this.data,
          tN = this.next * this.width;
        for (let ON = 0; ON < this.width; ON++) eN[tN + ON] = NN[nN + ON];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eN = [],
          tN = (this.next - this.size + this.capacity) % this.capacity;
        for (let ON = 0; ON < this.size; ON++) {
          const VN = (tN + ON) % this.capacity * this.width;
          this.data[VN + NN] >= nN && eN.push(Array.from(this.data.subarray(VN, VN + this.width)))
        }
        return eN
      }
      lines() {
        return this.rows().map((NN => NN.join(",")))
      }
    }
    const KN = 16,
      HN = {
        idle: 0,
        jr: 1,
        qm: 2,
        eW: 3,
        yT: 4
      },
      FN = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      fN = {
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
      rN = 12e3,
      dN = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LN = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      BN = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jN = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      TN = ["nowMs", "change", "count"];

    function hN(NN) {
      return "js" === NN ? fN.jsClient : fN.wasmClient
    }
    class RN {
      constructor() {
        this.steps = new uN(KN, rN), this.events = new uN(LN.length, rN), this.frames = new uN(BN.length, rN), this.cameraSets = new uN(VN.e, 256), this.changes = new uN(TN.length, 256)
      }
    }
    const XN = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LN.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(NN, nN) {
        this.startedClient = NN, this.startedAtMs = performance.now(), null !== this.rings ? this.change(hN(NN)) : nN && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(fN.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new RN, null !== this.startedClient && this.changeAt(this.startedAtMs, hN(this.startedClient), 1))
      }
      step(NN, nN) {
        var eN;
        NN[nN + 6] !== HN.yT && (null === (eN = this.rings) || void 0 === eN || eN.steps.push(NN, nN))
      }
      cameraSet(NN, nN) {
        var eN;
        null === (eN = this.rings) || void 0 === eN || eN.cameraSets.push(NN, nN)
      }
      mouseMove(NN, nN) {
        const eN = this.rings;
        if (null === eN) return;
        const tN = this.sample;
        tN[0] = NN.timeStamp, tN[1] = performance.now(), tN[2] = NN.movementX, tN[3] = NN.movementY, tN[4] = nN ? 1 : 0, eN.events.push(tN)
      }
      frame(NN, nN, eN, tN) {
        const ON = this.rings;
        if (null === ON || tN === FN.none) return;
        const VN = this.sample;
        VN[0] = performance.now(), VN[1] = NN, VN[2] = nN, VN[3] = eN, VN[4] = tN, ON.frames.push(VN)
      }
      change(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), NN, nN)
      }
      changeAt(NN, nN, eN) {
        const tN = this.rings;
        if (null === tN) return;
        const ON = this.sample;
        ON[0] = NN, ON[1] = nN, ON[2] = eN, tN.changes.push(ON)
      }
      dumpText() {
        var NN, nN;
        const eN = this.rings;
        return [`look records (${this.startedClient}): ${dN.join(",")}`, ...null !== (NN = null === eN || void 0 === eN ? void 0 : eN.steps.lines()) && void 0 !== NN ? NN : [], `mousemove events: ${LN.join(",")}`, ...null !== (nN = null === eN || void 0 === eN ? void 0 : eN.events.lines()) && void 0 !== nN ? nN : []].join("\n")
      }
      toJson(NN, nN) {
        var eN;
        const ON = NN - 6e4,
          VN = this.rings,
          uN = function(NN, nN) {
            var eN;
            let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const VN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.rows(tN, ON)) && void 0 !== eN ? eN : [];
            return {
              columns: nN,
              fromMs: 0 === VN.length ? null : VN[0][tN],
              rows: VN
            }
          };
        return {
          version: tN.b,
          client: null !== (eN = this.startedClient) && void 0 !== eN ? eN : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: NN,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Bh: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...nN,
          outcomes: HN,
          frameKinds: FN,
          changes: fN,
          lookSteps: uN(null === VN || void 0 === VN ? void 0 : VN.steps, dN),
          mouseMoves: uN(null === VN || void 0 === VN ? void 0 : VN.events, LN, 1),
          frames: uN(null === VN || void 0 === VN ? void 0 : VN.frames, BN),
          cameraSets: uN(null === VN || void 0 === VN ? void 0 : VN.cameraSets, jN),
          pageChanges: uN(null === VN || void 0 === VN ? void 0 : VN.changes, TN)
        }
      }
      save(NN) {
        const nN = JSON.stringify(this.toJson(performance.now(), NN));
        (0, ON.d)(new Blob([nN], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40282: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      LOOK_DEBUG_HEADER: () => fN,
      endLookDebugTake: () => hN,
      noteLookDroppedCopy: () => RN,
      saveLookCapture: () => XN,
      startLookDebug: () => TN
    });
    var tN = eN(7217),
      ON = eN(2892),
      VN = eN(2378);
    const uN = new Map(Object.entries(tN.i).map((NN => {
      let [nN, eN] = NN;
      return [eN, nN]
    })));

    function KN(NN) {
      return (0, VN.B)(NN).toFixed(1)
    }

    function HN(NN, nN) {
      return `camera set by ${uN.get(NN[nN+1])}: heading ${`${KN(NN[nN+2])} -> ${KN(NN[nN+4])}`} deg, pitch ${`${KN(NN[nN+3])} -> ${KN(NN[nN+5])}`} deg, at ${NN[nN].toFixed(1)} ms`
    }
    var FN = eN(40288);
    const fN = 2;

    function rN(NN) {
      return Number.isFinite(NN) ? String(Math.round(10 * NN) / 10) : String(NN)
    }

    function dN(NN) {
      return Number.isFinite(NN) ? NN.toFixed(1) : String(NN)
    }
    class LN {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.qm = 0, this.pastLimit = 0, this.lockSkips = 0, this.yT = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.qm > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.qm > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class BN {
      constructor() {
        var NN = this;
        this.topicOn = (0, ON.n)("look"), this.remote = (0, ON.p)(), this.tally = new LN, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (FN.k.step(nN, eN), !NN.topicOn) return;
          const tN = nN[eN],
            ON = nN[eN + 1],
            VN = nN[eN + 2],
            uN = nN[eN + 3],
            KN = nN[eN + 4],
            HN = nN[eN + 5],
            fN = nN[eN + 6],
            LN = nN[eN + 7],
            BN = nN[eN + 8],
            jN = nN[eN + 9],
            TN = NN.tally;
          switch (TN.frames++, TN.menuFrames += nN[eN + 10], TN.frozenFrames += nN[eN + 11], TN.locklessFrames += nN[eN + 12], TN.unpointedDrops += nN[eN + 13], TN.menuDrops += nN[eN + 14], TN.frozenDrops += nN[eN + 15], fN) {
            case FN.i.idle:
              return void TN.idle++;
            case FN.i.yT:
              return void TN.yT++;
            case FN.i.eW:
              return TN.lockSkips++, void(0 === VN && 0 === uN || NN.outlier(`lock skip dropped raw (${rN(VN)}, ${rN(uN)}) at ${dN(tN)} ms`))
          }
          TN.looked++, Number.isFinite(ON) && (TN.dtMin = Math.min(TN.dtMin, ON), TN.dtMax = Math.max(TN.dtMax, ON), TN.dtSum += ON, ON > 0 && (TN.peakRate = Math.max(TN.peakRate, Math.hypot(KN, HN) / ON))), TN.raw[0] += VN, TN.raw[1] += uN, 0 === VN && 0 === uN || TN.rawFrames++, TN.turned[0] += KN, TN.turned[1] += HN;
          const hN = Math.abs(VN) > jN || Math.abs(uN) > jN,
            RN = `raw (${rN(VN)}, ${rN(uN)}) over ${dN(ON)} ms, limit ${rN(jN)}, filter v (${LN.toFixed(3)}, ${BN.toFixed(3)}) px/ms, at ${dN(tN)} ms`;
          fN === FN.i.qm ? (TN.qm++, NN.outlier(`spike put right: ${RN} -> turned (${rN(KN)}, ${rN(HN)})`)) : hN ? (TN.pastLimit++, NN.outlier(`kept past limit: ${RN}`)) : ON > 50 && (TN.longFrames++, NN.remote || NN.outlier(`long frame: ${RN}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = NN => {
          this.pointerType = NN.pointerType, this.pointerMoved = "pointermove" === NN.type
        }, this.onMouseMove = NN => {
          var nN;
          const eN = null !== document.pointerLockElement;
          if (FN.k.mouseMove(NN, eN), !this.topicOn) return;
          const tN = this.tally,
            {
              movementX: ON,
              movementY: VN
            } = NN;
          tN.events++, tN.pointers.set(this.pointerType, (null !== (nN = tN.pointers.get(this.pointerType)) && void 0 !== nN ? nN : 0) + 1);
          const uN = Math.max(Math.abs(ON), Math.abs(VN));
          tN.eventMax = Math.max(tN.eventMax, uN), uN > 0 && ("touch" !== this.pointerType || this.pointerMoved) && tN.pointerMoves++, uN >= 200 && (tN.bigEvents++, this.eventOutlier(`big mousemove (${ON}, ${VN}) at ${dN(NN.timeStamp)} ms, lock ${eN?"held":"free"}`))
        }, this.onLockChange = () => {
          const NN = document.pointerLockElement;
          NN ? FN.k.lockGained() : FN.k.change(FN.d.lockLost), this.topicOn && (0, ON.l)("look", `pointer lock ${NN?`gained (${NN.tagName.toLowerCase()})`:"lost"} at ${dN(performance.now())} ms`)
        }, this.onLockError = () => {
          FN.k.change(FN.d.lockError), this.topicOn && (0, ON.l)("look", `pointer lock request failed at ${dN(performance.now())} ms`)
        }, this.onVisibility = () => {
          FN.k.change("hidden" === document.visibilityState ? FN.d.hidden : FN.d.visible), this.topicOn && (0, ON.l)("look", `page ${document.visibilityState} at ${dN(performance.now())} ms`)
        }, this.onFocus = () => {
          FN.k.change(FN.d.focus)
        }, this.onBlur = () => {
          FN.k.change(FN.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const NN = this.tally;
          if (this.tally = new LN, !NN.moved()) return;
          if (this.remote && !NN.hasEvent()) {
            const nN = performance.now();
            if (!NN.unlooked() || nN - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = nN
          }
          const nN = NN.looked > 0 ? NN.dtSum / NN.looked : NaN,
            eN = [`${NN.frames} frames (${NN.looked} looked, ${NN.idle} idle${"wasm"===FN.k.client?`, ${NN.yT} carried`:""})`, `dt avg ${dN(nN)} min ${dN(NN.dtMin)} max ${dN(NN.dtMax)}, ${NN.longFrames} long`, `${NN.events} mousemoves (max ${rN(NN.eventMax)} px, ${NN.bigEvents} big)`, `raw (${rN(NN.raw[0])}, ${rN(NN.raw[1])}) turned (${rN(NN.turned[0])}, ${rN(NN.turned[1])})`, `peak ${NN.peakRate.toFixed(2)} px/ms`, `put right ${NN.qm}, past limit ${NN.pastLimit}, lock skips ${NN.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          NN.dropped > 0 && eN.push(`${NN.dropped} doubled spike copies dropped`), NN.cameraSets > 0 && eN.push(`${NN.cameraSets} camera sets`), NN.cameraSetsLost > 0 && eN.push(`${NN.cameraSetsLost} camera set records lost`), NN.lost > 0 && eN.push(`${NN.lost} records lost`), NN.suppressed > 0 && eN.push(`${NN.suppressed} outlier lines not shown`), (0, ON.l)("look", `1s: ${eN.join("; ")}`);
          const tN = [];
          NN.events > 0 && tN.push(`moves by pointer: ${Array.from(NN.pointers,(NN=>{let[nN,eN]=NN;return`${nN} ${eN}`})).join(", ")}`), "wasm" === FN.k.client && tN.push(`menu ${NN.menuFrames}, frozen ${NN.frozenFrames}, lockless ${NN.locklessFrames} frames`, `moves dropped: unpointed ${NN.unpointedDrops}, menu ${NN.menuDrops}, frozen ${NN.frozenDrops}`), tN.length > 0 && (!this.remote || NN.inputWorthLogging()) && (0, ON.l)("look", `1s input: ${tN.join("; ")}`)
        }
      }
      start(NN, nN) {
        if (FN.k.start(NN, null !== document.pointerLockElement), this.takes = nN, this.topicOn) {
          const {
            screen: nN
          } = window;
          (0, ON.l)("look", `start: ${NN} client, dpr ${window.devicePixelRatio}, screen ${nN.width}x${nN.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const NN of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(NN, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, ON.k)("look", (() => FN.k.dumpText()))
        }
      }
      outlier(NN) {
        const nN = this.tally;
        nN.outliers >= 20 ? nN.suppressed++ : (nN.outliers++, (0, ON.l)("look", NN))
      }
      eventOutlier(NN) {
        const nN = this.tally;
        nN.eventLines >= 10 ? nN.suppressed++ : (nN.eventLines++, (0, ON.l)("look", NN))
      }
      takeRecords() {
        if (null === this.takes) return;
        const NN = this.takes.look();
        if (NN.length >= fN) {
          this.counted(FN.d.stepsLost, NN[0]), this.counted(FN.d.droppedCopies, NN[1]);
          for (let nN = fN; nN + FN.f <= NN.length; nN += FN.f) this.record(NN, nN)
        }
        const nN = this.takes.cameraSets();
        if (nN.length >= tN.d) {
          this.counted(FN.d.cameraSetsLost, nN[0]);
          for (let NN = tN.d; NN + tN.e <= nN.length; NN += tN.e) FN.k.cameraSet(nN, NN), this.topicOn && (this.tally.cameraSets++, this.outlier(HN(nN, NN)))
        }
      }
      droppedCopy() {
        this.counted(FN.d.droppedCopies, 1)
      }
      counted(NN, nN) {
        if (0 === nN) return;
        if (FN.k.change(NN, nN), !this.topicOn) return;
        const eN = this.tally;
        NN === FN.d.droppedCopies ? eN.dropped += nN : NN === FN.d.stepsLost ? eN.lost += nN : eN.cameraSetsLost += nN
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jN = null;

    function TN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jN ??= new BN, jN.start(NN, nN), jN.record
    }

    function hN() {
      var NN;
      null === (NN = jN) || void 0 === NN || NN.endTake()
    }

    function RN() {
      var NN;
      null === (NN = jN) || void 0 === NN || NN.droppedCopy()
    }
    async function XN(NN) {
      var nN;
      null === (nN = jN) || void 0 === nN || nN.takeRecords();
      const {
        clientHintsRead: tN,
        debugDeviceLines: ON
      } = await eN.e(38).then((() => eN(37156)));
      await tN, FN.k.save({
        ...NN,
        device: ON()
      })
    }
  },
  7217: (NN, nN, eN) => {
    eN.d(nN, {
      Ab: () => UN,
      B: () => KN,
      C: () => tN,
      Db: () => pN,
      F: () => VN,
      Gb: () => SN,
      I: () => gN,
      Jb: () => vN,
      K: () => AN,
      M: () => dN,
      Nb: () => hN,
      Ob: () => cN,
      Q: () => LN,
      Qb: () => sN,
      S: () => rN,
      Tb: () => IN,
      V: () => fN,
      Wb: () => aN,
      Z: () => HN,
      _b: () => kN,
      bb: () => JN,
      bc: () => QN,
      cb: () => FN,
      d: () => XN,
      e: () => RN,
      eb: () => TN,
      fc: () => lN,
      g: () => zN,
      i: () => YN,
      ib: () => jN,
      jb: () => oN,
      jc: () => bN,
      k: () => WN,
      m: () => BN,
      mb: () => CN,
      nc: () => GN,
      pc: () => EN,
      q: () => ZN,
      qb: () => MN,
      rb: () => yN,
      rc: () => ON,
      t: () => mN,
      tb: () => DN,
      u: () => wN,
      uc: () => qN,
      v: () => iN,
      vb: () => PN,
      z: () => uN,
      zb: () => xN
    });
    const tN = 32,
      ON = 33.333333333333336,
      VN = {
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
      uN = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      KN = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      HN = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      FN = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      fN = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      rN = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      dN = 14,
      LN = {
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
      BN = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      jN = 8,
      TN = 1,
      hN = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      RN = 6,
      XN = 1,
      YN = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      gN = {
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
      JN = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      iN = {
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
      wN = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ZN = 4,
      bN = 4,
      GN = 65535,
      sN = {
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
      cN = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      oN = 88,
      yN = 0,
      CN = 24,
      MN = 48,
      DN = 80,
      pN = {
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
      vN = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      IN = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      SN = {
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
      kN = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      UN = 65535,
      QN = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      lN = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      xN = 2,
      aN = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      PN = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      EN = {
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
      mN = {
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
      WN = {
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
      zN = 8,
      qN = {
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
      AN = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);