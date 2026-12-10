export const id = 282;
export const ids = [282];
export const modules = {
  40084: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      e: () => Ef,
      h: () => df,
      l: () => af,
      n: () => Jf
    });
    var bf = If(736),
      ef = If(2164),
      Lf = If(6964);
    class nf {
      constructor(ff, tf) {
        this.width = ff, this.capacity = tf, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ff * tf)
      }
      push(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = this.data,
          bf = this.next * this.width;
        for (let ef = 0; ef < this.width; ef++) If[bf + ef] = ff[tf + ef];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const If = [],
          bf = (this.next - this.size + this.capacity) % this.capacity;
        for (let ef = 0; ef < this.size; ef++) {
          const Lf = (bf + ef) % this.capacity * this.width;
          this.data[Lf + ff] >= tf && If.push(Array.from(this.data.subarray(Lf, Lf + this.width)))
        }
        return If
      }
      lines() {
        return this.rows().map((ff => ff.join(",")))
      }
    }
    const Ef = 16,
      af = {
        idle: 0,
        ls: 1,
        hff: 2,
        vff: 3,
        cz: 4
      },
      df = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      sf = {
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
      Df = 12e3,
      zf = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      uf = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Xf = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      of = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Cf = ["nowMs", "change", "count"];

    function wf(ff) {
      return "js" === ff ? sf.jsClient : sf.wasmClient
    }
    class Uf {
      constructor() {
        this.steps = new nf(Ef, Df), this.events = new nf(uf.length, Df), this.frames = new nf(Xf.length, Df), this.cameraSets = new nf(Lf.g, 256), this.changes = new nf(Cf.length, 256)
      }
    }
    const Jf = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(uf.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ff, tf) {
        this.startedClient = ff, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wf(ff)) : tf && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(sf.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Uf, null !== this.startedClient && this.changeAt(this.startedAtMs, wf(this.startedClient), 1))
      }
      step(ff, tf) {
        var If;
        ff[tf + 6] !== af.cz && (null === (If = this.rings) || void 0 === If || If.steps.push(ff, tf))
      }
      cameraSet(ff, tf) {
        var If;
        null === (If = this.rings) || void 0 === If || If.cameraSets.push(ff, tf)
      }
      mouseMove(ff, tf) {
        const If = this.rings;
        if (null === If) return;
        const bf = this.sample;
        bf[0] = ff.timeStamp, bf[1] = performance.now(), bf[2] = ff.movementX, bf[3] = ff.movementY, bf[4] = tf ? 1 : 0, If.events.push(bf)
      }
      frame(ff, tf, If, bf) {
        const ef = this.rings;
        if (null === ef || bf === df.none) return;
        const Lf = this.sample;
        Lf[0] = performance.now(), Lf[1] = ff, Lf[2] = tf, Lf[3] = If, Lf[4] = bf, ef.frames.push(Lf)
      }
      change(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ff, tf)
      }
      changeAt(ff, tf, If) {
        const bf = this.rings;
        if (null === bf) return;
        const ef = this.sample;
        ef[0] = ff, ef[1] = tf, ef[2] = If, bf.changes.push(ef)
      }
      dumpText() {
        var ff, tf;
        const If = this.rings;
        return [`look records (${this.startedClient}): ${zf.join(",")}`, ...null !== (ff = null === If || void 0 === If ? void 0 : If.steps.lines()) && void 0 !== ff ? ff : [], `mousemove events: ${uf.join(",")}`, ...null !== (tf = null === If || void 0 === If ? void 0 : If.events.lines()) && void 0 !== tf ? tf : []].join("\n")
      }
      toJson(ff, tf) {
        var If;
        const ef = ff - 6e4,
          Lf = this.rings,
          nf = function(ff, tf) {
            var If;
            let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Lf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.rows(bf, ef)) && void 0 !== If ? If : [];
            return {
              columns: tf,
              fromMs: 0 === Lf.length ? null : Lf[0][bf],
              rows: Lf
            }
          };
        return {
          version: bf.e,
          client: null !== (If = this.startedClient) && void 0 !== If ? If : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ff,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          nz: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...tf,
          outcomes: af,
          frameKinds: df,
          changes: sf,
          lookSteps: nf(null === Lf || void 0 === Lf ? void 0 : Lf.steps, zf),
          mouseMoves: nf(null === Lf || void 0 === Lf ? void 0 : Lf.events, uf, 1),
          frames: nf(null === Lf || void 0 === Lf ? void 0 : Lf.frames, Xf),
          cameraSets: nf(null === Lf || void 0 === Lf ? void 0 : Lf.cameraSets, of),
          pageChanges: nf(null === Lf || void 0 === Lf ? void 0 : Lf.changes, Cf)
        }
      }
      save(ff) {
        const tf = JSON.stringify(this.toJson(performance.now(), ff));
        (0, ef.c)(new Blob([tf], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  40075: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      LOOK_DEBUG_HEADER: () => sf,
      endLookDebugTake: () => wf,
      noteLookDroppedCopy: () => Uf,
      saveLookCapture: () => Jf,
      startLookDebug: () => Cf
    });
    var bf = If(6964),
      ef = If(2847),
      Lf = If(2364);
    const nf = new Map(Object.entries(bf.l).map((ff => {
      let [tf, If] = ff;
      return [If, tf]
    })));

    function Ef(ff) {
      return (0, Lf.u)(ff).toFixed(1)
    }

    function af(ff, tf) {
      return `camera set by ${nf.get(ff[tf+1])}: heading ${`${Ef(ff[tf+2])} -> ${Ef(ff[tf+4])}`} deg, pitch ${`${Ef(ff[tf+3])} -> ${Ef(ff[tf+5])}`} deg, at ${ff[tf].toFixed(1)} ms`
    }
    var df = If(40084);
    const sf = 2;

    function Df(ff) {
      return Number.isFinite(ff) ? String(Math.round(10 * ff) / 10) : String(ff)
    }

    function zf(ff) {
      return Number.isFinite(ff) ? ff.toFixed(1) : String(ff)
    }
    class uf {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.hff = 0, this.pastLimit = 0, this.lockSkips = 0, this.cz = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.hff > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.hff > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Xf {
      constructor() {
        var ff = this;
        this.topicOn = (0, ef.n)("look"), this.remote = (0, ef.r)(), this.tally = new uf, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(tf) {
          let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (df.n.step(tf, If), !ff.topicOn) return;
          const bf = tf[If],
            ef = tf[If + 1],
            Lf = tf[If + 2],
            nf = tf[If + 3],
            Ef = tf[If + 4],
            af = tf[If + 5],
            sf = tf[If + 6],
            uf = tf[If + 7],
            Xf = tf[If + 8],
            of = tf[If + 9],
            Cf = ff.tally;
          switch (Cf.frames++, Cf.menuFrames += tf[If + 10], Cf.frozenFrames += tf[If + 11], Cf.locklessFrames += tf[If + 12], Cf.unpointedDrops += tf[If + 13], Cf.menuDrops += tf[If + 14], Cf.frozenDrops += tf[If + 15], sf) {
            case df.l.idle:
              return void Cf.idle++;
            case df.l.cz:
              return void Cf.cz++;
            case df.l.vff:
              return Cf.lockSkips++, void(0 === Lf && 0 === nf || ff.outlier(`lock skip dropped raw (${Df(Lf)}, ${Df(nf)}) at ${zf(bf)} ms`))
          }
          Cf.looked++, Number.isFinite(ef) && (Cf.dtMin = Math.min(Cf.dtMin, ef), Cf.dtMax = Math.max(Cf.dtMax, ef), Cf.dtSum += ef, ef > 0 && (Cf.peakRate = Math.max(Cf.peakRate, Math.hypot(Ef, af) / ef))), Cf.raw[0] += Lf, Cf.raw[1] += nf, 0 === Lf && 0 === nf || Cf.rawFrames++, Cf.turned[0] += Ef, Cf.turned[1] += af;
          const wf = Math.abs(Lf) > of || Math.abs(nf) > of,
            Uf = `raw (${Df(Lf)}, ${Df(nf)}) over ${zf(ef)} ms, limit ${Df(of)}, filter v (${uf.toFixed(3)}, ${Xf.toFixed(3)}) px/ms, at ${zf(bf)} ms`;
          sf === df.l.hff ? (Cf.hff++, ff.outlier(`spike put right: ${Uf} -> turned (${Df(Ef)}, ${Df(af)})`)) : wf ? (Cf.pastLimit++, ff.outlier(`kept past limit: ${Uf}`)) : ef > 50 && (Cf.longFrames++, ff.remote || ff.outlier(`long frame: ${Uf}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ff => {
          this.pointerType = ff.pointerType, this.pointerMoved = "pointermove" === ff.type
        }, this.onMouseMove = ff => {
          var tf;
          const If = null !== document.pointerLockElement;
          if (df.n.mouseMove(ff, If), !this.topicOn) return;
          const bf = this.tally,
            {
              movementX: ef,
              movementY: Lf
            } = ff;
          bf.events++, bf.pointers.set(this.pointerType, (null !== (tf = bf.pointers.get(this.pointerType)) && void 0 !== tf ? tf : 0) + 1);
          const nf = Math.max(Math.abs(ef), Math.abs(Lf));
          bf.eventMax = Math.max(bf.eventMax, nf), nf > 0 && ("touch" !== this.pointerType || this.pointerMoved) && bf.pointerMoves++, nf >= 200 && (bf.bigEvents++, this.eventOutlier(`big mousemove (${ef}, ${Lf}) at ${zf(ff.timeStamp)} ms, lock ${If?"held":"free"}`))
        }, this.onLockChange = () => {
          const ff = document.pointerLockElement;
          ff ? df.n.lockGained() : df.n.change(df.d.lockLost), this.topicOn && (0, ef.i)("look", `pointer lock ${ff?`gained (${ff.tagName.toLowerCase()})`:"lost"} at ${zf(performance.now())} ms`)
        }, this.onLockError = () => {
          df.n.change(df.d.lockError), this.topicOn && (0, ef.i)("look", `pointer lock request failed at ${zf(performance.now())} ms`)
        }, this.onVisibility = () => {
          df.n.change("hidden" === document.visibilityState ? df.d.hidden : df.d.visible), this.topicOn && (0, ef.i)("look", `page ${document.visibilityState} at ${zf(performance.now())} ms`)
        }, this.onFocus = () => {
          df.n.change(df.d.focus)
        }, this.onBlur = () => {
          df.n.change(df.d.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ff = this.tally;
          if (this.tally = new uf, !ff.moved()) return;
          if (this.remote && !ff.hasEvent()) {
            const tf = performance.now();
            if (!ff.unlooked() || tf - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = tf
          }
          const tf = ff.looked > 0 ? ff.dtSum / ff.looked : NaN,
            If = [`${ff.frames} frames (${ff.looked} looked, ${ff.idle} idle${"wasm"===df.n.client?`, ${ff.cz} carried`:""})`, `dt avg ${zf(tf)} min ${zf(ff.dtMin)} max ${zf(ff.dtMax)}, ${ff.longFrames} long`, `${ff.events} mousemoves (max ${Df(ff.eventMax)} px, ${ff.bigEvents} big)`, `raw (${Df(ff.raw[0])}, ${Df(ff.raw[1])}) turned (${Df(ff.turned[0])}, ${Df(ff.turned[1])})`, `peak ${ff.peakRate.toFixed(2)} px/ms`, `put right ${ff.hff}, past limit ${ff.pastLimit}, lock skips ${ff.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ff.dropped > 0 && If.push(`${ff.dropped} doubled spike copies dropped`), ff.cameraSets > 0 && If.push(`${ff.cameraSets} camera sets`), ff.cameraSetsLost > 0 && If.push(`${ff.cameraSetsLost} camera set records lost`), ff.lost > 0 && If.push(`${ff.lost} records lost`), ff.suppressed > 0 && If.push(`${ff.suppressed} outlier lines not shown`), (0, ef.i)("look", `1s: ${If.join("; ")}`);
          const bf = [];
          ff.events > 0 && bf.push(`moves by pointer: ${Array.from(ff.pointers,(ff=>{let[tf,If]=ff;return`${tf} ${If}`})).join(", ")}`), "wasm" === df.n.client && bf.push(`menu ${ff.menuFrames}, frozen ${ff.frozenFrames}, lockless ${ff.locklessFrames} frames`, `moves dropped: unpointed ${ff.unpointedDrops}, menu ${ff.menuDrops}, frozen ${ff.frozenDrops}`), bf.length > 0 && (!this.remote || ff.inputWorthLogging()) && (0, ef.i)("look", `1s input: ${bf.join("; ")}`)
        }
      }
      start(ff, tf) {
        if (df.n.start(ff, null !== document.pointerLockElement), this.takes = tf, this.topicOn) {
          const {
            screen: tf
          } = window;
          (0, ef.i)("look", `start: ${ff} client, dpr ${window.devicePixelRatio}, screen ${tf.width}x${tf.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const ff of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ff, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, ef.f)("look", (() => df.n.dumpText()))
        }
      }
      outlier(ff) {
        const tf = this.tally;
        tf.outliers >= 20 ? tf.suppressed++ : (tf.outliers++, (0, ef.i)("look", ff))
      }
      eventOutlier(ff) {
        const tf = this.tally;
        tf.eventLines >= 10 ? tf.suppressed++ : (tf.eventLines++, (0, ef.i)("look", ff))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ff = this.takes.look();
        if (ff.length >= sf) {
          this.counted(df.d.stepsLost, ff[0]), this.counted(df.d.droppedCopies, ff[1]);
          for (let tf = sf; tf + df.e <= ff.length; tf += df.e) this.record(ff, tf)
        }
        const tf = this.takes.cameraSets();
        if (tf.length >= bf.d) {
          this.counted(df.d.cameraSetsLost, tf[0]);
          for (let ff = bf.d; ff + bf.g <= tf.length; ff += bf.g) df.n.cameraSet(tf, ff), this.topicOn && (this.tally.cameraSets++, this.outlier(af(tf, ff)))
        }
      }
      droppedCopy() {
        this.counted(df.d.droppedCopies, 1)
      }
      counted(ff, tf) {
        if (0 === tf) return;
        if (df.n.change(ff, tf), !this.topicOn) return;
        const If = this.tally;
        ff === df.d.droppedCopies ? If.dropped += tf : ff === df.d.stepsLost ? If.lost += tf : If.cameraSetsLost += tf
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let of = null;

    function Cf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return of ??= new Xf, of.start(ff, tf), of.record
    }

    function wf() {
      var ff;
      null === (ff = of) || void 0 === ff || ff.endTake()
    }

    function Uf() {
      var ff;
      null === (ff = of) || void 0 === ff || ff.droppedCopy()
    }
    async function Jf(ff) {
      var tf;
      null === (tf = of) || void 0 === tf || tf.takeRecords();
      const {
        clientHintsRead: bf,
        debugDeviceLines: ef
      } = await If.e(39).then((() => If(37085)));
      await bf, df.n.save({
        ...ff,
        device: ef()
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);