export const id = 251;
export const ids = [251];
export const modules = {
  37858: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      e: () => PJ,
      i: () => FJ,
      m: () => xJ,
      p: () => jJ
    });
    var eJ = cJ(646),
      sJ = cJ(1892),
      nJ = cJ(5685);
    class WJ {
      constructor(JJ, ZJ) {
        this.width = JJ, this.tS = ZJ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(JJ * ZJ)
      }
      push(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = this.data,
          eJ = this.next * this.width;
        for (let sJ = 0; sJ < this.width; sJ++) cJ[eJ + sJ] = JJ[ZJ + sJ];
        this.next = (this.next + 1) % this.tS, this.size = Math.min(this.size + 1, this.tS)
      }
      rows() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const cJ = [],
          eJ = (this.next - this.size + this.tS) % this.tS;
        for (let sJ = 0; sJ < this.size; sJ++) {
          const nJ = (eJ + sJ) % this.tS * this.width;
          this.data[nJ + JJ] >= ZJ && cJ.push(Array.from(this.data.subarray(nJ, nJ + this.width)))
        }
        return cJ
      }
      lines() {
        return this.rows().map((JJ => JJ.join(",")))
      }
    }
    const PJ = 10,
      xJ = {
        idle: 0,
        Ih: 1,
        gM: 2,
        bM: 3,
        lg: 4
      },
      FJ = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      iJ = {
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
      hJ = 12e3,
      SJ = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      RJ = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      CJ = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      tJ = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      gJ = ["nowMs", "change", "count"];

    function pJ(JJ) {
      return "js" === JJ ? iJ.jsClient : iJ.wasmClient
    }
    class qJ {
      constructor() {
        this.steps = new WJ(PJ, hJ), this.events = new WJ(RJ.length, hJ), this.frames = new WJ(CJ.length, hJ), this.cameraSets = new WJ(nJ.h, 256), this.changes = new WJ(gJ.length, 256)
      }
    }
    const jJ = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(RJ.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(JJ, ZJ) {
        this.startedClient = JJ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(pJ(JJ)) : ZJ && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(iJ.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qJ, null !== this.startedClient && this.changeAt(this.startedAtMs, pJ(this.startedClient), 1))
      }
      step(JJ, ZJ) {
        var cJ;
        JJ[ZJ + 6] !== xJ.lg && (null === (cJ = this.rings) || void 0 === cJ || cJ.steps.push(JJ, ZJ))
      }
      cameraSet(JJ, ZJ) {
        var cJ;
        null === (cJ = this.rings) || void 0 === cJ || cJ.cameraSets.push(JJ, ZJ)
      }
      mouseMove(JJ, ZJ) {
        const cJ = this.rings;
        if (null === cJ) return;
        const eJ = this.sample;
        eJ[0] = JJ.timeStamp, eJ[1] = performance.now(), eJ[2] = JJ.movementX, eJ[3] = JJ.movementY, eJ[4] = ZJ ? 1 : 0, cJ.events.push(eJ)
      }
      frame(JJ, ZJ, cJ, eJ) {
        const sJ = this.rings;
        if (null === sJ || eJ === FJ.none) return;
        const nJ = this.sample;
        nJ[0] = performance.now(), nJ[1] = JJ, nJ[2] = ZJ, nJ[3] = cJ, nJ[4] = eJ, sJ.frames.push(nJ)
      }
      change(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), JJ, ZJ)
      }
      changeAt(JJ, ZJ, cJ) {
        const eJ = this.rings;
        if (null === eJ) return;
        const sJ = this.sample;
        sJ[0] = JJ, sJ[1] = ZJ, sJ[2] = cJ, eJ.changes.push(sJ)
      }
      dumpText() {
        var JJ, ZJ;
        const cJ = this.rings;
        return [`look records (${this.startedClient}): ${SJ.join(",")}`, ...null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.steps.lines()) && void 0 !== JJ ? JJ : [], `mousemove events: ${RJ.join(",")}`, ...null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.events.lines()) && void 0 !== ZJ ? ZJ : []].join("\n")
      }
      toJson(JJ, ZJ) {
        var cJ;
        const sJ = JJ - 6e4,
          nJ = this.rings,
          WJ = function(JJ, ZJ) {
            var cJ;
            let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const nJ = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.rows(eJ, sJ)) && void 0 !== cJ ? cJ : [];
            return {
              columns: ZJ,
              fromMs: 0 === nJ.length ? null : nJ[0][eJ],
              rows: nJ
            }
          };
        return {
          version: eJ.d,
          client: null !== (cJ = this.startedClient) && void 0 !== cJ ? cJ : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: JJ,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          tp: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ZJ,
          outcomes: xJ,
          frameKinds: FJ,
          changes: iJ,
          lookSteps: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.steps, SJ),
          mouseMoves: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.events, RJ, 1),
          frames: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.frames, CJ),
          cameraSets: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.cameraSets, tJ),
          pageChanges: WJ(null === nJ || void 0 === nJ ? void 0 : nJ.changes, gJ)
        }
      }
      save(JJ) {
        const ZJ = JSON.stringify(this.toJson(performance.now(), JJ));
        (0, sJ.b)(new Blob([ZJ], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  37849: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      LOOK_DEBUG_HEADER: () => iJ,
      endLookDebugTake: () => pJ,
      noteLookDroppedCopy: () => qJ,
      saveLookCapture: () => jJ,
      startLookDebug: () => gJ
    });
    var eJ = cJ(5685),
      sJ = cJ(4010),
      nJ = cJ(2040);
    const WJ = new Map(Object.entries(eJ.l).map((JJ => {
      let [ZJ, cJ] = JJ;
      return [cJ, ZJ]
    })));

    function PJ(JJ) {
      return (0, nJ.C)(JJ).toFixed(1)
    }

    function xJ(JJ, ZJ) {
      return `camera set by ${WJ.get(JJ[ZJ+1])}: heading ${`${PJ(JJ[ZJ+2])} -> ${PJ(JJ[ZJ+4])}`} deg, pitch ${`${PJ(JJ[ZJ+3])} -> ${PJ(JJ[ZJ+5])}`} deg, at ${JJ[ZJ].toFixed(1)} ms`
    }
    var FJ = cJ(37858);
    const iJ = 2;

    function hJ(JJ) {
      return Number.isFinite(JJ) ? String(Math.round(10 * JJ) / 10) : String(JJ)
    }

    function SJ(JJ) {
      return Number.isFinite(JJ) ? JJ.toFixed(1) : String(JJ)
    }
    class RJ {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.gM = 0, this.pastLimit = 0, this.lockSkips = 0, this.lg = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.gM > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.gM > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class CJ {
      constructor() {
        var JJ = this;
        this.topicOn = (0, sJ.r)("look"), this.remote = (0, sJ.t)(), this.tally = new RJ, this.takes = null, this.started = !1, this.record = function(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (FJ.p.step(ZJ, cJ), !JJ.topicOn) return;
          const eJ = ZJ[cJ],
            sJ = ZJ[cJ + 1],
            nJ = ZJ[cJ + 2],
            WJ = ZJ[cJ + 3],
            PJ = ZJ[cJ + 4],
            xJ = ZJ[cJ + 5],
            iJ = ZJ[cJ + 6],
            RJ = ZJ[cJ + 7],
            CJ = ZJ[cJ + 8],
            tJ = ZJ[cJ + 9],
            gJ = JJ.tally;
          switch (gJ.frames++, iJ) {
            case FJ.m.idle:
              return void gJ.idle++;
            case FJ.m.lg:
              return void gJ.lg++;
            case FJ.m.bM:
              return gJ.lockSkips++, void(0 === nJ && 0 === WJ || JJ.outlier(`lock skip dropped raw (${hJ(nJ)}, ${hJ(WJ)}) at ${SJ(eJ)} ms`))
          }
          gJ.looked++, Number.isFinite(sJ) && (gJ.dtMin = Math.min(gJ.dtMin, sJ), gJ.dtMax = Math.max(gJ.dtMax, sJ), gJ.dtSum += sJ, sJ > 0 && (gJ.peakRate = Math.max(gJ.peakRate, Math.hypot(PJ, xJ) / sJ))), gJ.raw[0] += nJ, gJ.raw[1] += WJ, gJ.turned[0] += PJ, gJ.turned[1] += xJ;
          const pJ = Math.abs(nJ) > tJ || Math.abs(WJ) > tJ,
            qJ = `raw (${hJ(nJ)}, ${hJ(WJ)}) over ${SJ(sJ)} ms, limit ${hJ(tJ)}, filter v (${RJ.toFixed(3)}, ${CJ.toFixed(3)}) px/ms, at ${SJ(eJ)} ms`;
          iJ === FJ.m.gM ? (gJ.gM++, JJ.outlier(`spike put right: ${qJ} -> turned (${hJ(PJ)}, ${hJ(xJ)})`)) : pJ ? (gJ.pastLimit++, JJ.outlier(`kept past limit: ${qJ}`)) : sJ > 50 && (gJ.longFrames++, JJ.remote || JJ.outlier(`long frame: ${qJ}, turned in full`))
        }, this.onMouseMove = JJ => {
          const ZJ = null !== document.pointerLockElement;
          if (FJ.p.mouseMove(JJ, ZJ), !this.topicOn) return;
          const cJ = this.tally,
            {
              movementX: eJ,
              movementY: sJ
            } = JJ;
          cJ.events++;
          const nJ = Math.max(Math.abs(eJ), Math.abs(sJ));
          cJ.eventMax = Math.max(cJ.eventMax, nJ), nJ >= 200 && (cJ.bigEvents++, this.eventOutlier(`big mousemove (${eJ}, ${sJ}) at ${SJ(JJ.timeStamp)} ms, lock ${ZJ?"xx":"free"}`))
        }, this.onLockChange = () => {
          const JJ = document.pointerLockElement;
          JJ ? FJ.p.lockGained() : FJ.p.change(FJ.d.lockLost), this.topicOn && (0, sJ.l)("look", `pointer lock ${JJ?`gained (${JJ.tagName.toLowerCase()})`:"lost"} at ${SJ(performance.now())} ms`)
        }, this.onLockError = () => {
          FJ.p.change(FJ.d.lockError), this.topicOn && (0, sJ.l)("look", `pointer lock request failed at ${SJ(performance.now())} ms`)
        }, this.onVisibility = () => {
          FJ.p.change("hidden" === document.visibilityState ? FJ.d.hidden : FJ.d.visible), this.topicOn && (0, sJ.l)("look", `page ${document.visibilityState} at ${SJ(performance.now())} ms`)
        }, this.onFocus = () => {
          FJ.p.change(FJ.d.focus)
        }, this.onBlur = () => {
          FJ.p.change(FJ.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const JJ = this.tally;
          if (this.tally = new RJ, !JJ.moved() || this.remote && !JJ.hasEvent()) return;
          const ZJ = JJ.looked > 0 ? JJ.dtSum / JJ.looked : NaN,
            cJ = [`${JJ.frames} frames (${JJ.looked} looked, ${JJ.idle} idle${"wasm"===FJ.p.client?`, ${JJ.lg} carried`:""})`, `dt avg ${SJ(ZJ)} min ${SJ(JJ.dtMin)} max ${SJ(JJ.dtMax)}, ${JJ.longFrames} long`, `${JJ.events} mousemoves (max ${hJ(JJ.eventMax)} px, ${JJ.bigEvents} big)`, `raw (${hJ(JJ.raw[0])}, ${hJ(JJ.raw[1])}) turned (${hJ(JJ.turned[0])}, ${hJ(JJ.turned[1])})`, `peak ${JJ.peakRate.toFixed(2)} px/ms`, `put right ${JJ.gM}, past limit ${JJ.pastLimit}, lock skips ${JJ.lockSkips}`, "lock " + (document.pointerLockElement ? "xx" : "free")];
          JJ.dropped > 0 && cJ.push(`${JJ.dropped} doubled spike copies dropped`), JJ.cameraSets > 0 && cJ.push(`${JJ.cameraSets} camera sets`), JJ.cameraSetsLost > 0 && cJ.push(`${JJ.cameraSetsLost} camera set records lost`), JJ.lost > 0 && cJ.push(`${JJ.lost} records lost`), JJ.suppressed > 0 && cJ.push(`${JJ.suppressed} outlier lines not shown`), (0, sJ.l)("look", `1s: ${cJ.join("; ")}`)
        }
      }
      start(JJ, ZJ) {
        if (FJ.p.start(JJ, null !== document.pointerLockElement), this.takes = ZJ, this.topicOn) {
          const {
            screen: ZJ
          } = window;
          (0, sJ.l)("look", `start: ${JJ} client, dpr ${window.devicePixelRatio}, screen ${ZJ.width}x${ZJ.height}, pointer lock ${document.pointerLockElement?"xx":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, sJ.h)("look", (() => FJ.p.dumpText())))
      }
      outlier(JJ) {
        const ZJ = this.tally;
        ZJ.outliers >= 20 ? ZJ.suppressed++ : (ZJ.outliers++, (0, sJ.l)("look", JJ))
      }
      eventOutlier(JJ) {
        const ZJ = this.tally;
        ZJ.eventLines >= 10 ? ZJ.suppressed++ : (ZJ.eventLines++, (0, sJ.l)("look", JJ))
      }
      takeRecords() {
        if (null === this.takes) return;
        const JJ = this.takes.look();
        if (JJ.length >= iJ) {
          this.counted(FJ.d.stepsLost, JJ[0]), this.counted(FJ.d.droppedCopies, JJ[1]);
          for (let ZJ = iJ; ZJ + FJ.e <= JJ.length; ZJ += FJ.e) this.record(JJ, ZJ)
        }
        const ZJ = this.takes.cameraSets();
        if (ZJ.length >= eJ.e) {
          this.counted(FJ.d.cameraSetsLost, ZJ[0]);
          for (let JJ = eJ.e; JJ + eJ.h <= ZJ.length; JJ += eJ.h) FJ.p.cameraSet(ZJ, JJ), this.topicOn && (this.tally.cameraSets++, this.outlier(xJ(ZJ, JJ)))
        }
      }
      droppedCopy() {
        this.counted(FJ.d.droppedCopies, 1)
      }
      counted(JJ, ZJ) {
        if (0 === ZJ) return;
        if (FJ.p.change(JJ, ZJ), !this.topicOn) return;
        const cJ = this.tally;
        JJ === FJ.d.droppedCopies ? cJ.dropped += ZJ : JJ === FJ.d.stepsLost ? cJ.lost += ZJ : cJ.cameraSetsLost += ZJ
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let tJ = null;

    function gJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return tJ ??= new CJ, tJ.start(JJ, ZJ), tJ.record
    }

    function pJ() {
      var JJ;
      null === (JJ = tJ) || void 0 === JJ || JJ.endTake()
    }

    function qJ() {
      var JJ;
      null === (JJ = tJ) || void 0 === JJ || JJ.droppedCopy()
    }
    async function jJ(JJ) {
      var ZJ;
      null === (ZJ = tJ) || void 0 === ZJ || ZJ.takeRecords();
      const {
        clientHintsRead: eJ,
        debugDeviceLines: sJ
      } = await cJ.e(35).then((() => cJ(35331)));
      await eJ, FJ.p.save({
        ...JJ,
        device: sJ()
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);