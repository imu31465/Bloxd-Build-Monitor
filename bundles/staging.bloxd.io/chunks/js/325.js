export const id = 325;
export const ids = [325];
export const modules = {
  42082: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => KU,
      g: () => wU,
      h: () => TU,
      i: () => tU
    });
    var nU = eU(785),
      FU = eU(2440),
      OU = eU(7970);
    class pU {
      constructor(UU, jU) {
        this.width = UU, this.capacity = jU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * jU)
      }
      push(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = this.data,
          nU = this.next * this.width;
        for (let FU = 0; FU < this.width; FU++) eU[nU + FU] = UU[jU + FU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eU = [],
          nU = (this.next - this.size + this.capacity) % this.capacity;
        for (let FU = 0; FU < this.size; FU++) {
          const OU = (nU + FU) % this.capacity * this.width;
          this.data[OU + UU] >= jU && eU.push(Array.from(this.data.subarray(OU, OU + this.width)))
        }
        return eU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const KU = 16,
      TU = {
        idle: 0,
        Wu: 1,
        IjU: 2,
        GjU: 3,
        pl: 4
      },
      wU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      qU = {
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
      uU = 12e3,
      AU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      lU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      JU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      WU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      aU = ["nowMs", "change", "count"];

    function zU(UU) {
      return "js" === UU ? qU.jsClient : qU.wasmClient
    }
    class fU {
      constructor() {
        this.steps = new pU(KU, uU), this.events = new pU(lU.length, uU), this.frames = new pU(JU.length, uU), this.cameraSets = new pU(OU.f, 256), this.changes = new pU(aU.length, 256)
      }
    }
    const tU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(lU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, jU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zU(UU)) : jU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(qU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new fU, null !== this.startedClient && this.changeAt(this.startedAtMs, zU(this.startedClient), 1))
      }
      step(UU, jU) {
        var eU;
        UU[jU + 6] !== TU.pl && (null === (eU = this.rings) || void 0 === eU || eU.steps.push(UU, jU))
      }
      cameraSet(UU, jU) {
        var eU;
        null === (eU = this.rings) || void 0 === eU || eU.cameraSets.push(UU, jU)
      }
      mouseMove(UU, jU) {
        const eU = this.rings;
        if (null === eU) return;
        const nU = this.sample;
        nU[0] = UU.timeStamp, nU[1] = performance.now(), nU[2] = UU.movementX, nU[3] = UU.movementY, nU[4] = jU ? 1 : 0, eU.events.push(nU)
      }
      frame(UU, jU, eU, nU) {
        const FU = this.rings;
        if (null === FU || nU === wU.none) return;
        const OU = this.sample;
        OU[0] = performance.now(), OU[1] = UU, OU[2] = jU, OU[3] = eU, OU[4] = nU, FU.frames.push(OU)
      }
      change(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, jU)
      }
      changeAt(UU, jU, eU) {
        const nU = this.rings;
        if (null === nU) return;
        const FU = this.sample;
        FU[0] = UU, FU[1] = jU, FU[2] = eU, nU.changes.push(FU)
      }
      dumpText() {
        var UU, jU;
        const eU = this.rings;
        return [`look records (${this.startedClient}): ${AU.join(",")}`, ...null !== (UU = null === eU || void 0 === eU ? void 0 : eU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${lU.join(",")}`, ...null !== (jU = null === eU || void 0 === eU ? void 0 : eU.events.lines()) && void 0 !== jU ? jU : []].join("\n")
      }
      toJson(UU, jU) {
        var eU;
        const FU = UU - 6e4,
          OU = this.rings,
          pU = function(UU, jU) {
            var eU;
            let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const OU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.rows(nU, FU)) && void 0 !== eU ? eU : [];
            return {
              columns: jU,
              fromMs: 0 === OU.length ? null : OU[0][nU],
              rows: OU
            }
          };
        return {
          version: nU.b,
          client: null !== (eU = this.startedClient) && void 0 !== eU ? eU : "not started",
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
          el: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...jU,
          outcomes: TU,
          frameKinds: wU,
          changes: qU,
          lookSteps: pU(null === OU || void 0 === OU ? void 0 : OU.steps, AU),
          mouseMoves: pU(null === OU || void 0 === OU ? void 0 : OU.events, lU, 1),
          frames: pU(null === OU || void 0 === OU ? void 0 : OU.frames, JU),
          cameraSets: pU(null === OU || void 0 === OU ? void 0 : OU.cameraSets, WU),
          pageChanges: pU(null === OU || void 0 === OU ? void 0 : OU.changes, aU)
        }
      }
      save(UU) {
        const jU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, FU.e)(new Blob([jU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42078: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      LOOK_DEBUG_HEADER: () => qU,
      endLookDebugTake: () => zU,
      noteLookDroppedCopy: () => fU,
      saveLookCapture: () => tU,
      startLookDebug: () => aU
    });
    var nU = eU(7970),
      FU = eU(1731),
      OU = eU(2641);
    const pU = new Map(Object.entries(nU.k).map((UU => {
      let [jU, eU] = UU;
      return [eU, jU]
    })));

    function KU(UU) {
      return (0, OU.s)(UU).toFixed(1)
    }

    function TU(UU, jU) {
      return `camera set by ${pU.get(UU[jU+1])}: heading ${`${KU(UU[jU+2])} -> ${KU(UU[jU+4])}`} deg, pitch ${`${KU(UU[jU+3])} -> ${KU(UU[jU+5])}`} deg, at ${UU[jU].toFixed(1)} ms`
    }
    var wU = eU(42082);
    const qU = 2;

    function uU(UU) {
      return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
    }

    function AU(UU) {
      return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
    }
    class lU {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.IjU = 0, this.pastLimit = 0, this.lockSkips = 0, this.pl = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.IjU > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.IjU > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class JU {
      constructor() {
        var UU = this;
        this.topicOn = (0, FU.k)("look"), this.remote = (0, FU.n)(), this.tally = new lU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(jU) {
          let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (wU.i.step(jU, eU), !UU.topicOn) return;
          const nU = jU[eU],
            FU = jU[eU + 1],
            OU = jU[eU + 2],
            pU = jU[eU + 3],
            KU = jU[eU + 4],
            TU = jU[eU + 5],
            qU = jU[eU + 6],
            lU = jU[eU + 7],
            JU = jU[eU + 8],
            WU = jU[eU + 9],
            aU = UU.tally;
          switch (aU.frames++, aU.menuFrames += jU[eU + 10], aU.frozenFrames += jU[eU + 11], aU.locklessFrames += jU[eU + 12], aU.unpointedDrops += jU[eU + 13], aU.menuDrops += jU[eU + 14], aU.frozenDrops += jU[eU + 15], qU) {
            case wU.h.idle:
              return void aU.idle++;
            case wU.h.pl:
              return void aU.pl++;
            case wU.h.GjU:
              return aU.lockSkips++, void(0 === OU && 0 === pU || UU.outlier(`lock skip dropped raw (${uU(OU)}, ${uU(pU)}) at ${AU(nU)} ms`))
          }
          aU.looked++, Number.isFinite(FU) && (aU.dtMin = Math.min(aU.dtMin, FU), aU.dtMax = Math.max(aU.dtMax, FU), aU.dtSum += FU, FU > 0 && (aU.peakRate = Math.max(aU.peakRate, Math.hypot(KU, TU) / FU))), aU.raw[0] += OU, aU.raw[1] += pU, 0 === OU && 0 === pU || aU.rawFrames++, aU.turned[0] += KU, aU.turned[1] += TU;
          const zU = Math.abs(OU) > WU || Math.abs(pU) > WU,
            fU = `raw (${uU(OU)}, ${uU(pU)}) over ${AU(FU)} ms, limit ${uU(WU)}, filter v (${lU.toFixed(3)}, ${JU.toFixed(3)}) px/ms, at ${AU(nU)} ms`;
          qU === wU.h.IjU ? (aU.IjU++, UU.outlier(`spike put right: ${fU} -> turned (${uU(KU)}, ${uU(TU)})`)) : zU ? (aU.pastLimit++, UU.outlier(`kept past limit: ${fU}`)) : FU > 50 && (aU.longFrames++, UU.remote || UU.outlier(`long frame: ${fU}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = UU => {
          this.pointerType = UU.pointerType, this.pointerMoved = "pointermove" === UU.type
        }, this.onMouseMove = UU => {
          var jU;
          const eU = null !== document.pointerLockElement;
          if (wU.i.mouseMove(UU, eU), !this.topicOn) return;
          const nU = this.tally,
            {
              movementX: FU,
              movementY: OU
            } = UU;
          nU.events++, nU.pointers.set(this.pointerType, (null !== (jU = nU.pointers.get(this.pointerType)) && void 0 !== jU ? jU : 0) + 1);
          const pU = Math.max(Math.abs(FU), Math.abs(OU));
          nU.eventMax = Math.max(nU.eventMax, pU), pU > 0 && ("touch" !== this.pointerType || this.pointerMoved) && nU.pointerMoves++, pU >= 200 && (nU.bigEvents++, this.eventOutlier(`big mousemove (${FU}, ${OU}) at ${AU(UU.timeStamp)} ms, lock ${eU?"held":"free"}`))
        }, this.onLockChange = () => {
          const UU = document.pointerLockElement;
          UU ? wU.i.lockGained() : wU.i.change(wU.b.lockLost), this.topicOn && (0, FU.h)("look", `pointer lock ${UU?`gained (${UU.tagName.toLowerCase()})`:"lost"} at ${AU(performance.now())} ms`)
        }, this.onLockError = () => {
          wU.i.change(wU.b.lockError), this.topicOn && (0, FU.h)("look", `pointer lock request failed at ${AU(performance.now())} ms`)
        }, this.onVisibility = () => {
          wU.i.change("hidden" === document.visibilityState ? wU.b.hidden : wU.b.visible), this.topicOn && (0, FU.h)("look", `page ${document.visibilityState} at ${AU(performance.now())} ms`)
        }, this.onFocus = () => {
          wU.i.change(wU.b.focus)
        }, this.onBlur = () => {
          wU.i.change(wU.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const UU = this.tally;
          if (this.tally = new lU, !UU.moved()) return;
          if (this.remote && !UU.hasEvent()) {
            const jU = performance.now();
            if (!UU.unlooked() || jU - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = jU
          }
          const jU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
            eU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===wU.i.client?`, ${UU.pl} carried`:""})`, `dt avg ${AU(jU)} min ${AU(UU.dtMin)} max ${AU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${uU(UU.eventMax)} px, ${UU.bigEvents} big)`, `raw (${uU(UU.raw[0])}, ${uU(UU.raw[1])}) turned (${uU(UU.turned[0])}, ${uU(UU.turned[1])})`, `peak ${UU.peakRate.toFixed(2)} px/ms`, `put right ${UU.IjU}, past limit ${UU.pastLimit}, lock skips ${UU.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          UU.dropped > 0 && eU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && eU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && eU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && eU.push(`${UU.lost} records lost`), UU.suppressed > 0 && eU.push(`${UU.suppressed} outlier lines not shown`), (0, FU.h)("look", `1s: ${eU.join("; ")}`);
          const nU = [];
          UU.events > 0 && nU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[jU,eU]=UU;return`${jU} ${eU}`})).join(", ")}`), "wasm" === wU.i.client && nU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unpointed ${UU.unpointedDrops}, menu ${UU.menuDrops}, frozen ${UU.frozenDrops}`), nU.length > 0 && (!this.remote || UU.inputWorthLogging()) && (0, FU.h)("look", `1s input: ${nU.join("; ")}`)
        }
      }
      start(UU, jU) {
        if (wU.i.start(UU, null !== document.pointerLockElement), this.takes = jU, this.topicOn) {
          const {
            screen: jU
          } = window;
          (0, FU.h)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${jU.width}x${jU.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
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
          this.topicOn && !this.remote && (0, FU.g)("look", (() => wU.i.dumpText()))
        }
      }
      outlier(UU) {
        const jU = this.tally;
        jU.outliers >= 20 ? jU.suppressed++ : (jU.outliers++, (0, FU.h)("look", UU))
      }
      eventOutlier(UU) {
        const jU = this.tally;
        jU.eventLines >= 10 ? jU.suppressed++ : (jU.eventLines++, (0, FU.h)("look", UU))
      }
      takeRecords() {
        if (null === this.takes) return;
        const UU = this.takes.look();
        if (UU.length >= qU) {
          this.counted(wU.b.stepsLost, UU[0]), this.counted(wU.b.droppedCopies, UU[1]);
          for (let jU = qU; jU + wU.f <= UU.length; jU += wU.f) this.record(UU, jU)
        }
        const jU = this.takes.cameraSets();
        if (jU.length >= nU.d) {
          this.counted(wU.b.cameraSetsLost, jU[0]);
          for (let UU = nU.d; UU + nU.f <= jU.length; UU += nU.f) wU.i.cameraSet(jU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(TU(jU, UU)))
        }
      }
      droppedCopy() {
        this.counted(wU.b.droppedCopies, 1)
      }
      counted(UU, jU) {
        if (0 === jU) return;
        if (wU.i.change(UU, jU), !this.topicOn) return;
        const eU = this.tally;
        UU === wU.b.droppedCopies ? eU.dropped += jU : UU === wU.b.stepsLost ? eU.lost += jU : eU.cameraSetsLost += jU
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let WU = null;

    function aU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return WU ??= new JU, WU.start(UU, jU), WU.record
    }

    function zU() {
      var UU;
      null === (UU = WU) || void 0 === UU || UU.endTake()
    }

    function fU() {
      var UU;
      null === (UU = WU) || void 0 === UU || UU.droppedCopy()
    }
    async function tU(UU) {
      var jU;
      null === (jU = WU) || void 0 === jU || jU.takeRecords();
      const {
        clientHintsRead: nU,
        debugDeviceLines: FU
      } = await eU.e(39).then((() => eU(10496)));
      await nU, wU.i.save({
        ...UU,
        device: FU()
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);