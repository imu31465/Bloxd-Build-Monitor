export const id = 125;
export const ids = [125];
export const modules = {
  42797: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      g: () => ik,
      j: () => Vk,
      m: () => Gk,
      q: () => Ak
    });
    var Xk = Ck(438),
      Sk = Ck(2504),
      Tk = Ck(8612);
    class wk {
      constructor(kk, ek) {
        this.width = kk, this.capacity = ek, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * ek)
      }
      push(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ck = this.data,
          Xk = this.next * this.width;
        for (let Sk = 0; Sk < this.width; Sk++) Ck[Xk + Sk] = kk[ek + Sk];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ck = [],
          Xk = (this.next - this.size + this.capacity) % this.capacity;
        for (let Sk = 0; Sk < this.size; Sk++) {
          const Tk = (Xk + Sk) % this.capacity * this.width;
          this.data[Tk + kk] >= ek && Ck.push(Array.from(this.data.subarray(Tk, Tk + this.width)))
        }
        return Ck
      }
      lines() {
        return this.rows().map((kk => kk.join(",")))
      }
    }
    const ik = 16,
      Gk = {
        idle: 0,
        od: 1,
        vI: 2,
        mI: 3,
        xK: 4
      },
      Vk = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Yk = {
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
      dk = 12e3,
      uk = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Kk = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Qk = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Jk = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Pk = ["nowMs", "change", "count"];

    function xk(kk) {
      return "js" === kk ? Yk.jsClient : Yk.wasmClient
    }
    class ck {
      constructor() {
        this.steps = new wk(ik, dk), this.events = new wk(Kk.length, dk), this.frames = new wk(Qk.length, dk), this.cameraSets = new wk(Tk.B, 256), this.changes = new wk(Pk.length, 256)
      }
    }
    const Ak = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Kk.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(kk, ek) {
        this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xk(kk)) : ek && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Yk.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ck, null !== this.startedClient && this.changeAt(this.startedAtMs, xk(this.startedClient), 1))
      }
      step(kk, ek) {
        var Ck;
        kk[ek + 6] !== Gk.xK && (null === (Ck = this.rings) || void 0 === Ck || Ck.steps.push(kk, ek))
      }
      cameraSet(kk, ek) {
        var Ck;
        null === (Ck = this.rings) || void 0 === Ck || Ck.cameraSets.push(kk, ek)
      }
      mouseMove(kk, ek) {
        const Ck = this.rings;
        if (null === Ck) return;
        const Xk = this.sample;
        Xk[0] = kk.timeStamp, Xk[1] = performance.now(), Xk[2] = kk.movementX, Xk[3] = kk.movementY, Xk[4] = ek ? 1 : 0, Ck.events.push(Xk)
      }
      frame(kk, ek, Ck, Xk) {
        const Sk = this.rings;
        if (null === Sk || Xk === Vk.none) return;
        const Tk = this.sample;
        Tk[0] = performance.now(), Tk[1] = kk, Tk[2] = ek, Tk[3] = Ck, Tk[4] = Xk, Sk.frames.push(Tk)
      }
      change(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), kk, ek)
      }
      changeAt(kk, ek, Ck) {
        const Xk = this.rings;
        if (null === Xk) return;
        const Sk = this.sample;
        Sk[0] = kk, Sk[1] = ek, Sk[2] = Ck, Xk.changes.push(Sk)
      }
      dumpText() {
        var kk, ek;
        const Ck = this.rings;
        return [`look records (${this.startedClient}): ${uk.join(",")}`, ...null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${Kk.join(",")}`, ...null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.events.lines()) && void 0 !== ek ? ek : []].join("\n")
      }
      toJson(kk, ek) {
        var Ck;
        const Sk = kk - 6e4,
          Tk = this.rings,
          wk = function(kk, ek) {
            var Ck;
            let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Tk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.rows(Xk, Sk)) && void 0 !== Ck ? Ck : [];
            return {
              columns: ek,
              fromMs: 0 === Tk.length ? null : Tk[0][Xk],
              rows: Tk
            }
          };
        return {
          version: Xk.b,
          client: null !== (Ck = this.startedClient) && void 0 !== Ck ? Ck : "not started",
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
          uK: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ek,
          outcomes: Gk,
          frameKinds: Vk,
          changes: Yk,
          lookSteps: wk(null === Tk || void 0 === Tk ? void 0 : Tk.steps, uk),
          mouseMoves: wk(null === Tk || void 0 === Tk ? void 0 : Tk.events, Kk, 1),
          frames: wk(null === Tk || void 0 === Tk ? void 0 : Tk.frames, Qk),
          cameraSets: wk(null === Tk || void 0 === Tk ? void 0 : Tk.cameraSets, Jk),
          pageChanges: wk(null === Tk || void 0 === Tk ? void 0 : Tk.changes, Pk)
        }
      }
      save(kk) {
        const ek = JSON.stringify(this.toJson(performance.now(), kk));
        (0, Sk.c)(new Blob([ek], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  42794: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      LOOK_DEBUG_HEADER: () => dk,
      endLookDebugTake: () => ck,
      saveLookCapture: () => Ak,
      startLookDebug: () => xk
    });
    var Xk = Ck(8612),
      Sk = Ck(2417),
      Tk = Ck(2713);
    const wk = new Map(Object.entries(Xk.M).map((kk => {
      let [ek, Ck] = kk;
      return [Ck, ek]
    })));

    function ik(kk) {
      return (0, Tk.r)(kk).toFixed(1)
    }

    function Gk(kk, ek) {
      return `camera set by ${wk.get(kk[ek+1])}: heading ${`${ik(kk[ek+2])} -> ${ik(kk[ek+4])}`} deg, pitch ${`${ik(kk[ek+3])} -> ${ik(kk[ek+5])}`} deg, at ${kk[ek].toFixed(1)} ms`
    }
    var Vk = Ck(42797),
      Yk = Ck(1239);
    const dk = 2;

    function uk(kk) {
      return Number.isFinite(kk) ? String(Math.round(10 * kk) / 10) : String(kk)
    }

    function Kk(kk) {
      return Number.isFinite(kk) ? kk.toFixed(1) : String(kk)
    }
    class Qk {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.vI = 0, this.pastLimit = 0, this.lockSkips = 0, this.xK = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.vI > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.vI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Jk {
      constructor() {
        var kk = this;
        this.topicOn = (0, Sk.n)("look"), this.remote = (0, Sk.r)(), this.tally = new Qk, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(ek) {
          let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (Vk.q.step(ek, Ck), !kk.topicOn) return;
          const Xk = ek[Ck],
            Sk = ek[Ck + 1],
            Tk = ek[Ck + 2],
            wk = ek[Ck + 3],
            ik = ek[Ck + 4],
            Gk = ek[Ck + 5],
            Yk = ek[Ck + 6],
            dk = ek[Ck + 7],
            Qk = ek[Ck + 8],
            Jk = ek[Ck + 9],
            Pk = kk.tally;
          switch (Pk.frames++, Pk.menuFrames += ek[Ck + 10], Pk.frozenFrames += ek[Ck + 11], Pk.locklessFrames += ek[Ck + 12], Pk.unpointedDrops += ek[Ck + 13], Pk.menuDrops += ek[Ck + 14], Pk.frozenDrops += ek[Ck + 15], Yk) {
            case Vk.m.idle:
              return void Pk.idle++;
            case Vk.m.xK:
              return void Pk.xK++;
            case Vk.m.mI:
              return Pk.lockSkips++, void(0 === Tk && 0 === wk || kk.outlier(`lock skip dropped raw (${uk(Tk)}, ${uk(wk)}) at ${Kk(Xk)} ms`))
          }
          Pk.looked++, Number.isFinite(Sk) && (Pk.dtMin = Math.min(Pk.dtMin, Sk), Pk.dtMax = Math.max(Pk.dtMax, Sk), Pk.dtSum += Sk, Sk > 0 && (Pk.peakRate = Math.max(Pk.peakRate, Math.hypot(ik, Gk) / Sk))), Pk.raw[0] += Tk, Pk.raw[1] += wk, 0 === Tk && 0 === wk || Pk.rawFrames++, Pk.turned[0] += ik, Pk.turned[1] += Gk;
          const xk = Math.abs(Tk) > Jk || Math.abs(wk) > Jk,
            ck = `raw (${uk(Tk)}, ${uk(wk)}) over ${Kk(Sk)} ms, limit ${uk(Jk)}, filter v (${dk.toFixed(3)}, ${Qk.toFixed(3)}) px/ms, at ${Kk(Xk)} ms`;
          Yk === Vk.m.vI ? (Pk.vI++, kk.outlier(`spike put right: ${ck} -> turned (${uk(ik)}, ${uk(Gk)})`)) : xk ? (Pk.pastLimit++, kk.outlier(`kept past limit: ${ck}`)) : Sk > 50 && (Pk.longFrames++, kk.remote || kk.outlier(`long frame: ${ck}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = kk => {
          this.pointerType = kk.pointerType, this.pointerMoved = "pointermove" === kk.type
        }, this.onMouseMove = kk => {
          var ek;
          const Ck = null !== document.pointerLockElement;
          if (Vk.q.mouseMove(kk, Ck), !this.topicOn) return;
          const Xk = this.tally,
            {
              movementX: Sk,
              movementY: Tk
            } = kk;
          Xk.events++, Xk.pointers.set(this.pointerType, (null !== (ek = Xk.pointers.get(this.pointerType)) && void 0 !== ek ? ek : 0) + 1);
          const wk = Math.max(Math.abs(Sk), Math.abs(Tk));
          Xk.eventMax = Math.max(Xk.eventMax, wk), wk > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Xk.pointerMoves++, wk >= 200 && (Xk.bigEvents++, this.eventOutlier(`big mousemove (${Sk}, ${Tk}) at ${Kk(kk.timeStamp)} ms, lock ${Ck?"held":"free"}`))
        }, this.onLockChange = () => {
          const kk = document.pointerLockElement;
          kk ? Vk.q.lockGained() : Vk.q.change(Vk.e.lockLost), this.topicOn && (0, Sk.i)("look", `pointer lock ${kk?`gained (${kk.tagName.toLowerCase()})`:"lost"} at ${Kk(performance.now())} ms`)
        }, this.onLockError = () => {
          Vk.q.change(Vk.e.lockError), this.topicOn && (0, Sk.i)("look", `pointer lock request failed at ${Kk(performance.now())} ms`)
        }, this.onVisibility = () => {
          Vk.q.change("hidden" === document.visibilityState ? Vk.e.hidden : Vk.e.visible), this.topicOn && (0, Sk.i)("look", `page ${document.visibilityState} at ${Kk(performance.now())} ms`)
        }, this.onFocus = () => {
          Vk.q.change(Vk.e.focus)
        }, this.onBlur = () => {
          Vk.q.change(Vk.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const kk = this.tally;
          if (this.tally = new Qk, !kk.moved()) return;
          if (this.remote && !kk.hasEvent()) {
            const ek = performance.now();
            if (!kk.unlooked() || ek - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = ek
          }
          const ek = kk.looked > 0 ? kk.dtSum / kk.looked : NaN,
            Ck = [`${kk.frames} frames (${kk.looked} looked, ${kk.idle} idle${"wasm"===Vk.q.client?`, ${kk.xK} carried`:""})`, `dt avg ${Kk(ek)} min ${Kk(kk.dtMin)} max ${Kk(kk.dtMax)}, ${kk.longFrames} long`, `${kk.events} mousemoves (max ${uk(kk.eventMax)} px, ${kk.bigEvents} big)`, `raw (${uk(kk.raw[0])}, ${uk(kk.raw[1])}) turned (${uk(kk.turned[0])}, ${uk(kk.turned[1])})`, `peak ${kk.peakRate.toFixed(2)} px/ms`, `put right ${kk.vI}, past limit ${kk.pastLimit}, lock skips ${kk.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          kk.dropped > 0 && Ck.push(`${kk.dropped} doubled spike copies dropped`), kk.cameraSets > 0 && Ck.push(`${kk.cameraSets} camera sets`), kk.cameraSetsLost > 0 && Ck.push(`${kk.cameraSetsLost} camera set records lost`), kk.lost > 0 && Ck.push(`${kk.lost} records lost`), kk.suppressed > 0 && Ck.push(`${kk.suppressed} outlier lines not shown`), (0, Sk.i)("look", `1s: ${Ck.join("; ")}`);
          const Xk = [];
          kk.events > 0 && Xk.push(`moves by pointer: ${Array.from(kk.pointers,(kk=>{let[ek,Ck]=kk;return`${ek} ${Ck}`})).join(", ")}`), "wasm" === Vk.q.client && Xk.push(`menu ${kk.menuFrames}, frozen ${kk.frozenFrames}, lockless ${kk.locklessFrames} frames`, `moves dropped: unpointed ${kk.unpointedDrops}, menu ${kk.menuDrops}, frozen ${kk.frozenDrops}`), Xk.length > 0 && (!this.remote || kk.inputWorthLogging()) && (0, Sk.i)("look", `1s input: ${Xk.join("; ")}`)
        }
      }
      start(kk, ek) {
        if (Vk.q.start(kk, null !== document.pointerLockElement), this.takes = ek, this.topicOn) {
          const {
            screen: ek
          } = window;
          (0, Sk.i)("look", `start: ${kk} client, dpr ${window.devicePixelRatio}, screen ${ek.width}x${ek.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, (0, Yk.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const kk of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(kk, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Sk.g)("look", (() => Vk.q.dumpText()))
        }
      }
      outlier(kk) {
        const ek = this.tally;
        ek.outliers >= 20 ? ek.suppressed++ : (ek.outliers++, (0, Sk.i)("look", kk))
      }
      eventOutlier(kk) {
        const ek = this.tally;
        ek.eventLines >= 10 ? ek.suppressed++ : (ek.eventLines++, (0, Sk.i)("look", kk))
      }
      takeRecords() {
        if (null === this.takes) return;
        const kk = this.takes.look();
        if (kk.length >= dk) {
          this.counted(Vk.e.stepsLost, kk[0]), this.counted(Vk.e.droppedCopies, kk[1]);
          for (let ek = dk; ek + Vk.g <= kk.length; ek += Vk.g) this.record(kk, ek)
        }
        const ek = this.takes.cameraSets();
        if (ek.length >= Xk.x) {
          this.counted(Vk.e.cameraSetsLost, ek[0]);
          for (let kk = Xk.x; kk + Xk.B <= ek.length; kk += Xk.B) Vk.q.cameraSet(ek, kk), this.topicOn && (this.tally.cameraSets++, this.outlier(Gk(ek, kk)))
        }
      }
      counted(kk, ek) {
        if (0 === ek) return;
        if (Vk.q.change(kk, ek), !this.topicOn) return;
        const Ck = this.tally;
        kk === Vk.e.droppedCopies ? Ck.dropped += ek : kk === Vk.e.stepsLost ? Ck.lost += ek : Ck.cameraSetsLost += ek
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let Pk = null;

    function xk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Pk ??= new Jk, Pk.start(kk, ek), Pk.record
    }

    function ck() {
      var kk;
      null === (kk = Pk) || void 0 === kk || kk.endTake()
    }
    async function Ak(kk) {
      var ek;
      null === (ek = Pk) || void 0 === ek || ek.takeRecords();
      const {
        clientHintsRead: Xk,
        debugDeviceLines: Sk
      } = await Ck.e(38).then((() => Ck(14312)));
      await Xk, Vk.q.save({
        ...kk,
        device: Sk()
      })
    }
  },
  8612: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => qk,
      Bb: () => Kk,
      Bc: () => ak,
      Cb: () => dk,
      Dc: () => Ik,
      Eb: () => Yk,
      F: () => Ge,
      Fc: () => sk,
      Hb: () => Gk,
      Hc: () => Nk,
      I: () => ck,
      J: () => xk,
      Jc: () => Se,
      Lb: () => jk,
      Lc: () => Fk,
      M: () => rk,
      Nc: () => ee,
      Oc: () => Ce,
      P: () => ie,
      Pb: () => Vk,
      Qb: () => fk,
      Sc: () => Dk,
      T: () => Qk,
      Tc: () => Ek,
      Ub: () => nk,
      Uc: () => Te,
      V: () => hk,
      Vc: () => Sk,
      Wb: () => tk,
      Wc: () => Ve,
      Yb: () => Hk,
      Z: () => we,
      _: () => Pk,
      ab: () => zk,
      ac: () => vk,
      c: () => pk,
      cb: () => Lk,
      ec: () => Wk,
      fb: () => wk,
      fc: () => mk,
      g: () => lk,
      h: () => Uk,
      jb: () => ik,
      jc: () => oe,
      l: () => Rk,
      lc: () => Xe,
      mb: () => Xk,
      ob: () => Tk,
      p: () => Ak,
      pc: () => ke,
      q: () => yk,
      qc: () => Ok,
      rc: () => Bk,
      sb: () => Mk,
      u: () => Jk,
      vb: () => Ye,
      vc: () => gk,
      x: () => bk,
      xb: () => uk,
      xc: () => Zk
    });
    const Xk = 42,
      Sk = 33.333333333333336,
      Tk = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      wk = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      ik = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Gk = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Vk = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Yk = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      dk = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      uk = 22,
      Kk = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      Qk = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Jk = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      Pk = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      xk = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      ck = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      Ak = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      yk = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Uk = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Rk = 16,
      lk = 524288,
      pk = 1048576,
      nk = 8,
      fk = 1,
      Zk = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      ak = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      qk = 6,
      bk = 1,
      rk = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Mk = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      jk = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Lk = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      zk = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      hk = 4,
      Dk = 4,
      Ek = 65535,
      sk = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Ik = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      tk = 88,
      Wk = 0,
      Hk = 24,
      vk = 48,
      mk = 80,
      Ok = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      gk = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Nk = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Bk = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Fk = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ke = 65535,
      ee = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Ce = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Xe = 2,
      Se = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      oe = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Te = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      we = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      ie = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Ge = 8,
      Ve = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      Ye = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);