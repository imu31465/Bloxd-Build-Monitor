export const id = 121;
export const ids = [121];
export const modules = {
  39974: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      f: () => GP,
      g: () => wP,
      h: () => lP,
      i: () => HP
    });
    var AP = RP(770),
      fP = RP(2179),
      sP = RP(6854);
    class SP {
      constructor(PP, JP) {
        this.width = PP, this.capacity = JP, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(PP * JP)
      }
      push(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = this.data,
          AP = this.next * this.width;
        for (let fP = 0; fP < this.width; fP++) RP[AP + fP] = PP[JP + fP];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const RP = [],
          AP = (this.next - this.size + this.capacity) % this.capacity;
        for (let fP = 0; fP < this.size; fP++) {
          const sP = (AP + fP) % this.capacity * this.width;
          this.data[sP + PP] >= JP && RP.push(Array.from(this.data.subarray(sP, sP + this.width)))
        }
        return RP
      }
      lines() {
        return this.rows().map((PP => PP.join(",")))
      }
    }
    const GP = 16,
      lP = {
        idle: 0,
        jg: 1,
        rC: 2,
        eC: 3,
        Wp: 4
      },
      wP = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      IP = {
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
      gP = 12e3,
      jP = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      vP = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      yP = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      zP = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      pP = ["nowMs", "change", "count"];

    function xP(PP) {
      return "js" === PP ? IP.jsClient : IP.wasmClient
    }
    class LP {
      constructor() {
        this.steps = new SP(GP, gP), this.events = new SP(vP.length, gP), this.frames = new SP(yP.length, gP), this.cameraSets = new SP(sP.g, 256), this.changes = new SP(pP.length, 256)
      }
    }
    const HP = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(vP.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(PP, JP) {
        this.startedClient = PP, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xP(PP)) : JP && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(IP.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new LP, null !== this.startedClient && this.changeAt(this.startedAtMs, xP(this.startedClient), 1))
      }
      step(PP, JP) {
        var RP;
        PP[JP + 6] !== lP.Wp && (null === (RP = this.rings) || void 0 === RP || RP.steps.push(PP, JP))
      }
      cameraSet(PP, JP) {
        var RP;
        null === (RP = this.rings) || void 0 === RP || RP.cameraSets.push(PP, JP)
      }
      mouseMove(PP, JP) {
        const RP = this.rings;
        if (null === RP) return;
        const AP = this.sample;
        AP[0] = PP.timeStamp, AP[1] = performance.now(), AP[2] = PP.movementX, AP[3] = PP.movementY, AP[4] = JP ? 1 : 0, RP.events.push(AP)
      }
      frame(PP, JP, RP, AP) {
        const fP = this.rings;
        if (null === fP || AP === wP.none) return;
        const sP = this.sample;
        sP[0] = performance.now(), sP[1] = PP, sP[2] = JP, sP[3] = RP, sP[4] = AP, fP.frames.push(sP)
      }
      change(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), PP, JP)
      }
      changeAt(PP, JP, RP) {
        const AP = this.rings;
        if (null === AP) return;
        const fP = this.sample;
        fP[0] = PP, fP[1] = JP, fP[2] = RP, AP.changes.push(fP)
      }
      dumpText() {
        var PP, JP;
        const RP = this.rings;
        return [`look records (${this.startedClient}): ${jP.join(",")}`, ...null !== (PP = null === RP || void 0 === RP ? void 0 : RP.steps.lines()) && void 0 !== PP ? PP : [], `mousemove events: ${vP.join(",")}`, ...null !== (JP = null === RP || void 0 === RP ? void 0 : RP.events.lines()) && void 0 !== JP ? JP : []].join("\n")
      }
      toJson(PP, JP) {
        var RP;
        const fP = PP - 6e4,
          sP = this.rings,
          SP = function(PP, JP) {
            var RP;
            let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const sP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.rows(AP, fP)) && void 0 !== RP ? RP : [];
            return {
              columns: JP,
              fromMs: 0 === sP.length ? null : sP[0][AP],
              rows: sP
            }
          };
        return {
          version: AP.c,
          client: null !== (RP = this.startedClient) && void 0 !== RP ? RP : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: PP,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          yx: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JP,
          outcomes: lP,
          frameKinds: wP,
          changes: IP,
          lookSteps: SP(null === sP || void 0 === sP ? void 0 : sP.steps, jP),
          mouseMoves: SP(null === sP || void 0 === sP ? void 0 : sP.events, vP, 1),
          frames: SP(null === sP || void 0 === sP ? void 0 : sP.frames, yP),
          cameraSets: SP(null === sP || void 0 === sP ? void 0 : sP.cameraSets, zP),
          pageChanges: SP(null === sP || void 0 === sP ? void 0 : sP.changes, pP)
        }
      }
      save(PP) {
        const JP = JSON.stringify(this.toJson(performance.now(), PP));
        (0, fP.e)(new Blob([JP], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39966: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      LOOK_DEBUG_HEADER: () => IP,
      endLookDebugTake: () => xP,
      noteLookDroppedCopy: () => LP,
      saveLookCapture: () => HP,
      startLookDebug: () => pP
    });
    var AP = RP(6854),
      fP = RP(4492),
      sP = RP(2356);
    const SP = new Map(Object.entries(AP.l).map((PP => {
      let [JP, RP] = PP;
      return [RP, JP]
    })));

    function GP(PP) {
      return (0, sP.I)(PP).toFixed(1)
    }

    function lP(PP, JP) {
      return `camera set by ${SP.get(PP[JP+1])}: heading ${`${GP(PP[JP+2])} -> ${GP(PP[JP+4])}`} deg, pitch ${`${GP(PP[JP+3])} -> ${GP(PP[JP+5])}`} deg, at ${PP[JP].toFixed(1)} ms`
    }
    var wP = RP(39974);
    const IP = 2;

    function gP(PP) {
      return Number.isFinite(PP) ? String(Math.round(10 * PP) / 10) : String(PP)
    }

    function jP(PP) {
      return Number.isFinite(PP) ? PP.toFixed(1) : String(PP)
    }
    class vP {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.rC = 0, this.pastLimit = 0, this.lockSkips = 0, this.Wp = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rC > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.rC > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class yP {
      constructor() {
        var PP = this;
        this.topicOn = (0, fP.h)("look"), this.remote = (0, fP.k)(), this.tally = new vP, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (wP.i.step(JP, RP), !PP.topicOn) return;
          const AP = JP[RP],
            fP = JP[RP + 1],
            sP = JP[RP + 2],
            SP = JP[RP + 3],
            GP = JP[RP + 4],
            lP = JP[RP + 5],
            IP = JP[RP + 6],
            vP = JP[RP + 7],
            yP = JP[RP + 8],
            zP = JP[RP + 9],
            pP = PP.tally;
          switch (pP.frames++, pP.menuFrames += JP[RP + 10], pP.frozenFrames += JP[RP + 11], pP.locklessFrames += JP[RP + 12], pP.unpointedDrops += JP[RP + 13], pP.menuDrops += JP[RP + 14], pP.frozenDrops += JP[RP + 15], IP) {
            case wP.h.idle:
              return void pP.idle++;
            case wP.h.Wp:
              return void pP.Wp++;
            case wP.h.eC:
              return pP.lockSkips++, void(0 === sP && 0 === SP || PP.outlier(`lock skip dropped raw (${gP(sP)}, ${gP(SP)}) at ${jP(AP)} ms`))
          }
          pP.looked++, Number.isFinite(fP) && (pP.dtMin = Math.min(pP.dtMin, fP), pP.dtMax = Math.max(pP.dtMax, fP), pP.dtSum += fP, fP > 0 && (pP.peakRate = Math.max(pP.peakRate, Math.hypot(GP, lP) / fP))), pP.raw[0] += sP, pP.raw[1] += SP, 0 === sP && 0 === SP || pP.rawFrames++, pP.turned[0] += GP, pP.turned[1] += lP;
          const xP = Math.abs(sP) > zP || Math.abs(SP) > zP,
            LP = `raw (${gP(sP)}, ${gP(SP)}) over ${jP(fP)} ms, limit ${gP(zP)}, filter v (${vP.toFixed(3)}, ${yP.toFixed(3)}) px/ms, at ${jP(AP)} ms`;
          IP === wP.h.rC ? (pP.rC++, PP.outlier(`spike put right: ${LP} -> turned (${gP(GP)}, ${gP(lP)})`)) : xP ? (pP.pastLimit++, PP.outlier(`kept past limit: ${LP}`)) : fP > 50 && (pP.longFrames++, PP.remote || PP.outlier(`long frame: ${LP}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = PP => {
          this.pointerType = PP.pointerType, this.pointerMoved = "pointermove" === PP.type
        }, this.onMouseMove = PP => {
          var JP;
          const RP = null !== document.pointerLockElement;
          if (wP.i.mouseMove(PP, RP), !this.topicOn) return;
          const AP = this.tally,
            {
              movementX: fP,
              movementY: sP
            } = PP;
          AP.events++, AP.pointers.set(this.pointerType, (null !== (JP = AP.pointers.get(this.pointerType)) && void 0 !== JP ? JP : 0) + 1);
          const SP = Math.max(Math.abs(fP), Math.abs(sP));
          AP.eventMax = Math.max(AP.eventMax, SP), SP > 0 && ("touch" !== this.pointerType || this.pointerMoved) && AP.pointerMoves++, SP >= 200 && (AP.bigEvents++, this.eventOutlier(`big mousemove (${fP}, ${sP}) at ${jP(PP.timeStamp)} ms, lock ${RP?"held":"free"}`))
        }, this.onLockChange = () => {
          const PP = document.pointerLockElement;
          PP ? wP.i.lockGained() : wP.i.change(wP.e.lockLost), this.topicOn && (0, fP.e)("look", `pointer lock ${PP?`gained (${PP.tagName.toLowerCase()})`:"lost"} at ${jP(performance.now())} ms`)
        }, this.onLockError = () => {
          wP.i.change(wP.e.lockError), this.topicOn && (0, fP.e)("look", `pointer lock request failed at ${jP(performance.now())} ms`)
        }, this.onVisibility = () => {
          wP.i.change("hidden" === document.visibilityState ? wP.e.hidden : wP.e.visible), this.topicOn && (0, fP.e)("look", `page ${document.visibilityState} at ${jP(performance.now())} ms`)
        }, this.onFocus = () => {
          wP.i.change(wP.e.focus)
        }, this.onBlur = () => {
          wP.i.change(wP.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const PP = this.tally;
          if (this.tally = new vP, !PP.moved()) return;
          if (this.remote && !PP.hasEvent()) {
            const JP = performance.now();
            if (!PP.unlooked() || JP - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = JP
          }
          const JP = PP.looked > 0 ? PP.dtSum / PP.looked : NaN,
            RP = [`${PP.frames} frames (${PP.looked} looked, ${PP.idle} idle${"wasm"===wP.i.client?`, ${PP.Wp} carried`:""})`, `dt avg ${jP(JP)} min ${jP(PP.dtMin)} max ${jP(PP.dtMax)}, ${PP.longFrames} long`, `${PP.events} mousemoves (max ${gP(PP.eventMax)} px, ${PP.bigEvents} big)`, `raw (${gP(PP.raw[0])}, ${gP(PP.raw[1])}) turned (${gP(PP.turned[0])}, ${gP(PP.turned[1])})`, `peak ${PP.peakRate.toFixed(2)} px/ms`, `put right ${PP.rC}, past limit ${PP.pastLimit}, lock skips ${PP.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          PP.dropped > 0 && RP.push(`${PP.dropped} doubled spike copies dropped`), PP.cameraSets > 0 && RP.push(`${PP.cameraSets} camera sets`), PP.cameraSetsLost > 0 && RP.push(`${PP.cameraSetsLost} camera set records lost`), PP.lost > 0 && RP.push(`${PP.lost} records lost`), PP.suppressed > 0 && RP.push(`${PP.suppressed} outlier lines not shown`), (0, fP.e)("look", `1s: ${RP.join("; ")}`);
          const AP = [];
          PP.events > 0 && AP.push(`moves by pointer: ${Array.from(PP.pointers,(PP=>{let[JP,RP]=PP;return`${JP} ${RP}`})).join(", ")}`), "wasm" === wP.i.client && AP.push(`menu ${PP.menuFrames}, frozen ${PP.frozenFrames}, lockless ${PP.locklessFrames} frames`, `moves dropped: unpointed ${PP.unpointedDrops}, menu ${PP.menuDrops}, frozen ${PP.frozenDrops}`), AP.length > 0 && (!this.remote || PP.inputWorthLogging()) && (0, fP.e)("look", `1s input: ${AP.join("; ")}`)
        }
      }
      start(PP, JP) {
        if (wP.i.start(PP, null !== document.pointerLockElement), this.takes = JP, this.topicOn) {
          const {
            screen: JP
          } = window;
          (0, fP.e)("look", `start: ${PP} client, dpr ${window.devicePixelRatio}, screen ${JP.width}x${JP.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const PP of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(PP, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, fP.d)("look", (() => wP.i.dumpText()))
        }
      }
      outlier(PP) {
        const JP = this.tally;
        JP.outliers >= 20 ? JP.suppressed++ : (JP.outliers++, (0, fP.e)("look", PP))
      }
      eventOutlier(PP) {
        const JP = this.tally;
        JP.eventLines >= 10 ? JP.suppressed++ : (JP.eventLines++, (0, fP.e)("look", PP))
      }
      takeRecords() {
        if (null === this.takes) return;
        const PP = this.takes.look();
        if (PP.length >= IP) {
          this.counted(wP.e.stepsLost, PP[0]), this.counted(wP.e.droppedCopies, PP[1]);
          for (let JP = IP; JP + wP.f <= PP.length; JP += wP.f) this.record(PP, JP)
        }
        const JP = this.takes.cameraSets();
        if (JP.length >= AP.d) {
          this.counted(wP.e.cameraSetsLost, JP[0]);
          for (let PP = AP.d; PP + AP.g <= JP.length; PP += AP.g) wP.i.cameraSet(JP, PP), this.topicOn && (this.tally.cameraSets++, this.outlier(lP(JP, PP)))
        }
      }
      droppedCopy() {
        this.counted(wP.e.droppedCopies, 1)
      }
      counted(PP, JP) {
        if (0 === JP) return;
        if (wP.i.change(PP, JP), !this.topicOn) return;
        const RP = this.tally;
        PP === wP.e.droppedCopies ? RP.dropped += JP : PP === wP.e.stepsLost ? RP.lost += JP : RP.cameraSetsLost += JP
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let zP = null;

    function pP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return zP ??= new yP, zP.start(PP, JP), zP.record
    }

    function xP() {
      var PP;
      null === (PP = zP) || void 0 === PP || PP.endTake()
    }

    function LP() {
      var PP;
      null === (PP = zP) || void 0 === PP || PP.droppedCopy()
    }
    async function HP(PP) {
      var JP;
      null === (JP = zP) || void 0 === JP || JP.takeRecords();
      const {
        clientHintsRead: AP,
        debugDeviceLines: fP
      } = await RP.e(38).then((() => RP(36846)));
      await AP, wP.i.save({
        ...PP,
        device: fP()
      })
    }
  },
  6854: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => lP,
      A: () => TP,
      Ab: () => cP,
      Db: () => qP,
      E: () => SP,
      Fb: () => FP,
      G: () => GP,
      H: () => AP,
      Ib: () => xP,
      K: () => sP,
      Lb: () => mP,
      N: () => nP,
      O: () => uP,
      Pb: () => WP,
      R: () => jP,
      S: () => vP,
      Tb: () => kP,
      V: () => gP,
      X: () => IP,
      Xb: () => CP,
      Yb: () => eP,
      Zb: () => KP,
      bc: () => BP,
      cb: () => DP,
      d: () => HP,
      eb: () => wP,
      fc: () => YP,
      g: () => LP,
      gb: () => pP,
      gc: () => iP,
      hb: () => zP,
      ib: () => OP,
      j: () => VP,
      jb: () => XP,
      kc: () => UP,
      l: () => ZP,
      lc: () => fP,
      n: () => bP,
      nb: () => oP,
      o: () => yP,
      pc: () => EP,
      r: () => aP,
      rb: () => rP,
      t: () => tP,
      ub: () => NP,
      w: () => hP,
      wb: () => MP,
      xb: () => QP,
      zb: () => dP
    });
    const AP = 32,
      fP = 33.333333333333336,
      sP = {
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
      SP = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      GP = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      lP = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      wP = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      IP = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      gP = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      jP = 14,
      vP = {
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
      yP = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      zP = 8,
      pP = 1,
      xP = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      LP = 6,
      HP = 1,
      ZP = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      nP = {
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
      DP = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      TP = {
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
      hP = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      aP = 4,
      YP = 4,
      iP = 65535,
      WP = {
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
      mP = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      OP = 88,
      rP = 0,
      XP = 24,
      oP = 48,
      NP = 80,
      cP = {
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
      FP = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kP = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      qP = {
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
      eP = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      dP = 65535,
      KP = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      BP = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      QP = 2,
      CP = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      MP = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      UP = {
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
      tP = {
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
      bP = {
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
      VP = 8,
      EP = {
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
      uP = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);