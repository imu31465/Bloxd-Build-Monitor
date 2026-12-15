export const id = 316;
export const ids = [316];
export const modules = {
  41718: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      e: () => dD,
      h: () => pD,
      j: () => uD,
      n: () => LD
    });
    var kD = FD(730),
      sD = FD(2493),
      UD = FD(7546);
    class xD {
      constructor(DD, JD) {
        this.width = DD, this.capacity = JD, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * JD)
      }
      push(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = this.data,
          kD = this.next * this.width;
        for (let sD = 0; sD < this.width; sD++) FD[kD + sD] = DD[JD + sD];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FD = [],
          kD = (this.next - this.size + this.capacity) % this.capacity;
        for (let sD = 0; sD < this.size; sD++) {
          const UD = (kD + sD) % this.capacity * this.width;
          this.data[UD + DD] >= JD && FD.push(Array.from(this.data.subarray(UD, UD + this.width)))
        }
        return FD
      }
      lines() {
        return this.rows().map((DD => DD.join(",")))
      }
    }
    const dD = 16,
      uD = {
        idle: 0,
        ej: 1,
        VJD: 2,
        bJD: 3,
        Je: 4
      },
      pD = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      zD = {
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
      jD = 12e3,
      tD = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      eD = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      yD = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      hD = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      rD = ["nowMs", "change", "count"];

    function GD(DD) {
      return "js" === DD ? zD.jsClient : zD.wasmClient
    }
    class BD {
      constructor() {
        this.steps = new xD(dD, jD), this.events = new xD(eD.length, jD), this.frames = new xD(yD.length, jD), this.cameraSets = new xD(UD.h, 256), this.changes = new xD(rD.length, 256)
      }
    }
    const LD = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(eD.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(DD, JD) {
        this.startedClient = DD, this.startedAtMs = performance.now(), null !== this.rings ? this.change(GD(DD)) : JD && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(zD.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new BD, null !== this.startedClient && this.changeAt(this.startedAtMs, GD(this.startedClient), 1))
      }
      step(DD, JD) {
        var FD;
        DD[JD + 6] !== uD.Je && (null === (FD = this.rings) || void 0 === FD || FD.steps.push(DD, JD))
      }
      cameraSet(DD, JD) {
        var FD;
        null === (FD = this.rings) || void 0 === FD || FD.cameraSets.push(DD, JD)
      }
      mouseMove(DD, JD) {
        const FD = this.rings;
        if (null === FD) return;
        const kD = this.sample;
        kD[0] = DD.timeStamp, kD[1] = performance.now(), kD[2] = DD.movementX, kD[3] = DD.movementY, kD[4] = JD ? 1 : 0, FD.events.push(kD)
      }
      frame(DD, JD, FD, kD) {
        const sD = this.rings;
        if (null === sD || kD === pD.none) return;
        const UD = this.sample;
        UD[0] = performance.now(), UD[1] = DD, UD[2] = JD, UD[3] = FD, UD[4] = kD, sD.frames.push(UD)
      }
      change(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), DD, JD)
      }
      changeAt(DD, JD, FD) {
        const kD = this.rings;
        if (null === kD) return;
        const sD = this.sample;
        sD[0] = DD, sD[1] = JD, sD[2] = FD, kD.changes.push(sD)
      }
      dumpText() {
        var DD, JD;
        const FD = this.rings;
        return [`look records (${this.startedClient}): ${tD.join(",")}`, ...null !== (DD = null === FD || void 0 === FD ? void 0 : FD.steps.lines()) && void 0 !== DD ? DD : [], `mousemove events: ${eD.join(",")}`, ...null !== (JD = null === FD || void 0 === FD ? void 0 : FD.events.lines()) && void 0 !== JD ? JD : []].join("\n")
      }
      toJson(DD, JD) {
        var FD;
        const sD = DD - 6e4,
          UD = this.rings,
          xD = function(DD, JD) {
            var FD;
            let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const UD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.rows(kD, sD)) && void 0 !== FD ? FD : [];
            return {
              columns: JD,
              fromMs: 0 === UD.length ? null : UD[0][kD],
              rows: UD
            }
          };
        return {
          version: kD.e,
          client: null !== (FD = this.startedClient) && void 0 !== FD ? FD : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: DD,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Xt: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JD,
          outcomes: uD,
          frameKinds: pD,
          changes: zD,
          lookSteps: xD(null === UD || void 0 === UD ? void 0 : UD.steps, tD),
          mouseMoves: xD(null === UD || void 0 === UD ? void 0 : UD.events, eD, 1),
          frames: xD(null === UD || void 0 === UD ? void 0 : UD.frames, yD),
          cameraSets: xD(null === UD || void 0 === UD ? void 0 : UD.cameraSets, hD),
          pageChanges: xD(null === UD || void 0 === UD ? void 0 : UD.changes, rD)
        }
      }
      save(DD) {
        const JD = JSON.stringify(this.toJson(performance.now(), DD));
        (0, sD.c)(new Blob([JD], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41715: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LOOK_DEBUG_HEADER: () => zD,
      endLookDebugTake: () => GD,
      noteLookDroppedCopy: () => BD,
      saveLookCapture: () => LD,
      startLookDebug: () => rD
    });
    var kD = FD(7546),
      sD = FD(1633),
      UD = FD(2673);
    const xD = new Map(Object.entries(kD.k).map((DD => {
      let [JD, FD] = DD;
      return [FD, JD]
    })));

    function dD(DD) {
      return (0, UD.A)(DD).toFixed(1)
    }

    function uD(DD, JD) {
      return `camera set by ${xD.get(DD[JD+1])}: heading ${`${dD(DD[JD+2])} -> ${dD(DD[JD+4])}`} deg, pitch ${`${dD(DD[JD+3])} -> ${dD(DD[JD+5])}`} deg, at ${DD[JD].toFixed(1)} ms`
    }
    var pD = FD(41718);
    const zD = 2;

    function jD(DD) {
      return Number.isFinite(DD) ? String(Math.round(10 * DD) / 10) : String(DD)
    }

    function tD(DD) {
      return Number.isFinite(DD) ? DD.toFixed(1) : String(DD)
    }
    class eD {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.VJD = 0, this.pastLimit = 0, this.lockSkips = 0, this.Je = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VJD > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.VJD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class yD {
      constructor() {
        var DD = this;
        this.topicOn = (0, sD.n)("look"), this.remote = (0, sD.q)(), this.tally = new eD, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(JD) {
          let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (pD.n.step(JD, FD), !DD.topicOn) return;
          const kD = JD[FD],
            sD = JD[FD + 1],
            UD = JD[FD + 2],
            xD = JD[FD + 3],
            dD = JD[FD + 4],
            uD = JD[FD + 5],
            zD = JD[FD + 6],
            eD = JD[FD + 7],
            yD = JD[FD + 8],
            hD = JD[FD + 9],
            rD = DD.tally;
          switch (rD.frames++, rD.menuFrames += JD[FD + 10], rD.frozenFrames += JD[FD + 11], rD.locklessFrames += JD[FD + 12], rD.unpointedDrops += JD[FD + 13], rD.menuDrops += JD[FD + 14], rD.frozenDrops += JD[FD + 15], zD) {
            case pD.j.idle:
              return void rD.idle++;
            case pD.j.Je:
              return void rD.Je++;
            case pD.j.bJD:
              return rD.lockSkips++, void(0 === UD && 0 === xD || DD.outlier(`lock skip dropped raw (${jD(UD)}, ${jD(xD)}) at ${tD(kD)} ms`))
          }
          rD.looked++, Number.isFinite(sD) && (rD.dtMin = Math.min(rD.dtMin, sD), rD.dtMax = Math.max(rD.dtMax, sD), rD.dtSum += sD, sD > 0 && (rD.peakRate = Math.max(rD.peakRate, Math.hypot(dD, uD) / sD))), rD.raw[0] += UD, rD.raw[1] += xD, 0 === UD && 0 === xD || rD.rawFrames++, rD.turned[0] += dD, rD.turned[1] += uD;
          const GD = Math.abs(UD) > hD || Math.abs(xD) > hD,
            BD = `raw (${jD(UD)}, ${jD(xD)}) over ${tD(sD)} ms, limit ${jD(hD)}, filter v (${eD.toFixed(3)}, ${yD.toFixed(3)}) px/ms, at ${tD(kD)} ms`;
          zD === pD.j.VJD ? (rD.VJD++, DD.outlier(`spike put right: ${BD} -> turned (${jD(dD)}, ${jD(uD)})`)) : GD ? (rD.pastLimit++, DD.outlier(`kept past limit: ${BD}`)) : sD > 50 && (rD.longFrames++, DD.remote || DD.outlier(`long frame: ${BD}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = DD => {
          this.pointerType = DD.pointerType, this.pointerMoved = "pointermove" === DD.type
        }, this.onMouseMove = DD => {
          var JD;
          const FD = null !== document.pointerLockElement;
          if (pD.n.mouseMove(DD, FD), !this.topicOn) return;
          const kD = this.tally,
            {
              movementX: sD,
              movementY: UD
            } = DD;
          kD.events++, kD.pointers.set(this.pointerType, (null !== (JD = kD.pointers.get(this.pointerType)) && void 0 !== JD ? JD : 0) + 1);
          const xD = Math.max(Math.abs(sD), Math.abs(UD));
          kD.eventMax = Math.max(kD.eventMax, xD), xD > 0 && ("touch" !== this.pointerType || this.pointerMoved) && kD.pointerMoves++, xD >= 200 && (kD.bigEvents++, this.eventOutlier(`big mousemove (${sD}, ${UD}) at ${tD(DD.timeStamp)} ms, lock ${FD?"held":"free"}`))
        }, this.onLockChange = () => {
          const DD = document.pointerLockElement;
          DD ? pD.n.lockGained() : pD.n.change(pD.b.lockLost), this.topicOn && (0, sD.h)("look", `pointer lock ${DD?`gained (${DD.tagName.toLowerCase()})`:"lost"} at ${tD(performance.now())} ms`)
        }, this.onLockError = () => {
          pD.n.change(pD.b.lockError), this.topicOn && (0, sD.h)("look", `pointer lock request failed at ${tD(performance.now())} ms`)
        }, this.onVisibility = () => {
          pD.n.change("hidden" === document.visibilityState ? pD.b.hidden : pD.b.visible), this.topicOn && (0, sD.h)("look", `page ${document.visibilityState} at ${tD(performance.now())} ms`)
        }, this.onFocus = () => {
          pD.n.change(pD.b.focus)
        }, this.onBlur = () => {
          pD.n.change(pD.b.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const DD = this.tally;
          if (this.tally = new eD, !DD.moved()) return;
          if (this.remote && !DD.hasEvent()) {
            const JD = performance.now();
            if (!DD.unlooked() || JD - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = JD
          }
          const JD = DD.looked > 0 ? DD.dtSum / DD.looked : NaN,
            FD = [`${DD.frames} frames (${DD.looked} looked, ${DD.idle} idle${"wasm"===pD.n.client?`, ${DD.Je} carried`:""})`, `dt avg ${tD(JD)} min ${tD(DD.dtMin)} max ${tD(DD.dtMax)}, ${DD.longFrames} long`, `${DD.events} mousemoves (max ${jD(DD.eventMax)} px, ${DD.bigEvents} big)`, `raw (${jD(DD.raw[0])}, ${jD(DD.raw[1])}) turned (${jD(DD.turned[0])}, ${jD(DD.turned[1])})`, `peak ${DD.peakRate.toFixed(2)} px/ms`, `put right ${DD.VJD}, past limit ${DD.pastLimit}, lock skips ${DD.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          DD.dropped > 0 && FD.push(`${DD.dropped} doubled spike copies dropped`), DD.cameraSets > 0 && FD.push(`${DD.cameraSets} camera sets`), DD.cameraSetsLost > 0 && FD.push(`${DD.cameraSetsLost} camera set records lost`), DD.lost > 0 && FD.push(`${DD.lost} records lost`), DD.suppressed > 0 && FD.push(`${DD.suppressed} outlier lines not shown`), (0, sD.h)("look", `1s: ${FD.join("; ")}`);
          const kD = [];
          DD.events > 0 && kD.push(`moves by pointer: ${Array.from(DD.pointers,(DD=>{let[JD,FD]=DD;return`${JD} ${FD}`})).join(", ")}`), "wasm" === pD.n.client && kD.push(`menu ${DD.menuFrames}, frozen ${DD.frozenFrames}, lockless ${DD.locklessFrames} frames`, `moves dropped: unpointed ${DD.unpointedDrops}, menu ${DD.menuDrops}, frozen ${DD.frozenDrops}`), kD.length > 0 && (!this.remote || DD.inputWorthLogging()) && (0, sD.h)("look", `1s input: ${kD.join("; ")}`)
        }
      }
      start(DD, JD) {
        if (pD.n.start(DD, null !== document.pointerLockElement), this.takes = JD, this.topicOn) {
          const {
            screen: JD
          } = window;
          (0, sD.h)("look", `start: ${DD} client, dpr ${window.devicePixelRatio}, screen ${JD.width}x${JD.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const DD of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(DD, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, sD.e)("look", (() => pD.n.dumpText()))
        }
      }
      outlier(DD) {
        const JD = this.tally;
        JD.outliers >= 20 ? JD.suppressed++ : (JD.outliers++, (0, sD.h)("look", DD))
      }
      eventOutlier(DD) {
        const JD = this.tally;
        JD.eventLines >= 10 ? JD.suppressed++ : (JD.eventLines++, (0, sD.h)("look", DD))
      }
      takeRecords() {
        if (null === this.takes) return;
        const DD = this.takes.look();
        if (DD.length >= zD) {
          this.counted(pD.b.stepsLost, DD[0]), this.counted(pD.b.droppedCopies, DD[1]);
          for (let JD = zD; JD + pD.e <= DD.length; JD += pD.e) this.record(DD, JD)
        }
        const JD = this.takes.cameraSets();
        if (JD.length >= kD.e) {
          this.counted(pD.b.cameraSetsLost, JD[0]);
          for (let DD = kD.e; DD + kD.h <= JD.length; DD += kD.h) pD.n.cameraSet(JD, DD), this.topicOn && (this.tally.cameraSets++, this.outlier(uD(JD, DD)))
        }
      }
      droppedCopy() {
        this.counted(pD.b.droppedCopies, 1)
      }
      counted(DD, JD) {
        if (0 === JD) return;
        if (pD.n.change(DD, JD), !this.topicOn) return;
        const FD = this.tally;
        DD === pD.b.droppedCopies ? FD.dropped += JD : DD === pD.b.stepsLost ? FD.lost += JD : FD.cameraSetsLost += JD
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let hD = null;

    function rD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return hD ??= new yD, hD.start(DD, JD), hD.record
    }

    function GD() {
      var DD;
      null === (DD = hD) || void 0 === DD || DD.endTake()
    }

    function BD() {
      var DD;
      null === (DD = hD) || void 0 === DD || DD.droppedCopy()
    }
    async function LD(DD) {
      var JD;
      null === (JD = hD) || void 0 === JD || JD.takeRecords();
      const {
        clientHintsRead: kD,
        debugDeviceLines: sD
      } = await FD.e(39).then((() => FD(9600)));
      await kD, pD.n.save({
        ...DD,
        device: sD()
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);