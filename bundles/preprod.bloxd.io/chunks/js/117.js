export const id = 117;
export const ids = [117];
export const modules = {
  39620: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      d: () => nU,
      e: () => dU,
      g: () => NU,
      k: () => CU
    });
    var tU = FU(726),
      aU = FU(2170),
      gU = FU(6434);
    class pU {
      constructor(UU, uU) {
        this.width = UU, this.capacity = uU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * uU)
      }
      push(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = this.data,
          tU = this.next * this.width;
        for (let aU = 0; aU < this.width; aU++) FU[tU + aU] = UU[uU + aU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FU = [],
          tU = (this.next - this.size + this.capacity) % this.capacity;
        for (let aU = 0; aU < this.size; aU++) {
          const gU = (tU + aU) % this.capacity * this.width;
          this.data[gU + UU] >= uU && FU.push(Array.from(this.data.subarray(gU, gU + this.width)))
        }
        return FU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const nU = 16,
      NU = {
        idle: 0,
        oo: 1,
        Iw: 2,
        Xw: 3,
        fe: 4
      },
      dU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      AU = {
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
      oU = 12e3,
      WU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      KU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      xU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      LU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eU = ["nowMs", "change", "count"];

    function bU(UU) {
      return "js" === UU ? AU.jsClient : AU.wasmClient
    }
    class qU {
      constructor() {
        this.steps = new pU(nU, oU), this.events = new pU(KU.length, oU), this.frames = new pU(xU.length, oU), this.cameraSets = new pU(gU.h, 256), this.changes = new pU(eU.length, 256)
      }
    }
    const CU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(KU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, uU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : uU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(AU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
      }
      step(UU, uU) {
        var FU;
        UU[uU + 6] !== NU.fe && (null === (FU = this.rings) || void 0 === FU || FU.steps.push(UU, uU))
      }
      cameraSet(UU, uU) {
        var FU;
        null === (FU = this.rings) || void 0 === FU || FU.cameraSets.push(UU, uU)
      }
      mouseMove(UU, uU) {
        const FU = this.rings;
        if (null === FU) return;
        const tU = this.sample;
        tU[0] = UU.timeStamp, tU[1] = performance.now(), tU[2] = UU.movementX, tU[3] = UU.movementY, tU[4] = uU ? 1 : 0, FU.events.push(tU)
      }
      frame(UU, uU, FU, tU) {
        const aU = this.rings;
        if (null === aU || tU === dU.none) return;
        const gU = this.sample;
        gU[0] = performance.now(), gU[1] = UU, gU[2] = uU, gU[3] = FU, gU[4] = tU, aU.frames.push(gU)
      }
      change(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, uU)
      }
      changeAt(UU, uU, FU) {
        const tU = this.rings;
        if (null === tU) return;
        const aU = this.sample;
        aU[0] = UU, aU[1] = uU, aU[2] = FU, tU.changes.push(aU)
      }
      dumpText() {
        var UU, uU;
        const FU = this.rings;
        return [`look records (${this.startedClient}): ${WU.join(",")}`, ...null !== (UU = null === FU || void 0 === FU ? void 0 : FU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${KU.join(",")}`, ...null !== (uU = null === FU || void 0 === FU ? void 0 : FU.events.lines()) && void 0 !== uU ? uU : []].join("\n")
      }
      toJson(UU, uU) {
        var FU;
        const aU = UU - 6e4,
          gU = this.rings,
          pU = function(UU, uU) {
            var FU;
            let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const gU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.rows(tU, aU)) && void 0 !== FU ? FU : [];
            return {
              columns: uU,
              fromMs: 0 === gU.length ? null : gU[0][tU],
              rows: gU
            }
          };
        return {
          version: tU.c,
          client: null !== (FU = this.startedClient) && void 0 !== FU ? FU : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: UU,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ib: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...uU,
          outcomes: NU,
          frameKinds: dU,
          changes: AU,
          lookSteps: pU(null === gU || void 0 === gU ? void 0 : gU.steps, WU),
          mouseMoves: pU(null === gU || void 0 === gU ? void 0 : gU.events, KU, 1),
          frames: pU(null === gU || void 0 === gU ? void 0 : gU.frames, xU),
          cameraSets: pU(null === gU || void 0 === gU ? void 0 : gU.cameraSets, LU),
          pageChanges: pU(null === gU || void 0 === gU ? void 0 : gU.changes, eU)
        }
      }
      save(UU) {
        const uU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, aU.e)(new Blob([uU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39618: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      LOOK_DEBUG_HEADER: () => AU,
      endLookDebugTake: () => bU,
      noteLookDroppedCopy: () => qU,
      saveLookCapture: () => CU,
      startLookDebug: () => eU
    });
    var tU = FU(6434),
      aU = FU(4437),
      gU = FU(2358);
    const pU = new Map(Object.entries(tU.p).map((UU => {
      let [uU, FU] = UU;
      return [FU, uU]
    })));

    function nU(UU) {
      return (0, gU.E)(UU).toFixed(1)
    }

    function NU(UU, uU) {
      return `camera set by ${pU.get(UU[uU+1])}: heading ${`${nU(UU[uU+2])} -> ${nU(UU[uU+4])}`} deg, pitch ${`${nU(UU[uU+3])} -> ${nU(UU[uU+5])}`} deg, at ${UU[uU].toFixed(1)} ms`
    }
    var dU = FU(39620);
    const AU = 2;

    function oU(UU) {
      return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
    }

    function WU(UU) {
      return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
    }
    class KU {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Iw = 0, this.pastLimit = 0, this.lockSkips = 0, this.fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Iw > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Iw > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class xU {
      constructor() {
        var UU = this;
        this.topicOn = (0, aU.q)("look"), this.remote = (0, aU.s)(), this.tally = new KU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(uU) {
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (dU.k.step(uU, FU), !UU.topicOn) return;
          const tU = uU[FU],
            aU = uU[FU + 1],
            gU = uU[FU + 2],
            pU = uU[FU + 3],
            nU = uU[FU + 4],
            NU = uU[FU + 5],
            AU = uU[FU + 6],
            KU = uU[FU + 7],
            xU = uU[FU + 8],
            LU = uU[FU + 9],
            eU = UU.tally;
          switch (eU.frames++, eU.menuFrames += uU[FU + 10], eU.frozenFrames += uU[FU + 11], eU.locklessFrames += uU[FU + 12], eU.unpointedDrops += uU[FU + 13], eU.menuDrops += uU[FU + 14], eU.frozenDrops += uU[FU + 15], AU) {
            case dU.g.idle:
              return void eU.idle++;
            case dU.g.fe:
              return void eU.fe++;
            case dU.g.Xw:
              return eU.lockSkips++, void(0 === gU && 0 === pU || UU.outlier(`lock skip dropped raw (${oU(gU)}, ${oU(pU)}) at ${WU(tU)} ms`))
          }
          eU.looked++, Number.isFinite(aU) && (eU.dtMin = Math.min(eU.dtMin, aU), eU.dtMax = Math.max(eU.dtMax, aU), eU.dtSum += aU, aU > 0 && (eU.peakRate = Math.max(eU.peakRate, Math.hypot(nU, NU) / aU))), eU.raw[0] += gU, eU.raw[1] += pU, 0 === gU && 0 === pU || eU.rawFrames++, eU.turned[0] += nU, eU.turned[1] += NU;
          const bU = Math.abs(gU) > LU || Math.abs(pU) > LU,
            qU = `raw (${oU(gU)}, ${oU(pU)}) over ${WU(aU)} ms, limit ${oU(LU)}, filter v (${KU.toFixed(3)}, ${xU.toFixed(3)}) px/ms, at ${WU(tU)} ms`;
          AU === dU.g.Iw ? (eU.Iw++, UU.outlier(`spike put right: ${qU} -> turned (${oU(nU)}, ${oU(NU)})`)) : bU ? (eU.pastLimit++, UU.outlier(`kept past limit: ${qU}`)) : aU > 50 && (eU.longFrames++, UU.remote || UU.outlier(`long frame: ${qU}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = UU => {
          this.pointerType = UU.pointerType, this.pointerMoved = "pointermove" === UU.type
        }, this.onMouseMove = UU => {
          var uU;
          const FU = null !== document.pointerLockElement;
          if (dU.k.mouseMove(UU, FU), !this.topicOn) return;
          const tU = this.tally,
            {
              movementX: aU,
              movementY: gU
            } = UU;
          tU.events++, tU.pointers.set(this.pointerType, (null !== (uU = tU.pointers.get(this.pointerType)) && void 0 !== uU ? uU : 0) + 1);
          const pU = Math.max(Math.abs(aU), Math.abs(gU));
          tU.eventMax = Math.max(tU.eventMax, pU), pU > 0 && ("touch" !== this.pointerType || this.pointerMoved) && tU.pointerMoves++, pU >= 200 && (tU.bigEvents++, this.eventOutlier(`big mousemove (${aU}, ${gU}) at ${WU(UU.timeStamp)} ms, lock ${FU?"ld":"free"}`))
        }, this.onLockChange = () => {
          const UU = document.pointerLockElement;
          UU ? dU.k.lockGained() : dU.k.change(dU.c.lockLost), this.topicOn && (0, aU.l)("look", `pointer lock ${UU?`gained (${UU.tagName.toLowerCase()})`:"lost"} at ${WU(performance.now())} ms`)
        }, this.onLockError = () => {
          dU.k.change(dU.c.lockError), this.topicOn && (0, aU.l)("look", `pointer lock request failed at ${WU(performance.now())} ms`)
        }, this.onVisibility = () => {
          dU.k.change("hidden" === document.visibilityState ? dU.c.hidden : dU.c.visible), this.topicOn && (0, aU.l)("look", `page ${document.visibilityState} at ${WU(performance.now())} ms`)
        }, this.onFocus = () => {
          dU.k.change(dU.c.focus)
        }, this.onBlur = () => {
          dU.k.change(dU.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const UU = this.tally;
          if (this.tally = new KU, !UU.moved()) return;
          if (this.remote && !UU.hasEvent()) {
            const uU = performance.now();
            if (!UU.unlooked() || uU - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = uU
          }
          const uU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
            FU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===dU.k.client?`, ${UU.fe} carried`:""})`, `dt avg ${WU(uU)} min ${WU(UU.dtMin)} max ${WU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${oU(UU.eventMax)} px, ${UU.bigEvents} big)`, `raw (${oU(UU.raw[0])}, ${oU(UU.raw[1])}) turned (${oU(UU.turned[0])}, ${oU(UU.turned[1])})`, `peak ${UU.peakRate.toFixed(2)} px/ms`, `put right ${UU.Iw}, past limit ${UU.pastLimit}, lock skips ${UU.lockSkips}`, "lock " + (document.pointerLockElement ? "ld" : "free")];
          UU.dropped > 0 && FU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && FU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && FU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && FU.push(`${UU.lost} records lost`), UU.suppressed > 0 && FU.push(`${UU.suppressed} outlier lines not shown`), (0, aU.l)("look", `1s: ${FU.join("; ")}`);
          const tU = [];
          UU.events > 0 && tU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[uU,FU]=UU;return`${uU} ${FU}`})).join(", ")}`), "wasm" === dU.k.client && tU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unpointed ${UU.unpointedDrops}, menu ${UU.menuDrops}, frozen ${UU.frozenDrops}`), tU.length > 0 && (!this.remote || UU.inputWorthLogging()) && (0, aU.l)("look", `1s input: ${tU.join("; ")}`)
        }
      }
      start(UU, uU) {
        if (dU.k.start(UU, null !== document.pointerLockElement), this.takes = uU, this.topicOn) {
          const {
            screen: uU
          } = window;
          (0, aU.l)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${uU.width}x${uU.height}, pointer lock ${document.pointerLockElement?"ld":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, aU.k)("look", (() => dU.k.dumpText()))
        }
      }
      outlier(UU) {
        const uU = this.tally;
        uU.outliers >= 20 ? uU.suppressed++ : (uU.outliers++, (0, aU.l)("look", UU))
      }
      eventOutlier(UU) {
        const uU = this.tally;
        uU.eventLines >= 10 ? uU.suppressed++ : (uU.eventLines++, (0, aU.l)("look", UU))
      }
      takeRecords() {
        if (null === this.takes) return;
        const UU = this.takes.look();
        if (UU.length >= AU) {
          this.counted(dU.c.stepsLost, UU[0]), this.counted(dU.c.droppedCopies, UU[1]);
          for (let uU = AU; uU + dU.d <= UU.length; uU += dU.d) this.record(UU, uU)
        }
        const uU = this.takes.cameraSets();
        if (uU.length >= tU.e) {
          this.counted(dU.c.cameraSetsLost, uU[0]);
          for (let UU = tU.e; UU + tU.h <= uU.length; UU += tU.h) dU.k.cameraSet(uU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(NU(uU, UU)))
        }
      }
      droppedCopy() {
        this.counted(dU.c.droppedCopies, 1)
      }
      counted(UU, uU) {
        if (0 === uU) return;
        if (dU.k.change(UU, uU), !this.topicOn) return;
        const FU = this.tally;
        UU === dU.c.droppedCopies ? FU.dropped += uU : UU === dU.c.stepsLost ? FU.lost += uU : FU.cameraSetsLost += uU
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let LU = null;

    function eU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return LU ??= new xU, LU.start(UU, uU), LU.record
    }

    function bU() {
      var UU;
      null === (UU = LU) || void 0 === UU || UU.endTake()
    }

    function qU() {
      var UU;
      null === (UU = LU) || void 0 === UU || UU.droppedCopy()
    }
    async function CU(UU) {
      var uU;
      null === (uU = LU) || void 0 === uU || uU.takeRecords();
      const {
        clientHintsRead: tU,
        debugDeviceLines: aU
      } = await FU.e(38).then((() => FU(36495)));
      await tU, dU.k.save({
        ...UU,
        device: aU()
      })
    }
  },
  6434: (UU, uU, FU) => {
    FU.d(uU, {
      $: () => NU,
      A: () => PU,
      C: () => GU,
      Cb: () => lU,
      D: () => pU,
      Db: () => XU,
      E: () => nU,
      Gb: () => rU,
      I: () => tU,
      K: () => gU,
      Kb: () => BU,
      L: () => iU,
      Ob: () => IU,
      P: () => DU,
      Pb: () => bU,
      R: () => WU,
      S: () => KU,
      Tb: () => zU,
      Ub: () => cU,
      V: () => oU,
      Vb: () => kU,
      Xb: () => OU,
      Yb: () => MU,
      Z: () => AU,
      ac: () => RU,
      cb: () => sU,
      cc: () => fU,
      e: () => CU,
      eb: () => dU,
      fc: () => EU,
      gc: () => yU,
      h: () => qU,
      ib: () => eU,
      ic: () => HU,
      kb: () => LU,
      kc: () => aU,
      l: () => YU,
      nc: () => VU,
      ob: () => JU,
      p: () => vU,
      q: () => wU,
      qb: () => ZU,
      s: () => xU,
      sb: () => jU,
      u: () => hU,
      ub: () => SU,
      vb: () => QU,
      y: () => mU,
      yb: () => TU
    });
    const tU = 32,
      aU = 33.333333333333336,
      gU = {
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
      pU = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      nU = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      NU = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      dU = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      AU = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      oU = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      WU = 14,
      KU = {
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
      xU = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      LU = 8,
      eU = 1,
      bU = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      qU = 6,
      CU = 1,
      vU = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      iU = {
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
      sU = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      GU = {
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
      PU = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      hU = 4,
      EU = 4,
      yU = 65535,
      cU = {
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
      zU = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      JU = 88,
      SU = 0,
      ZU = 24,
      jU = 48,
      QU = 80,
      rU = {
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
      IU = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kU = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      BU = {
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
      MU = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      XU = 65535,
      RU = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      fU = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      lU = 2,
      OU = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      TU = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      HU = {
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
      mU = {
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
      wU = {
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
      YU = 8,
      VU = {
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
      DU = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);