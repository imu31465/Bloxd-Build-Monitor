export const id = 113;
export const ids = [113];
export const modules = {
  39183: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      f: () => SV,
      g: () => jV,
      k: () => gV,
      n: () => sV
    });
    var tV = PV(676),
      pV = PV(2082),
      fV = PV(6234);
    class IV {
      constructor(VV, XV) {
        this.width = VV, this.yc = XV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * XV)
      }
      push(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = this.data,
          tV = this.next * this.width;
        for (let pV = 0; pV < this.width; pV++) PV[tV + pV] = VV[XV + pV];
        this.next = (this.next + 1) % this.yc, this.size = Math.min(this.size + 1, this.yc)
      }
      rows() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const PV = [],
          tV = (this.next - this.size + this.yc) % this.yc;
        for (let pV = 0; pV < this.size; pV++) {
          const fV = (tV + pV) % this.yc * this.width;
          this.data[fV + VV] >= XV && PV.push(Array.from(this.data.subarray(fV, fV + this.width)))
        }
        return PV
      }
      lines() {
        return this.rows().map((VV => VV.join(",")))
      }
    }
    const SV = 16,
      gV = {
        idle: 0,
        Pc: 1,
        dJ: 2,
        aJ: 3,
        Yw: 4
      },
      jV = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ZV = {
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
      cV = 12e3,
      bV = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      kV = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      LV = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      TV = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      wV = ["nowMs", "change", "count"];

    function nV(VV) {
      return "js" === VV ? ZV.jsClient : ZV.wasmClient
    }
    class eV {
      constructor() {
        this.steps = new IV(SV, cV), this.events = new IV(kV.length, cV), this.frames = new IV(LV.length, cV), this.cameraSets = new IV(fV.i, 256), this.changes = new IV(wV.length, 256)
      }
    }
    const sV = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(kV.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(VV, XV) {
        this.startedClient = VV, this.startedAtMs = performance.now(), null !== this.rings ? this.change(nV(VV)) : XV && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ZV.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eV, null !== this.startedClient && this.changeAt(this.startedAtMs, nV(this.startedClient), 1))
      }
      step(VV, XV) {
        var PV;
        VV[XV + 6] !== gV.Yw && (null === (PV = this.rings) || void 0 === PV || PV.steps.push(VV, XV))
      }
      cameraSet(VV, XV) {
        var PV;
        null === (PV = this.rings) || void 0 === PV || PV.cameraSets.push(VV, XV)
      }
      mouseMove(VV, XV) {
        const PV = this.rings;
        if (null === PV) return;
        const tV = this.sample;
        tV[0] = VV.timeStamp, tV[1] = performance.now(), tV[2] = VV.movementX, tV[3] = VV.movementY, tV[4] = XV ? 1 : 0, PV.events.push(tV)
      }
      frame(VV, XV, PV, tV) {
        const pV = this.rings;
        if (null === pV || tV === jV.none) return;
        const fV = this.sample;
        fV[0] = performance.now(), fV[1] = VV, fV[2] = XV, fV[3] = PV, fV[4] = tV, pV.frames.push(fV)
      }
      change(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), VV, XV)
      }
      changeAt(VV, XV, PV) {
        const tV = this.rings;
        if (null === tV) return;
        const pV = this.sample;
        pV[0] = VV, pV[1] = XV, pV[2] = PV, tV.changes.push(pV)
      }
      dumpText() {
        var VV, XV;
        const PV = this.rings;
        return [`look records (${this.startedClient}): ${bV.join(",")}`, ...null !== (VV = null === PV || void 0 === PV ? void 0 : PV.steps.lines()) && void 0 !== VV ? VV : [], `mousemove events: ${kV.join(",")}`, ...null !== (XV = null === PV || void 0 === PV ? void 0 : PV.events.lines()) && void 0 !== XV ? XV : []].join("\n")
      }
      toJson(VV, XV) {
        var PV;
        const pV = VV - 6e4,
          fV = this.rings,
          IV = function(VV, XV) {
            var PV;
            let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const fV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.rows(tV, pV)) && void 0 !== PV ? PV : [];
            return {
              columns: XV,
              fromMs: 0 === fV.length ? null : fV[0][tV],
              rows: fV
            }
          };
        return {
          version: tV.c,
          client: null !== (PV = this.startedClient) && void 0 !== PV ? PV : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: VV,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          jn: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...XV,
          outcomes: gV,
          frameKinds: jV,
          changes: ZV,
          lookSteps: IV(null === fV || void 0 === fV ? void 0 : fV.steps, bV),
          mouseMoves: IV(null === fV || void 0 === fV ? void 0 : fV.events, kV, 1),
          frames: IV(null === fV || void 0 === fV ? void 0 : fV.frames, LV),
          cameraSets: IV(null === fV || void 0 === fV ? void 0 : fV.cameraSets, TV),
          pageChanges: IV(null === fV || void 0 === fV ? void 0 : fV.changes, wV)
        }
      }
      save(VV) {
        const XV = JSON.stringify(this.toJson(performance.now(), VV));
        (0, pV.d)(new Blob([XV], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39179: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      LOOK_DEBUG_HEADER: () => ZV,
      endLookDebugTake: () => nV,
      noteLookDroppedCopy: () => eV,
      saveLookCapture: () => sV,
      startLookDebug: () => wV
    });
    var tV = PV(6234),
      pV = PV(4265),
      fV = PV(2263);
    const IV = new Map(Object.entries(tV.q).map((VV => {
      let [XV, PV] = VV;
      return [PV, XV]
    })));

    function SV(VV) {
      return (0, fV.G)(VV).toFixed(1)
    }

    function gV(VV, XV) {
      return `camera set by ${IV.get(VV[XV+1])}: heading ${`${SV(VV[XV+2])} -> ${SV(VV[XV+4])}`} deg, pitch ${`${SV(VV[XV+3])} -> ${SV(VV[XV+5])}`} deg, at ${VV[XV].toFixed(1)} ms`
    }
    var jV = PV(39183);
    const ZV = 2;

    function cV(VV) {
      return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
    }

    function bV(VV) {
      return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
    }
    class kV {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.dJ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Yw = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.dJ > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.dJ > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class LV {
      constructor() {
        var VV = this;
        this.topicOn = (0, pV.o)("look"), this.remote = (0, pV.s)(), this.tally = new kV, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (jV.n.step(XV, PV), !VV.topicOn) return;
          const tV = XV[PV],
            pV = XV[PV + 1],
            fV = XV[PV + 2],
            IV = XV[PV + 3],
            SV = XV[PV + 4],
            gV = XV[PV + 5],
            ZV = XV[PV + 6],
            kV = XV[PV + 7],
            LV = XV[PV + 8],
            TV = XV[PV + 9],
            wV = VV.tally;
          switch (wV.frames++, wV.menuFrames += XV[PV + 10], wV.frozenFrames += XV[PV + 11], wV.locklessFrames += XV[PV + 12], wV.unpointedDrops += XV[PV + 13], wV.menuDrops += XV[PV + 14], wV.frozenDrops += XV[PV + 15], ZV) {
            case jV.k.idle:
              return void wV.idle++;
            case jV.k.Yw:
              return void wV.Yw++;
            case jV.k.aJ:
              return wV.lockSkips++, void(0 === fV && 0 === IV || VV.outlier(`lock skip dropped raw (${cV(fV)}, ${cV(IV)}) at ${bV(tV)} ms`))
          }
          wV.looked++, Number.isFinite(pV) && (wV.dtMin = Math.min(wV.dtMin, pV), wV.dtMax = Math.max(wV.dtMax, pV), wV.dtSum += pV, pV > 0 && (wV.peakRate = Math.max(wV.peakRate, Math.hypot(SV, gV) / pV))), wV.raw[0] += fV, wV.raw[1] += IV, 0 === fV && 0 === IV || wV.rawFrames++, wV.turned[0] += SV, wV.turned[1] += gV;
          const nV = Math.abs(fV) > TV || Math.abs(IV) > TV,
            eV = `raw (${cV(fV)}, ${cV(IV)}) over ${bV(pV)} ms, limit ${cV(TV)}, filter v (${kV.toFixed(3)}, ${LV.toFixed(3)}) px/ms, at ${bV(tV)} ms`;
          ZV === jV.k.dJ ? (wV.dJ++, VV.outlier(`spike put right: ${eV} -> turned (${cV(SV)}, ${cV(gV)})`)) : nV ? (wV.pastLimit++, VV.outlier(`kept past limit: ${eV}`)) : pV > 50 && (wV.longFrames++, VV.remote || VV.outlier(`long frame: ${eV}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = VV => {
          this.pointerType = VV.pointerType, this.pointerMoved = "pointermove" === VV.type
        }, this.onMouseMove = VV => {
          var XV;
          const PV = null !== document.pointerLockElement;
          if (jV.n.mouseMove(VV, PV), !this.topicOn) return;
          const tV = this.tally,
            {
              movementX: pV,
              movementY: fV
            } = VV;
          tV.events++, tV.pointers.set(this.pointerType, (null !== (XV = tV.pointers.get(this.pointerType)) && void 0 !== XV ? XV : 0) + 1);
          const IV = Math.max(Math.abs(pV), Math.abs(fV));
          tV.eventMax = Math.max(tV.eventMax, IV), IV > 0 && ("touch" !== this.pointerType || this.pointerMoved) && tV.pointerMoves++, IV >= 200 && (tV.bigEvents++, this.eventOutlier(`big mousemove (${pV}, ${fV}) at ${bV(VV.timeStamp)} ms, lock ${PV?"Zg":"free"}`))
        }, this.onLockChange = () => {
          const VV = document.pointerLockElement;
          VV ? jV.n.lockGained() : jV.n.change(jV.b.lockLost), this.topicOn && (0, pV.i)("look", `pointer lock ${VV?`gained (${VV.tagName.toLowerCase()})`:"lost"} at ${bV(performance.now())} ms`)
        }, this.onLockError = () => {
          jV.n.change(jV.b.lockError), this.topicOn && (0, pV.i)("look", `pointer lock request failed at ${bV(performance.now())} ms`)
        }, this.onVisibility = () => {
          jV.n.change("hidden" === document.visibilityState ? jV.b.hidden : jV.b.visible), this.topicOn && (0, pV.i)("look", `page ${document.visibilityState} at ${bV(performance.now())} ms`)
        }, this.onFocus = () => {
          jV.n.change(jV.b.focus)
        }, this.onBlur = () => {
          jV.n.change(jV.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const VV = this.tally;
          if (this.tally = new kV, !VV.moved()) return;
          if (this.remote && !VV.hasEvent()) {
            const XV = performance.now();
            if (!VV.unlooked() || XV - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = XV
          }
          const XV = VV.looked > 0 ? VV.dtSum / VV.looked : NaN,
            PV = [`${VV.frames} frames (${VV.looked} looked, ${VV.idle} idle${"wasm"===jV.n.client?`, ${VV.Yw} carried`:""})`, `dt avg ${bV(XV)} min ${bV(VV.dtMin)} max ${bV(VV.dtMax)}, ${VV.longFrames} long`, `${VV.events} mousemoves (max ${cV(VV.eventMax)} px, ${VV.bigEvents} big)`, `raw (${cV(VV.raw[0])}, ${cV(VV.raw[1])}) turned (${cV(VV.turned[0])}, ${cV(VV.turned[1])})`, `peak ${VV.peakRate.toFixed(2)} px/ms`, `put right ${VV.dJ}, past limit ${VV.pastLimit}, lock skips ${VV.lockSkips}`, "lock " + (document.pointerLockElement ? "Zg" : "free")];
          VV.dropped > 0 && PV.push(`${VV.dropped} doubled spike copies dropped`), VV.cameraSets > 0 && PV.push(`${VV.cameraSets} camera sets`), VV.cameraSetsLost > 0 && PV.push(`${VV.cameraSetsLost} camera set records lost`), VV.lost > 0 && PV.push(`${VV.lost} records lost`), VV.suppressed > 0 && PV.push(`${VV.suppressed} outlier lines not shown`), (0, pV.i)("look", `1s: ${PV.join("; ")}`);
          const tV = [];
          VV.events > 0 && tV.push(`moves by pointer: ${Array.from(VV.pointers,(VV=>{let[XV,PV]=VV;return`${XV} ${PV}`})).join(", ")}`), "wasm" === jV.n.client && tV.push(`menu ${VV.menuFrames}, frozen ${VV.frozenFrames}, lockless ${VV.locklessFrames} frames`, `moves dropped: unpointed ${VV.unpointedDrops}, menu ${VV.menuDrops}, frozen ${VV.frozenDrops}`), tV.length > 0 && (!this.remote || VV.inputWorthLogging()) && (0, pV.i)("look", `1s input: ${tV.join("; ")}`)
        }
      }
      start(VV, XV) {
        if (jV.n.start(VV, null !== document.pointerLockElement), this.takes = XV, this.topicOn) {
          const {
            screen: XV
          } = window;
          (0, pV.i)("look", `start: ${VV} client, dpr ${window.devicePixelRatio}, screen ${XV.width}x${XV.height}, pointer lock ${document.pointerLockElement?"Zg":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const VV of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(VV, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, pV.e)("look", (() => jV.n.dumpText()))
        }
      }
      outlier(VV) {
        const XV = this.tally;
        XV.outliers >= 20 ? XV.suppressed++ : (XV.outliers++, (0, pV.i)("look", VV))
      }
      eventOutlier(VV) {
        const XV = this.tally;
        XV.eventLines >= 10 ? XV.suppressed++ : (XV.eventLines++, (0, pV.i)("look", VV))
      }
      takeRecords() {
        if (null === this.takes) return;
        const VV = this.takes.look();
        if (VV.length >= ZV) {
          this.counted(jV.b.stepsLost, VV[0]), this.counted(jV.b.droppedCopies, VV[1]);
          for (let XV = ZV; XV + jV.f <= VV.length; XV += jV.f) this.record(VV, XV)
        }
        const XV = this.takes.cameraSets();
        if (XV.length >= tV.e) {
          this.counted(jV.b.cameraSetsLost, XV[0]);
          for (let VV = tV.e; VV + tV.i <= XV.length; VV += tV.i) jV.n.cameraSet(XV, VV), this.topicOn && (this.tally.cameraSets++, this.outlier(gV(XV, VV)))
        }
      }
      droppedCopy() {
        this.counted(jV.b.droppedCopies, 1)
      }
      counted(VV, XV) {
        if (0 === XV) return;
        if (jV.n.change(VV, XV), !this.topicOn) return;
        const PV = this.tally;
        VV === jV.b.droppedCopies ? PV.dropped += XV : VV === jV.b.stepsLost ? PV.lost += XV : PV.cameraSetsLost += XV
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let TV = null;

    function wV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return TV ??= new LV, TV.start(VV, XV), TV.record
    }

    function nV() {
      var VV;
      null === (VV = TV) || void 0 === VV || VV.endTake()
    }

    function eV() {
      var VV;
      null === (VV = TV) || void 0 === VV || VV.droppedCopy()
    }
    async function sV(VV) {
      var XV;
      null === (XV = TV) || void 0 === XV || XV.takeRecords();
      const {
        clientHintsRead: tV,
        debugDeviceLines: pV
      } = await PV.e(37).then((() => PV(36193)));
      await tV, jV.n.save({
        ...VV,
        device: pV()
      })
    }
  },
  6234: (VV, XV, PV) => {
    PV.d(XV, {
      $b: () => NV,
      A: () => AV,
      Ab: () => JV,
      B: () => EV,
      C: () => lV,
      D: () => IV,
      Eb: () => hV,
      Gb: () => vV,
      H: () => SV,
      J: () => tV,
      Jb: () => QV,
      Kb: () => DV,
      L: () => fV,
      O: () => UV,
      Ob: () => nV,
      Rb: () => WV,
      S: () => mV,
      U: () => bV,
      Vb: () => rV,
      W: () => kV,
      Yb: () => BV,
      _: () => cV,
      bb: () => ZV,
      bc: () => oV,
      cb: () => gV,
      e: () => sV,
      ec: () => qV,
      fb: () => CV,
      gc: () => GV,
      i: () => eV,
      ib: () => jV,
      kb: () => wV,
      kc: () => FV,
      m: () => xV,
      mb: () => TV,
      nc: () => KV,
      ob: () => dV,
      oc: () => MV,
      q: () => YV,
      sb: () => iV,
      sc: () => pV,
      t: () => yV,
      tb: () => zV,
      u: () => LV,
      vb: () => aV,
      w: () => OV,
      wb: () => uV,
      wc: () => HV,
      zb: () => RV
    });
    const tV = 32,
      pV = 33.333333333333336,
      fV = {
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
      IV = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      SV = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      gV = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      jV = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      ZV = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      cV = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      bV = 14,
      kV = {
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
      LV = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      TV = 8,
      wV = 1,
      nV = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      eV = 6,
      sV = 1,
      YV = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      UV = {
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
      CV = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      lV = {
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
      EV = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      OV = 4,
      FV = 4,
      KV = 65535,
      rV = {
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
      WV = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      dV = 88,
      aV = 0,
      iV = 24,
      zV = 48,
      uV = 80,
      vV = {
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
      DV = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      BV = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      QV = {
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
      oV = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      hV = 65535,
      qV = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      GV = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      JV = 2,
      NV = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      RV = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      MV = {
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
      AV = {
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
      yV = {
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
      xV = 8,
      HV = {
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
      mV = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);