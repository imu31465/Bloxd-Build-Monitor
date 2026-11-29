export const id = 251;
export const ids = [251];
export const modules = {
  37805: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => oX,
      i: () => LX,
      j: () => iX,
      k: () => TX
    });
    var fX = CX(691),
      aX = CX(1939),
      nX = CX(5538);
    class AX {
      constructor(XX, RX) {
        this.width = XX, this.dh = RX, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(XX * RX)
      }
      push(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = this.data,
          fX = this.next * this.width;
        for (let aX = 0; aX < this.width; aX++) CX[fX + aX] = XX[RX + aX];
        this.next = (this.next + 1) % this.dh, this.size = Math.min(this.size + 1, this.dh)
      }
      rows() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const CX = [],
          fX = (this.next - this.size + this.dh) % this.dh;
        for (let aX = 0; aX < this.size; aX++) {
          const nX = (fX + aX) % this.dh * this.width;
          this.data[nX + XX] >= RX && CX.push(Array.from(this.data.subarray(nX, nX + this.width)))
        }
        return CX
      }
      lines() {
        return this.rows().map((XX => XX.join(",")))
      }
    }
    const oX = 10,
      iX = {
        idle: 0,
        Td: 1,
        YF: 2,
        Xx: 3,
        Fe: 4
      },
      LX = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      cX = {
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
      dX = 12e3,
      hX = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      PX = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      GX = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      NX = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eX = ["nowMs", "change", "count"];

    function bX(XX) {
      return "js" === XX ? cX.jsClient : cX.wasmClient
    }
    class QX {
      constructor() {
        this.steps = new AX(oX, dX), this.events = new AX(PX.length, dX), this.frames = new AX(GX.length, dX), this.cameraSets = new AX(nX.f, 256), this.changes = new AX(eX.length, 256)
      }
    }
    const TX = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(PX.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(XX, RX) {
        this.startedClient = XX, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bX(XX)) : RX && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(cX.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new QX, null !== this.startedClient && this.changeAt(this.startedAtMs, bX(this.startedClient), 1))
      }
      step(XX, RX) {
        var CX;
        XX[RX + 6] !== iX.Fe && (null === (CX = this.rings) || void 0 === CX || CX.steps.push(XX, RX))
      }
      cameraSet(XX, RX) {
        var CX;
        null === (CX = this.rings) || void 0 === CX || CX.cameraSets.push(XX, RX)
      }
      mouseMove(XX, RX) {
        const CX = this.rings;
        if (null === CX) return;
        const fX = this.sample;
        fX[0] = XX.timeStamp, fX[1] = performance.now(), fX[2] = XX.movementX, fX[3] = XX.movementY, fX[4] = RX ? 1 : 0, CX.events.push(fX)
      }
      frame(XX, RX, CX, fX) {
        const aX = this.rings;
        if (null === aX || fX === LX.none) return;
        const nX = this.sample;
        nX[0] = performance.now(), nX[1] = XX, nX[2] = RX, nX[3] = CX, nX[4] = fX, aX.frames.push(nX)
      }
      change(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), XX, RX)
      }
      changeAt(XX, RX, CX) {
        const fX = this.rings;
        if (null === fX) return;
        const aX = this.sample;
        aX[0] = XX, aX[1] = RX, aX[2] = CX, fX.changes.push(aX)
      }
      dumpText() {
        var XX, RX;
        const CX = this.rings;
        return [`look records (${this.startedClient}): ${hX.join(",")}`, ...null !== (XX = null === CX || void 0 === CX ? void 0 : CX.steps.lines()) && void 0 !== XX ? XX : [], `mousemove events: ${PX.join(",")}`, ...null !== (RX = null === CX || void 0 === CX ? void 0 : CX.events.lines()) && void 0 !== RX ? RX : []].join("\n")
      }
      toJson(XX, RX) {
        var CX;
        const aX = XX - 6e4,
          nX = this.rings,
          AX = function(XX, RX) {
            var CX;
            let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const nX = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.rows(fX, aX)) && void 0 !== CX ? CX : [];
            return {
              columns: RX,
              fromMs: 0 === nX.length ? null : nX[0][fX],
              rows: nX
            }
          };
        return {
          version: fX.c,
          client: null !== (CX = this.startedClient) && void 0 !== CX ? CX : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: XX,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Lb: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...RX,
          outcomes: iX,
          frameKinds: LX,
          changes: cX,
          lookSteps: AX(null === nX || void 0 === nX ? void 0 : nX.steps, hX),
          mouseMoves: AX(null === nX || void 0 === nX ? void 0 : nX.events, PX, 1),
          frames: AX(null === nX || void 0 === nX ? void 0 : nX.frames, GX),
          cameraSets: AX(null === nX || void 0 === nX ? void 0 : nX.cameraSets, NX),
          pageChanges: AX(null === nX || void 0 === nX ? void 0 : nX.changes, eX)
        }
      }
      save(XX) {
        const RX = JSON.stringify(this.toJson(performance.now(), XX));
        (0, aX.c)(new Blob([RX], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  37799: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      LOOK_DEBUG_HEADER: () => cX,
      endLookDebugTake: () => bX,
      noteLookDroppedCopy: () => QX,
      saveLookCapture: () => TX,
      startLookDebug: () => eX
    });
    var fX = CX(5538),
      aX = CX(3947),
      nX = CX(2110);
    const AX = new Map(Object.entries(fX.n).map((XX => {
      let [RX, CX] = XX;
      return [CX, RX]
    })));

    function oX(XX) {
      return (0, nX.D)(XX).toFixed(1)
    }

    function iX(XX, RX) {
      return `camera set by ${AX.get(XX[RX+1])}: heading ${`${oX(XX[RX+2])} -> ${oX(XX[RX+4])}`} deg, pitch ${`${oX(XX[RX+3])} -> ${oX(XX[RX+5])}`} deg, at ${XX[RX].toFixed(1)} ms`
    }
    var LX = CX(37805);
    const cX = 2;

    function dX(XX) {
      return Number.isFinite(XX) ? String(Math.round(10 * XX) / 10) : String(XX)
    }

    function hX(XX) {
      return Number.isFinite(XX) ? XX.toFixed(1) : String(XX)
    }
    class PX {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.YF = 0, this.pastLimit = 0, this.lockSkips = 0, this.Fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.YF > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.YF > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class GX {
      constructor() {
        var XX = this;
        this.topicOn = (0, aX.r)("look"), this.remote = (0, aX.t)(), this.tally = new PX, this.takes = null, this.started = !1, this.record = function(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (LX.k.step(RX, CX), !XX.topicOn) return;
          const fX = RX[CX],
            aX = RX[CX + 1],
            nX = RX[CX + 2],
            AX = RX[CX + 3],
            oX = RX[CX + 4],
            iX = RX[CX + 5],
            cX = RX[CX + 6],
            PX = RX[CX + 7],
            GX = RX[CX + 8],
            NX = RX[CX + 9],
            eX = XX.tally;
          switch (eX.frames++, cX) {
            case LX.j.idle:
              return void eX.idle++;
            case LX.j.Fe:
              return void eX.Fe++;
            case LX.j.Xx:
              return eX.lockSkips++, void(0 === nX && 0 === AX || XX.outlier(`lock skip dropped raw (${dX(nX)}, ${dX(AX)}) at ${hX(fX)} ms`))
          }
          eX.looked++, Number.isFinite(aX) && (eX.dtMin = Math.min(eX.dtMin, aX), eX.dtMax = Math.max(eX.dtMax, aX), eX.dtSum += aX, aX > 0 && (eX.peakRate = Math.max(eX.peakRate, Math.hypot(oX, iX) / aX))), eX.raw[0] += nX, eX.raw[1] += AX, eX.turned[0] += oX, eX.turned[1] += iX;
          const bX = Math.abs(nX) > NX || Math.abs(AX) > NX,
            QX = `raw (${dX(nX)}, ${dX(AX)}) over ${hX(aX)} ms, limit ${dX(NX)}, filter v (${PX.toFixed(3)}, ${GX.toFixed(3)}) px/ms, at ${hX(fX)} ms`;
          cX === LX.j.YF ? (eX.YF++, XX.outlier(`spike put right: ${QX} -> turned (${dX(oX)}, ${dX(iX)})`)) : bX ? (eX.pastLimit++, XX.outlier(`kept past limit: ${QX}`)) : aX > 50 && (eX.longFrames++, XX.remote || XX.outlier(`long frame: ${QX}, turned in full`))
        }, this.onMouseMove = XX => {
          const RX = null !== document.pointerLockElement;
          if (LX.k.mouseMove(XX, RX), !this.topicOn) return;
          const CX = this.tally,
            {
              movementX: fX,
              movementY: aX
            } = XX;
          CX.events++;
          const nX = Math.max(Math.abs(fX), Math.abs(aX));
          CX.eventMax = Math.max(CX.eventMax, nX), nX >= 200 && (CX.bigEvents++, this.eventOutlier(`big mousemove (${fX}, ${aX}) at ${hX(XX.timeStamp)} ms, lock ${RX?"ii":"free"}`))
        }, this.onLockChange = () => {
          const XX = document.pointerLockElement;
          XX ? LX.k.lockGained() : LX.k.change(LX.e.lockLost), this.topicOn && (0, aX.n)("look", `pointer lock ${XX?`gained (${XX.tagName.toLowerCase()})`:"lost"} at ${hX(performance.now())} ms`)
        }, this.onLockError = () => {
          LX.k.change(LX.e.lockError), this.topicOn && (0, aX.n)("look", `pointer lock request failed at ${hX(performance.now())} ms`)
        }, this.onVisibility = () => {
          LX.k.change("hidden" === document.visibilityState ? LX.e.hidden : LX.e.visible), this.topicOn && (0, aX.n)("look", `page ${document.visibilityState} at ${hX(performance.now())} ms`)
        }, this.onFocus = () => {
          LX.k.change(LX.e.focus)
        }, this.onBlur = () => {
          LX.k.change(LX.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const XX = this.tally;
          if (this.tally = new PX, !XX.moved() || this.remote && !XX.hasEvent()) return;
          const RX = XX.looked > 0 ? XX.dtSum / XX.looked : NaN,
            CX = [`${XX.frames} frames (${XX.looked} looked, ${XX.idle} idle${"wasm"===LX.k.client?`, ${XX.Fe} carried`:""})`, `dt avg ${hX(RX)} min ${hX(XX.dtMin)} max ${hX(XX.dtMax)}, ${XX.longFrames} long`, `${XX.events} mousemoves (max ${dX(XX.eventMax)} px, ${XX.bigEvents} big)`, `raw (${dX(XX.raw[0])}, ${dX(XX.raw[1])}) turned (${dX(XX.turned[0])}, ${dX(XX.turned[1])})`, `peak ${XX.peakRate.toFixed(2)} px/ms`, `put right ${XX.YF}, past limit ${XX.pastLimit}, lock skips ${XX.lockSkips}`, "lock " + (document.pointerLockElement ? "ii" : "free")];
          XX.dropped > 0 && CX.push(`${XX.dropped} doubled spike copies dropped`), XX.cameraSets > 0 && CX.push(`${XX.cameraSets} camera sets`), XX.cameraSetsLost > 0 && CX.push(`${XX.cameraSetsLost} camera set records lost`), XX.lost > 0 && CX.push(`${XX.lost} records lost`), XX.suppressed > 0 && CX.push(`${XX.suppressed} outlier lines not shown`), (0, aX.n)("look", `1s: ${CX.join("; ")}`)
        }
      }
      start(XX, RX) {
        if (LX.k.start(XX, null !== document.pointerLockElement), this.takes = RX, this.topicOn) {
          const {
            screen: RX
          } = window;
          (0, aX.n)("look", `start: ${XX} client, dpr ${window.devicePixelRatio}, screen ${RX.width}x${RX.height}, pointer lock ${document.pointerLockElement?"ii":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, aX.j)("look", (() => LX.k.dumpText())))
      }
      outlier(XX) {
        const RX = this.tally;
        RX.outliers >= 20 ? RX.suppressed++ : (RX.outliers++, (0, aX.n)("look", XX))
      }
      eventOutlier(XX) {
        const RX = this.tally;
        RX.eventLines >= 10 ? RX.suppressed++ : (RX.eventLines++, (0, aX.n)("look", XX))
      }
      takeRecords() {
        if (null === this.takes) return;
        const XX = this.takes.look();
        if (XX.length >= cX) {
          this.counted(LX.e.stepsLost, XX[0]), this.counted(LX.e.droppedCopies, XX[1]);
          for (let RX = cX; RX + LX.g <= XX.length; RX += LX.g) this.record(XX, RX)
        }
        const RX = this.takes.cameraSets();
        if (RX.length >= fX.e) {
          this.counted(LX.e.cameraSetsLost, RX[0]);
          for (let XX = fX.e; XX + fX.f <= RX.length; XX += fX.f) LX.k.cameraSet(RX, XX), this.topicOn && (this.tally.cameraSets++, this.outlier(iX(RX, XX)))
        }
      }
      droppedCopy() {
        this.counted(LX.e.droppedCopies, 1)
      }
      counted(XX, RX) {
        if (0 === RX) return;
        if (LX.k.change(XX, RX), !this.topicOn) return;
        const CX = this.tally;
        XX === LX.e.droppedCopies ? CX.dropped += RX : XX === LX.e.stepsLost ? CX.lost += RX : CX.cameraSetsLost += RX
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let NX = null;

    function eX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return NX ??= new GX, NX.start(XX, RX), NX.record
    }

    function bX() {
      var XX;
      null === (XX = NX) || void 0 === XX || XX.endTake()
    }

    function QX() {
      var XX;
      null === (XX = NX) || void 0 === XX || XX.droppedCopy()
    }
    async function TX(XX) {
      var RX;
      null === (RX = NX) || void 0 === RX || RX.takeRecords();
      const {
        clientHintsRead: fX,
        debugDeviceLines: aX
      } = await CX.e(35).then((() => CX(35354)));
      await fX, LX.k.save({
        ...XX,
        device: aX()
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);