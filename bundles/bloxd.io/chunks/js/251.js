export const id = 251;
export const ids = [251];
export const modules = {
  37782: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt,
      i: () => Dt,
      l: () => Ct,
      p: () => Qt,
      r: () => Rt
    });
    var dt = bt(651),
      qt = bt(1893),
      Kt = bt(5593);
    class Wt {
      constructor(tt, jt) {
        this.width = tt, this.EJ = jt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * jt)
      }
      push(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = this.data,
          dt = this.next * this.width;
        for (let qt = 0; qt < this.width; qt++) bt[dt + qt] = tt[jt + qt];
        this.next = (this.next + 1) % this.EJ, this.size = Math.min(this.size + 1, this.EJ)
      }
      rows() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const bt = [],
          dt = (this.next - this.size + this.EJ) % this.EJ;
        for (let qt = 0; qt < this.size; qt++) {
          const Kt = (dt + qt) % this.EJ * this.width;
          this.data[Kt + tt] >= jt && bt.push(Array.from(this.data.subarray(Kt, Kt + this.width)))
        }
        return bt
      }
      lines() {
        return this.rows().map((tt => tt.join(",")))
      }
    }
    const Dt = 10,
      Qt = {
        idle: 0,
        tJ: 1,
        wG: 2,
        Bx: 3,
        pn: 4
      },
      Ct = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Jt = {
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
      Vt = 12e3,
      pt = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      It = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Tt = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      nt = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ot = ["nowMs", "change", "count"];

    function rt(tt) {
      return "js" === tt ? Jt.jsClient : Jt.wasmClient
    }
    class it {
      constructor() {
        this.steps = new Wt(Dt, Vt), this.events = new Wt(It.length, Vt), this.frames = new Wt(Tt.length, Vt), this.cameraSets = new Wt(Kt.i, 256), this.changes = new Wt(ot.length, 256)
      }
    }
    const Rt = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(It.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(tt, jt) {
        this.startedClient = tt, this.startedAtMs = performance.now(), null !== this.rings ? this.change(rt(tt)) : jt && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Jt.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new it, null !== this.startedClient && this.changeAt(this.startedAtMs, rt(this.startedClient), 1))
      }
      step(tt, jt) {
        var bt;
        tt[jt + 6] !== Qt.pn && (null === (bt = this.rings) || void 0 === bt || bt.steps.push(tt, jt))
      }
      cameraSet(tt, jt) {
        var bt;
        null === (bt = this.rings) || void 0 === bt || bt.cameraSets.push(tt, jt)
      }
      mouseMove(tt, jt) {
        const bt = this.rings;
        if (null === bt) return;
        const dt = this.sample;
        dt[0] = tt.timeStamp, dt[1] = performance.now(), dt[2] = tt.movementX, dt[3] = tt.movementY, dt[4] = jt ? 1 : 0, bt.events.push(dt)
      }
      frame(tt, jt, bt, dt) {
        const qt = this.rings;
        if (null === qt || dt === Ct.none) return;
        const Kt = this.sample;
        Kt[0] = performance.now(), Kt[1] = tt, Kt[2] = jt, Kt[3] = bt, Kt[4] = dt, qt.frames.push(Kt)
      }
      change(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), tt, jt)
      }
      changeAt(tt, jt, bt) {
        const dt = this.rings;
        if (null === dt) return;
        const qt = this.sample;
        qt[0] = tt, qt[1] = jt, qt[2] = bt, dt.changes.push(qt)
      }
      dumpText() {
        var tt, jt;
        const bt = this.rings;
        return [`look records (${this.startedClient}): ${pt.join(",")}`, ...null !== (tt = null === bt || void 0 === bt ? void 0 : bt.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${It.join(",")}`, ...null !== (jt = null === bt || void 0 === bt ? void 0 : bt.events.lines()) && void 0 !== jt ? jt : []].join("\n")
      }
      toJson(tt, jt) {
        var bt;
        const qt = tt - 6e4,
          Kt = this.rings,
          Wt = function(tt, jt) {
            var bt;
            let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Kt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.rows(dt, qt)) && void 0 !== bt ? bt : [];
            return {
              columns: jt,
              fromMs: 0 === Kt.length ? null : Kt[0][dt],
              rows: Kt
            }
          };
        return {
          version: dt.c,
          client: null !== (bt = this.startedClient) && void 0 !== bt ? bt : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: tt,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          bo: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...jt,
          outcomes: Qt,
          frameKinds: Ct,
          changes: Jt,
          lookSteps: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.steps, pt),
          mouseMoves: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.events, It, 1),
          frames: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.frames, Tt),
          cameraSets: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.cameraSets, nt),
          pageChanges: Wt(null === Kt || void 0 === Kt ? void 0 : Kt.changes, ot)
        }
      }
      save(tt) {
        const jt = JSON.stringify(this.toJson(performance.now(), tt));
        (0, qt.e)(new Blob([jt], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  37775: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      LOOK_DEBUG_HEADER: () => Jt,
      endLookDebugTake: () => rt,
      noteLookDroppedCopy: () => it,
      saveLookCapture: () => Rt,
      startLookDebug: () => ot
    });
    var dt = bt(5593),
      qt = bt(3942),
      Kt = bt(2031);
    const Wt = new Map(Object.entries(dt.k).map((tt => {
      let [jt, bt] = tt;
      return [bt, jt]
    })));

    function Dt(tt) {
      return (0, Kt.y)(tt).toFixed(1)
    }

    function Qt(tt, jt) {
      return `camera set by ${Wt.get(tt[jt+1])}: heading ${`${Dt(tt[jt+2])} -> ${Dt(tt[jt+4])}`} deg, pitch ${`${Dt(tt[jt+3])} -> ${Dt(tt[jt+5])}`} deg, at ${tt[jt].toFixed(1)} ms`
    }
    var Ct = bt(37782);
    const Jt = 2;

    function Vt(tt) {
      return Number.isFinite(tt) ? String(Math.round(10 * tt) / 10) : String(tt)
    }

    function pt(tt) {
      return Number.isFinite(tt) ? tt.toFixed(1) : String(tt)
    }
    class It {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.wG = 0, this.pastLimit = 0, this.lockSkips = 0, this.pn = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.wG > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      hasEvent() {
        return this.wG > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Tt {
      constructor() {
        var tt = this;
        this.topicOn = (0, qt.p)("look"), this.remote = (0, qt.t)(), this.tally = new It, this.takes = null, this.started = !1, this.record = function(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Ct.r.step(jt, bt), !tt.topicOn) return;
          const dt = jt[bt],
            qt = jt[bt + 1],
            Kt = jt[bt + 2],
            Wt = jt[bt + 3],
            Dt = jt[bt + 4],
            Qt = jt[bt + 5],
            Jt = jt[bt + 6],
            It = jt[bt + 7],
            Tt = jt[bt + 8],
            nt = jt[bt + 9],
            ot = tt.tally;
          switch (ot.frames++, Jt) {
            case Ct.p.idle:
              return void ot.idle++;
            case Ct.p.pn:
              return void ot.pn++;
            case Ct.p.Bx:
              return ot.lockSkips++, void(0 === Kt && 0 === Wt || tt.outlier(`lock skip dropped raw (${Vt(Kt)}, ${Vt(Wt)}) at ${pt(dt)} ms`))
          }
          ot.looked++, Number.isFinite(qt) && (ot.dtMin = Math.min(ot.dtMin, qt), ot.dtMax = Math.max(ot.dtMax, qt), ot.dtSum += qt, qt > 0 && (ot.peakRate = Math.max(ot.peakRate, Math.hypot(Dt, Qt) / qt))), ot.raw[0] += Kt, ot.raw[1] += Wt, ot.turned[0] += Dt, ot.turned[1] += Qt;
          const rt = Math.abs(Kt) > nt || Math.abs(Wt) > nt,
            it = `raw (${Vt(Kt)}, ${Vt(Wt)}) over ${pt(qt)} ms, limit ${Vt(nt)}, filter v (${It.toFixed(3)}, ${Tt.toFixed(3)}) px/ms, at ${pt(dt)} ms`;
          Jt === Ct.p.wG ? (ot.wG++, tt.outlier(`spike put right: ${it} -> turned (${Vt(Dt)}, ${Vt(Qt)})`)) : rt ? (ot.pastLimit++, tt.outlier(`kept past limit: ${it}`)) : qt > 50 && (ot.longFrames++, tt.remote || tt.outlier(`long frame: ${it}, turned in full`))
        }, this.onMouseMove = tt => {
          const jt = null !== document.pointerLockElement;
          if (Ct.r.mouseMove(tt, jt), !this.topicOn) return;
          const bt = this.tally,
            {
              movementX: dt,
              movementY: qt
            } = tt;
          bt.events++;
          const Kt = Math.max(Math.abs(dt), Math.abs(qt));
          bt.eventMax = Math.max(bt.eventMax, Kt), Kt >= 200 && (bt.bigEvents++, this.eventOutlier(`big mousemove (${dt}, ${qt}) at ${pt(tt.timeStamp)} ms, lock ${jt?"ED":"free"}`))
        }, this.onLockChange = () => {
          const tt = document.pointerLockElement;
          tt ? Ct.r.lockGained() : Ct.r.change(Ct.e.lockLost), this.topicOn && (0, qt.k)("look", `pointer lock ${tt?`gained (${tt.tagName.toLowerCase()})`:"lost"} at ${pt(performance.now())} ms`)
        }, this.onLockError = () => {
          Ct.r.change(Ct.e.lockError), this.topicOn && (0, qt.k)("look", `pointer lock request failed at ${pt(performance.now())} ms`)
        }, this.onVisibility = () => {
          Ct.r.change("hidden" === document.visibilityState ? Ct.e.hidden : Ct.e.visible), this.topicOn && (0, qt.k)("look", `page ${document.visibilityState} at ${pt(performance.now())} ms`)
        }, this.onFocus = () => {
          Ct.r.change(Ct.e.focus)
        }, this.onBlur = () => {
          Ct.r.change(Ct.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const tt = this.tally;
          if (this.tally = new It, !tt.moved() || this.remote && !tt.hasEvent()) return;
          const jt = tt.looked > 0 ? tt.dtSum / tt.looked : NaN,
            bt = [`${tt.frames} frames (${tt.looked} looked, ${tt.idle} idle${"wasm"===Ct.r.client?`, ${tt.pn} carried`:""})`, `dt avg ${pt(jt)} min ${pt(tt.dtMin)} max ${pt(tt.dtMax)}, ${tt.longFrames} long`, `${tt.events} mousemoves (max ${Vt(tt.eventMax)} px, ${tt.bigEvents} big)`, `raw (${Vt(tt.raw[0])}, ${Vt(tt.raw[1])}) turned (${Vt(tt.turned[0])}, ${Vt(tt.turned[1])})`, `peak ${tt.peakRate.toFixed(2)} px/ms`, `put right ${tt.wG}, past limit ${tt.pastLimit}, lock skips ${tt.lockSkips}`, "lock " + (document.pointerLockElement ? "ED" : "free")];
          tt.dropped > 0 && bt.push(`${tt.dropped} doubled spike copies dropped`), tt.cameraSets > 0 && bt.push(`${tt.cameraSets} camera sets`), tt.cameraSetsLost > 0 && bt.push(`${tt.cameraSetsLost} camera set records lost`), tt.lost > 0 && bt.push(`${tt.lost} records lost`), tt.suppressed > 0 && bt.push(`${tt.suppressed} outlier lines not shown`), (0, qt.k)("look", `1s: ${bt.join("; ")}`)
        }
      }
      start(tt, jt) {
        if (Ct.r.start(tt, null !== document.pointerLockElement), this.takes = jt, this.topicOn) {
          const {
            screen: jt
          } = window;
          (0, qt.k)("look", `start: ${tt} client, dpr ${window.devicePixelRatio}, screen ${jt.width}x${jt.height}, pointer lock ${document.pointerLockElement?"ED":"free"}`)
        }
        this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
          capture: !0,
          passive: !0
        }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn && !this.remote && (0, qt.i)("look", (() => Ct.r.dumpText())))
      }
      outlier(tt) {
        const jt = this.tally;
        jt.outliers >= 20 ? jt.suppressed++ : (jt.outliers++, (0, qt.k)("look", tt))
      }
      eventOutlier(tt) {
        const jt = this.tally;
        jt.eventLines >= 10 ? jt.suppressed++ : (jt.eventLines++, (0, qt.k)("look", tt))
      }
      takeRecords() {
        if (null === this.takes) return;
        const tt = this.takes.look();
        if (tt.length >= Jt) {
          this.counted(Ct.e.stepsLost, tt[0]), this.counted(Ct.e.droppedCopies, tt[1]);
          for (let jt = Jt; jt + Ct.i <= tt.length; jt += Ct.i) this.record(tt, jt)
        }
        const jt = this.takes.cameraSets();
        if (jt.length >= dt.e) {
          this.counted(Ct.e.cameraSetsLost, jt[0]);
          for (let tt = dt.e; tt + dt.i <= jt.length; tt += dt.i) Ct.r.cameraSet(jt, tt), this.topicOn && (this.tally.cameraSets++, this.outlier(Qt(jt, tt)))
        }
      }
      droppedCopy() {
        this.counted(Ct.e.droppedCopies, 1)
      }
      counted(tt, jt) {
        if (0 === jt) return;
        if (Ct.r.change(tt, jt), !this.topicOn) return;
        const bt = this.tally;
        tt === Ct.e.droppedCopies ? bt.dropped += jt : tt === Ct.e.stepsLost ? bt.lost += jt : bt.cameraSetsLost += jt
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let nt = null;

    function ot(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return nt ??= new Tt, nt.start(tt, jt), nt.record
    }

    function rt() {
      var tt;
      null === (tt = nt) || void 0 === tt || tt.endTake()
    }

    function it() {
      var tt;
      null === (tt = nt) || void 0 === tt || tt.droppedCopy()
    }
    async function Rt(tt) {
      var jt;
      null === (jt = nt) || void 0 === jt || jt.takeRecords();
      const {
        clientHintsRead: dt,
        debugDeviceLines: qt
      } = await bt.e(35).then((() => bt(35313)));
      await dt, Ct.r.save({
        ...tt,
        device: qt()
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);