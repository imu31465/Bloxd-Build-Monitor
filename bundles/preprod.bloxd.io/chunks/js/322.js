export const id = 322;
export const ids = [322];
export const modules = {
  42101: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      i: () => gI,
      l: () => MI,
      p: () => wI,
      t: () => qI
    });
    var pI = iI(789),
      rI = iI(2428),
      mI = iI(7864);
    class EI {
      constructor(II, JI) {
        this.width = II, this.capacity = JI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * JI)
      }
      push(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = this.data,
          pI = this.next * this.width;
        for (let rI = 0; rI < this.width; rI++) iI[pI + rI] = II[JI + rI];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const iI = [],
          pI = (this.next - this.size + this.capacity) % this.capacity;
        for (let rI = 0; rI < this.size; rI++) {
          const mI = (pI + rI) % this.capacity * this.width;
          this.data[mI + II] >= JI && iI.push(Array.from(this.data.subarray(mI, mI + this.width)))
        }
        return iI
      }
      lines() {
        return this.rows().map((II => II.join(",")))
      }
    }
    const gI = 16,
      wI = {
        idle: 0,
        Px: 1,
        aJI: 2,
        OJI: 3,
        we: 4
      },
      MI = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      uI = {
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
      xI = 12e3,
      kI = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      eI = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      PI = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      DI = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      LI = ["nowMs", "change", "count"];

    function XI(II) {
      return "js" === II ? uI.jsClient : uI.wasmClient
    }
    class HI {
      constructor() {
        this.steps = new EI(gI, xI), this.events = new EI(eI.length, xI), this.frames = new EI(PI.length, xI), this.cameraSets = new EI(mI.e, 256), this.changes = new EI(LI.length, 256)
      }
    }
    const qI = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(eI.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(II, JI) {
        this.startedClient = II, this.startedAtMs = performance.now(), null !== this.rings ? this.change(XI(II)) : JI && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(uI.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new HI, null !== this.startedClient && this.changeAt(this.startedAtMs, XI(this.startedClient), 1))
      }
      step(II, JI) {
        var iI;
        II[JI + 6] !== wI.we && (null === (iI = this.rings) || void 0 === iI || iI.steps.push(II, JI))
      }
      cameraSet(II, JI) {
        var iI;
        null === (iI = this.rings) || void 0 === iI || iI.cameraSets.push(II, JI)
      }
      mouseMove(II, JI) {
        const iI = this.rings;
        if (null === iI) return;
        const pI = this.sample;
        pI[0] = II.timeStamp, pI[1] = performance.now(), pI[2] = II.movementX, pI[3] = II.movementY, pI[4] = JI ? 1 : 0, iI.events.push(pI)
      }
      frame(II, JI, iI, pI) {
        const rI = this.rings;
        if (null === rI || pI === MI.none) return;
        const mI = this.sample;
        mI[0] = performance.now(), mI[1] = II, mI[2] = JI, mI[3] = iI, mI[4] = pI, rI.frames.push(mI)
      }
      change(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), II, JI)
      }
      changeAt(II, JI, iI) {
        const pI = this.rings;
        if (null === pI) return;
        const rI = this.sample;
        rI[0] = II, rI[1] = JI, rI[2] = iI, pI.changes.push(rI)
      }
      dumpText() {
        var II, JI;
        const iI = this.rings;
        return [`look records (${this.startedClient}): ${kI.join(",")}`, ...null !== (II = null === iI || void 0 === iI ? void 0 : iI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${eI.join(",")}`, ...null !== (JI = null === iI || void 0 === iI ? void 0 : iI.events.lines()) && void 0 !== JI ? JI : []].join("\n")
      }
      toJson(II, JI) {
        var iI;
        const rI = II - 6e4,
          mI = this.rings,
          EI = function(II, JI) {
            var iI;
            let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const mI = null !== (iI = null === II || void 0 === II ? void 0 : II.rows(pI, rI)) && void 0 !== iI ? iI : [];
            return {
              columns: JI,
              fromMs: 0 === mI.length ? null : mI[0][pI],
              rows: mI
            }
          };
        return {
          version: pI.c,
          client: null !== (iI = this.startedClient) && void 0 !== iI ? iI : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: II,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          pe: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JI,
          outcomes: wI,
          frameKinds: MI,
          changes: uI,
          lookSteps: EI(null === mI || void 0 === mI ? void 0 : mI.steps, kI),
          mouseMoves: EI(null === mI || void 0 === mI ? void 0 : mI.events, eI, 1),
          frames: EI(null === mI || void 0 === mI ? void 0 : mI.frames, PI),
          cameraSets: EI(null === mI || void 0 === mI ? void 0 : mI.cameraSets, DI),
          pageChanges: EI(null === mI || void 0 === mI ? void 0 : mI.changes, LI)
        }
      }
      save(II) {
        const JI = JSON.stringify(this.toJson(performance.now(), II));
        (0, rI.e)(new Blob([JI], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42098: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LOOK_DEBUG_HEADER: () => uI,
      endLookDebugTake: () => XI,
      noteLookDroppedCopy: () => HI,
      saveLookCapture: () => qI,
      startLookDebug: () => LI
    });
    var pI = iI(7864),
      rI = iI(1746),
      mI = iI(2632);
    const EI = new Map(Object.entries(pI.m).map((II => {
      let [JI, iI] = II;
      return [iI, JI]
    })));

    function gI(II) {
      return (0, mI.y)(II).toFixed(1)
    }

    function wI(II, JI) {
      return `camera set by ${EI.get(II[JI+1])}: heading ${`${gI(II[JI+2])} -> ${gI(II[JI+4])}`} deg, pitch ${`${gI(II[JI+3])} -> ${gI(II[JI+5])}`} deg, at ${II[JI].toFixed(1)} ms`
    }
    var MI = iI(42101);
    const uI = 2;

    function xI(II) {
      return Number.isFinite(II) ? String(Math.round(10 * II) / 10) : String(II)
    }

    function kI(II) {
      return Number.isFinite(II) ? II.toFixed(1) : String(II)
    }
    class eI {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.aJI = 0, this.pastLimit = 0, this.lockSkips = 0, this.we = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.aJI > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.aJI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class PI {
      constructor() {
        var II = this;
        this.topicOn = (0, rI.r)("look"), this.remote = (0, rI.u)(), this.tally = new eI, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(JI) {
          let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (MI.t.step(JI, iI), !II.topicOn) return;
          const pI = JI[iI],
            rI = JI[iI + 1],
            mI = JI[iI + 2],
            EI = JI[iI + 3],
            gI = JI[iI + 4],
            wI = JI[iI + 5],
            uI = JI[iI + 6],
            eI = JI[iI + 7],
            PI = JI[iI + 8],
            DI = JI[iI + 9],
            LI = II.tally;
          switch (LI.frames++, LI.menuFrames += JI[iI + 10], LI.frozenFrames += JI[iI + 11], LI.locklessFrames += JI[iI + 12], LI.unpointedDrops += JI[iI + 13], LI.menuDrops += JI[iI + 14], LI.frozenDrops += JI[iI + 15], uI) {
            case MI.p.idle:
              return void LI.idle++;
            case MI.p.we:
              return void LI.we++;
            case MI.p.OJI:
              return LI.lockSkips++, void(0 === mI && 0 === EI || II.outlier(`lock skip dropped raw (${xI(mI)}, ${xI(EI)}) at ${kI(pI)} ms`))
          }
          LI.looked++, Number.isFinite(rI) && (LI.dtMin = Math.min(LI.dtMin, rI), LI.dtMax = Math.max(LI.dtMax, rI), LI.dtSum += rI, rI > 0 && (LI.peakRate = Math.max(LI.peakRate, Math.hypot(gI, wI) / rI))), LI.raw[0] += mI, LI.raw[1] += EI, 0 === mI && 0 === EI || LI.rawFrames++, LI.turned[0] += gI, LI.turned[1] += wI;
          const XI = Math.abs(mI) > DI || Math.abs(EI) > DI,
            HI = `raw (${xI(mI)}, ${xI(EI)}) over ${kI(rI)} ms, limit ${xI(DI)}, filter v (${eI.toFixed(3)}, ${PI.toFixed(3)}) px/ms, at ${kI(pI)} ms`;
          uI === MI.p.aJI ? (LI.aJI++, II.outlier(`spike put right: ${HI} -> turned (${xI(gI)}, ${xI(wI)})`)) : XI ? (LI.pastLimit++, II.outlier(`kept past limit: ${HI}`)) : rI > 50 && (LI.longFrames++, II.remote || II.outlier(`long frame: ${HI}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = II => {
          this.pointerType = II.pointerType, this.pointerMoved = "pointermove" === II.type
        }, this.onMouseMove = II => {
          var JI;
          const iI = null !== document.pointerLockElement;
          if (MI.t.mouseMove(II, iI), !this.topicOn) return;
          const pI = this.tally,
            {
              movementX: rI,
              movementY: mI
            } = II;
          pI.events++, pI.pointers.set(this.pointerType, (null !== (JI = pI.pointers.get(this.pointerType)) && void 0 !== JI ? JI : 0) + 1);
          const EI = Math.max(Math.abs(rI), Math.abs(mI));
          pI.eventMax = Math.max(pI.eventMax, EI), EI > 0 && ("touch" !== this.pointerType || this.pointerMoved) && pI.pointerMoves++, EI >= 200 && (pI.bigEvents++, this.eventOutlier(`big mousemove (${rI}, ${mI}) at ${kI(II.timeStamp)} ms, lock ${iI?"held":"free"}`))
        }, this.onLockChange = () => {
          const II = document.pointerLockElement;
          II ? MI.t.lockGained() : MI.t.change(MI.e.lockLost), this.topicOn && (0, rI.k)("look", `pointer lock ${II?`gained (${II.tagName.toLowerCase()})`:"lost"} at ${kI(performance.now())} ms`)
        }, this.onLockError = () => {
          MI.t.change(MI.e.lockError), this.topicOn && (0, rI.k)("look", `pointer lock request failed at ${kI(performance.now())} ms`)
        }, this.onVisibility = () => {
          MI.t.change("hidden" === document.visibilityState ? MI.e.hidden : MI.e.visible), this.topicOn && (0, rI.k)("look", `page ${document.visibilityState} at ${kI(performance.now())} ms`)
        }, this.onFocus = () => {
          MI.t.change(MI.e.focus)
        }, this.onBlur = () => {
          MI.t.change(MI.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const II = this.tally;
          if (this.tally = new eI, !II.moved()) return;
          if (this.remote && !II.hasEvent()) {
            const JI = performance.now();
            if (!II.unlooked() || JI - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = JI
          }
          const JI = II.looked > 0 ? II.dtSum / II.looked : NaN,
            iI = [`${II.frames} frames (${II.looked} looked, ${II.idle} idle${"wasm"===MI.t.client?`, ${II.we} carried`:""})`, `dt avg ${kI(JI)} min ${kI(II.dtMin)} max ${kI(II.dtMax)}, ${II.longFrames} long`, `${II.events} mousemoves (max ${xI(II.eventMax)} px, ${II.bigEvents} big)`, `raw (${xI(II.raw[0])}, ${xI(II.raw[1])}) turned (${xI(II.turned[0])}, ${xI(II.turned[1])})`, `peak ${II.peakRate.toFixed(2)} px/ms`, `put right ${II.aJI}, past limit ${II.pastLimit}, lock skips ${II.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          II.dropped > 0 && iI.push(`${II.dropped} doubled spike copies dropped`), II.cameraSets > 0 && iI.push(`${II.cameraSets} camera sets`), II.cameraSetsLost > 0 && iI.push(`${II.cameraSetsLost} camera set records lost`), II.lost > 0 && iI.push(`${II.lost} records lost`), II.suppressed > 0 && iI.push(`${II.suppressed} outlier lines not shown`), (0, rI.k)("look", `1s: ${iI.join("; ")}`);
          const pI = [];
          II.events > 0 && pI.push(`moves by pointer: ${Array.from(II.pointers,(II=>{let[JI,iI]=II;return`${JI} ${iI}`})).join(", ")}`), "wasm" === MI.t.client && pI.push(`menu ${II.menuFrames}, frozen ${II.frozenFrames}, lockless ${II.locklessFrames} frames`, `moves dropped: unpointed ${II.unpointedDrops}, menu ${II.menuDrops}, frozen ${II.frozenDrops}`), pI.length > 0 && (!this.remote || II.inputWorthLogging()) && (0, rI.k)("look", `1s input: ${pI.join("; ")}`)
        }
      }
      start(II, JI) {
        if (MI.t.start(II, null !== document.pointerLockElement), this.takes = JI, this.topicOn) {
          const {
            screen: JI
          } = window;
          (0, rI.k)("look", `start: ${II} client, dpr ${window.devicePixelRatio}, screen ${JI.width}x${JI.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const II of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(II, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, rI.g)("look", (() => MI.t.dumpText()))
        }
      }
      outlier(II) {
        const JI = this.tally;
        JI.outliers >= 20 ? JI.suppressed++ : (JI.outliers++, (0, rI.k)("look", II))
      }
      eventOutlier(II) {
        const JI = this.tally;
        JI.eventLines >= 10 ? JI.suppressed++ : (JI.eventLines++, (0, rI.k)("look", II))
      }
      takeRecords() {
        if (null === this.takes) return;
        const II = this.takes.look();
        if (II.length >= uI) {
          this.counted(MI.e.stepsLost, II[0]), this.counted(MI.e.droppedCopies, II[1]);
          for (let JI = uI; JI + MI.i <= II.length; JI += MI.i) this.record(II, JI)
        }
        const JI = this.takes.cameraSets();
        if (JI.length >= pI.d) {
          this.counted(MI.e.cameraSetsLost, JI[0]);
          for (let II = pI.d; II + pI.e <= JI.length; II += pI.e) MI.t.cameraSet(JI, II), this.topicOn && (this.tally.cameraSets++, this.outlier(wI(JI, II)))
        }
      }
      droppedCopy() {
        this.counted(MI.e.droppedCopies, 1)
      }
      counted(II, JI) {
        if (0 === JI) return;
        if (MI.t.change(II, JI), !this.topicOn) return;
        const iI = this.tally;
        II === MI.e.droppedCopies ? iI.dropped += JI : II === MI.e.stepsLost ? iI.lost += JI : iI.cameraSetsLost += JI
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let DI = null;

    function LI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return DI ??= new PI, DI.start(II, JI), DI.record
    }

    function XI() {
      var II;
      null === (II = DI) || void 0 === II || II.endTake()
    }

    function HI() {
      var II;
      null === (II = DI) || void 0 === II || II.droppedCopy()
    }
    async function qI(II) {
      var JI;
      null === (JI = DI) || void 0 === JI || JI.takeRecords();
      const {
        clientHintsRead: pI,
        debugDeviceLines: rI
      } = await iI.e(39).then((() => iI(9979)));
      await pI, MI.t.save({
        ...II,
        device: rI()
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);