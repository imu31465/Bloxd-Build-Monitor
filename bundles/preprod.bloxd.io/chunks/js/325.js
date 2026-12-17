export const id = 325;
export const ids = [325];
export const modules = {
  41688: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      e: () => uO,
      f: () => aO,
      g: () => kO,
      i: () => wO
    });
    var TO = MO(679),
      SO = MO(2349),
      HO = MO(7740);
    class IO {
      constructor(OO, DO) {
        this.width = OO, this.capacity = DO, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(OO * DO)
      }
      push(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const MO = this.data,
          TO = this.next * this.width;
        for (let SO = 0; SO < this.width; SO++) MO[TO + SO] = OO[DO + SO];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const MO = [],
          TO = (this.next - this.size + this.capacity) % this.capacity;
        for (let SO = 0; SO < this.size; SO++) {
          const HO = (TO + SO) % this.capacity * this.width;
          this.data[HO + OO] >= DO && MO.push(Array.from(this.data.subarray(HO, HO + this.width)))
        }
        return MO
      }
      lines() {
        return this.rows().map((OO => OO.join(",")))
      }
    }
    const uO = 16,
      kO = {
        idle: 0,
        LL: 1,
        KDO: 2,
        UDO: 3,
        Jg: 4
      },
      aO = {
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
      LO = 12e3,
      gO = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      zO = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      EO = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      PO = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      xO = ["nowMs", "change", "count"];

    function XO(OO) {
      return "js" === OO ? QO.jsClient : QO.wasmClient
    }
    class pO {
      constructor() {
        this.steps = new IO(uO, LO), this.events = new IO(zO.length, LO), this.frames = new IO(EO.length, LO), this.cameraSets = new IO(HO.f, 256), this.changes = new IO(xO.length, 256)
      }
    }
    const wO = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(zO.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(OO, DO) {
        this.startedClient = OO, this.startedAtMs = performance.now(), null !== this.rings ? this.change(XO(OO)) : DO && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(QO.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new pO, null !== this.startedClient && this.changeAt(this.startedAtMs, XO(this.startedClient), 1))
      }
      step(OO, DO) {
        var MO;
        OO[DO + 6] !== kO.Jg && (null === (MO = this.rings) || void 0 === MO || MO.steps.push(OO, DO))
      }
      cameraSet(OO, DO) {
        var MO;
        null === (MO = this.rings) || void 0 === MO || MO.cameraSets.push(OO, DO)
      }
      mouseMove(OO, DO) {
        const MO = this.rings;
        if (null === MO) return;
        const TO = this.sample;
        TO[0] = OO.timeStamp, TO[1] = performance.now(), TO[2] = OO.movementX, TO[3] = OO.movementY, TO[4] = DO ? 1 : 0, MO.events.push(TO)
      }
      frame(OO, DO, MO, TO) {
        const SO = this.rings;
        if (null === SO || TO === aO.none) return;
        const HO = this.sample;
        HO[0] = performance.now(), HO[1] = OO, HO[2] = DO, HO[3] = MO, HO[4] = TO, SO.frames.push(HO)
      }
      change(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), OO, DO)
      }
      changeAt(OO, DO, MO) {
        const TO = this.rings;
        if (null === TO) return;
        const SO = this.sample;
        SO[0] = OO, SO[1] = DO, SO[2] = MO, TO.changes.push(SO)
      }
      dumpText() {
        var OO, DO;
        const MO = this.rings;
        return [`look records (${this.startedClient}): ${gO.join(",")}`, ...null !== (OO = null === MO || void 0 === MO ? void 0 : MO.steps.lines()) && void 0 !== OO ? OO : [], `mousemove events: ${zO.join(",")}`, ...null !== (DO = null === MO || void 0 === MO ? void 0 : MO.events.lines()) && void 0 !== DO ? DO : []].join("\n")
      }
      toJson(OO, DO) {
        var MO;
        const SO = OO - 6e4,
          HO = this.rings,
          IO = function(OO, DO) {
            var MO;
            let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const HO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.rows(TO, SO)) && void 0 !== MO ? MO : [];
            return {
              columns: DO,
              fromMs: 0 === HO.length ? null : HO[0][TO],
              rows: HO
            }
          };
        return {
          version: TO.b,
          client: null !== (MO = this.startedClient) && void 0 !== MO ? MO : "not started",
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
          qg: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...DO,
          outcomes: kO,
          frameKinds: aO,
          changes: QO,
          lookSteps: IO(null === HO || void 0 === HO ? void 0 : HO.steps, gO),
          mouseMoves: IO(null === HO || void 0 === HO ? void 0 : HO.events, zO, 1),
          frames: IO(null === HO || void 0 === HO ? void 0 : HO.frames, EO),
          cameraSets: IO(null === HO || void 0 === HO ? void 0 : HO.cameraSets, PO),
          pageChanges: IO(null === HO || void 0 === HO ? void 0 : HO.changes, xO)
        }
      }
      save(OO) {
        const DO = JSON.stringify(this.toJson(performance.now(), OO));
        (0, SO.d)(new Blob([DO], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41681: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      LOOK_DEBUG_HEADER: () => QO,
      endLookDebugTake: () => XO,
      noteLookDroppedCopy: () => pO,
      saveLookCapture: () => wO,
      startLookDebug: () => xO
    });
    var TO = MO(7740),
      SO = MO(1687),
      HO = MO(2555);
    const IO = new Map(Object.entries(TO.i).map((OO => {
      let [DO, MO] = OO;
      return [MO, DO]
    })));

    function uO(OO) {
      return (0, HO.B)(OO).toFixed(1)
    }

    function kO(OO, DO) {
      return `camera set by ${IO.get(OO[DO+1])}: heading ${`${uO(OO[DO+2])} -> ${uO(OO[DO+4])}`} deg, pitch ${`${uO(OO[DO+3])} -> ${uO(OO[DO+5])}`} deg, at ${OO[DO].toFixed(1)} ms`
    }
    var aO = MO(41688);
    const QO = 2;

    function LO(OO) {
      return Number.isFinite(OO) ? String(Math.round(10 * OO) / 10) : String(OO)
    }

    function gO(OO) {
      return Number.isFinite(OO) ? OO.toFixed(1) : String(OO)
    }
    class zO {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.KDO = 0, this.pastLimit = 0, this.lockSkips = 0, this.Jg = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.KDO > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.KDO > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class EO {
      constructor() {
        var OO = this;
        this.topicOn = (0, SO.k)("look"), this.remote = (0, SO.m)(), this.tally = new zO, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(DO) {
          let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (aO.i.step(DO, MO), !OO.topicOn) return;
          const TO = DO[MO],
            SO = DO[MO + 1],
            HO = DO[MO + 2],
            IO = DO[MO + 3],
            uO = DO[MO + 4],
            kO = DO[MO + 5],
            QO = DO[MO + 6],
            zO = DO[MO + 7],
            EO = DO[MO + 8],
            PO = DO[MO + 9],
            xO = OO.tally;
          switch (xO.frames++, xO.menuFrames += DO[MO + 10], xO.frozenFrames += DO[MO + 11], xO.locklessFrames += DO[MO + 12], xO.unpointedDrops += DO[MO + 13], xO.menuDrops += DO[MO + 14], xO.frozenDrops += DO[MO + 15], QO) {
            case aO.g.idle:
              return void xO.idle++;
            case aO.g.Jg:
              return void xO.Jg++;
            case aO.g.UDO:
              return xO.lockSkips++, void(0 === HO && 0 === IO || OO.outlier(`lock skip dropped raw (${LO(HO)}, ${LO(IO)}) at ${gO(TO)} ms`))
          }
          xO.looked++, Number.isFinite(SO) && (xO.dtMin = Math.min(xO.dtMin, SO), xO.dtMax = Math.max(xO.dtMax, SO), xO.dtSum += SO, SO > 0 && (xO.peakRate = Math.max(xO.peakRate, Math.hypot(uO, kO) / SO))), xO.raw[0] += HO, xO.raw[1] += IO, 0 === HO && 0 === IO || xO.rawFrames++, xO.turned[0] += uO, xO.turned[1] += kO;
          const XO = Math.abs(HO) > PO || Math.abs(IO) > PO,
            pO = `raw (${LO(HO)}, ${LO(IO)}) over ${gO(SO)} ms, limit ${LO(PO)}, filter v (${zO.toFixed(3)}, ${EO.toFixed(3)}) px/ms, at ${gO(TO)} ms`;
          QO === aO.g.KDO ? (xO.KDO++, OO.outlier(`spike put right: ${pO} -> turned (${LO(uO)}, ${LO(kO)})`)) : XO ? (xO.pastLimit++, OO.outlier(`kept past limit: ${pO}`)) : SO > 50 && (xO.longFrames++, OO.remote || OO.outlier(`long frame: ${pO}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = OO => {
          this.pointerType = OO.pointerType, this.pointerMoved = "pointermove" === OO.type
        }, this.onMouseMove = OO => {
          var DO;
          const MO = null !== document.pointerLockElement;
          if (aO.i.mouseMove(OO, MO), !this.topicOn) return;
          const TO = this.tally,
            {
              movementX: SO,
              movementY: HO
            } = OO;
          TO.events++, TO.pointers.set(this.pointerType, (null !== (DO = TO.pointers.get(this.pointerType)) && void 0 !== DO ? DO : 0) + 1);
          const IO = Math.max(Math.abs(SO), Math.abs(HO));
          TO.eventMax = Math.max(TO.eventMax, IO), IO > 0 && ("touch" !== this.pointerType || this.pointerMoved) && TO.pointerMoves++, IO >= 200 && (TO.bigEvents++, this.eventOutlier(`big mousemove (${SO}, ${HO}) at ${gO(OO.timeStamp)} ms, lock ${MO?"held":"free"}`))
        }, this.onLockChange = () => {
          const OO = document.pointerLockElement;
          OO ? aO.i.lockGained() : aO.i.change(aO.c.lockLost), this.topicOn && (0, SO.f)("look", `pointer lock ${OO?`gained (${OO.tagName.toLowerCase()})`:"lost"} at ${gO(performance.now())} ms`)
        }, this.onLockError = () => {
          aO.i.change(aO.c.lockError), this.topicOn && (0, SO.f)("look", `pointer lock request failed at ${gO(performance.now())} ms`)
        }, this.onVisibility = () => {
          aO.i.change("hidden" === document.visibilityState ? aO.c.hidden : aO.c.visible), this.topicOn && (0, SO.f)("look", `page ${document.visibilityState} at ${gO(performance.now())} ms`)
        }, this.onFocus = () => {
          aO.i.change(aO.c.focus)
        }, this.onBlur = () => {
          aO.i.change(aO.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const OO = this.tally;
          if (this.tally = new zO, !OO.moved()) return;
          if (this.remote && !OO.hasEvent()) {
            const DO = performance.now();
            if (!OO.unlooked() || DO - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = DO
          }
          const DO = OO.looked > 0 ? OO.dtSum / OO.looked : NaN,
            MO = [`${OO.frames} frames (${OO.looked} looked, ${OO.idle} idle${"wasm"===aO.i.client?`, ${OO.Jg} carried`:""})`, `dt avg ${gO(DO)} min ${gO(OO.dtMin)} max ${gO(OO.dtMax)}, ${OO.longFrames} long`, `${OO.events} mousemoves (max ${LO(OO.eventMax)} px, ${OO.bigEvents} big)`, `raw (${LO(OO.raw[0])}, ${LO(OO.raw[1])}) turned (${LO(OO.turned[0])}, ${LO(OO.turned[1])})`, `peak ${OO.peakRate.toFixed(2)} px/ms`, `put right ${OO.KDO}, past limit ${OO.pastLimit}, lock skips ${OO.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          OO.dropped > 0 && MO.push(`${OO.dropped} doubled spike copies dropped`), OO.cameraSets > 0 && MO.push(`${OO.cameraSets} camera sets`), OO.cameraSetsLost > 0 && MO.push(`${OO.cameraSetsLost} camera set records lost`), OO.lost > 0 && MO.push(`${OO.lost} records lost`), OO.suppressed > 0 && MO.push(`${OO.suppressed} outlier lines not shown`), (0, SO.f)("look", `1s: ${MO.join("; ")}`);
          const TO = [];
          OO.events > 0 && TO.push(`moves by pointer: ${Array.from(OO.pointers,(OO=>{let[DO,MO]=OO;return`${DO} ${MO}`})).join(", ")}`), "wasm" === aO.i.client && TO.push(`menu ${OO.menuFrames}, frozen ${OO.frozenFrames}, lockless ${OO.locklessFrames} frames`, `moves dropped: unpointed ${OO.unpointedDrops}, menu ${OO.menuDrops}, frozen ${OO.frozenDrops}`), TO.length > 0 && (!this.remote || OO.inputWorthLogging()) && (0, SO.f)("look", `1s input: ${TO.join("; ")}`)
        }
      }
      start(OO, DO) {
        if (aO.i.start(OO, null !== document.pointerLockElement), this.takes = DO, this.topicOn) {
          const {
            screen: DO
          } = window;
          (0, SO.f)("look", `start: ${OO} client, dpr ${window.devicePixelRatio}, screen ${DO.width}x${DO.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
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
          this.topicOn && !this.remote && (0, SO.e)("look", (() => aO.i.dumpText()))
        }
      }
      outlier(OO) {
        const DO = this.tally;
        DO.outliers >= 20 ? DO.suppressed++ : (DO.outliers++, (0, SO.f)("look", OO))
      }
      eventOutlier(OO) {
        const DO = this.tally;
        DO.eventLines >= 10 ? DO.suppressed++ : (DO.eventLines++, (0, SO.f)("look", OO))
      }
      takeRecords() {
        if (null === this.takes) return;
        const OO = this.takes.look();
        if (OO.length >= QO) {
          this.counted(aO.c.stepsLost, OO[0]), this.counted(aO.c.droppedCopies, OO[1]);
          for (let DO = QO; DO + aO.e <= OO.length; DO += aO.e) this.record(OO, DO)
        }
        const DO = this.takes.cameraSets();
        if (DO.length >= TO.b) {
          this.counted(aO.c.cameraSetsLost, DO[0]);
          for (let OO = TO.b; OO + TO.f <= DO.length; OO += TO.f) aO.i.cameraSet(DO, OO), this.topicOn && (this.tally.cameraSets++, this.outlier(kO(DO, OO)))
        }
      }
      droppedCopy() {
        this.counted(aO.c.droppedCopies, 1)
      }
      counted(OO, DO) {
        if (0 === DO) return;
        if (aO.i.change(OO, DO), !this.topicOn) return;
        const MO = this.tally;
        OO === aO.c.droppedCopies ? MO.dropped += DO : OO === aO.c.stepsLost ? MO.lost += DO : MO.cameraSetsLost += DO
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let PO = null;

    function xO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return PO ??= new EO, PO.start(OO, DO), PO.record
    }

    function XO() {
      var OO;
      null === (OO = PO) || void 0 === OO || OO.endTake()
    }

    function pO() {
      var OO;
      null === (OO = PO) || void 0 === OO || OO.droppedCopy()
    }
    async function wO(OO) {
      var DO;
      null === (DO = PO) || void 0 === DO || DO.takeRecords();
      const {
        clientHintsRead: TO,
        debugDeviceLines: SO
      } = await MO.e(39).then((() => MO(10168)));
      await TO, aO.i.save({
        ...OO,
        device: SO()
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);