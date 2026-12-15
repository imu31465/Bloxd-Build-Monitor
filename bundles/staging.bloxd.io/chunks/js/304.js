export const id = 304;
export const ids = [304];
export const modules = {
  41004: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      f: () => dO,
      j: () => HO,
      m: () => BO,
      q: () => RO
    });
    var kO = EO(696),
      LO = EO(2175),
      zO = EO(7271);
    class nO {
      constructor(OO, yO) {
        this.width = OO, this.capacity = yO, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(OO * yO)
      }
      push(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = this.data,
          kO = this.next * this.width;
        for (let LO = 0; LO < this.width; LO++) EO[kO + LO] = OO[yO + LO];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const EO = [],
          kO = (this.next - this.size + this.capacity) % this.capacity;
        for (let LO = 0; LO < this.size; LO++) {
          const zO = (kO + LO) % this.capacity * this.width;
          this.data[zO + OO] >= yO && EO.push(Array.from(this.data.subarray(zO, zO + this.width)))
        }
        return EO
      }
      lines() {
        return this.rows().map((OO => OO.join(",")))
      }
    }
    const dO = 16,
      BO = {
        idle: 0,
        hh: 1,
        AyO: 2,
        eyO: 3,
        AV: 4
      },
      HO = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      QO = {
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
      hO = 12e3,
      VO = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      tO = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      gO = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      wO = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      bO = ["nowMs", "change", "count"];

    function DO(OO) {
      return "js" === OO ? QO.jsClient : QO.wasmClient
    }
    class UO {
      constructor() {
        this.steps = new nO(dO, hO), this.events = new nO(tO.length, hO), this.frames = new nO(gO.length, hO), this.cameraSets = new nO(zO.e, 256), this.changes = new nO(bO.length, 256)
      }
    }
    const RO = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(tO.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(OO, yO) {
        this.startedClient = OO, this.startedAtMs = performance.now(), null !== this.rings ? this.change(DO(OO)) : yO && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(QO.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new UO, null !== this.startedClient && this.changeAt(this.startedAtMs, DO(this.startedClient), 1))
      }
      step(OO, yO) {
        var EO;
        OO[yO + 6] !== BO.AV && (null === (EO = this.rings) || void 0 === EO || EO.steps.push(OO, yO))
      }
      cameraSet(OO, yO) {
        var EO;
        null === (EO = this.rings) || void 0 === EO || EO.cameraSets.push(OO, yO)
      }
      mouseMove(OO, yO) {
        const EO = this.rings;
        if (null === EO) return;
        const kO = this.sample;
        kO[0] = OO.timeStamp, kO[1] = performance.now(), kO[2] = OO.movementX, kO[3] = OO.movementY, kO[4] = yO ? 1 : 0, EO.events.push(kO)
      }
      frame(OO, yO, EO, kO) {
        const LO = this.rings;
        if (null === LO || kO === HO.none) return;
        const zO = this.sample;
        zO[0] = performance.now(), zO[1] = OO, zO[2] = yO, zO[3] = EO, zO[4] = kO, LO.frames.push(zO)
      }
      change(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), OO, yO)
      }
      changeAt(OO, yO, EO) {
        const kO = this.rings;
        if (null === kO) return;
        const LO = this.sample;
        LO[0] = OO, LO[1] = yO, LO[2] = EO, kO.changes.push(LO)
      }
      dumpText() {
        var OO, yO;
        const EO = this.rings;
        return [`look records (${this.startedClient}): ${VO.join(",")}`, ...null !== (OO = null === EO || void 0 === EO ? void 0 : EO.steps.lines()) && void 0 !== OO ? OO : [], `mousemove events: ${tO.join(",")}`, ...null !== (yO = null === EO || void 0 === EO ? void 0 : EO.events.lines()) && void 0 !== yO ? yO : []].join("\n")
      }
      toJson(OO, yO) {
        var EO;
        const LO = OO - 6e4,
          zO = this.rings,
          nO = function(OO, yO) {
            var EO;
            let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const zO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.rows(kO, LO)) && void 0 !== EO ? EO : [];
            return {
              columns: yO,
              fromMs: 0 === zO.length ? null : zO[0][kO],
              rows: zO
            }
          };
        return {
          version: kO.b,
          client: null !== (EO = this.startedClient) && void 0 !== EO ? EO : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: OO,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          aV: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...yO,
          outcomes: BO,
          frameKinds: HO,
          changes: QO,
          lookSteps: nO(null === zO || void 0 === zO ? void 0 : zO.steps, VO),
          mouseMoves: nO(null === zO || void 0 === zO ? void 0 : zO.events, tO, 1),
          frames: nO(null === zO || void 0 === zO ? void 0 : zO.frames, gO),
          cameraSets: nO(null === zO || void 0 === zO ? void 0 : zO.cameraSets, wO),
          pageChanges: nO(null === zO || void 0 === zO ? void 0 : zO.changes, bO)
        }
      }
      save(OO) {
        const yO = JSON.stringify(this.toJson(performance.now(), OO));
        (0, LO.e)(new Blob([yO], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40995: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LOOK_DEBUG_HEADER: () => QO,
      endLookDebugTake: () => DO,
      noteLookDroppedCopy: () => UO,
      saveLookCapture: () => RO,
      startLookDebug: () => bO
    });
    var kO = EO(7271),
      LO = EO(1527),
      zO = EO(2382);
    const nO = new Map(Object.entries(kO.j).map((OO => {
      let [yO, EO] = OO;
      return [EO, yO]
    })));

    function dO(OO) {
      return (0, zO.w)(OO).toFixed(1)
    }

    function BO(OO, yO) {
      return `camera set by ${nO.get(OO[yO+1])}: heading ${`${dO(OO[yO+2])} -> ${dO(OO[yO+4])}`} deg, pitch ${`${dO(OO[yO+3])} -> ${dO(OO[yO+5])}`} deg, at ${OO[yO].toFixed(1)} ms`
    }
    var HO = EO(41004);
    const QO = 2;

    function hO(OO) {
      return Number.isFinite(OO) ? String(Math.round(10 * OO) / 10) : String(OO)
    }

    function VO(OO) {
      return Number.isFinite(OO) ? OO.toFixed(1) : String(OO)
    }
    class tO {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.AyO = 0, this.pastLimit = 0, this.lockSkips = 0, this.AV = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.AyO > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.AyO > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class gO {
      constructor() {
        var OO = this;
        this.topicOn = (0, LO.n)("look"), this.remote = (0, LO.p)(), this.tally = new tO, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(yO) {
          let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (HO.q.step(yO, EO), !OO.topicOn) return;
          const kO = yO[EO],
            LO = yO[EO + 1],
            zO = yO[EO + 2],
            nO = yO[EO + 3],
            dO = yO[EO + 4],
            BO = yO[EO + 5],
            QO = yO[EO + 6],
            tO = yO[EO + 7],
            gO = yO[EO + 8],
            wO = yO[EO + 9],
            bO = OO.tally;
          switch (bO.frames++, bO.menuFrames += yO[EO + 10], bO.frozenFrames += yO[EO + 11], bO.locklessFrames += yO[EO + 12], bO.unpointedDrops += yO[EO + 13], bO.menuDrops += yO[EO + 14], bO.frozenDrops += yO[EO + 15], QO) {
            case HO.m.idle:
              return void bO.idle++;
            case HO.m.AV:
              return void bO.AV++;
            case HO.m.eyO:
              return bO.lockSkips++, void(0 === zO && 0 === nO || OO.outlier(`lock skip dropped raw (${hO(zO)}, ${hO(nO)}) at ${VO(kO)} ms`))
          }
          bO.looked++, Number.isFinite(LO) && (bO.dtMin = Math.min(bO.dtMin, LO), bO.dtMax = Math.max(bO.dtMax, LO), bO.dtSum += LO, LO > 0 && (bO.peakRate = Math.max(bO.peakRate, Math.hypot(dO, BO) / LO))), bO.raw[0] += zO, bO.raw[1] += nO, 0 === zO && 0 === nO || bO.rawFrames++, bO.turned[0] += dO, bO.turned[1] += BO;
          const DO = Math.abs(zO) > wO || Math.abs(nO) > wO,
            UO = `raw (${hO(zO)}, ${hO(nO)}) over ${VO(LO)} ms, limit ${hO(wO)}, filter v (${tO.toFixed(3)}, ${gO.toFixed(3)}) px/ms, at ${VO(kO)} ms`;
          QO === HO.m.AyO ? (bO.AyO++, OO.outlier(`spike put right: ${UO} -> turned (${hO(dO)}, ${hO(BO)})`)) : DO ? (bO.pastLimit++, OO.outlier(`kept past limit: ${UO}`)) : LO > 50 && (bO.longFrames++, OO.remote || OO.outlier(`long frame: ${UO}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = OO => {
          this.pointerType = OO.pointerType, this.pointerMoved = "pointermove" === OO.type
        }, this.onMouseMove = OO => {
          var yO;
          const EO = null !== document.pointerLockElement;
          if (HO.q.mouseMove(OO, EO), !this.topicOn) return;
          const kO = this.tally,
            {
              movementX: LO,
              movementY: zO
            } = OO;
          kO.events++, kO.pointers.set(this.pointerType, (null !== (yO = kO.pointers.get(this.pointerType)) && void 0 !== yO ? yO : 0) + 1);
          const nO = Math.max(Math.abs(LO), Math.abs(zO));
          kO.eventMax = Math.max(kO.eventMax, nO), nO > 0 && ("touch" !== this.pointerType || this.pointerMoved) && kO.pointerMoves++, nO >= 200 && (kO.bigEvents++, this.eventOutlier(`big mousemove (${LO}, ${zO}) at ${VO(OO.timeStamp)} ms, lock ${EO?"held":"free"}`))
        }, this.onLockChange = () => {
          const OO = document.pointerLockElement;
          OO ? HO.q.lockGained() : HO.q.change(HO.b.lockLost), this.topicOn && (0, LO.j)("look", `pointer lock ${OO?`gained (${OO.tagName.toLowerCase()})`:"lost"} at ${VO(performance.now())} ms`)
        }, this.onLockError = () => {
          HO.q.change(HO.b.lockError), this.topicOn && (0, LO.j)("look", `pointer lock request failed at ${VO(performance.now())} ms`)
        }, this.onVisibility = () => {
          HO.q.change("hidden" === document.visibilityState ? HO.b.hidden : HO.b.visible), this.topicOn && (0, LO.j)("look", `page ${document.visibilityState} at ${VO(performance.now())} ms`)
        }, this.onFocus = () => {
          HO.q.change(HO.b.focus)
        }, this.onBlur = () => {
          HO.q.change(HO.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const OO = this.tally;
          if (this.tally = new tO, !OO.moved()) return;
          if (this.remote && !OO.hasEvent()) {
            const yO = performance.now();
            if (!OO.unlooked() || yO - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = yO
          }
          const yO = OO.looked > 0 ? OO.dtSum / OO.looked : NaN,
            EO = [`${OO.frames} frames (${OO.looked} looked, ${OO.idle} idle${"wasm"===HO.q.client?`, ${OO.AV} carried`:""})`, `dt avg ${VO(yO)} min ${VO(OO.dtMin)} max ${VO(OO.dtMax)}, ${OO.longFrames} long`, `${OO.events} mousemoves (max ${hO(OO.eventMax)} px, ${OO.bigEvents} big)`, `raw (${hO(OO.raw[0])}, ${hO(OO.raw[1])}) turned (${hO(OO.turned[0])}, ${hO(OO.turned[1])})`, `peak ${OO.peakRate.toFixed(2)} px/ms`, `put right ${OO.AyO}, past limit ${OO.pastLimit}, lock skips ${OO.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          OO.dropped > 0 && EO.push(`${OO.dropped} doubled spike copies dropped`), OO.cameraSets > 0 && EO.push(`${OO.cameraSets} camera sets`), OO.cameraSetsLost > 0 && EO.push(`${OO.cameraSetsLost} camera set records lost`), OO.lost > 0 && EO.push(`${OO.lost} records lost`), OO.suppressed > 0 && EO.push(`${OO.suppressed} outlier lines not shown`), (0, LO.j)("look", `1s: ${EO.join("; ")}`);
          const kO = [];
          OO.events > 0 && kO.push(`moves by pointer: ${Array.from(OO.pointers,(OO=>{let[yO,EO]=OO;return`${yO} ${EO}`})).join(", ")}`), "wasm" === HO.q.client && kO.push(`menu ${OO.menuFrames}, frozen ${OO.frozenFrames}, lockless ${OO.locklessFrames} frames`, `moves dropped: unpointed ${OO.unpointedDrops}, menu ${OO.menuDrops}, frozen ${OO.frozenDrops}`), kO.length > 0 && (!this.remote || OO.inputWorthLogging()) && (0, LO.j)("look", `1s input: ${kO.join("; ")}`)
        }
      }
      start(OO, yO) {
        if (HO.q.start(OO, null !== document.pointerLockElement), this.takes = yO, this.topicOn) {
          const {
            screen: yO
          } = window;
          (0, LO.j)("look", `start: ${OO} client, dpr ${window.devicePixelRatio}, screen ${yO.width}x${yO.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const OO of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(OO, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, LO.g)("look", (() => HO.q.dumpText()))
        }
      }
      outlier(OO) {
        const yO = this.tally;
        yO.outliers >= 20 ? yO.suppressed++ : (yO.outliers++, (0, LO.j)("look", OO))
      }
      eventOutlier(OO) {
        const yO = this.tally;
        yO.eventLines >= 10 ? yO.suppressed++ : (yO.eventLines++, (0, LO.j)("look", OO))
      }
      takeRecords() {
        if (null === this.takes) return;
        const OO = this.takes.look();
        if (OO.length >= QO) {
          this.counted(HO.b.stepsLost, OO[0]), this.counted(HO.b.droppedCopies, OO[1]);
          for (let yO = QO; yO + HO.f <= OO.length; yO += HO.f) this.record(OO, yO)
        }
        const yO = this.takes.cameraSets();
        if (yO.length >= kO.d) {
          this.counted(HO.b.cameraSetsLost, yO[0]);
          for (let OO = kO.d; OO + kO.e <= yO.length; OO += kO.e) HO.q.cameraSet(yO, OO), this.topicOn && (this.tally.cameraSets++, this.outlier(BO(yO, OO)))
        }
      }
      droppedCopy() {
        this.counted(HO.b.droppedCopies, 1)
      }
      counted(OO, yO) {
        if (0 === yO) return;
        if (HO.q.change(OO, yO), !this.topicOn) return;
        const EO = this.tally;
        OO === HO.b.droppedCopies ? EO.dropped += yO : OO === HO.b.stepsLost ? EO.lost += yO : EO.cameraSetsLost += yO
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let wO = null;

    function bO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return wO ??= new gO, wO.start(OO, yO), wO.record
    }

    function DO() {
      var OO;
      null === (OO = wO) || void 0 === OO || OO.endTake()
    }

    function UO() {
      var OO;
      null === (OO = wO) || void 0 === OO || OO.droppedCopy()
    }
    async function RO(OO) {
      var yO;
      null === (yO = wO) || void 0 === yO || yO.takeRecords();
      const {
        clientHintsRead: kO,
        debugDeviceLines: LO
      } = await EO.e(39).then((() => EO(9277)));
      await kO, HO.q.save({
        ...OO,
        device: LO()
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);