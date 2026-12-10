export const id = 282;
export const ids = [282];
export const modules = {
  40066: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      f: () => dr,
      i: () => gr,
      j: () => Rr,
      n: () => pr
    });
    var mr = or(705),
      xr = or(2106),
      Vr = or(7003);
    class Zr {
      constructor(rr, Wr) {
        this.width = rr, this.capacity = Wr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Wr)
      }
      push(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = this.data,
          mr = this.next * this.width;
        for (let xr = 0; xr < this.width; xr++) or[mr + xr] = rr[Wr + xr];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const or = [],
          mr = (this.next - this.size + this.capacity) % this.capacity;
        for (let xr = 0; xr < this.size; xr++) {
          const Vr = (mr + xr) % this.capacity * this.width;
          this.data[Vr + rr] >= Wr && or.push(Array.from(this.data.subarray(Vr, Vr + this.width)))
        }
        return or
      }
      lines() {
        return this.rows().map((rr => rr.join(",")))
      }
    }
    const dr = 16,
      Rr = {
        idle: 0,
        pn: 1,
        ror: 2,
        Wor: 3,
        LE: 4
      },
      gr = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Xr = {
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
      nr = 12e3,
      Sr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Er = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Nr = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ur = ["nowMs", "change", "count"];

    function zr(rr) {
      return "js" === rr ? Xr.jsClient : Xr.wasmClient
    }
    class Dr {
      constructor() {
        this.steps = new Zr(dr, nr), this.events = new Zr(Er.length, nr), this.frames = new Zr(Br.length, nr), this.cameraSets = new Zr(Vr.e, 256), this.changes = new Zr(Ur.length, 256)
      }
    }
    const pr = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Er.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(rr, Wr) {
        this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zr(rr)) : Wr && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Xr.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Dr, null !== this.startedClient && this.changeAt(this.startedAtMs, zr(this.startedClient), 1))
      }
      step(rr, Wr) {
        var or;
        rr[Wr + 6] !== Rr.LE && (null === (or = this.rings) || void 0 === or || or.steps.push(rr, Wr))
      }
      cameraSet(rr, Wr) {
        var or;
        null === (or = this.rings) || void 0 === or || or.cameraSets.push(rr, Wr)
      }
      mouseMove(rr, Wr) {
        const or = this.rings;
        if (null === or) return;
        const mr = this.sample;
        mr[0] = rr.timeStamp, mr[1] = performance.now(), mr[2] = rr.movementX, mr[3] = rr.movementY, mr[4] = Wr ? 1 : 0, or.events.push(mr)
      }
      frame(rr, Wr, or, mr) {
        const xr = this.rings;
        if (null === xr || mr === gr.none) return;
        const Vr = this.sample;
        Vr[0] = performance.now(), Vr[1] = rr, Vr[2] = Wr, Vr[3] = or, Vr[4] = mr, xr.frames.push(Vr)
      }
      change(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), rr, Wr)
      }
      changeAt(rr, Wr, or) {
        const mr = this.rings;
        if (null === mr) return;
        const xr = this.sample;
        xr[0] = rr, xr[1] = Wr, xr[2] = or, mr.changes.push(xr)
      }
      dumpText() {
        var rr, Wr;
        const or = this.rings;
        return [`look records (${this.startedClient}): ${Sr.join(",")}`, ...null !== (rr = null === or || void 0 === or ? void 0 : or.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${Er.join(",")}`, ...null !== (Wr = null === or || void 0 === or ? void 0 : or.events.lines()) && void 0 !== Wr ? Wr : []].join("\n")
      }
      toJson(rr, Wr) {
        var or;
        const xr = rr - 6e4,
          Vr = this.rings,
          Zr = function(rr, Wr) {
            var or;
            let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Vr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.rows(mr, xr)) && void 0 !== or ? or : [];
            return {
              columns: Wr,
              fromMs: 0 === Vr.length ? null : Vr[0][mr],
              rows: Vr
            }
          };
        return {
          version: mr.b,
          client: null !== (or = this.startedClient) && void 0 !== or ? or : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: rr,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          nE: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Wr,
          outcomes: Rr,
          frameKinds: gr,
          changes: Xr,
          lookSteps: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.steps, Sr),
          mouseMoves: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.events, Er, 1),
          frames: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.frames, Br),
          cameraSets: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.cameraSets, Nr),
          pageChanges: Zr(null === Vr || void 0 === Vr ? void 0 : Vr.changes, Ur)
        }
      }
      save(rr) {
        const Wr = JSON.stringify(this.toJson(performance.now(), rr));
        (0, xr.d)(new Blob([Wr], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40064: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      LOOK_DEBUG_HEADER: () => Xr,
      endLookDebugTake: () => zr,
      noteLookDroppedCopy: () => Dr,
      saveLookCapture: () => pr,
      startLookDebug: () => Ur
    });
    var mr = or(7003),
      xr = or(2763),
      Vr = or(2280);
    const Zr = new Map(Object.entries(mr.i).map((rr => {
      let [Wr, or] = rr;
      return [or, Wr]
    })));

    function dr(rr) {
      return (0, Vr.z)(rr).toFixed(1)
    }

    function Rr(rr, Wr) {
      return `camera set by ${Zr.get(rr[Wr+1])}: heading ${`${dr(rr[Wr+2])} -> ${dr(rr[Wr+4])}`} deg, pitch ${`${dr(rr[Wr+3])} -> ${dr(rr[Wr+5])}`} deg, at ${rr[Wr].toFixed(1)} ms`
    }
    var gr = or(40066);
    const Xr = 2;

    function nr(rr) {
      return Number.isFinite(rr) ? String(Math.round(10 * rr) / 10) : String(rr)
    }

    function Sr(rr) {
      return Number.isFinite(rr) ? rr.toFixed(1) : String(rr)
    }
    class Er {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.ror = 0, this.pastLimit = 0, this.lockSkips = 0, this.LE = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.ror > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.ror > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Br {
      constructor() {
        var rr = this;
        this.topicOn = (0, xr.q)("look"), this.remote = (0, xr.s)(), this.tally = new Er, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Wr) {
          let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (gr.n.step(Wr, or), !rr.topicOn) return;
          const mr = Wr[or],
            xr = Wr[or + 1],
            Vr = Wr[or + 2],
            Zr = Wr[or + 3],
            dr = Wr[or + 4],
            Rr = Wr[or + 5],
            Xr = Wr[or + 6],
            Er = Wr[or + 7],
            Br = Wr[or + 8],
            Nr = Wr[or + 9],
            Ur = rr.tally;
          switch (Ur.frames++, Ur.menuFrames += Wr[or + 10], Ur.frozenFrames += Wr[or + 11], Ur.locklessFrames += Wr[or + 12], Ur.unpointedDrops += Wr[or + 13], Ur.menuDrops += Wr[or + 14], Ur.frozenDrops += Wr[or + 15], Xr) {
            case gr.j.idle:
              return void Ur.idle++;
            case gr.j.LE:
              return void Ur.LE++;
            case gr.j.Wor:
              return Ur.lockSkips++, void(0 === Vr && 0 === Zr || rr.outlier(`lock skip dropped raw (${nr(Vr)}, ${nr(Zr)}) at ${Sr(mr)} ms`))
          }
          Ur.looked++, Number.isFinite(xr) && (Ur.dtMin = Math.min(Ur.dtMin, xr), Ur.dtMax = Math.max(Ur.dtMax, xr), Ur.dtSum += xr, xr > 0 && (Ur.peakRate = Math.max(Ur.peakRate, Math.hypot(dr, Rr) / xr))), Ur.raw[0] += Vr, Ur.raw[1] += Zr, 0 === Vr && 0 === Zr || Ur.rawFrames++, Ur.turned[0] += dr, Ur.turned[1] += Rr;
          const zr = Math.abs(Vr) > Nr || Math.abs(Zr) > Nr,
            Dr = `raw (${nr(Vr)}, ${nr(Zr)}) over ${Sr(xr)} ms, limit ${nr(Nr)}, filter v (${Er.toFixed(3)}, ${Br.toFixed(3)}) px/ms, at ${Sr(mr)} ms`;
          Xr === gr.j.ror ? (Ur.ror++, rr.outlier(`spike put right: ${Dr} -> turned (${nr(dr)}, ${nr(Rr)})`)) : zr ? (Ur.pastLimit++, rr.outlier(`kept past limit: ${Dr}`)) : xr > 50 && (Ur.longFrames++, rr.remote || rr.outlier(`long frame: ${Dr}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = rr => {
          this.pointerType = rr.pointerType, this.pointerMoved = "pointermove" === rr.type
        }, this.onMouseMove = rr => {
          var Wr;
          const or = null !== document.pointerLockElement;
          if (gr.n.mouseMove(rr, or), !this.topicOn) return;
          const mr = this.tally,
            {
              movementX: xr,
              movementY: Vr
            } = rr;
          mr.events++, mr.pointers.set(this.pointerType, (null !== (Wr = mr.pointers.get(this.pointerType)) && void 0 !== Wr ? Wr : 0) + 1);
          const Zr = Math.max(Math.abs(xr), Math.abs(Vr));
          mr.eventMax = Math.max(mr.eventMax, Zr), Zr > 0 && ("touch" !== this.pointerType || this.pointerMoved) && mr.pointerMoves++, Zr >= 200 && (mr.bigEvents++, this.eventOutlier(`big mousemove (${xr}, ${Vr}) at ${Sr(rr.timeStamp)} ms, lock ${or?"held":"free"}`))
        }, this.onLockChange = () => {
          const rr = document.pointerLockElement;
          rr ? gr.n.lockGained() : gr.n.change(gr.b.lockLost), this.topicOn && (0, xr.k)("look", `pointer lock ${rr?`gained (${rr.tagName.toLowerCase()})`:"lost"} at ${Sr(performance.now())} ms`)
        }, this.onLockError = () => {
          gr.n.change(gr.b.lockError), this.topicOn && (0, xr.k)("look", `pointer lock request failed at ${Sr(performance.now())} ms`)
        }, this.onVisibility = () => {
          gr.n.change("hidden" === document.visibilityState ? gr.b.hidden : gr.b.visible), this.topicOn && (0, xr.k)("look", `page ${document.visibilityState} at ${Sr(performance.now())} ms`)
        }, this.onFocus = () => {
          gr.n.change(gr.b.focus)
        }, this.onBlur = () => {
          gr.n.change(gr.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const rr = this.tally;
          if (this.tally = new Er, !rr.moved()) return;
          if (this.remote && !rr.hasEvent()) {
            const Wr = performance.now();
            if (!rr.unlooked() || Wr - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Wr
          }
          const Wr = rr.looked > 0 ? rr.dtSum / rr.looked : NaN,
            or = [`${rr.frames} frames (${rr.looked} looked, ${rr.idle} idle${"wasm"===gr.n.client?`, ${rr.LE} carried`:""})`, `dt avg ${Sr(Wr)} min ${Sr(rr.dtMin)} max ${Sr(rr.dtMax)}, ${rr.longFrames} long`, `${rr.events} mousemoves (max ${nr(rr.eventMax)} px, ${rr.bigEvents} big)`, `raw (${nr(rr.raw[0])}, ${nr(rr.raw[1])}) turned (${nr(rr.turned[0])}, ${nr(rr.turned[1])})`, `peak ${rr.peakRate.toFixed(2)} px/ms`, `put right ${rr.ror}, past limit ${rr.pastLimit}, lock skips ${rr.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          rr.dropped > 0 && or.push(`${rr.dropped} doubled spike copies dropped`), rr.cameraSets > 0 && or.push(`${rr.cameraSets} camera sets`), rr.cameraSetsLost > 0 && or.push(`${rr.cameraSetsLost} camera set records lost`), rr.lost > 0 && or.push(`${rr.lost} records lost`), rr.suppressed > 0 && or.push(`${rr.suppressed} outlier lines not shown`), (0, xr.k)("look", `1s: ${or.join("; ")}`);
          const mr = [];
          rr.events > 0 && mr.push(`moves by pointer: ${Array.from(rr.pointers,(rr=>{let[Wr,or]=rr;return`${Wr} ${or}`})).join(", ")}`), "wasm" === gr.n.client && mr.push(`menu ${rr.menuFrames}, frozen ${rr.frozenFrames}, lockless ${rr.locklessFrames} frames`, `moves dropped: unpointed ${rr.unpointedDrops}, menu ${rr.menuDrops}, frozen ${rr.frozenDrops}`), mr.length > 0 && (!this.remote || rr.inputWorthLogging()) && (0, xr.k)("look", `1s input: ${mr.join("; ")}`)
        }
      }
      start(rr, Wr) {
        if (gr.n.start(rr, null !== document.pointerLockElement), this.takes = Wr, this.topicOn) {
          const {
            screen: Wr
          } = window;
          (0, xr.k)("look", `start: ${rr} client, dpr ${window.devicePixelRatio}, screen ${Wr.width}x${Wr.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const rr of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(rr, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, xr.i)("look", (() => gr.n.dumpText()))
        }
      }
      outlier(rr) {
        const Wr = this.tally;
        Wr.outliers >= 20 ? Wr.suppressed++ : (Wr.outliers++, (0, xr.k)("look", rr))
      }
      eventOutlier(rr) {
        const Wr = this.tally;
        Wr.eventLines >= 10 ? Wr.suppressed++ : (Wr.eventLines++, (0, xr.k)("look", rr))
      }
      takeRecords() {
        if (null === this.takes) return;
        const rr = this.takes.look();
        if (rr.length >= Xr) {
          this.counted(gr.b.stepsLost, rr[0]), this.counted(gr.b.droppedCopies, rr[1]);
          for (let Wr = Xr; Wr + gr.f <= rr.length; Wr += gr.f) this.record(rr, Wr)
        }
        const Wr = this.takes.cameraSets();
        if (Wr.length >= mr.b) {
          this.counted(gr.b.cameraSetsLost, Wr[0]);
          for (let rr = mr.b; rr + mr.e <= Wr.length; rr += mr.e) gr.n.cameraSet(Wr, rr), this.topicOn && (this.tally.cameraSets++, this.outlier(Rr(Wr, rr)))
        }
      }
      droppedCopy() {
        this.counted(gr.b.droppedCopies, 1)
      }
      counted(rr, Wr) {
        if (0 === Wr) return;
        if (gr.n.change(rr, Wr), !this.topicOn) return;
        const or = this.tally;
        rr === gr.b.droppedCopies ? or.dropped += Wr : rr === gr.b.stepsLost ? or.lost += Wr : or.cameraSetsLost += Wr
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Nr = null;

    function Ur(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Nr ??= new Br, Nr.start(rr, Wr), Nr.record
    }

    function zr() {
      var rr;
      null === (rr = Nr) || void 0 === rr || rr.endTake()
    }

    function Dr() {
      var rr;
      null === (rr = Nr) || void 0 === rr || rr.droppedCopy()
    }
    async function pr(rr) {
      var Wr;
      null === (Wr = Nr) || void 0 === Wr || Wr.takeRecords();
      const {
        clientHintsRead: mr,
        debugDeviceLines: xr
      } = await or.e(39).then((() => or(37090)));
      await mr, gr.n.save({
        ...rr,
        device: xr()
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);