export const id = 304;
export const ids = [304];
export const modules = {
  41118: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      d: () => Dp,
      g: () => Bp,
      h: () => ap,
      j: () => dp
    });
    var Zp = gp(784),
      Tp = gp(2360),
      zp = gp(7419);
    class Op {
      constructor(pp, op) {
        this.width = pp, this.capacity = op, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(pp * op)
      }
      push(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = this.data,
          Zp = this.next * this.width;
        for (let Tp = 0; Tp < this.width; Tp++) gp[Zp + Tp] = pp[op + Tp];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const gp = [],
          Zp = (this.next - this.size + this.capacity) % this.capacity;
        for (let Tp = 0; Tp < this.size; Tp++) {
          const zp = (Zp + Tp) % this.capacity * this.width;
          this.data[zp + pp] >= op && gp.push(Array.from(this.data.subarray(zp, zp + this.width)))
        }
        return gp
      }
      lines() {
        return this.rows().map((pp => pp.join(",")))
      }
    }
    const Dp = 16,
      ap = {
        idle: 0,
        Ol: 1,
        jop: 2,
        qop: 3,
        wb: 4
      },
      Bp = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ip = {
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
      lp = 12e3,
      bp = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      jp = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      qp = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Cp = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ip = ["nowMs", "change", "count"];

    function Up(pp) {
      return "js" === pp ? Ip.jsClient : Ip.wasmClient
    }
    class rp {
      constructor() {
        this.steps = new Op(Dp, lp), this.events = new Op(jp.length, lp), this.frames = new Op(qp.length, lp), this.cameraSets = new Op(zp.e, 256), this.changes = new Op(ip.length, 256)
      }
    }
    const dp = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(jp.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(pp, op) {
        this.startedClient = pp, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Up(pp)) : op && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ip.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new rp, null !== this.startedClient && this.changeAt(this.startedAtMs, Up(this.startedClient), 1))
      }
      step(pp, op) {
        var gp;
        pp[op + 6] !== ap.wb && (null === (gp = this.rings) || void 0 === gp || gp.steps.push(pp, op))
      }
      cameraSet(pp, op) {
        var gp;
        null === (gp = this.rings) || void 0 === gp || gp.cameraSets.push(pp, op)
      }
      mouseMove(pp, op) {
        const gp = this.rings;
        if (null === gp) return;
        const Zp = this.sample;
        Zp[0] = pp.timeStamp, Zp[1] = performance.now(), Zp[2] = pp.movementX, Zp[3] = pp.movementY, Zp[4] = op ? 1 : 0, gp.events.push(Zp)
      }
      frame(pp, op, gp, Zp) {
        const Tp = this.rings;
        if (null === Tp || Zp === Bp.none) return;
        const zp = this.sample;
        zp[0] = performance.now(), zp[1] = pp, zp[2] = op, zp[3] = gp, zp[4] = Zp, Tp.frames.push(zp)
      }
      change(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), pp, op)
      }
      changeAt(pp, op, gp) {
        const Zp = this.rings;
        if (null === Zp) return;
        const Tp = this.sample;
        Tp[0] = pp, Tp[1] = op, Tp[2] = gp, Zp.changes.push(Tp)
      }
      dumpText() {
        var pp, op;
        const gp = this.rings;
        return [`look records (${this.startedClient}): ${bp.join(",")}`, ...null !== (pp = null === gp || void 0 === gp ? void 0 : gp.steps.lines()) && void 0 !== pp ? pp : [], `mousemove events: ${jp.join(",")}`, ...null !== (op = null === gp || void 0 === gp ? void 0 : gp.events.lines()) && void 0 !== op ? op : []].join("\n")
      }
      toJson(pp, op) {
        var gp;
        const Tp = pp - 6e4,
          zp = this.rings,
          Op = function(pp, op) {
            var gp;
            let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const zp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.rows(Zp, Tp)) && void 0 !== gp ? gp : [];
            return {
              columns: op,
              fromMs: 0 === zp.length ? null : zp[0][Zp],
              rows: zp
            }
          };
        return {
          version: Zp.e,
          client: null !== (gp = this.startedClient) && void 0 !== gp ? gp : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: pp,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          mb: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...op,
          outcomes: ap,
          frameKinds: Bp,
          changes: Ip,
          lookSteps: Op(null === zp || void 0 === zp ? void 0 : zp.steps, bp),
          mouseMoves: Op(null === zp || void 0 === zp ? void 0 : zp.events, jp, 1),
          frames: Op(null === zp || void 0 === zp ? void 0 : zp.frames, qp),
          cameraSets: Op(null === zp || void 0 === zp ? void 0 : zp.cameraSets, Cp),
          pageChanges: Op(null === zp || void 0 === zp ? void 0 : zp.changes, ip)
        }
      }
      save(pp) {
        const op = JSON.stringify(this.toJson(performance.now(), pp));
        (0, Tp.b)(new Blob([op], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41113: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LOOK_DEBUG_HEADER: () => Ip,
      endLookDebugTake: () => Up,
      noteLookDroppedCopy: () => rp,
      saveLookCapture: () => dp,
      startLookDebug: () => ip
    });
    var Zp = gp(7419),
      Tp = gp(1735),
      zp = gp(2550);
    const Op = new Map(Object.entries(Zp.k).map((pp => {
      let [op, gp] = pp;
      return [gp, op]
    })));

    function Dp(pp) {
      return (0, zp.p)(pp).toFixed(1)
    }

    function ap(pp, op) {
      return `camera set by ${Op.get(pp[op+1])}: heading ${`${Dp(pp[op+2])} -> ${Dp(pp[op+4])}`} deg, pitch ${`${Dp(pp[op+3])} -> ${Dp(pp[op+5])}`} deg, at ${pp[op].toFixed(1)} ms`
    }
    var Bp = gp(41118);
    const Ip = 2;

    function lp(pp) {
      return Number.isFinite(pp) ? String(Math.round(10 * pp) / 10) : String(pp)
    }

    function bp(pp) {
      return Number.isFinite(pp) ? pp.toFixed(1) : String(pp)
    }
    class jp {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.jop = 0, this.pastLimit = 0, this.lockSkips = 0, this.wb = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.jop > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.jop > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class qp {
      constructor() {
        var pp = this;
        this.topicOn = (0, Tp.o)("look"), this.remote = (0, Tp.p)(), this.tally = new jp, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(op) {
          let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Bp.j.step(op, gp), !pp.topicOn) return;
          const Zp = op[gp],
            Tp = op[gp + 1],
            zp = op[gp + 2],
            Op = op[gp + 3],
            Dp = op[gp + 4],
            ap = op[gp + 5],
            Ip = op[gp + 6],
            jp = op[gp + 7],
            qp = op[gp + 8],
            Cp = op[gp + 9],
            ip = pp.tally;
          switch (ip.frames++, ip.menuFrames += op[gp + 10], ip.frozenFrames += op[gp + 11], ip.locklessFrames += op[gp + 12], ip.unpointedDrops += op[gp + 13], ip.menuDrops += op[gp + 14], ip.frozenDrops += op[gp + 15], Ip) {
            case Bp.h.idle:
              return void ip.idle++;
            case Bp.h.wb:
              return void ip.wb++;
            case Bp.h.qop:
              return ip.lockSkips++, void(0 === zp && 0 === Op || pp.outlier(`lock skip dropped raw (${lp(zp)}, ${lp(Op)}) at ${bp(Zp)} ms`))
          }
          ip.looked++, Number.isFinite(Tp) && (ip.dtMin = Math.min(ip.dtMin, Tp), ip.dtMax = Math.max(ip.dtMax, Tp), ip.dtSum += Tp, Tp > 0 && (ip.peakRate = Math.max(ip.peakRate, Math.hypot(Dp, ap) / Tp))), ip.raw[0] += zp, ip.raw[1] += Op, 0 === zp && 0 === Op || ip.rawFrames++, ip.turned[0] += Dp, ip.turned[1] += ap;
          const Up = Math.abs(zp) > Cp || Math.abs(Op) > Cp,
            rp = `raw (${lp(zp)}, ${lp(Op)}) over ${bp(Tp)} ms, limit ${lp(Cp)}, filter v (${jp.toFixed(3)}, ${qp.toFixed(3)}) px/ms, at ${bp(Zp)} ms`;
          Ip === Bp.h.jop ? (ip.jop++, pp.outlier(`spike put right: ${rp} -> turned (${lp(Dp)}, ${lp(ap)})`)) : Up ? (ip.pastLimit++, pp.outlier(`kept past limit: ${rp}`)) : Tp > 50 && (ip.longFrames++, pp.remote || pp.outlier(`long frame: ${rp}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = pp => {
          this.pointerType = pp.pointerType, this.pointerMoved = "pointermove" === pp.type
        }, this.onMouseMove = pp => {
          var op;
          const gp = null !== document.pointerLockElement;
          if (Bp.j.mouseMove(pp, gp), !this.topicOn) return;
          const Zp = this.tally,
            {
              movementX: Tp,
              movementY: zp
            } = pp;
          Zp.events++, Zp.pointers.set(this.pointerType, (null !== (op = Zp.pointers.get(this.pointerType)) && void 0 !== op ? op : 0) + 1);
          const Op = Math.max(Math.abs(Tp), Math.abs(zp));
          Zp.eventMax = Math.max(Zp.eventMax, Op), Op > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Zp.pointerMoves++, Op >= 200 && (Zp.bigEvents++, this.eventOutlier(`big mousemove (${Tp}, ${zp}) at ${bp(pp.timeStamp)} ms, lock ${gp?"held":"free"}`))
        }, this.onLockChange = () => {
          const pp = document.pointerLockElement;
          pp ? Bp.j.lockGained() : Bp.j.change(Bp.c.lockLost), this.topicOn && (0, Tp.l)("look", `pointer lock ${pp?`gained (${pp.tagName.toLowerCase()})`:"lost"} at ${bp(performance.now())} ms`)
        }, this.onLockError = () => {
          Bp.j.change(Bp.c.lockError), this.topicOn && (0, Tp.l)("look", `pointer lock request failed at ${bp(performance.now())} ms`)
        }, this.onVisibility = () => {
          Bp.j.change("hidden" === document.visibilityState ? Bp.c.hidden : Bp.c.visible), this.topicOn && (0, Tp.l)("look", `page ${document.visibilityState} at ${bp(performance.now())} ms`)
        }, this.onFocus = () => {
          Bp.j.change(Bp.c.focus)
        }, this.onBlur = () => {
          Bp.j.change(Bp.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const pp = this.tally;
          if (this.tally = new jp, !pp.moved()) return;
          if (this.remote && !pp.hasEvent()) {
            const op = performance.now();
            if (!pp.unlooked() || op - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = op
          }
          const op = pp.looked > 0 ? pp.dtSum / pp.looked : NaN,
            gp = [`${pp.frames} frames (${pp.looked} looked, ${pp.idle} idle${"wasm"===Bp.j.client?`, ${pp.wb} carried`:""})`, `dt avg ${bp(op)} min ${bp(pp.dtMin)} max ${bp(pp.dtMax)}, ${pp.longFrames} long`, `${pp.events} mousemoves (max ${lp(pp.eventMax)} px, ${pp.bigEvents} big)`, `raw (${lp(pp.raw[0])}, ${lp(pp.raw[1])}) turned (${lp(pp.turned[0])}, ${lp(pp.turned[1])})`, `peak ${pp.peakRate.toFixed(2)} px/ms`, `put right ${pp.jop}, past limit ${pp.pastLimit}, lock skips ${pp.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          pp.dropped > 0 && gp.push(`${pp.dropped} doubled spike copies dropped`), pp.cameraSets > 0 && gp.push(`${pp.cameraSets} camera sets`), pp.cameraSetsLost > 0 && gp.push(`${pp.cameraSetsLost} camera set records lost`), pp.lost > 0 && gp.push(`${pp.lost} records lost`), pp.suppressed > 0 && gp.push(`${pp.suppressed} outlier lines not shown`), (0, Tp.l)("look", `1s: ${gp.join("; ")}`);
          const Zp = [];
          pp.events > 0 && Zp.push(`moves by pointer: ${Array.from(pp.pointers,(pp=>{let[op,gp]=pp;return`${op} ${gp}`})).join(", ")}`), "wasm" === Bp.j.client && Zp.push(`menu ${pp.menuFrames}, frozen ${pp.frozenFrames}, lockless ${pp.locklessFrames} frames`, `moves dropped: unpointed ${pp.unpointedDrops}, menu ${pp.menuDrops}, frozen ${pp.frozenDrops}`), Zp.length > 0 && (!this.remote || pp.inputWorthLogging()) && (0, Tp.l)("look", `1s input: ${Zp.join("; ")}`)
        }
      }
      start(pp, op) {
        if (Bp.j.start(pp, null !== document.pointerLockElement), this.takes = op, this.topicOn) {
          const {
            screen: op
          } = window;
          (0, Tp.l)("look", `start: ${pp} client, dpr ${window.devicePixelRatio}, screen ${op.width}x${op.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const pp of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(pp, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Tp.j)("look", (() => Bp.j.dumpText()))
        }
      }
      outlier(pp) {
        const op = this.tally;
        op.outliers >= 20 ? op.suppressed++ : (op.outliers++, (0, Tp.l)("look", pp))
      }
      eventOutlier(pp) {
        const op = this.tally;
        op.eventLines >= 10 ? op.suppressed++ : (op.eventLines++, (0, Tp.l)("look", pp))
      }
      takeRecords() {
        if (null === this.takes) return;
        const pp = this.takes.look();
        if (pp.length >= Ip) {
          this.counted(Bp.c.stepsLost, pp[0]), this.counted(Bp.c.droppedCopies, pp[1]);
          for (let op = Ip; op + Bp.d <= pp.length; op += Bp.d) this.record(pp, op)
        }
        const op = this.takes.cameraSets();
        if (op.length >= Zp.c) {
          this.counted(Bp.c.cameraSetsLost, op[0]);
          for (let pp = Zp.c; pp + Zp.e <= op.length; pp += Zp.e) Bp.j.cameraSet(op, pp), this.topicOn && (this.tally.cameraSets++, this.outlier(ap(op, pp)))
        }
      }
      droppedCopy() {
        this.counted(Bp.c.droppedCopies, 1)
      }
      counted(pp, op) {
        if (0 === op) return;
        if (Bp.j.change(pp, op), !this.topicOn) return;
        const gp = this.tally;
        pp === Bp.c.droppedCopies ? gp.dropped += op : pp === Bp.c.stepsLost ? gp.lost += op : gp.cameraSetsLost += op
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Cp = null;

    function ip(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Cp ??= new qp, Cp.start(pp, op), Cp.record
    }

    function Up() {
      var pp;
      null === (pp = Cp) || void 0 === pp || pp.endTake()
    }

    function rp() {
      var pp;
      null === (pp = Cp) || void 0 === pp || pp.droppedCopy()
    }
    async function dp(pp) {
      var op;
      null === (op = Cp) || void 0 === op || op.takeRecords();
      const {
        clientHintsRead: Zp,
        debugDeviceLines: Tp
      } = await gp.e(39).then((() => gp(9383)));
      await Zp, Bp.j.save({
        ...pp,
        device: Tp()
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);