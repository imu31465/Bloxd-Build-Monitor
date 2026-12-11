export const id = 289;
export const ids = [289];
export const modules = {
  40270: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      e: () => ox,
      g: () => cx,
      i: () => fx,
      k: () => Gx
    });
    var Kx = Hx(738),
      rx = Hx(2199),
      vx = Hx(7158);
    class Bx {
      constructor(xx, Ex) {
        this.width = xx, this.capacity = Ex, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Ex)
      }
      push(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = this.data,
          Kx = this.next * this.width;
        for (let rx = 0; rx < this.width; rx++) Hx[Kx + rx] = xx[Ex + rx];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Hx = [],
          Kx = (this.next - this.size + this.capacity) % this.capacity;
        for (let rx = 0; rx < this.size; rx++) {
          const vx = (Kx + rx) % this.capacity * this.width;
          this.data[vx + xx] >= Ex && Hx.push(Array.from(this.data.subarray(vx, vx + this.width)))
        }
        return Hx
      }
      lines() {
        return this.rows().map((xx => xx.join(",")))
      }
    }
    const ox = 16,
      fx = {
        idle: 0,
        Ap: 1,
        bEx: 2,
        QEx: 3,
        vP: 4
      },
      cx = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Tx = {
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
      px = 12e3,
      hx = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Px = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Zx = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jx = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Yx = ["nowMs", "change", "count"];

    function Sx(xx) {
      return "js" === xx ? Tx.jsClient : Tx.wasmClient
    }
    class dx {
      constructor() {
        this.steps = new Bx(ox, px), this.events = new Bx(Px.length, px), this.frames = new Bx(Zx.length, px), this.cameraSets = new Bx(vx.d, 256), this.changes = new Bx(Yx.length, 256)
      }
    }
    const Gx = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Px.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(xx, Ex) {
        this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Sx(xx)) : Ex && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Tx.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new dx, null !== this.startedClient && this.changeAt(this.startedAtMs, Sx(this.startedClient), 1))
      }
      step(xx, Ex) {
        var Hx;
        xx[Ex + 6] !== fx.vP && (null === (Hx = this.rings) || void 0 === Hx || Hx.steps.push(xx, Ex))
      }
      cameraSet(xx, Ex) {
        var Hx;
        null === (Hx = this.rings) || void 0 === Hx || Hx.cameraSets.push(xx, Ex)
      }
      mouseMove(xx, Ex) {
        const Hx = this.rings;
        if (null === Hx) return;
        const Kx = this.sample;
        Kx[0] = xx.timeStamp, Kx[1] = performance.now(), Kx[2] = xx.movementX, Kx[3] = xx.movementY, Kx[4] = Ex ? 1 : 0, Hx.events.push(Kx)
      }
      frame(xx, Ex, Hx, Kx) {
        const rx = this.rings;
        if (null === rx || Kx === cx.none) return;
        const vx = this.sample;
        vx[0] = performance.now(), vx[1] = xx, vx[2] = Ex, vx[3] = Hx, vx[4] = Kx, rx.frames.push(vx)
      }
      change(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), xx, Ex)
      }
      changeAt(xx, Ex, Hx) {
        const Kx = this.rings;
        if (null === Kx) return;
        const rx = this.sample;
        rx[0] = xx, rx[1] = Ex, rx[2] = Hx, Kx.changes.push(rx)
      }
      dumpText() {
        var xx, Ex;
        const Hx = this.rings;
        return [`look records (${this.startedClient}): ${hx.join(",")}`, ...null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${Px.join(",")}`, ...null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.events.lines()) && void 0 !== Ex ? Ex : []].join("\n")
      }
      toJson(xx, Ex) {
        var Hx;
        const rx = xx - 6e4,
          vx = this.rings,
          Bx = function(xx, Ex) {
            var Hx;
            let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.rows(Kx, rx)) && void 0 !== Hx ? Hx : [];
            return {
              columns: Ex,
              fromMs: 0 === vx.length ? null : vx[0][Kx],
              rows: vx
            }
          };
        return {
          version: Kx.d,
          client: null !== (Hx = this.startedClient) && void 0 !== Hx ? Hx : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: xx,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          xP: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Ex,
          outcomes: fx,
          frameKinds: cx,
          changes: Tx,
          lookSteps: Bx(null === vx || void 0 === vx ? void 0 : vx.steps, hx),
          mouseMoves: Bx(null === vx || void 0 === vx ? void 0 : vx.events, Px, 1),
          frames: Bx(null === vx || void 0 === vx ? void 0 : vx.frames, Zx),
          cameraSets: Bx(null === vx || void 0 === vx ? void 0 : vx.cameraSets, jx),
          pageChanges: Bx(null === vx || void 0 === vx ? void 0 : vx.changes, Yx)
        }
      }
      save(xx) {
        const Ex = JSON.stringify(this.toJson(performance.now(), xx));
        (0, rx.c)(new Blob([Ex], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40262: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      LOOK_DEBUG_HEADER: () => Tx,
      endLookDebugTake: () => Sx,
      noteLookDroppedCopy: () => dx,
      saveLookCapture: () => Gx,
      startLookDebug: () => Yx
    });
    var Kx = Hx(7158),
      rx = Hx(2888),
      vx = Hx(2391);
    const Bx = new Map(Object.entries(Kx.j).map((xx => {
      let [Ex, Hx] = xx;
      return [Hx, Ex]
    })));

    function ox(xx) {
      return (0, vx.w)(xx).toFixed(1)
    }

    function fx(xx, Ex) {
      return `camera set by ${Bx.get(xx[Ex+1])}: heading ${`${ox(xx[Ex+2])} -> ${ox(xx[Ex+4])}`} deg, pitch ${`${ox(xx[Ex+3])} -> ${ox(xx[Ex+5])}`} deg, at ${xx[Ex].toFixed(1)} ms`
    }
    var cx = Hx(40270);
    const Tx = 2;

    function px(xx) {
      return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
    }

    function hx(xx) {
      return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
    }
    class Px {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.bEx = 0, this.pastLimit = 0, this.lockSkips = 0, this.vP = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.bEx > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.bEx > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Zx {
      constructor() {
        var xx = this;
        this.topicOn = (0, rx.q)("look"), this.remote = (0, rx.s)(), this.tally = new Px, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Ex) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (cx.k.step(Ex, Hx), !xx.topicOn) return;
          const Kx = Ex[Hx],
            rx = Ex[Hx + 1],
            vx = Ex[Hx + 2],
            Bx = Ex[Hx + 3],
            ox = Ex[Hx + 4],
            fx = Ex[Hx + 5],
            Tx = Ex[Hx + 6],
            Px = Ex[Hx + 7],
            Zx = Ex[Hx + 8],
            jx = Ex[Hx + 9],
            Yx = xx.tally;
          switch (Yx.frames++, Yx.menuFrames += Ex[Hx + 10], Yx.frozenFrames += Ex[Hx + 11], Yx.locklessFrames += Ex[Hx + 12], Yx.unpointedDrops += Ex[Hx + 13], Yx.menuDrops += Ex[Hx + 14], Yx.frozenDrops += Ex[Hx + 15], Tx) {
            case cx.i.idle:
              return void Yx.idle++;
            case cx.i.vP:
              return void Yx.vP++;
            case cx.i.QEx:
              return Yx.lockSkips++, void(0 === vx && 0 === Bx || xx.outlier(`lock skip dropped raw (${px(vx)}, ${px(Bx)}) at ${hx(Kx)} ms`))
          }
          Yx.looked++, Number.isFinite(rx) && (Yx.dtMin = Math.min(Yx.dtMin, rx), Yx.dtMax = Math.max(Yx.dtMax, rx), Yx.dtSum += rx, rx > 0 && (Yx.peakRate = Math.max(Yx.peakRate, Math.hypot(ox, fx) / rx))), Yx.raw[0] += vx, Yx.raw[1] += Bx, 0 === vx && 0 === Bx || Yx.rawFrames++, Yx.turned[0] += ox, Yx.turned[1] += fx;
          const Sx = Math.abs(vx) > jx || Math.abs(Bx) > jx,
            dx = `raw (${px(vx)}, ${px(Bx)}) over ${hx(rx)} ms, limit ${px(jx)}, filter v (${Px.toFixed(3)}, ${Zx.toFixed(3)}) px/ms, at ${hx(Kx)} ms`;
          Tx === cx.i.bEx ? (Yx.bEx++, xx.outlier(`spike put right: ${dx} -> turned (${px(ox)}, ${px(fx)})`)) : Sx ? (Yx.pastLimit++, xx.outlier(`kept past limit: ${dx}`)) : rx > 50 && (Yx.longFrames++, xx.remote || xx.outlier(`long frame: ${dx}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = xx => {
          this.pointerType = xx.pointerType, this.pointerMoved = "pointermove" === xx.type
        }, this.onMouseMove = xx => {
          var Ex;
          const Hx = null !== document.pointerLockElement;
          if (cx.k.mouseMove(xx, Hx), !this.topicOn) return;
          const Kx = this.tally,
            {
              movementX: rx,
              movementY: vx
            } = xx;
          Kx.events++, Kx.pointers.set(this.pointerType, (null !== (Ex = Kx.pointers.get(this.pointerType)) && void 0 !== Ex ? Ex : 0) + 1);
          const Bx = Math.max(Math.abs(rx), Math.abs(vx));
          Kx.eventMax = Math.max(Kx.eventMax, Bx), Bx > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Kx.pointerMoves++, Bx >= 200 && (Kx.bigEvents++, this.eventOutlier(`big mousemove (${rx}, ${vx}) at ${hx(xx.timeStamp)} ms, lock ${Hx?"held":"free"}`))
        }, this.onLockChange = () => {
          const xx = document.pointerLockElement;
          xx ? cx.k.lockGained() : cx.k.change(cx.b.lockLost), this.topicOn && (0, rx.m)("look", `pointer lock ${xx?`gained (${xx.tagName.toLowerCase()})`:"lost"} at ${hx(performance.now())} ms`)
        }, this.onLockError = () => {
          cx.k.change(cx.b.lockError), this.topicOn && (0, rx.m)("look", `pointer lock request failed at ${hx(performance.now())} ms`)
        }, this.onVisibility = () => {
          cx.k.change("hidden" === document.visibilityState ? cx.b.hidden : cx.b.visible), this.topicOn && (0, rx.m)("look", `page ${document.visibilityState} at ${hx(performance.now())} ms`)
        }, this.onFocus = () => {
          cx.k.change(cx.b.focus)
        }, this.onBlur = () => {
          cx.k.change(cx.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const xx = this.tally;
          if (this.tally = new Px, !xx.moved()) return;
          if (this.remote && !xx.hasEvent()) {
            const Ex = performance.now();
            if (!xx.unlooked() || Ex - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Ex
          }
          const Ex = xx.looked > 0 ? xx.dtSum / xx.looked : NaN,
            Hx = [`${xx.frames} frames (${xx.looked} looked, ${xx.idle} idle${"wasm"===cx.k.client?`, ${xx.vP} carried`:""})`, `dt avg ${hx(Ex)} min ${hx(xx.dtMin)} max ${hx(xx.dtMax)}, ${xx.longFrames} long`, `${xx.events} mousemoves (max ${px(xx.eventMax)} px, ${xx.bigEvents} big)`, `raw (${px(xx.raw[0])}, ${px(xx.raw[1])}) turned (${px(xx.turned[0])}, ${px(xx.turned[1])})`, `peak ${xx.peakRate.toFixed(2)} px/ms`, `put right ${xx.bEx}, past limit ${xx.pastLimit}, lock skips ${xx.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          xx.dropped > 0 && Hx.push(`${xx.dropped} doubled spike copies dropped`), xx.cameraSets > 0 && Hx.push(`${xx.cameraSets} camera sets`), xx.cameraSetsLost > 0 && Hx.push(`${xx.cameraSetsLost} camera set records lost`), xx.lost > 0 && Hx.push(`${xx.lost} records lost`), xx.suppressed > 0 && Hx.push(`${xx.suppressed} outlier lines not shown`), (0, rx.m)("look", `1s: ${Hx.join("; ")}`);
          const Kx = [];
          xx.events > 0 && Kx.push(`moves by pointer: ${Array.from(xx.pointers,(xx=>{let[Ex,Hx]=xx;return`${Ex} ${Hx}`})).join(", ")}`), "wasm" === cx.k.client && Kx.push(`menu ${xx.menuFrames}, frozen ${xx.frozenFrames}, lockless ${xx.locklessFrames} frames`, `moves dropped: unpointed ${xx.unpointedDrops}, menu ${xx.menuDrops}, frozen ${xx.frozenDrops}`), Kx.length > 0 && (!this.remote || xx.inputWorthLogging()) && (0, rx.m)("look", `1s input: ${Kx.join("; ")}`)
        }
      }
      start(xx, Ex) {
        if (cx.k.start(xx, null !== document.pointerLockElement), this.takes = Ex, this.topicOn) {
          const {
            screen: Ex
          } = window;
          (0, rx.m)("look", `start: ${xx} client, dpr ${window.devicePixelRatio}, screen ${Ex.width}x${Ex.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const xx of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(xx, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, rx.i)("look", (() => cx.k.dumpText()))
        }
      }
      outlier(xx) {
        const Ex = this.tally;
        Ex.outliers >= 20 ? Ex.suppressed++ : (Ex.outliers++, (0, rx.m)("look", xx))
      }
      eventOutlier(xx) {
        const Ex = this.tally;
        Ex.eventLines >= 10 ? Ex.suppressed++ : (Ex.eventLines++, (0, rx.m)("look", xx))
      }
      takeRecords() {
        if (null === this.takes) return;
        const xx = this.takes.look();
        if (xx.length >= Tx) {
          this.counted(cx.b.stepsLost, xx[0]), this.counted(cx.b.droppedCopies, xx[1]);
          for (let Ex = Tx; Ex + cx.e <= xx.length; Ex += cx.e) this.record(xx, Ex)
        }
        const Ex = this.takes.cameraSets();
        if (Ex.length >= Kx.c) {
          this.counted(cx.b.cameraSetsLost, Ex[0]);
          for (let xx = Kx.c; xx + Kx.d <= Ex.length; xx += Kx.d) cx.k.cameraSet(Ex, xx), this.topicOn && (this.tally.cameraSets++, this.outlier(fx(Ex, xx)))
        }
      }
      droppedCopy() {
        this.counted(cx.b.droppedCopies, 1)
      }
      counted(xx, Ex) {
        if (0 === Ex) return;
        if (cx.k.change(xx, Ex), !this.topicOn) return;
        const Hx = this.tally;
        xx === cx.b.droppedCopies ? Hx.dropped += Ex : xx === cx.b.stepsLost ? Hx.lost += Ex : Hx.cameraSetsLost += Ex
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let jx = null;

    function Yx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jx ??= new Zx, jx.start(xx, Ex), jx.record
    }

    function Sx() {
      var xx;
      null === (xx = jx) || void 0 === xx || xx.endTake()
    }

    function dx() {
      var xx;
      null === (xx = jx) || void 0 === xx || xx.droppedCopy()
    }
    async function Gx(xx) {
      var Ex;
      null === (Ex = jx) || void 0 === Ex || Ex.takeRecords();
      const {
        clientHintsRead: Kx,
        debugDeviceLines: rx
      } = await Hx.e(39).then((() => Hx(37191)));
      await Kx, cx.k.save({
        ...xx,
        device: rx()
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);