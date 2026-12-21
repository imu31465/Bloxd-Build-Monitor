export const id = 325;
export const ids = [325];
export const modules = {
  41856: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk,
      g: () => Tk,
      k: () => yk,
      o: () => ck,
      p: () => Ik
    });
    var rk = jk(778),
      Yk = jk(2385),
      Qk = jk(7802);
    class wk {
      constructor(kk, Rk) {
        this.width = kk, this.capacity = Rk, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * Rk)
      }
      push(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = this.data,
          rk = this.next * this.width;
        for (let Yk = 0; Yk < this.width; Yk++) jk[rk + Yk] = kk[Rk + Yk];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const jk = [],
          rk = (this.next - this.size + this.capacity) % this.capacity;
        for (let Yk = 0; Yk < this.size; Yk++) {
          const Qk = (rk + Yk) % this.capacity * this.width;
          this.data[Qk + kk] >= Rk && jk.push(Array.from(this.data.subarray(Qk, Qk + this.width)))
        }
        return jk
      }
      lines() {
        return this.rows().map((kk => kk.join(",")))
      }
    }
    const Tk = 16,
      ck = {
        idle: 0,
        DA: 1,
        Ajk: 2,
        Cjk: 3,
        TE: 4
      },
      yk = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Uk = {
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
      Ak = 12e3,
      Ck = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ek = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Gk = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Lk = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Dk = ["nowMs", "change", "count"];

    function bk(kk) {
      return "js" === kk ? Uk.jsClient : Uk.wasmClient
    }
    class Bk {
      constructor() {
        this.steps = new wk(Tk, Ak), this.events = new wk(Ek.length, Ak), this.frames = new wk(Gk.length, Ak), this.cameraSets = new wk(Qk.d, 256), this.changes = new wk(Dk.length, 256)
      }
    }
    const Ik = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ek.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(kk, Rk) {
        this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bk(kk)) : Rk && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Uk.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Bk, null !== this.startedClient && this.changeAt(this.startedAtMs, bk(this.startedClient), 1))
      }
      step(kk, Rk) {
        var jk;
        kk[Rk + 6] !== ck.TE && (null === (jk = this.rings) || void 0 === jk || jk.steps.push(kk, Rk))
      }
      cameraSet(kk, Rk) {
        var jk;
        null === (jk = this.rings) || void 0 === jk || jk.cameraSets.push(kk, Rk)
      }
      mouseMove(kk, Rk) {
        const jk = this.rings;
        if (null === jk) return;
        const rk = this.sample;
        rk[0] = kk.timeStamp, rk[1] = performance.now(), rk[2] = kk.movementX, rk[3] = kk.movementY, rk[4] = Rk ? 1 : 0, jk.events.push(rk)
      }
      frame(kk, Rk, jk, rk) {
        const Yk = this.rings;
        if (null === Yk || rk === yk.none) return;
        const Qk = this.sample;
        Qk[0] = performance.now(), Qk[1] = kk, Qk[2] = Rk, Qk[3] = jk, Qk[4] = rk, Yk.frames.push(Qk)
      }
      change(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), kk, Rk)
      }
      changeAt(kk, Rk, jk) {
        const rk = this.rings;
        if (null === rk) return;
        const Yk = this.sample;
        Yk[0] = kk, Yk[1] = Rk, Yk[2] = jk, rk.changes.push(Yk)
      }
      dumpText() {
        var kk, Rk;
        const jk = this.rings;
        return [`look records (${this.startedClient}): ${Ck.join(",")}`, ...null !== (kk = null === jk || void 0 === jk ? void 0 : jk.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${Ek.join(",")}`, ...null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.events.lines()) && void 0 !== Rk ? Rk : []].join("\n")
      }
      toJson(kk, Rk) {
        var jk;
        const Yk = kk - 6e4,
          Qk = this.rings,
          wk = function(kk, Rk) {
            var jk;
            let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Qk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.rows(rk, Yk)) && void 0 !== jk ? jk : [];
            return {
              columns: Rk,
              fromMs: 0 === Qk.length ? null : Qk[0][rk],
              rows: Qk
            }
          };
        return {
          version: rk.d,
          client: null !== (jk = this.startedClient) && void 0 !== jk ? jk : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: kk,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          jE: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Rk,
          outcomes: ck,
          frameKinds: yk,
          changes: Uk,
          lookSteps: wk(null === Qk || void 0 === Qk ? void 0 : Qk.steps, Ck),
          mouseMoves: wk(null === Qk || void 0 === Qk ? void 0 : Qk.events, Ek, 1),
          frames: wk(null === Qk || void 0 === Qk ? void 0 : Qk.frames, Gk),
          cameraSets: wk(null === Qk || void 0 === Qk ? void 0 : Qk.cameraSets, Lk),
          pageChanges: wk(null === Qk || void 0 === Qk ? void 0 : Qk.changes, Dk)
        }
      }
      save(kk) {
        const Rk = JSON.stringify(this.toJson(performance.now(), kk));
        (0, Yk.c)(new Blob([Rk], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41852: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      LOOK_DEBUG_HEADER: () => Uk,
      endLookDebugTake: () => bk,
      noteLookDroppedCopy: () => Bk,
      saveLookCapture: () => Ik,
      startLookDebug: () => Dk
    });
    var rk = jk(7802),
      Yk = jk(1720),
      Qk = jk(2567);
    const wk = new Map(Object.entries(rk.i).map((kk => {
      let [Rk, jk] = kk;
      return [jk, Rk]
    })));

    function Tk(kk) {
      return (0, Qk.v)(kk).toFixed(1)
    }

    function ck(kk, Rk) {
      return `camera set by ${wk.get(kk[Rk+1])}: heading ${`${Tk(kk[Rk+2])} -> ${Tk(kk[Rk+4])}`} deg, pitch ${`${Tk(kk[Rk+3])} -> ${Tk(kk[Rk+5])}`} deg, at ${kk[Rk].toFixed(1)} ms`
    }
    var yk = jk(41856);
    const Uk = 2;

    function Ak(kk) {
      return Number.isFinite(kk) ? String(Math.round(10 * kk) / 10) : String(kk)
    }

    function Ck(kk) {
      return Number.isFinite(kk) ? kk.toFixed(1) : String(kk)
    }
    class Ek {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.Ajk = 0, this.pastLimit = 0, this.lockSkips = 0, this.TE = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Ajk > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.Ajk > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Gk {
      constructor() {
        var kk = this;
        this.topicOn = (0, Yk.s)("look"), this.remote = (0, Yk.v)(), this.tally = new Ek, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Rk) {
          let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (yk.p.step(Rk, jk), !kk.topicOn) return;
          const rk = Rk[jk],
            Yk = Rk[jk + 1],
            Qk = Rk[jk + 2],
            wk = Rk[jk + 3],
            Tk = Rk[jk + 4],
            ck = Rk[jk + 5],
            Uk = Rk[jk + 6],
            Ek = Rk[jk + 7],
            Gk = Rk[jk + 8],
            Lk = Rk[jk + 9],
            Dk = kk.tally;
          switch (Dk.frames++, Dk.menuFrames += Rk[jk + 10], Dk.frozenFrames += Rk[jk + 11], Dk.locklessFrames += Rk[jk + 12], Dk.unpointedDrops += Rk[jk + 13], Dk.menuDrops += Rk[jk + 14], Dk.frozenDrops += Rk[jk + 15], Uk) {
            case yk.o.idle:
              return void Dk.idle++;
            case yk.o.TE:
              return void Dk.TE++;
            case yk.o.Cjk:
              return Dk.lockSkips++, void(0 === Qk && 0 === wk || kk.outlier(`lock skip dropped raw (${Ak(Qk)}, ${Ak(wk)}) at ${Ck(rk)} ms`))
          }
          Dk.looked++, Number.isFinite(Yk) && (Dk.dtMin = Math.min(Dk.dtMin, Yk), Dk.dtMax = Math.max(Dk.dtMax, Yk), Dk.dtSum += Yk, Yk > 0 && (Dk.peakRate = Math.max(Dk.peakRate, Math.hypot(Tk, ck) / Yk))), Dk.raw[0] += Qk, Dk.raw[1] += wk, 0 === Qk && 0 === wk || Dk.rawFrames++, Dk.turned[0] += Tk, Dk.turned[1] += ck;
          const bk = Math.abs(Qk) > Lk || Math.abs(wk) > Lk,
            Bk = `raw (${Ak(Qk)}, ${Ak(wk)}) over ${Ck(Yk)} ms, limit ${Ak(Lk)}, filter v (${Ek.toFixed(3)}, ${Gk.toFixed(3)}) px/ms, at ${Ck(rk)} ms`;
          Uk === yk.o.Ajk ? (Dk.Ajk++, kk.outlier(`spike put right: ${Bk} -> turned (${Ak(Tk)}, ${Ak(ck)})`)) : bk ? (Dk.pastLimit++, kk.outlier(`kept past limit: ${Bk}`)) : Yk > 50 && (Dk.longFrames++, kk.remote || kk.outlier(`long frame: ${Bk}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = kk => {
          this.pointerType = kk.pointerType, this.pointerMoved = "pointermove" === kk.type
        }, this.onMouseMove = kk => {
          var Rk;
          const jk = null !== document.pointerLockElement;
          if (yk.p.mouseMove(kk, jk), !this.topicOn) return;
          const rk = this.tally,
            {
              movementX: Yk,
              movementY: Qk
            } = kk;
          rk.events++, rk.pointers.set(this.pointerType, (null !== (Rk = rk.pointers.get(this.pointerType)) && void 0 !== Rk ? Rk : 0) + 1);
          const wk = Math.max(Math.abs(Yk), Math.abs(Qk));
          rk.eventMax = Math.max(rk.eventMax, wk), wk > 0 && ("touch" !== this.pointerType || this.pointerMoved) && rk.pointerMoves++, wk >= 200 && (rk.bigEvents++, this.eventOutlier(`big mousemove (${Yk}, ${Qk}) at ${Ck(kk.timeStamp)} ms, lock ${jk?"held":"free"}`))
        }, this.onLockChange = () => {
          const kk = document.pointerLockElement;
          kk ? yk.p.lockGained() : yk.p.change(yk.d.lockLost), this.topicOn && (0, Yk.k)("look", `pointer lock ${kk?`gained (${kk.tagName.toLowerCase()})`:"lost"} at ${Ck(performance.now())} ms`)
        }, this.onLockError = () => {
          yk.p.change(yk.d.lockError), this.topicOn && (0, Yk.k)("look", `pointer lock request failed at ${Ck(performance.now())} ms`)
        }, this.onVisibility = () => {
          yk.p.change("hidden" === document.visibilityState ? yk.d.hidden : yk.d.visible), this.topicOn && (0, Yk.k)("look", `page ${document.visibilityState} at ${Ck(performance.now())} ms`)
        }, this.onFocus = () => {
          yk.p.change(yk.d.focus)
        }, this.onBlur = () => {
          yk.p.change(yk.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const kk = this.tally;
          if (this.tally = new Ek, !kk.moved()) return;
          if (this.remote && !kk.hasEvent()) {
            const Rk = performance.now();
            if (!kk.unlooked() || Rk - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Rk
          }
          const Rk = kk.looked > 0 ? kk.dtSum / kk.looked : NaN,
            jk = [`${kk.frames} frames (${kk.looked} looked, ${kk.idle} idle${"wasm"===yk.p.client?`, ${kk.TE} carried`:""})`, `dt avg ${Ck(Rk)} min ${Ck(kk.dtMin)} max ${Ck(kk.dtMax)}, ${kk.longFrames} long`, `${kk.events} mousemoves (max ${Ak(kk.eventMax)} px, ${kk.bigEvents} big)`, `raw (${Ak(kk.raw[0])}, ${Ak(kk.raw[1])}) turned (${Ak(kk.turned[0])}, ${Ak(kk.turned[1])})`, `peak ${kk.peakRate.toFixed(2)} px/ms`, `put right ${kk.Ajk}, past limit ${kk.pastLimit}, lock skips ${kk.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          kk.dropped > 0 && jk.push(`${kk.dropped} doubled spike copies dropped`), kk.cameraSets > 0 && jk.push(`${kk.cameraSets} camera sets`), kk.cameraSetsLost > 0 && jk.push(`${kk.cameraSetsLost} camera set records lost`), kk.lost > 0 && jk.push(`${kk.lost} records lost`), kk.suppressed > 0 && jk.push(`${kk.suppressed} outlier lines not shown`), (0, Yk.k)("look", `1s: ${jk.join("; ")}`);
          const rk = [];
          kk.events > 0 && rk.push(`moves by pointer: ${Array.from(kk.pointers,(kk=>{let[Rk,jk]=kk;return`${Rk} ${jk}`})).join(", ")}`), "wasm" === yk.p.client && rk.push(`menu ${kk.menuFrames}, frozen ${kk.frozenFrames}, lockless ${kk.locklessFrames} frames`, `moves dropped: unpointed ${kk.unpointedDrops}, menu ${kk.menuDrops}, frozen ${kk.frozenDrops}`), rk.length > 0 && (!this.remote || kk.inputWorthLogging()) && (0, Yk.k)("look", `1s input: ${rk.join("; ")}`)
        }
      }
      start(kk, Rk) {
        if (yk.p.start(kk, null !== document.pointerLockElement), this.takes = Rk, this.topicOn) {
          const {
            screen: Rk
          } = window;
          (0, Yk.k)("look", `start: ${kk} client, dpr ${window.devicePixelRatio}, screen ${Rk.width}x${Rk.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const kk of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(kk, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Yk.j)("look", (() => yk.p.dumpText()))
        }
      }
      outlier(kk) {
        const Rk = this.tally;
        Rk.outliers >= 20 ? Rk.suppressed++ : (Rk.outliers++, (0, Yk.k)("look", kk))
      }
      eventOutlier(kk) {
        const Rk = this.tally;
        Rk.eventLines >= 10 ? Rk.suppressed++ : (Rk.eventLines++, (0, Yk.k)("look", kk))
      }
      takeRecords() {
        if (null === this.takes) return;
        const kk = this.takes.look();
        if (kk.length >= Uk) {
          this.counted(yk.d.stepsLost, kk[0]), this.counted(yk.d.droppedCopies, kk[1]);
          for (let Rk = Uk; Rk + yk.g <= kk.length; Rk += yk.g) this.record(kk, Rk)
        }
        const Rk = this.takes.cameraSets();
        if (Rk.length >= rk.c) {
          this.counted(yk.d.cameraSetsLost, Rk[0]);
          for (let kk = rk.c; kk + rk.d <= Rk.length; kk += rk.d) yk.p.cameraSet(Rk, kk), this.topicOn && (this.tally.cameraSets++, this.outlier(ck(Rk, kk)))
        }
      }
      droppedCopy() {
        this.counted(yk.d.droppedCopies, 1)
      }
      counted(kk, Rk) {
        if (0 === Rk) return;
        if (yk.p.change(kk, Rk), !this.topicOn) return;
        const jk = this.tally;
        kk === yk.d.droppedCopies ? jk.dropped += Rk : kk === yk.d.stepsLost ? jk.lost += Rk : jk.cameraSetsLost += Rk
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Lk = null;

    function Dk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Lk ??= new Gk, Lk.start(kk, Rk), Lk.record
    }

    function bk() {
      var kk;
      null === (kk = Lk) || void 0 === kk || kk.endTake()
    }

    function Bk() {
      var kk;
      null === (kk = Lk) || void 0 === kk || kk.droppedCopy()
    }
    async function Ik(kk) {
      var Rk;
      null === (Rk = Lk) || void 0 === Rk || Rk.takeRecords();
      const {
        clientHintsRead: rk,
        debugDeviceLines: Yk
      } = await jk.e(39).then((() => jk(10213)));
      await rk, yk.p.save({
        ...kk,
        device: Yk()
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);