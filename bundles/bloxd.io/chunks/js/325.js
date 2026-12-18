export const id = 325;
export const ids = [325];
export const modules = {
  41647: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      h: () => te,
      k: () => se,
      n: () => le,
      q: () => de
    });
    var Me = Ne(760),
      qe = Ne(2408),
      ye = Ne(7850);
    class Ye {
      constructor(ee, Pe) {
        this.width = ee, this.capacity = Pe, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Pe)
      }
      push(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = this.data,
          Me = this.next * this.width;
        for (let qe = 0; qe < this.width; qe++) Ne[Me + qe] = ee[Pe + qe];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ne = [],
          Me = (this.next - this.size + this.capacity) % this.capacity;
        for (let qe = 0; qe < this.size; qe++) {
          const ye = (Me + qe) % this.capacity * this.width;
          this.data[ye + ee] >= Pe && Ne.push(Array.from(this.data.subarray(ye, ye + this.width)))
        }
        return Ne
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const te = 16,
      le = {
        idle: 0,
        Ax: 1,
        cPe: 2,
        aPe: 3,
        FL: 4
      },
      se = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Qe = {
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
      xe = 12e3,
      Re = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Le = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      me = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      he = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ue = ["nowMs", "change", "count"];

    function He(ee) {
      return "js" === ee ? Qe.jsClient : Qe.wasmClient
    }
    class Xe {
      constructor() {
        this.steps = new Ye(te, xe), this.events = new Ye(Le.length, xe), this.frames = new Ye(me.length, xe), this.cameraSets = new Ye(ye.e, 256), this.changes = new Ye(ue.length, 256)
      }
    }
    const de = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Le.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Pe) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(He(ee)) : Pe && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Qe.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Xe, null !== this.startedClient && this.changeAt(this.startedAtMs, He(this.startedClient), 1))
      }
      step(ee, Pe) {
        var Ne;
        ee[Pe + 6] !== le.FL && (null === (Ne = this.rings) || void 0 === Ne || Ne.steps.push(ee, Pe))
      }
      cameraSet(ee, Pe) {
        var Ne;
        null === (Ne = this.rings) || void 0 === Ne || Ne.cameraSets.push(ee, Pe)
      }
      mouseMove(ee, Pe) {
        const Ne = this.rings;
        if (null === Ne) return;
        const Me = this.sample;
        Me[0] = ee.timeStamp, Me[1] = performance.now(), Me[2] = ee.movementX, Me[3] = ee.movementY, Me[4] = Pe ? 1 : 0, Ne.events.push(Me)
      }
      frame(ee, Pe, Ne, Me) {
        const qe = this.rings;
        if (null === qe || Me === se.none) return;
        const ye = this.sample;
        ye[0] = performance.now(), ye[1] = ee, ye[2] = Pe, ye[3] = Ne, ye[4] = Me, qe.frames.push(ye)
      }
      change(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Pe)
      }
      changeAt(ee, Pe, Ne) {
        const Me = this.rings;
        if (null === Me) return;
        const qe = this.sample;
        qe[0] = ee, qe[1] = Pe, qe[2] = Ne, Me.changes.push(qe)
      }
      dumpText() {
        var ee, Pe;
        const Ne = this.rings;
        return [`look records (${this.startedClient}): ${Re.join(",")}`, ...null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Le.join(",")}`, ...null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.events.lines()) && void 0 !== Pe ? Pe : []].join("\n")
      }
      toJson(ee, Pe) {
        var Ne;
        const qe = ee - 6e4,
          ye = this.rings,
          Ye = function(ee, Pe) {
            var Ne;
            let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ye = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.rows(Me, qe)) && void 0 !== Ne ? Ne : [];
            return {
              columns: Pe,
              fromMs: 0 === ye.length ? null : ye[0][Me],
              rows: ye
            }
          };
        return {
          version: Me.b,
          client: null !== (Ne = this.startedClient) && void 0 !== Ne ? Ne : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ee,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          HL: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Pe,
          outcomes: le,
          frameKinds: se,
          changes: Qe,
          lookSteps: Ye(null === ye || void 0 === ye ? void 0 : ye.steps, Re),
          mouseMoves: Ye(null === ye || void 0 === ye ? void 0 : ye.events, Le, 1),
          frames: Ye(null === ye || void 0 === ye ? void 0 : ye.frames, me),
          cameraSets: Ye(null === ye || void 0 === ye ? void 0 : ye.cameraSets, he),
          pageChanges: Ye(null === ye || void 0 === ye ? void 0 : ye.changes, ue)
        }
      }
      save(ee) {
        const Pe = JSON.stringify(this.toJson(performance.now(), ee));
        (0, qe.b)(new Blob([Pe], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41645: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      LOOK_DEBUG_HEADER: () => Qe,
      endLookDebugTake: () => He,
      noteLookDroppedCopy: () => Xe,
      saveLookCapture: () => de,
      startLookDebug: () => ue
    });
    var Me = Ne(7850),
      qe = Ne(1723),
      ye = Ne(2608);
    const Ye = new Map(Object.entries(Me.j).map((ee => {
      let [Pe, Ne] = ee;
      return [Ne, Pe]
    })));

    function te(ee) {
      return (0, ye.E)(ee).toFixed(1)
    }

    function le(ee, Pe) {
      return `camera set by ${Ye.get(ee[Pe+1])}: heading ${`${te(ee[Pe+2])} -> ${te(ee[Pe+4])}`} deg, pitch ${`${te(ee[Pe+3])} -> ${te(ee[Pe+5])}`} deg, at ${ee[Pe].toFixed(1)} ms`
    }
    var se = Ne(41647);
    const Qe = 2;

    function xe(ee) {
      return Number.isFinite(ee) ? String(Math.round(10 * ee) / 10) : String(ee)
    }

    function Re(ee) {
      return Number.isFinite(ee) ? ee.toFixed(1) : String(ee)
    }
    class Le {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.cPe = 0, this.pastLimit = 0, this.lockSkips = 0, this.FL = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.cPe > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.cPe > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class me {
      constructor() {
        var ee = this;
        this.topicOn = (0, qe.p)("look"), this.remote = (0, qe.q)(), this.tally = new Le, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Pe) {
          let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (se.q.step(Pe, Ne), !ee.topicOn) return;
          const Me = Pe[Ne],
            qe = Pe[Ne + 1],
            ye = Pe[Ne + 2],
            Ye = Pe[Ne + 3],
            te = Pe[Ne + 4],
            le = Pe[Ne + 5],
            Qe = Pe[Ne + 6],
            Le = Pe[Ne + 7],
            me = Pe[Ne + 8],
            he = Pe[Ne + 9],
            ue = ee.tally;
          switch (ue.frames++, ue.menuFrames += Pe[Ne + 10], ue.frozenFrames += Pe[Ne + 11], ue.locklessFrames += Pe[Ne + 12], ue.unpointedDrops += Pe[Ne + 13], ue.menuDrops += Pe[Ne + 14], ue.frozenDrops += Pe[Ne + 15], Qe) {
            case se.n.idle:
              return void ue.idle++;
            case se.n.FL:
              return void ue.FL++;
            case se.n.aPe:
              return ue.lockSkips++, void(0 === ye && 0 === Ye || ee.outlier(`lock skip dropped raw (${xe(ye)}, ${xe(Ye)}) at ${Re(Me)} ms`))
          }
          ue.looked++, Number.isFinite(qe) && (ue.dtMin = Math.min(ue.dtMin, qe), ue.dtMax = Math.max(ue.dtMax, qe), ue.dtSum += qe, qe > 0 && (ue.peakRate = Math.max(ue.peakRate, Math.hypot(te, le) / qe))), ue.raw[0] += ye, ue.raw[1] += Ye, 0 === ye && 0 === Ye || ue.rawFrames++, ue.turned[0] += te, ue.turned[1] += le;
          const He = Math.abs(ye) > he || Math.abs(Ye) > he,
            Xe = `raw (${xe(ye)}, ${xe(Ye)}) over ${Re(qe)} ms, limit ${xe(he)}, filter v (${Le.toFixed(3)}, ${me.toFixed(3)}) px/ms, at ${Re(Me)} ms`;
          Qe === se.n.cPe ? (ue.cPe++, ee.outlier(`spike put right: ${Xe} -> turned (${xe(te)}, ${xe(le)})`)) : He ? (ue.pastLimit++, ee.outlier(`kept past limit: ${Xe}`)) : qe > 50 && (ue.longFrames++, ee.remote || ee.outlier(`long frame: ${Xe}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ee => {
          this.pointerType = ee.pointerType, this.pointerMoved = "pointermove" === ee.type
        }, this.onMouseMove = ee => {
          var Pe;
          const Ne = null !== document.pointerLockElement;
          if (se.q.mouseMove(ee, Ne), !this.topicOn) return;
          const Me = this.tally,
            {
              movementX: qe,
              movementY: ye
            } = ee;
          Me.events++, Me.pointers.set(this.pointerType, (null !== (Pe = Me.pointers.get(this.pointerType)) && void 0 !== Pe ? Pe : 0) + 1);
          const Ye = Math.max(Math.abs(qe), Math.abs(ye));
          Me.eventMax = Math.max(Me.eventMax, Ye), Ye > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Me.pointerMoves++, Ye >= 200 && (Me.bigEvents++, this.eventOutlier(`big mousemove (${qe}, ${ye}) at ${Re(ee.timeStamp)} ms, lock ${Ne?"held":"free"}`))
        }, this.onLockChange = () => {
          const ee = document.pointerLockElement;
          ee ? se.q.lockGained() : se.q.change(se.d.lockLost), this.topicOn && (0, qe.l)("look", `pointer lock ${ee?`gained (${ee.tagName.toLowerCase()})`:"lost"} at ${Re(performance.now())} ms`)
        }, this.onLockError = () => {
          se.q.change(se.d.lockError), this.topicOn && (0, qe.l)("look", `pointer lock request failed at ${Re(performance.now())} ms`)
        }, this.onVisibility = () => {
          se.q.change("hidden" === document.visibilityState ? se.d.hidden : se.d.visible), this.topicOn && (0, qe.l)("look", `page ${document.visibilityState} at ${Re(performance.now())} ms`)
        }, this.onFocus = () => {
          se.q.change(se.d.focus)
        }, this.onBlur = () => {
          se.q.change(se.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ee = this.tally;
          if (this.tally = new Le, !ee.moved()) return;
          if (this.remote && !ee.hasEvent()) {
            const Pe = performance.now();
            if (!ee.unlooked() || Pe - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Pe
          }
          const Pe = ee.looked > 0 ? ee.dtSum / ee.looked : NaN,
            Ne = [`${ee.frames} frames (${ee.looked} looked, ${ee.idle} idle${"wasm"===se.q.client?`, ${ee.FL} carried`:""})`, `dt avg ${Re(Pe)} min ${Re(ee.dtMin)} max ${Re(ee.dtMax)}, ${ee.longFrames} long`, `${ee.events} mousemoves (max ${xe(ee.eventMax)} px, ${ee.bigEvents} big)`, `raw (${xe(ee.raw[0])}, ${xe(ee.raw[1])}) turned (${xe(ee.turned[0])}, ${xe(ee.turned[1])})`, `peak ${ee.peakRate.toFixed(2)} px/ms`, `put right ${ee.cPe}, past limit ${ee.pastLimit}, lock skips ${ee.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ee.dropped > 0 && Ne.push(`${ee.dropped} doubled spike copies dropped`), ee.cameraSets > 0 && Ne.push(`${ee.cameraSets} camera sets`), ee.cameraSetsLost > 0 && Ne.push(`${ee.cameraSetsLost} camera set records lost`), ee.lost > 0 && Ne.push(`${ee.lost} records lost`), ee.suppressed > 0 && Ne.push(`${ee.suppressed} outlier lines not shown`), (0, qe.l)("look", `1s: ${Ne.join("; ")}`);
          const Me = [];
          ee.events > 0 && Me.push(`moves by pointer: ${Array.from(ee.pointers,(ee=>{let[Pe,Ne]=ee;return`${Pe} ${Ne}`})).join(", ")}`), "wasm" === se.q.client && Me.push(`menu ${ee.menuFrames}, frozen ${ee.frozenFrames}, lockless ${ee.locklessFrames} frames`, `moves dropped: unpointed ${ee.unpointedDrops}, menu ${ee.menuDrops}, frozen ${ee.frozenDrops}`), Me.length > 0 && (!this.remote || ee.inputWorthLogging()) && (0, qe.l)("look", `1s input: ${Me.join("; ")}`)
        }
      }
      start(ee, Pe) {
        if (se.q.start(ee, null !== document.pointerLockElement), this.takes = Pe, this.topicOn) {
          const {
            screen: Pe
          } = window;
          (0, qe.l)("look", `start: ${ee} client, dpr ${window.devicePixelRatio}, screen ${Pe.width}x${Pe.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ee of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ee, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, qe.h)("look", (() => se.q.dumpText()))
        }
      }
      outlier(ee) {
        const Pe = this.tally;
        Pe.outliers >= 20 ? Pe.suppressed++ : (Pe.outliers++, (0, qe.l)("look", ee))
      }
      eventOutlier(ee) {
        const Pe = this.tally;
        Pe.eventLines >= 10 ? Pe.suppressed++ : (Pe.eventLines++, (0, qe.l)("look", ee))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ee = this.takes.look();
        if (ee.length >= Qe) {
          this.counted(se.d.stepsLost, ee[0]), this.counted(se.d.droppedCopies, ee[1]);
          for (let Pe = Qe; Pe + se.h <= ee.length; Pe += se.h) this.record(ee, Pe)
        }
        const Pe = this.takes.cameraSets();
        if (Pe.length >= Me.b) {
          this.counted(se.d.cameraSetsLost, Pe[0]);
          for (let ee = Me.b; ee + Me.e <= Pe.length; ee += Me.e) se.q.cameraSet(Pe, ee), this.topicOn && (this.tally.cameraSets++, this.outlier(le(Pe, ee)))
        }
      }
      droppedCopy() {
        this.counted(se.d.droppedCopies, 1)
      }
      counted(ee, Pe) {
        if (0 === Pe) return;
        if (se.q.change(ee, Pe), !this.topicOn) return;
        const Ne = this.tally;
        ee === se.d.droppedCopies ? Ne.dropped += Pe : ee === se.d.stepsLost ? Ne.lost += Pe : Ne.cameraSetsLost += Pe
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let he = null;

    function ue(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return he ??= new me, he.start(ee, Pe), he.record
    }

    function He() {
      var ee;
      null === (ee = he) || void 0 === ee || ee.endTake()
    }

    function Xe() {
      var ee;
      null === (ee = he) || void 0 === ee || ee.droppedCopy()
    }
    async function de(ee) {
      var Pe;
      null === (Pe = he) || void 0 === Pe || Pe.takeRecords();
      const {
        clientHintsRead: Me,
        debugDeviceLines: qe
      } = await Ne.e(39).then((() => Ne(10338)));
      await Me, se.q.save({
        ...ee,
        device: qe()
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);