export const id = 297;
export const ids = [297];
export const modules = {
  40103: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      h: () => YT,
      i: () => oT,
      j: () => GT,
      l: () => DT
    });
    var dT = NT(732),
      yT = NT(2242),
      rT = NT(7252);
    class xT {
      constructor(TT, wT) {
        this.width = TT, this.capacity = wT, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(TT * wT)
      }
      push(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const NT = this.data,
          dT = this.next * this.width;
        for (let yT = 0; yT < this.width; yT++) NT[dT + yT] = TT[wT + yT];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const NT = [],
          dT = (this.next - this.size + this.capacity) % this.capacity;
        for (let yT = 0; yT < this.size; yT++) {
          const rT = (dT + yT) % this.capacity * this.width;
          this.data[rT + TT] >= wT && NT.push(Array.from(this.data.subarray(rT, rT + this.width)))
        }
        return NT
      }
      lines() {
        return this.rows().map((TT => TT.join(",")))
      }
    }
    const YT = 16,
      GT = {
        idle: 0,
        gh: 1,
        uNT: 2,
        fNT: 3,
        mW: 4
      },
      oT = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      VT = {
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
      hT = 12e3,
      mT = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      WT = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      BT = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      FT = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      RT = ["nowMs", "change", "count"];

    function ST(TT) {
      return "js" === TT ? VT.jsClient : VT.wasmClient
    }
    class AT {
      constructor() {
        this.steps = new xT(YT, hT), this.events = new xT(WT.length, hT), this.frames = new xT(BT.length, hT), this.cameraSets = new xT(rT.i, 256), this.changes = new xT(RT.length, 256)
      }
    }
    const DT = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(WT.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(TT, wT) {
        this.startedClient = TT, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ST(TT)) : wT && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(VT.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new AT, null !== this.startedClient && this.changeAt(this.startedAtMs, ST(this.startedClient), 1))
      }
      step(TT, wT) {
        var NT;
        TT[wT + 6] !== GT.mW && (null === (NT = this.rings) || void 0 === NT || NT.steps.push(TT, wT))
      }
      cameraSet(TT, wT) {
        var NT;
        null === (NT = this.rings) || void 0 === NT || NT.cameraSets.push(TT, wT)
      }
      mouseMove(TT, wT) {
        const NT = this.rings;
        if (null === NT) return;
        const dT = this.sample;
        dT[0] = TT.timeStamp, dT[1] = performance.now(), dT[2] = TT.movementX, dT[3] = TT.movementY, dT[4] = wT ? 1 : 0, NT.events.push(dT)
      }
      frame(TT, wT, NT, dT) {
        const yT = this.rings;
        if (null === yT || dT === oT.none) return;
        const rT = this.sample;
        rT[0] = performance.now(), rT[1] = TT, rT[2] = wT, rT[3] = NT, rT[4] = dT, yT.frames.push(rT)
      }
      change(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), TT, wT)
      }
      changeAt(TT, wT, NT) {
        const dT = this.rings;
        if (null === dT) return;
        const yT = this.sample;
        yT[0] = TT, yT[1] = wT, yT[2] = NT, dT.changes.push(yT)
      }
      dumpText() {
        var TT, wT;
        const NT = this.rings;
        return [`look records (${this.startedClient}): ${mT.join(",")}`, ...null !== (TT = null === NT || void 0 === NT ? void 0 : NT.steps.lines()) && void 0 !== TT ? TT : [], `mousemove events: ${WT.join(",")}`, ...null !== (wT = null === NT || void 0 === NT ? void 0 : NT.events.lines()) && void 0 !== wT ? wT : []].join("\n")
      }
      toJson(TT, wT) {
        var NT;
        const yT = TT - 6e4,
          rT = this.rings,
          xT = function(TT, wT) {
            var NT;
            let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const rT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.rows(dT, yT)) && void 0 !== NT ? NT : [];
            return {
              columns: wT,
              fromMs: 0 === rT.length ? null : rT[0][dT],
              rows: rT
            }
          };
        return {
          version: dT.c,
          client: null !== (NT = this.startedClient) && void 0 !== NT ? NT : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: TT,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          YW: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...wT,
          outcomes: GT,
          frameKinds: oT,
          changes: VT,
          lookSteps: xT(null === rT || void 0 === rT ? void 0 : rT.steps, mT),
          mouseMoves: xT(null === rT || void 0 === rT ? void 0 : rT.events, WT, 1),
          frames: xT(null === rT || void 0 === rT ? void 0 : rT.frames, BT),
          cameraSets: xT(null === rT || void 0 === rT ? void 0 : rT.cameraSets, FT),
          pageChanges: xT(null === rT || void 0 === rT ? void 0 : rT.changes, RT)
        }
      }
      save(TT) {
        const wT = JSON.stringify(this.toJson(performance.now(), TT));
        (0, yT.d)(new Blob([wT], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40095: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      LOOK_DEBUG_HEADER: () => VT,
      endLookDebugTake: () => ST,
      noteLookDroppedCopy: () => AT,
      saveLookCapture: () => DT,
      startLookDebug: () => RT
    });
    var dT = NT(7252),
      yT = NT(1608),
      rT = NT(2443);
    const xT = new Map(Object.entries(dT.m).map((TT => {
      let [wT, NT] = TT;
      return [NT, wT]
    })));

    function YT(TT) {
      return (0, rT.D)(TT).toFixed(1)
    }

    function GT(TT, wT) {
      return `camera set by ${xT.get(TT[wT+1])}: heading ${`${YT(TT[wT+2])} -> ${YT(TT[wT+4])}`} deg, pitch ${`${YT(TT[wT+3])} -> ${YT(TT[wT+5])}`} deg, at ${TT[wT].toFixed(1)} ms`
    }
    var oT = NT(40103);
    const VT = 2;

    function hT(TT) {
      return Number.isFinite(TT) ? String(Math.round(10 * TT) / 10) : String(TT)
    }

    function mT(TT) {
      return Number.isFinite(TT) ? TT.toFixed(1) : String(TT)
    }
    class WT {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.uNT = 0, this.pastLimit = 0, this.lockSkips = 0, this.mW = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uNT > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.uNT > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class BT {
      constructor() {
        var TT = this;
        this.topicOn = (0, yT.o)("look"), this.remote = (0, yT.p)(), this.tally = new WT, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(wT) {
          let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (oT.l.step(wT, NT), !TT.topicOn) return;
          const dT = wT[NT],
            yT = wT[NT + 1],
            rT = wT[NT + 2],
            xT = wT[NT + 3],
            YT = wT[NT + 4],
            GT = wT[NT + 5],
            VT = wT[NT + 6],
            WT = wT[NT + 7],
            BT = wT[NT + 8],
            FT = wT[NT + 9],
            RT = TT.tally;
          switch (RT.frames++, RT.menuFrames += wT[NT + 10], RT.frozenFrames += wT[NT + 11], RT.locklessFrames += wT[NT + 12], RT.unpointedDrops += wT[NT + 13], RT.menuDrops += wT[NT + 14], RT.frozenDrops += wT[NT + 15], VT) {
            case oT.j.idle:
              return void RT.idle++;
            case oT.j.mW:
              return void RT.mW++;
            case oT.j.fNT:
              return RT.lockSkips++, void(0 === rT && 0 === xT || TT.outlier(`lock skip dropped raw (${hT(rT)}, ${hT(xT)}) at ${mT(dT)} ms`))
          }
          RT.looked++, Number.isFinite(yT) && (RT.dtMin = Math.min(RT.dtMin, yT), RT.dtMax = Math.max(RT.dtMax, yT), RT.dtSum += yT, yT > 0 && (RT.peakRate = Math.max(RT.peakRate, Math.hypot(YT, GT) / yT))), RT.raw[0] += rT, RT.raw[1] += xT, 0 === rT && 0 === xT || RT.rawFrames++, RT.turned[0] += YT, RT.turned[1] += GT;
          const ST = Math.abs(rT) > FT || Math.abs(xT) > FT,
            AT = `raw (${hT(rT)}, ${hT(xT)}) over ${mT(yT)} ms, limit ${hT(FT)}, filter v (${WT.toFixed(3)}, ${BT.toFixed(3)}) px/ms, at ${mT(dT)} ms`;
          VT === oT.j.uNT ? (RT.uNT++, TT.outlier(`spike put right: ${AT} -> turned (${hT(YT)}, ${hT(GT)})`)) : ST ? (RT.pastLimit++, TT.outlier(`kept past limit: ${AT}`)) : yT > 50 && (RT.longFrames++, TT.remote || TT.outlier(`long frame: ${AT}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = TT => {
          this.pointerType = TT.pointerType, this.pointerMoved = "pointermove" === TT.type
        }, this.onMouseMove = TT => {
          var wT;
          const NT = null !== document.pointerLockElement;
          if (oT.l.mouseMove(TT, NT), !this.topicOn) return;
          const dT = this.tally,
            {
              movementX: yT,
              movementY: rT
            } = TT;
          dT.events++, dT.pointers.set(this.pointerType, (null !== (wT = dT.pointers.get(this.pointerType)) && void 0 !== wT ? wT : 0) + 1);
          const xT = Math.max(Math.abs(yT), Math.abs(rT));
          dT.eventMax = Math.max(dT.eventMax, xT), xT > 0 && ("touch" !== this.pointerType || this.pointerMoved) && dT.pointerMoves++, xT >= 200 && (dT.bigEvents++, this.eventOutlier(`big mousemove (${yT}, ${rT}) at ${mT(TT.timeStamp)} ms, lock ${NT?"held":"free"}`))
        }, this.onLockChange = () => {
          const TT = document.pointerLockElement;
          TT ? oT.l.lockGained() : oT.l.change(oT.e.lockLost), this.topicOn && (0, yT.h)("look", `pointer lock ${TT?`gained (${TT.tagName.toLowerCase()})`:"lost"} at ${mT(performance.now())} ms`)
        }, this.onLockError = () => {
          oT.l.change(oT.e.lockError), this.topicOn && (0, yT.h)("look", `pointer lock request failed at ${mT(performance.now())} ms`)
        }, this.onVisibility = () => {
          oT.l.change("hidden" === document.visibilityState ? oT.e.hidden : oT.e.visible), this.topicOn && (0, yT.h)("look", `page ${document.visibilityState} at ${mT(performance.now())} ms`)
        }, this.onFocus = () => {
          oT.l.change(oT.e.focus)
        }, this.onBlur = () => {
          oT.l.change(oT.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const TT = this.tally;
          if (this.tally = new WT, !TT.moved()) return;
          if (this.remote && !TT.hasEvent()) {
            const wT = performance.now();
            if (!TT.unlooked() || wT - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = wT
          }
          const wT = TT.looked > 0 ? TT.dtSum / TT.looked : NaN,
            NT = [`${TT.frames} frames (${TT.looked} looked, ${TT.idle} idle${"wasm"===oT.l.client?`, ${TT.mW} carried`:""})`, `dt avg ${mT(wT)} min ${mT(TT.dtMin)} max ${mT(TT.dtMax)}, ${TT.longFrames} long`, `${TT.events} mousemoves (max ${hT(TT.eventMax)} px, ${TT.bigEvents} big)`, `raw (${hT(TT.raw[0])}, ${hT(TT.raw[1])}) turned (${hT(TT.turned[0])}, ${hT(TT.turned[1])})`, `peak ${TT.peakRate.toFixed(2)} px/ms`, `put right ${TT.uNT}, past limit ${TT.pastLimit}, lock skips ${TT.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          TT.dropped > 0 && NT.push(`${TT.dropped} doubled spike copies dropped`), TT.cameraSets > 0 && NT.push(`${TT.cameraSets} camera sets`), TT.cameraSetsLost > 0 && NT.push(`${TT.cameraSetsLost} camera set records lost`), TT.lost > 0 && NT.push(`${TT.lost} records lost`), TT.suppressed > 0 && NT.push(`${TT.suppressed} outlier lines not shown`), (0, yT.h)("look", `1s: ${NT.join("; ")}`);
          const dT = [];
          TT.events > 0 && dT.push(`moves by pointer: ${Array.from(TT.pointers,(TT=>{let[wT,NT]=TT;return`${wT} ${NT}`})).join(", ")}`), "wasm" === oT.l.client && dT.push(`menu ${TT.menuFrames}, frozen ${TT.frozenFrames}, lockless ${TT.locklessFrames} frames`, `moves dropped: unpointed ${TT.unpointedDrops}, menu ${TT.menuDrops}, frozen ${TT.frozenDrops}`), dT.length > 0 && (!this.remote || TT.inputWorthLogging()) && (0, yT.h)("look", `1s input: ${dT.join("; ")}`)
        }
      }
      start(TT, wT) {
        if (oT.l.start(TT, null !== document.pointerLockElement), this.takes = wT, this.topicOn) {
          const {
            screen: wT
          } = window;
          (0, yT.h)("look", `start: ${TT} client, dpr ${window.devicePixelRatio}, screen ${wT.width}x${wT.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const TT of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(TT, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, yT.g)("look", (() => oT.l.dumpText()))
        }
      }
      outlier(TT) {
        const wT = this.tally;
        wT.outliers >= 20 ? wT.suppressed++ : (wT.outliers++, (0, yT.h)("look", TT))
      }
      eventOutlier(TT) {
        const wT = this.tally;
        wT.eventLines >= 10 ? wT.suppressed++ : (wT.eventLines++, (0, yT.h)("look", TT))
      }
      takeRecords() {
        if (null === this.takes) return;
        const TT = this.takes.look();
        if (TT.length >= VT) {
          this.counted(oT.e.stepsLost, TT[0]), this.counted(oT.e.droppedCopies, TT[1]);
          for (let wT = VT; wT + oT.h <= TT.length; wT += oT.h) this.record(TT, wT)
        }
        const wT = this.takes.cameraSets();
        if (wT.length >= dT.e) {
          this.counted(oT.e.cameraSetsLost, wT[0]);
          for (let TT = dT.e; TT + dT.i <= wT.length; TT += dT.i) oT.l.cameraSet(wT, TT), this.topicOn && (this.tally.cameraSets++, this.outlier(GT(wT, TT)))
        }
      }
      droppedCopy() {
        this.counted(oT.e.droppedCopies, 1)
      }
      counted(TT, wT) {
        if (0 === wT) return;
        if (oT.l.change(TT, wT), !this.topicOn) return;
        const NT = this.tally;
        TT === oT.e.droppedCopies ? NT.dropped += wT : TT === oT.e.stepsLost ? NT.lost += wT : NT.cameraSetsLost += wT
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let FT = null;

    function RT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return FT ??= new BT, FT.start(TT, wT), FT.record
    }

    function ST() {
      var TT;
      null === (TT = FT) || void 0 === TT || TT.endTake()
    }

    function AT() {
      var TT;
      null === (TT = FT) || void 0 === TT || TT.droppedCopy()
    }
    async function DT(TT) {
      var wT;
      null === (wT = FT) || void 0 === wT || wT.takeRecords();
      const {
        clientHintsRead: dT,
        debugDeviceLines: yT
      } = await NT.e(39).then((() => NT(9131)));
      await dT, oT.l.save({
        ...TT,
        device: yT()
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);