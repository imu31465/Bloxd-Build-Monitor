export const id = 322;
export const ids = [322];
export const modules = {
  41640: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      f: () => pw,
      g: () => Lw,
      h: () => ow,
      j: () => nw
    });
    var Fw = Uw(802),
      Dw = Uw(2372),
      uw = Uw(7782);
    class jw {
      constructor(ww, Pw) {
        this.width = ww, this.capacity = Pw, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ww * Pw)
      }
      push(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = this.data,
          Fw = this.next * this.width;
        for (let Dw = 0; Dw < this.width; Dw++) Uw[Fw + Dw] = ww[Pw + Dw];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Uw = [],
          Fw = (this.next - this.size + this.capacity) % this.capacity;
        for (let Dw = 0; Dw < this.size; Dw++) {
          const uw = (Fw + Dw) % this.capacity * this.width;
          this.data[uw + ww] >= Pw && Uw.push(Array.from(this.data.subarray(uw, uw + this.width)))
        }
        return Uw
      }
      lines() {
        return this.rows().map((ww => ww.join(",")))
      }
    }
    const pw = 16,
      ow = {
        idle: 0,
        Qt: 1,
        kPw: 2,
        xPw: 3,
        PQ: 4
      },
      Lw = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Kw = {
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
      tw = 12e3,
      ew = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Qw = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      hw = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Ew = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Zw = ["nowMs", "change", "count"];

    function gw(ww) {
      return "js" === ww ? Kw.jsClient : Kw.wasmClient
    }
    class Ww {
      constructor() {
        this.steps = new jw(pw, tw), this.events = new jw(Qw.length, tw), this.frames = new jw(hw.length, tw), this.cameraSets = new jw(uw.g, 256), this.changes = new jw(Zw.length, 256)
      }
    }
    const nw = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Qw.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ww, Pw) {
        this.startedClient = ww, this.startedAtMs = performance.now(), null !== this.rings ? this.change(gw(ww)) : Pw && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Kw.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Ww, null !== this.startedClient && this.changeAt(this.startedAtMs, gw(this.startedClient), 1))
      }
      step(ww, Pw) {
        var Uw;
        ww[Pw + 6] !== ow.PQ && (null === (Uw = this.rings) || void 0 === Uw || Uw.steps.push(ww, Pw))
      }
      cameraSet(ww, Pw) {
        var Uw;
        null === (Uw = this.rings) || void 0 === Uw || Uw.cameraSets.push(ww, Pw)
      }
      mouseMove(ww, Pw) {
        const Uw = this.rings;
        if (null === Uw) return;
        const Fw = this.sample;
        Fw[0] = ww.timeStamp, Fw[1] = performance.now(), Fw[2] = ww.movementX, Fw[3] = ww.movementY, Fw[4] = Pw ? 1 : 0, Uw.events.push(Fw)
      }
      frame(ww, Pw, Uw, Fw) {
        const Dw = this.rings;
        if (null === Dw || Fw === Lw.none) return;
        const uw = this.sample;
        uw[0] = performance.now(), uw[1] = ww, uw[2] = Pw, uw[3] = Uw, uw[4] = Fw, Dw.frames.push(uw)
      }
      change(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ww, Pw)
      }
      changeAt(ww, Pw, Uw) {
        const Fw = this.rings;
        if (null === Fw) return;
        const Dw = this.sample;
        Dw[0] = ww, Dw[1] = Pw, Dw[2] = Uw, Fw.changes.push(Dw)
      }
      dumpText() {
        var ww, Pw;
        const Uw = this.rings;
        return [`look records (${this.startedClient}): ${ew.join(",")}`, ...null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.steps.lines()) && void 0 !== ww ? ww : [], `mousemove events: ${Qw.join(",")}`, ...null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.events.lines()) && void 0 !== Pw ? Pw : []].join("\n")
      }
      toJson(ww, Pw) {
        var Uw;
        const Dw = ww - 6e4,
          uw = this.rings,
          jw = function(ww, Pw) {
            var Uw;
            let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const uw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.rows(Fw, Dw)) && void 0 !== Uw ? Uw : [];
            return {
              columns: Pw,
              fromMs: 0 === uw.length ? null : uw[0][Fw],
              rows: uw
            }
          };
        return {
          version: Fw.d,
          client: null !== (Uw = this.startedClient) && void 0 !== Uw ? Uw : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ww,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Ie: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Pw,
          outcomes: ow,
          frameKinds: Lw,
          changes: Kw,
          lookSteps: jw(null === uw || void 0 === uw ? void 0 : uw.steps, ew),
          mouseMoves: jw(null === uw || void 0 === uw ? void 0 : uw.events, Qw, 1),
          frames: jw(null === uw || void 0 === uw ? void 0 : uw.frames, hw),
          cameraSets: jw(null === uw || void 0 === uw ? void 0 : uw.cameraSets, Ew),
          pageChanges: jw(null === uw || void 0 === uw ? void 0 : uw.changes, Zw)
        }
      }
      save(ww) {
        const Pw = JSON.stringify(this.toJson(performance.now(), ww));
        (0, Dw.d)(new Blob([Pw], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41634: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LOOK_DEBUG_HEADER: () => Kw,
      endLookDebugTake: () => gw,
      noteLookDroppedCopy: () => Ww,
      saveLookCapture: () => nw,
      startLookDebug: () => Zw
    });
    var Fw = Uw(7782),
      Dw = Uw(1691),
      uw = Uw(2577);
    const jw = new Map(Object.entries(Fw.n).map((ww => {
      let [Pw, Uw] = ww;
      return [Uw, Pw]
    })));

    function pw(ww) {
      return (0, uw.v)(ww).toFixed(1)
    }

    function ow(ww, Pw) {
      return `camera set by ${jw.get(ww[Pw+1])}: heading ${`${pw(ww[Pw+2])} -> ${pw(ww[Pw+4])}`} deg, pitch ${`${pw(ww[Pw+3])} -> ${pw(ww[Pw+5])}`} deg, at ${ww[Pw].toFixed(1)} ms`
    }
    var Lw = Uw(41640);
    const Kw = 2;

    function tw(ww) {
      return Number.isFinite(ww) ? String(Math.round(10 * ww) / 10) : String(ww)
    }

    function ew(ww) {
      return Number.isFinite(ww) ? ww.toFixed(1) : String(ww)
    }
    class Qw {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.kPw = 0, this.pastLimit = 0, this.lockSkips = 0, this.PQ = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.kPw > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.kPw > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class hw {
      constructor() {
        var ww = this;
        this.topicOn = (0, Dw.l)("look"), this.remote = (0, Dw.n)(), this.tally = new Qw, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Pw) {
          let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Lw.j.step(Pw, Uw), !ww.topicOn) return;
          const Fw = Pw[Uw],
            Dw = Pw[Uw + 1],
            uw = Pw[Uw + 2],
            jw = Pw[Uw + 3],
            pw = Pw[Uw + 4],
            ow = Pw[Uw + 5],
            Kw = Pw[Uw + 6],
            Qw = Pw[Uw + 7],
            hw = Pw[Uw + 8],
            Ew = Pw[Uw + 9],
            Zw = ww.tally;
          switch (Zw.frames++, Zw.menuFrames += Pw[Uw + 10], Zw.frozenFrames += Pw[Uw + 11], Zw.locklessFrames += Pw[Uw + 12], Zw.unpointedDrops += Pw[Uw + 13], Zw.menuDrops += Pw[Uw + 14], Zw.frozenDrops += Pw[Uw + 15], Kw) {
            case Lw.h.idle:
              return void Zw.idle++;
            case Lw.h.PQ:
              return void Zw.PQ++;
            case Lw.h.xPw:
              return Zw.lockSkips++, void(0 === uw && 0 === jw || ww.outlier(`lock skip dropped raw (${tw(uw)}, ${tw(jw)}) at ${ew(Fw)} ms`))
          }
          Zw.looked++, Number.isFinite(Dw) && (Zw.dtMin = Math.min(Zw.dtMin, Dw), Zw.dtMax = Math.max(Zw.dtMax, Dw), Zw.dtSum += Dw, Dw > 0 && (Zw.peakRate = Math.max(Zw.peakRate, Math.hypot(pw, ow) / Dw))), Zw.raw[0] += uw, Zw.raw[1] += jw, 0 === uw && 0 === jw || Zw.rawFrames++, Zw.turned[0] += pw, Zw.turned[1] += ow;
          const gw = Math.abs(uw) > Ew || Math.abs(jw) > Ew,
            Ww = `raw (${tw(uw)}, ${tw(jw)}) over ${ew(Dw)} ms, limit ${tw(Ew)}, filter v (${Qw.toFixed(3)}, ${hw.toFixed(3)}) px/ms, at ${ew(Fw)} ms`;
          Kw === Lw.h.kPw ? (Zw.kPw++, ww.outlier(`spike put right: ${Ww} -> turned (${tw(pw)}, ${tw(ow)})`)) : gw ? (Zw.pastLimit++, ww.outlier(`kept past limit: ${Ww}`)) : Dw > 50 && (Zw.longFrames++, ww.remote || ww.outlier(`long frame: ${Ww}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ww => {
          this.pointerType = ww.pointerType, this.pointerMoved = "pointermove" === ww.type
        }, this.onMouseMove = ww => {
          var Pw;
          const Uw = null !== document.pointerLockElement;
          if (Lw.j.mouseMove(ww, Uw), !this.topicOn) return;
          const Fw = this.tally,
            {
              movementX: Dw,
              movementY: uw
            } = ww;
          Fw.events++, Fw.pointers.set(this.pointerType, (null !== (Pw = Fw.pointers.get(this.pointerType)) && void 0 !== Pw ? Pw : 0) + 1);
          const jw = Math.max(Math.abs(Dw), Math.abs(uw));
          Fw.eventMax = Math.max(Fw.eventMax, jw), jw > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Fw.pointerMoves++, jw >= 200 && (Fw.bigEvents++, this.eventOutlier(`big mousemove (${Dw}, ${uw}) at ${ew(ww.timeStamp)} ms, lock ${Uw?"held":"free"}`))
        }, this.onLockChange = () => {
          const ww = document.pointerLockElement;
          ww ? Lw.j.lockGained() : Lw.j.change(Lw.b.lockLost), this.topicOn && (0, Dw.i)("look", `pointer lock ${ww?`gained (${ww.tagName.toLowerCase()})`:"lost"} at ${ew(performance.now())} ms`)
        }, this.onLockError = () => {
          Lw.j.change(Lw.b.lockError), this.topicOn && (0, Dw.i)("look", `pointer lock request failed at ${ew(performance.now())} ms`)
        }, this.onVisibility = () => {
          Lw.j.change("hidden" === document.visibilityState ? Lw.b.hidden : Lw.b.visible), this.topicOn && (0, Dw.i)("look", `page ${document.visibilityState} at ${ew(performance.now())} ms`)
        }, this.onFocus = () => {
          Lw.j.change(Lw.b.focus)
        }, this.onBlur = () => {
          Lw.j.change(Lw.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ww = this.tally;
          if (this.tally = new Qw, !ww.moved()) return;
          if (this.remote && !ww.hasEvent()) {
            const Pw = performance.now();
            if (!ww.unlooked() || Pw - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Pw
          }
          const Pw = ww.looked > 0 ? ww.dtSum / ww.looked : NaN,
            Uw = [`${ww.frames} frames (${ww.looked} looked, ${ww.idle} idle${"wasm"===Lw.j.client?`, ${ww.PQ} carried`:""})`, `dt avg ${ew(Pw)} min ${ew(ww.dtMin)} max ${ew(ww.dtMax)}, ${ww.longFrames} long`, `${ww.events} mousemoves (max ${tw(ww.eventMax)} px, ${ww.bigEvents} big)`, `raw (${tw(ww.raw[0])}, ${tw(ww.raw[1])}) turned (${tw(ww.turned[0])}, ${tw(ww.turned[1])})`, `peak ${ww.peakRate.toFixed(2)} px/ms`, `put right ${ww.kPw}, past limit ${ww.pastLimit}, lock skips ${ww.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ww.dropped > 0 && Uw.push(`${ww.dropped} doubled spike copies dropped`), ww.cameraSets > 0 && Uw.push(`${ww.cameraSets} camera sets`), ww.cameraSetsLost > 0 && Uw.push(`${ww.cameraSetsLost} camera set records lost`), ww.lost > 0 && Uw.push(`${ww.lost} records lost`), ww.suppressed > 0 && Uw.push(`${ww.suppressed} outlier lines not shown`), (0, Dw.i)("look", `1s: ${Uw.join("; ")}`);
          const Fw = [];
          ww.events > 0 && Fw.push(`moves by pointer: ${Array.from(ww.pointers,(ww=>{let[Pw,Uw]=ww;return`${Pw} ${Uw}`})).join(", ")}`), "wasm" === Lw.j.client && Fw.push(`menu ${ww.menuFrames}, frozen ${ww.frozenFrames}, lockless ${ww.locklessFrames} frames`, `moves dropped: unpointed ${ww.unpointedDrops}, menu ${ww.menuDrops}, frozen ${ww.frozenDrops}`), Fw.length > 0 && (!this.remote || ww.inputWorthLogging()) && (0, Dw.i)("look", `1s input: ${Fw.join("; ")}`)
        }
      }
      start(ww, Pw) {
        if (Lw.j.start(ww, null !== document.pointerLockElement), this.takes = Pw, this.topicOn) {
          const {
            screen: Pw
          } = window;
          (0, Dw.i)("look", `start: ${ww} client, dpr ${window.devicePixelRatio}, screen ${Pw.width}x${Pw.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ww of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ww, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Dw.h)("look", (() => Lw.j.dumpText()))
        }
      }
      outlier(ww) {
        const Pw = this.tally;
        Pw.outliers >= 20 ? Pw.suppressed++ : (Pw.outliers++, (0, Dw.i)("look", ww))
      }
      eventOutlier(ww) {
        const Pw = this.tally;
        Pw.eventLines >= 10 ? Pw.suppressed++ : (Pw.eventLines++, (0, Dw.i)("look", ww))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ww = this.takes.look();
        if (ww.length >= Kw) {
          this.counted(Lw.b.stepsLost, ww[0]), this.counted(Lw.b.droppedCopies, ww[1]);
          for (let Pw = Kw; Pw + Lw.f <= ww.length; Pw += Lw.f) this.record(ww, Pw)
        }
        const Pw = this.takes.cameraSets();
        if (Pw.length >= Fw.d) {
          this.counted(Lw.b.cameraSetsLost, Pw[0]);
          for (let ww = Fw.d; ww + Fw.g <= Pw.length; ww += Fw.g) Lw.j.cameraSet(Pw, ww), this.topicOn && (this.tally.cameraSets++, this.outlier(ow(Pw, ww)))
        }
      }
      droppedCopy() {
        this.counted(Lw.b.droppedCopies, 1)
      }
      counted(ww, Pw) {
        if (0 === Pw) return;
        if (Lw.j.change(ww, Pw), !this.topicOn) return;
        const Uw = this.tally;
        ww === Lw.b.droppedCopies ? Uw.dropped += Pw : ww === Lw.b.stepsLost ? Uw.lost += Pw : Uw.cameraSetsLost += Pw
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Ew = null;

    function Zw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Ew ??= new hw, Ew.start(ww, Pw), Ew.record
    }

    function gw() {
      var ww;
      null === (ww = Ew) || void 0 === ww || ww.endTake()
    }

    function Ww() {
      var ww;
      null === (ww = Ew) || void 0 === ww || ww.droppedCopy()
    }
    async function nw(ww) {
      var Pw;
      null === (Pw = Ew) || void 0 === Pw || Pw.takeRecords();
      const {
        clientHintsRead: Fw,
        debugDeviceLines: Dw
      } = await Uw.e(39).then((() => Uw(9742)));
      await Fw, Lw.j.save({
        ...ww,
        device: Dw()
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);