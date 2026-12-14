export const id = 304;
export const ids = [304];
export const modules = {
  41328: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => BY,
      j: () => yY,
      m: () => VY,
      q: () => DY
    });
    var lY = bY(745),
      HY = bY(2310),
      vY = bY(7463);
    class qY {
      constructor(YY, QY) {
        this.width = YY, this.capacity = QY, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(YY * QY)
      }
      push(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = this.data,
          lY = this.next * this.width;
        for (let HY = 0; HY < this.width; HY++) bY[lY + HY] = YY[QY + HY];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const bY = [],
          lY = (this.next - this.size + this.capacity) % this.capacity;
        for (let HY = 0; HY < this.size; HY++) {
          const vY = (lY + HY) % this.capacity * this.width;
          this.data[vY + YY] >= QY && bY.push(Array.from(this.data.subarray(vY, vY + this.width)))
        }
        return bY
      }
      lines() {
        return this.rows().map((YY => YY.join(",")))
      }
    }
    const BY = 16,
      VY = {
        idle: 0,
        kp: 1,
        qbY: 2,
        BbY: 3,
        sf: 4
      },
      yY = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      pY = {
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
      ZY = 12e3,
      fY = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      CY = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      oY = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      FY = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      xY = ["nowMs", "change", "count"];

    function KY(YY) {
      return "js" === YY ? pY.jsClient : pY.wasmClient
    }
    class eY {
      constructor() {
        this.steps = new qY(BY, ZY), this.events = new qY(CY.length, ZY), this.frames = new qY(oY.length, ZY), this.cameraSets = new qY(vY.d, 256), this.changes = new qY(xY.length, 256)
      }
    }
    const DY = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(CY.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(YY, QY) {
        this.startedClient = YY, this.startedAtMs = performance.now(), null !== this.rings ? this.change(KY(YY)) : QY && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(pY.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eY, null !== this.startedClient && this.changeAt(this.startedAtMs, KY(this.startedClient), 1))
      }
      step(YY, QY) {
        var bY;
        YY[QY + 6] !== VY.sf && (null === (bY = this.rings) || void 0 === bY || bY.steps.push(YY, QY))
      }
      cameraSet(YY, QY) {
        var bY;
        null === (bY = this.rings) || void 0 === bY || bY.cameraSets.push(YY, QY)
      }
      mouseMove(YY, QY) {
        const bY = this.rings;
        if (null === bY) return;
        const lY = this.sample;
        lY[0] = YY.timeStamp, lY[1] = performance.now(), lY[2] = YY.movementX, lY[3] = YY.movementY, lY[4] = QY ? 1 : 0, bY.events.push(lY)
      }
      frame(YY, QY, bY, lY) {
        const HY = this.rings;
        if (null === HY || lY === yY.none) return;
        const vY = this.sample;
        vY[0] = performance.now(), vY[1] = YY, vY[2] = QY, vY[3] = bY, vY[4] = lY, HY.frames.push(vY)
      }
      change(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), YY, QY)
      }
      changeAt(YY, QY, bY) {
        const lY = this.rings;
        if (null === lY) return;
        const HY = this.sample;
        HY[0] = YY, HY[1] = QY, HY[2] = bY, lY.changes.push(HY)
      }
      dumpText() {
        var YY, QY;
        const bY = this.rings;
        return [`look records (${this.startedClient}): ${fY.join(",")}`, ...null !== (YY = null === bY || void 0 === bY ? void 0 : bY.steps.lines()) && void 0 !== YY ? YY : [], `mousemove events: ${CY.join(",")}`, ...null !== (QY = null === bY || void 0 === bY ? void 0 : bY.events.lines()) && void 0 !== QY ? QY : []].join("\n")
      }
      toJson(YY, QY) {
        var bY;
        const HY = YY - 6e4,
          vY = this.rings,
          qY = function(YY, QY) {
            var bY;
            let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.rows(lY, HY)) && void 0 !== bY ? bY : [];
            return {
              columns: QY,
              fromMs: 0 === vY.length ? null : vY[0][lY],
              rows: vY
            }
          };
        return {
          version: lY.e,
          client: null !== (bY = this.startedClient) && void 0 !== bY ? bY : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: YY,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          tf: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...QY,
          outcomes: VY,
          frameKinds: yY,
          changes: pY,
          lookSteps: qY(null === vY || void 0 === vY ? void 0 : vY.steps, fY),
          mouseMoves: qY(null === vY || void 0 === vY ? void 0 : vY.events, CY, 1),
          frames: qY(null === vY || void 0 === vY ? void 0 : vY.frames, oY),
          cameraSets: qY(null === vY || void 0 === vY ? void 0 : vY.cameraSets, FY),
          pageChanges: qY(null === vY || void 0 === vY ? void 0 : vY.changes, xY)
        }
      }
      save(YY) {
        const QY = JSON.stringify(this.toJson(performance.now(), YY));
        (0, HY.b)(new Blob([QY], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41322: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LOOK_DEBUG_HEADER: () => pY,
      endLookDebugTake: () => KY,
      noteLookDroppedCopy: () => eY,
      saveLookCapture: () => DY,
      startLookDebug: () => xY
    });
    var lY = bY(7463),
      HY = bY(1688),
      vY = bY(2494);
    const qY = new Map(Object.entries(lY.i).map((YY => {
      let [QY, bY] = YY;
      return [bY, QY]
    })));

    function BY(YY) {
      return (0, vY.t)(YY).toFixed(1)
    }

    function VY(YY, QY) {
      return `camera set by ${qY.get(YY[QY+1])}: heading ${`${BY(YY[QY+2])} -> ${BY(YY[QY+4])}`} deg, pitch ${`${BY(YY[QY+3])} -> ${BY(YY[QY+5])}`} deg, at ${YY[QY].toFixed(1)} ms`
    }
    var yY = bY(41328);
    const pY = 2;

    function ZY(YY) {
      return Number.isFinite(YY) ? String(Math.round(10 * YY) / 10) : String(YY)
    }

    function fY(YY) {
      return Number.isFinite(YY) ? YY.toFixed(1) : String(YY)
    }
    class CY {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.qbY = 0, this.pastLimit = 0, this.lockSkips = 0, this.sf = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.qbY > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.qbY > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class oY {
      constructor() {
        var YY = this;
        this.topicOn = (0, HY.p)("look"), this.remote = (0, HY.r)(), this.tally = new CY, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(QY) {
          let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (yY.q.step(QY, bY), !YY.topicOn) return;
          const lY = QY[bY],
            HY = QY[bY + 1],
            vY = QY[bY + 2],
            qY = QY[bY + 3],
            BY = QY[bY + 4],
            VY = QY[bY + 5],
            pY = QY[bY + 6],
            CY = QY[bY + 7],
            oY = QY[bY + 8],
            FY = QY[bY + 9],
            xY = YY.tally;
          switch (xY.frames++, xY.menuFrames += QY[bY + 10], xY.frozenFrames += QY[bY + 11], xY.locklessFrames += QY[bY + 12], xY.unpointedDrops += QY[bY + 13], xY.menuDrops += QY[bY + 14], xY.frozenDrops += QY[bY + 15], pY) {
            case yY.m.idle:
              return void xY.idle++;
            case yY.m.sf:
              return void xY.sf++;
            case yY.m.BbY:
              return xY.lockSkips++, void(0 === vY && 0 === qY || YY.outlier(`lock skip dropped raw (${ZY(vY)}, ${ZY(qY)}) at ${fY(lY)} ms`))
          }
          xY.looked++, Number.isFinite(HY) && (xY.dtMin = Math.min(xY.dtMin, HY), xY.dtMax = Math.max(xY.dtMax, HY), xY.dtSum += HY, HY > 0 && (xY.peakRate = Math.max(xY.peakRate, Math.hypot(BY, VY) / HY))), xY.raw[0] += vY, xY.raw[1] += qY, 0 === vY && 0 === qY || xY.rawFrames++, xY.turned[0] += BY, xY.turned[1] += VY;
          const KY = Math.abs(vY) > FY || Math.abs(qY) > FY,
            eY = `raw (${ZY(vY)}, ${ZY(qY)}) over ${fY(HY)} ms, limit ${ZY(FY)}, filter v (${CY.toFixed(3)}, ${oY.toFixed(3)}) px/ms, at ${fY(lY)} ms`;
          pY === yY.m.qbY ? (xY.qbY++, YY.outlier(`spike put right: ${eY} -> turned (${ZY(BY)}, ${ZY(VY)})`)) : KY ? (xY.pastLimit++, YY.outlier(`kept past limit: ${eY}`)) : HY > 50 && (xY.longFrames++, YY.remote || YY.outlier(`long frame: ${eY}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = YY => {
          this.pointerType = YY.pointerType, this.pointerMoved = "pointermove" === YY.type
        }, this.onMouseMove = YY => {
          var QY;
          const bY = null !== document.pointerLockElement;
          if (yY.q.mouseMove(YY, bY), !this.topicOn) return;
          const lY = this.tally,
            {
              movementX: HY,
              movementY: vY
            } = YY;
          lY.events++, lY.pointers.set(this.pointerType, (null !== (QY = lY.pointers.get(this.pointerType)) && void 0 !== QY ? QY : 0) + 1);
          const qY = Math.max(Math.abs(HY), Math.abs(vY));
          lY.eventMax = Math.max(lY.eventMax, qY), qY > 0 && ("touch" !== this.pointerType || this.pointerMoved) && lY.pointerMoves++, qY >= 200 && (lY.bigEvents++, this.eventOutlier(`big mousemove (${HY}, ${vY}) at ${fY(YY.timeStamp)} ms, lock ${bY?"held":"free"}`))
        }, this.onLockChange = () => {
          const YY = document.pointerLockElement;
          YY ? yY.q.lockGained() : yY.q.change(yY.d.lockLost), this.topicOn && (0, HY.j)("look", `pointer lock ${YY?`gained (${YY.tagName.toLowerCase()})`:"lost"} at ${fY(performance.now())} ms`)
        }, this.onLockError = () => {
          yY.q.change(yY.d.lockError), this.topicOn && (0, HY.j)("look", `pointer lock request failed at ${fY(performance.now())} ms`)
        }, this.onVisibility = () => {
          yY.q.change("hidden" === document.visibilityState ? yY.d.hidden : yY.d.visible), this.topicOn && (0, HY.j)("look", `page ${document.visibilityState} at ${fY(performance.now())} ms`)
        }, this.onFocus = () => {
          yY.q.change(yY.d.focus)
        }, this.onBlur = () => {
          yY.q.change(yY.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const YY = this.tally;
          if (this.tally = new CY, !YY.moved()) return;
          if (this.remote && !YY.hasEvent()) {
            const QY = performance.now();
            if (!YY.unlooked() || QY - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = QY
          }
          const QY = YY.looked > 0 ? YY.dtSum / YY.looked : NaN,
            bY = [`${YY.frames} frames (${YY.looked} looked, ${YY.idle} idle${"wasm"===yY.q.client?`, ${YY.sf} carried`:""})`, `dt avg ${fY(QY)} min ${fY(YY.dtMin)} max ${fY(YY.dtMax)}, ${YY.longFrames} long`, `${YY.events} mousemoves (max ${ZY(YY.eventMax)} px, ${YY.bigEvents} big)`, `raw (${ZY(YY.raw[0])}, ${ZY(YY.raw[1])}) turned (${ZY(YY.turned[0])}, ${ZY(YY.turned[1])})`, `peak ${YY.peakRate.toFixed(2)} px/ms`, `put right ${YY.qbY}, past limit ${YY.pastLimit}, lock skips ${YY.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          YY.dropped > 0 && bY.push(`${YY.dropped} doubled spike copies dropped`), YY.cameraSets > 0 && bY.push(`${YY.cameraSets} camera sets`), YY.cameraSetsLost > 0 && bY.push(`${YY.cameraSetsLost} camera set records lost`), YY.lost > 0 && bY.push(`${YY.lost} records lost`), YY.suppressed > 0 && bY.push(`${YY.suppressed} outlier lines not shown`), (0, HY.j)("look", `1s: ${bY.join("; ")}`);
          const lY = [];
          YY.events > 0 && lY.push(`moves by pointer: ${Array.from(YY.pointers,(YY=>{let[QY,bY]=YY;return`${QY} ${bY}`})).join(", ")}`), "wasm" === yY.q.client && lY.push(`menu ${YY.menuFrames}, frozen ${YY.frozenFrames}, lockless ${YY.locklessFrames} frames`, `moves dropped: unpointed ${YY.unpointedDrops}, menu ${YY.menuDrops}, frozen ${YY.frozenDrops}`), lY.length > 0 && (!this.remote || YY.inputWorthLogging()) && (0, HY.j)("look", `1s input: ${lY.join("; ")}`)
        }
      }
      start(YY, QY) {
        if (yY.q.start(YY, null !== document.pointerLockElement), this.takes = QY, this.topicOn) {
          const {
            screen: QY
          } = window;
          (0, HY.j)("look", `start: ${YY} client, dpr ${window.devicePixelRatio}, screen ${QY.width}x${QY.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const YY of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(YY, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, HY.i)("look", (() => yY.q.dumpText()))
        }
      }
      outlier(YY) {
        const QY = this.tally;
        QY.outliers >= 20 ? QY.suppressed++ : (QY.outliers++, (0, HY.j)("look", YY))
      }
      eventOutlier(YY) {
        const QY = this.tally;
        QY.eventLines >= 10 ? QY.suppressed++ : (QY.eventLines++, (0, HY.j)("look", YY))
      }
      takeRecords() {
        if (null === this.takes) return;
        const YY = this.takes.look();
        if (YY.length >= pY) {
          this.counted(yY.d.stepsLost, YY[0]), this.counted(yY.d.droppedCopies, YY[1]);
          for (let QY = pY; QY + yY.f <= YY.length; QY += yY.f) this.record(YY, QY)
        }
        const QY = this.takes.cameraSets();
        if (QY.length >= lY.c) {
          this.counted(yY.d.cameraSetsLost, QY[0]);
          for (let YY = lY.c; YY + lY.d <= QY.length; YY += lY.d) yY.q.cameraSet(QY, YY), this.topicOn && (this.tally.cameraSets++, this.outlier(VY(QY, YY)))
        }
      }
      droppedCopy() {
        this.counted(yY.d.droppedCopies, 1)
      }
      counted(YY, QY) {
        if (0 === QY) return;
        if (yY.q.change(YY, QY), !this.topicOn) return;
        const bY = this.tally;
        YY === yY.d.droppedCopies ? bY.dropped += QY : YY === yY.d.stepsLost ? bY.lost += QY : bY.cameraSetsLost += QY
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let FY = null;

    function xY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return FY ??= new oY, FY.start(YY, QY), FY.record
    }

    function KY() {
      var YY;
      null === (YY = FY) || void 0 === YY || YY.endTake()
    }

    function eY() {
      var YY;
      null === (YY = FY) || void 0 === YY || YY.droppedCopy()
    }
    async function DY(YY) {
      var QY;
      null === (QY = FY) || void 0 === QY || QY.takeRecords();
      const {
        clientHintsRead: lY,
        debugDeviceLines: HY
      } = await bY.e(39).then((() => bY(9537)));
      await lY, yY.q.save({
        ...YY,
        device: HY()
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);