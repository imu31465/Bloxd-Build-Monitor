export const id = 194;
export const ids = [194];
export const modules = {
  43091: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re
    });
    var le = je(28);
    let Me = !1;

    function ae() {
      return Me
    }

    function Re(ee) {
      Me !== ee && (Me = ee, le.i.iK("replayViewer|videoExportChanged"))
    }
  },
  39947: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => ne,
      i: () => re,
      j: () => Ye,
      k: () => pe
    });
    var le = je(742),
      Me = je(2132),
      ae = je(6839);
    class Re {
      constructor(ee, Qe) {
        this.width = ee, this.capacity = Qe, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Qe)
      }
      push(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = this.data,
          le = this.next * this.width;
        for (let Me = 0; Me < this.width; Me++) je[le + Me] = ee[Qe + Me];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const je = [],
          le = (this.next - this.size + this.capacity) % this.capacity;
        for (let Me = 0; Me < this.size; Me++) {
          const ae = (le + Me) % this.capacity * this.width;
          this.data[ae + ee] >= Qe && je.push(Array.from(this.data.subarray(ae, ae + this.width)))
        }
        return je
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const ne = 16,
      Ye = {
        idle: 0,
        fK: 1,
        BX: 2,
        vx: 3,
        UN: 4
      },
      re = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      oe = {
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
      Ke = 12e3,
      ie = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ae = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      we = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      fe = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ne = ["nowMs", "change", "count"];

    function Pe(ee) {
      return "js" === ee ? oe.jsClient : oe.wasmClient
    }
    class me {
      constructor() {
        this.steps = new Re(ne, Ke), this.events = new Re(Ae.length, Ke), this.frames = new Re(we.length, Ke), this.cameraSets = new Re(ae.e, 256), this.changes = new Re(Ne.length, 256)
      }
    }
    const pe = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ae.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Qe) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Pe(ee)) : Qe && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(oe.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new me, null !== this.startedClient && this.changeAt(this.startedAtMs, Pe(this.startedClient), 1))
      }
      step(ee, Qe) {
        var je;
        ee[Qe + 6] !== Ye.UN && (null === (je = this.rings) || void 0 === je || je.steps.push(ee, Qe))
      }
      cameraSet(ee, Qe) {
        var je;
        null === (je = this.rings) || void 0 === je || je.cameraSets.push(ee, Qe)
      }
      mouseMove(ee, Qe) {
        const je = this.rings;
        if (null === je) return;
        const le = this.sample;
        le[0] = ee.timeStamp, le[1] = performance.now(), le[2] = ee.movementX, le[3] = ee.movementY, le[4] = Qe ? 1 : 0, je.events.push(le)
      }
      frame(ee, Qe, je, le) {
        const Me = this.rings;
        if (null === Me || le === re.none) return;
        const ae = this.sample;
        ae[0] = performance.now(), ae[1] = ee, ae[2] = Qe, ae[3] = je, ae[4] = le, Me.frames.push(ae)
      }
      change(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Qe)
      }
      changeAt(ee, Qe, je) {
        const le = this.rings;
        if (null === le) return;
        const Me = this.sample;
        Me[0] = ee, Me[1] = Qe, Me[2] = je, le.changes.push(Me)
      }
      dumpText() {
        var ee, Qe;
        const je = this.rings;
        return [`look records (${this.startedClient}): ${ie.join(",")}`, ...null !== (ee = null === je || void 0 === je ? void 0 : je.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Ae.join(",")}`, ...null !== (Qe = null === je || void 0 === je ? void 0 : je.events.lines()) && void 0 !== Qe ? Qe : []].join("\n")
      }
      toJson(ee, Qe) {
        var je;
        const Me = ee - 6e4,
          ae = this.rings,
          Re = function(ee, Qe) {
            var je;
            let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ae = null !== (je = null === ee || void 0 === ee ? void 0 : ee.rows(le, Me)) && void 0 !== je ? je : [];
            return {
              columns: Qe,
              fromMs: 0 === ae.length ? null : ae[0][le],
              rows: ae
            }
          };
        return {
          version: le.b,
          client: null !== (je = this.startedClient) && void 0 !== je ? je : "not started",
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
          mP: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Qe,
          outcomes: Ye,
          frameKinds: re,
          changes: oe,
          lookSteps: Re(null === ae || void 0 === ae ? void 0 : ae.steps, ie),
          mouseMoves: Re(null === ae || void 0 === ae ? void 0 : ae.events, Ae, 1),
          frames: Re(null === ae || void 0 === ae ? void 0 : ae.frames, we),
          cameraSets: Re(null === ae || void 0 === ae ? void 0 : ae.cameraSets, fe),
          pageChanges: Re(null === ae || void 0 === ae ? void 0 : ae.changes, Ne)
        }
      }
      save(ee) {
        const Qe = JSON.stringify(this.toJson(performance.now(), ee));
        (0, Me.c)(new Blob([Qe], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  39940: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      LOOK_DEBUG_HEADER: () => oe,
      endLookDebugTake: () => Pe,
      noteLookDroppedCopy: () => me,
      saveLookCapture: () => pe,
      startLookDebug: () => Ne
    });
    var le = je(6839),
      Me = je(4462),
      ae = je(2311);
    const Re = new Map(Object.entries(le.j).map((ee => {
      let [Qe, je] = ee;
      return [je, Qe]
    })));

    function ne(ee) {
      return (0, ae.E)(ee).toFixed(1)
    }

    function Ye(ee, Qe) {
      return `camera set by ${Re.get(ee[Qe+1])}: heading ${`${ne(ee[Qe+2])} -> ${ne(ee[Qe+4])}`} deg, pitch ${`${ne(ee[Qe+3])} -> ${ne(ee[Qe+5])}`} deg, at ${ee[Qe].toFixed(1)} ms`
    }
    var re = je(39947);
    const oe = 2;

    function Ke(ee) {
      return Number.isFinite(ee) ? String(Math.round(10 * ee) / 10) : String(ee)
    }

    function ie(ee) {
      return Number.isFinite(ee) ? ee.toFixed(1) : String(ee)
    }
    class Ae {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.BX = 0, this.pastLimit = 0, this.lockSkips = 0, this.UN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.BX > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.BX > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class we {
      constructor() {
        var ee = this;
        this.topicOn = (0, Me.v)("look"), this.remote = (0, Me.z)(), this.tally = new Ae, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (re.k.step(Qe, je), !ee.topicOn) return;
          const le = Qe[je],
            Me = Qe[je + 1],
            ae = Qe[je + 2],
            Re = Qe[je + 3],
            ne = Qe[je + 4],
            Ye = Qe[je + 5],
            oe = Qe[je + 6],
            Ae = Qe[je + 7],
            we = Qe[je + 8],
            fe = Qe[je + 9],
            Ne = ee.tally;
          switch (Ne.frames++, Ne.menuFrames += Qe[je + 10], Ne.frozenFrames += Qe[je + 11], Ne.locklessFrames += Qe[je + 12], Ne.unpointedDrops += Qe[je + 13], Ne.menuDrops += Qe[je + 14], Ne.frozenDrops += Qe[je + 15], oe) {
            case re.j.idle:
              return void Ne.idle++;
            case re.j.UN:
              return void Ne.UN++;
            case re.j.vx:
              return Ne.lockSkips++, void(0 === ae && 0 === Re || ee.outlier(`lock skip dropped raw (${Ke(ae)}, ${Ke(Re)}) at ${ie(le)} ms`))
          }
          Ne.looked++, Number.isFinite(Me) && (Ne.dtMin = Math.min(Ne.dtMin, Me), Ne.dtMax = Math.max(Ne.dtMax, Me), Ne.dtSum += Me, Me > 0 && (Ne.peakRate = Math.max(Ne.peakRate, Math.hypot(ne, Ye) / Me))), Ne.raw[0] += ae, Ne.raw[1] += Re, 0 === ae && 0 === Re || Ne.rawFrames++, Ne.turned[0] += ne, Ne.turned[1] += Ye;
          const Pe = Math.abs(ae) > fe || Math.abs(Re) > fe,
            me = `raw (${Ke(ae)}, ${Ke(Re)}) over ${ie(Me)} ms, limit ${Ke(fe)}, filter v (${Ae.toFixed(3)}, ${we.toFixed(3)}) px/ms, at ${ie(le)} ms`;
          oe === re.j.BX ? (Ne.BX++, ee.outlier(`spike put right: ${me} -> turned (${Ke(ne)}, ${Ke(Ye)})`)) : Pe ? (Ne.pastLimit++, ee.outlier(`kept past limit: ${me}`)) : Me > 50 && (Ne.longFrames++, ee.remote || ee.outlier(`long frame: ${me}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = ee => {
          this.pointerType = ee.pointerType, this.pointerMoved = "pointermove" === ee.type
        }, this.onMouseMove = ee => {
          var Qe;
          const je = null !== document.pointerLockElement;
          if (re.k.mouseMove(ee, je), !this.topicOn) return;
          const le = this.tally,
            {
              movementX: Me,
              movementY: ae
            } = ee;
          le.events++, le.pointers.set(this.pointerType, (null !== (Qe = le.pointers.get(this.pointerType)) && void 0 !== Qe ? Qe : 0) + 1);
          const Re = Math.max(Math.abs(Me), Math.abs(ae));
          le.eventMax = Math.max(le.eventMax, Re), Re > 0 && ("touch" !== this.pointerType || this.pointerMoved) && le.pointerMoves++, Re >= 200 && (le.bigEvents++, this.eventOutlier(`big mousemove (${Me}, ${ae}) at ${ie(ee.timeStamp)} ms, lock ${je?"held":"free"}`))
        }, this.onLockChange = () => {
          const ee = document.pointerLockElement;
          ee ? re.k.lockGained() : re.k.change(re.e.lockLost), this.topicOn && (0, Me.p)("look", `pointer lock ${ee?`gained (${ee.tagName.toLowerCase()})`:"lost"} at ${ie(performance.now())} ms`)
        }, this.onLockError = () => {
          re.k.change(re.e.lockError), this.topicOn && (0, Me.p)("look", `pointer lock request failed at ${ie(performance.now())} ms`)
        }, this.onVisibility = () => {
          re.k.change("hidden" === document.visibilityState ? re.e.hidden : re.e.visible), this.topicOn && (0, Me.p)("look", `page ${document.visibilityState} at ${ie(performance.now())} ms`)
        }, this.onFocus = () => {
          re.k.change(re.e.focus)
        }, this.onBlur = () => {
          re.k.change(re.e.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const ee = this.tally;
          if (this.tally = new Ae, !ee.moved()) return;
          if (this.remote && !ee.hasEvent()) {
            const Qe = performance.now();
            if (!ee.unlooked() || Qe - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = Qe
          }
          const Qe = ee.looked > 0 ? ee.dtSum / ee.looked : NaN,
            je = [`${ee.frames} frames (${ee.looked} looked, ${ee.idle} idle${"wasm"===re.k.client?`, ${ee.UN} carried`:""})`, `dt avg ${ie(Qe)} min ${ie(ee.dtMin)} max ${ie(ee.dtMax)}, ${ee.longFrames} long`, `${ee.events} mousemoves (max ${Ke(ee.eventMax)} px, ${ee.bigEvents} big)`, `raw (${Ke(ee.raw[0])}, ${Ke(ee.raw[1])}) turned (${Ke(ee.turned[0])}, ${Ke(ee.turned[1])})`, `peak ${ee.peakRate.toFixed(2)} px/ms`, `put right ${ee.BX}, past limit ${ee.pastLimit}, lock skips ${ee.lockSkips}`, "lock " + (document.pointerLockElement ? "held" : "free")];
          ee.dropped > 0 && je.push(`${ee.dropped} doubled spike copies dropped`), ee.cameraSets > 0 && je.push(`${ee.cameraSets} camera sets`), ee.cameraSetsLost > 0 && je.push(`${ee.cameraSetsLost} camera set records lost`), ee.lost > 0 && je.push(`${ee.lost} records lost`), ee.suppressed > 0 && je.push(`${ee.suppressed} outlier lines not shown`), (0, Me.p)("look", `1s: ${je.join("; ")}`);
          const le = [];
          ee.events > 0 && le.push(`moves by pointer: ${Array.from(ee.pointers,(ee=>{let[Qe,je]=ee;return`${Qe} ${je}`})).join(", ")}`), "wasm" === re.k.client && le.push(`menu ${ee.menuFrames}, frozen ${ee.frozenFrames}, lockless ${ee.locklessFrames} frames`, `moves dropped: unpointed ${ee.unpointedDrops}, menu ${ee.menuDrops}, frozen ${ee.frozenDrops}`), le.length > 0 && (!this.remote || ee.inputWorthLogging()) && (0, Me.p)("look", `1s input: ${le.join("; ")}`)
        }
      }
      start(ee, Qe) {
        if (re.k.start(ee, null !== document.pointerLockElement), this.takes = Qe, this.topicOn) {
          const {
            screen: Qe
          } = window;
          (0, Me.p)("look", `start: ${ee} client, dpr ${window.devicePixelRatio}, screen ${Qe.width}x${Qe.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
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
          this.topicOn && !this.remote && (0, Me.l)("look", (() => re.k.dumpText()))
        }
      }
      outlier(ee) {
        const Qe = this.tally;
        Qe.outliers >= 20 ? Qe.suppressed++ : (Qe.outliers++, (0, Me.p)("look", ee))
      }
      eventOutlier(ee) {
        const Qe = this.tally;
        Qe.eventLines >= 10 ? Qe.suppressed++ : (Qe.eventLines++, (0, Me.p)("look", ee))
      }
      takeRecords() {
        if (null === this.takes) return;
        const ee = this.takes.look();
        if (ee.length >= oe) {
          this.counted(re.e.stepsLost, ee[0]), this.counted(re.e.droppedCopies, ee[1]);
          for (let Qe = oe; Qe + re.f <= ee.length; Qe += re.f) this.record(ee, Qe)
        }
        const Qe = this.takes.cameraSets();
        if (Qe.length >= le.c) {
          this.counted(re.e.cameraSetsLost, Qe[0]);
          for (let ee = le.c; ee + le.e <= Qe.length; ee += le.e) re.k.cameraSet(Qe, ee), this.topicOn && (this.tally.cameraSets++, this.outlier(Ye(Qe, ee)))
        }
      }
      droppedCopy() {
        this.counted(re.e.droppedCopies, 1)
      }
      counted(ee, Qe) {
        if (0 === Qe) return;
        if (re.k.change(ee, Qe), !this.topicOn) return;
        const je = this.tally;
        ee === re.e.droppedCopies ? je.dropped += Qe : ee === re.e.stepsLost ? je.lost += Qe : je.cameraSetsLost += Qe
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let fe = null;

    function Ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return fe ??= new we, fe.start(ee, Qe), fe.record
    }

    function Pe() {
      var ee;
      null === (ee = fe) || void 0 === ee || ee.endTake()
    }

    function me() {
      var ee;
      null === (ee = fe) || void 0 === ee || ee.droppedCopy()
    }
    async function pe(ee) {
      var Qe;
      null === (Qe = fe) || void 0 === Qe || Qe.takeRecords();
      const {
        clientHintsRead: le,
        debugDeviceLines: Me
      } = await je.e(38).then((() => je(36845)));
      await le, re.k.save({
        ...ee,
        device: Me()
      })
    }
  },
  43058: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne
    });
    var le = je(28),
      Me = je(1521),
      ae = je(3062);
    const Re = "Reconnecting";
    class ne {
      constructor(ee) {
        this.hooks = ee, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = ee => {
          ee.persisted || this.leave()
        }, this.controller = new ae.c((Qe => ee.reconnect(Qe)), {
          isSessionLive: () => !this.ended && ee.isLive(),
          onPhaseChanged: ee => {
            this.onPhaseChanged(ee)
          },
          onReconnected: Qe => {
            ee.onReconnected(Qe)
          },
          onGaveUp: Qe => {
            !this.ended && ee.isLive() && ee.onGaveUp(this.sessionBased, Qe)
          }
        })
      }
      onInitialInfo(ee, Qe) {
        this.graceMs = ee, this.sessionBased = Qe
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(ee) {
        this.ended || this.controller.onConnectionLost(ee, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const ee = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          Qe = this.controller.heldToken;
        this.end(), ee && "" !== Qe && this.hooks.releaseSeat(Qe)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(ee) {
        const Qe = (0, ae.y)(ee);
        Qe !== this.stopped && (this.stopped = Qe, this.hooks.freeze(Qe));
        const je = "frozen" === ee || "resuming" === ee && this.frozen;
        je && !this.frozen ? (0, Me.p)(Re, {
          overridesPause: !0
        }) : !je && this.frozen && (0, Me.n)(Re), this.frozen = je, this.setListening("connected" !== ee), le.i.iK(ae.u, je ? "frozen" : ee)
      }
      setListening(ee) {
        ee !== this.listening && (this.listening = ee, ee ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  43063: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(41529);
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = ee, this.now = Qe, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var ee;
          const Qe = this.now(),
            je = Qe - this.lastCheckAt <= 2e3;
          this.lastCheckAt = Qe;
          const Me = "visible" === document.visibilityState;
          !Me || je && this.wasVisible || (this.resumedAt = Qe), this.wasVisible = Me, Me && null !== (ee = le.e.serverSilenceExcused) && void 0 !== ee && ee.call(le.e) ? this.lastHeardAt = Qe : Me && Qe - this.lastHeardAt > 12e3 && Qe - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = Qe(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  43078: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      f: () => Ae
    });
    var le = je(2086),
      Me = je(862),
      ae = je(2060),
      Re = je(2215),
      ne = je(1426),
      Ye = je(799),
      re = je(1336);
    async function oe(ee, Qe) {
      const {
        "3PSIDMCPP": je
      } = await (0, re.postJsonWithMetricsCookiesAndJsonResponse)(`${ne.clientSideServerUrls.indexUrl}/index/app-attestation`, Qe, {
        retries: 0
      }, ee.getMetricsCookies());
      ee.setAppAttestedAuthJwt(je)
    }
    async function Ke(ee) {
      if ("mobileAndroid" === Ye.siteUsed && await async function(ee) {
          try {
            return await oe(ee, {
              trafficCode: await ee.getTrafficCode()
            }), !0
          } catch (Qe) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", Qe), !1
          }
        }(ee)) return !0;
      try {
        const {
          token: Qe
        } = await (0, Re.b)();
        return await oe(ee, {
          appCheckToken: Qe
        }), !0
      } catch (Qe) {
        return Qe instanceof le.e && "failed" === Qe.code ? (console.warn("The app couldn't get an App Check token:", Qe), ee.markAppAttestationTried()) : console.error("Failed to attest the app:", Qe), !1
      }
    }
    async function ie(ee, Qe) {
      return function(ee) {
        return "object" === typeof ee && null !== ee && ee.code === Me.e.VpnIp.code
      }(Qe) && function(ee) {
        return ae.appBridge.supports("appCheck") && ee.isLoggedIn() && !ee.hasTriedAppAttestation()
      }(ee) && await Ke(ee)
    }
    async function Ae(ee, Qe) {
      try {
        return await Qe()
      } catch (je) {
        if (!await ie(ee, je)) throw je
      }
      return Qe()
    }
  },
  43072: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      g: () => oe
    });
    var le = je(862),
      Me = je(2235),
      ae = je(1441),
      Re = je(11305);
    const ne = [250, 500, 1e3, 2e3, 1250],
      Ye = 406;

    function re(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const {
        code: Qe,
        message: je
      } = ee, Me = le.e.duplicateLobbyNameError;
      return (Qe === Me.code || Qe === Ye) && (je === Me.text || je === Me.text + le.o)
    }
    async function oe(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.e;
      for (let Me = 0;; Me++) {
        let Re;
        (0, ae.w)(Qe);
        try {
          return await ee()
        } catch (le) {
          if (Re = ne[Me], void 0 === Re || !re(le)) throw le
        }
        await je(Re, Qe)
      }
    }
    const Ke = new Set([le.e.duplicateLobbyNameError.code, le.e.lobbyCantBeCreated.code, le.e.roomDisposedEarlyError.code, le.e.roomDisposedLateError.code, le.e.serverRoomLimitReached.code]);

    function ie(ee) {
      if (re(ee)) return !0;
      const Qe = (0, Re.h)(ee);
      return "number" === typeof Qe && Ke.has(Qe)
    }
  },
  11301: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      e: () => Ye
    });
    var le = je(450);

    function Me(ee) {
      if (!ee.startsWith("{")) return ee;
      let Qe;
      try {
        Qe = JSON.parse(ee)
      } catch {
        return ee
      }
      return function(ee) {
        if (null === (0, le.Xe)(ee)) return !1;
        const {
          params: Qe
        } = ee;
        return void 0 === Qe || "object" === typeof Qe && null !== Qe && Object.values(Qe).every((ee => "string" === typeof ee))
      }(Qe) ? Qe : ee
    }
    var ae = je(1412),
      Re = je(1474);

    function ne(ee) {
      return (0, ae.z)(Re.h.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
    }

    function Ye(ee) {
      const Qe = Me(ee);
      return "string" === typeof Qe ? Qe : ne(Qe)
    }

    function re(ee) {
      const Qe = Me(ee);
      return "string" === typeof Qe ? Qe : ne({
        translationKey: "moderation:kicked",
        params: {
          reason: ne(Qe)
        }
      })
    }
  },
  40175: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie,
      c: () => oe,
      g: () => Ae,
      h: () => Ke
    });
    var le = je(450),
      Me = je(1033),
      ae = je(1045),
      Re = je(42);
    const ne = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ye = "playSessionGameNameWithVariation",
      re = "wasMatchmakePlayer";

    function oe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      (0, ae.i)(ee, ne)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).setItem(re, !0)
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      return (0, ae.b)(ee, ne)
    }

    function Ae(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.k;
      const je = (0, ae.b)(Qe, ne),
        oe = function(ee) {
          const Qe = ee.getItem(Ye);
          return "string" !== typeof Qe ? null : Qe
        }(Qe),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).getItem(re)
        }(Qe);
      let ie;
      return ie = null !== je && null !== oe && (0, ae.e)(Qe, ne) && function(ee, Qe, je) {
          const Me = (0, le.dc)(ee),
            ae = (0, le.dc)(Qe),
            Re = (0, le.Zb)(ee),
            ne = (0, le.Zb)(Qe);
          return !(Me !== ae || !je) || Me === ae && Re === ne
        }(oe, ee, Ke) ? je : (0, Me.g)(), (0, ae.k)(Qe, ne, ie), Qe.setItem(Ye, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).removeItem(re)
        }(Qe), ie
    }
  },
  40171: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => he,
      i: () => Ge
    });
    var le = je(746),
      Me = je(151),
      ae = je(999),
      Re = je(742),
      ne = je(3574),
      Ye = je(450),
      re = je(753),
      oe = je(1019),
      Ke = je(1065),
      ie = je(6142),
      Ae = je(117),
      we = je(799),
      fe = je(2119),
      Ne = je(782),
      Pe = je(40175),
      me = je(42),
      pe = je(1039),
      ce = je(1002),
      ve = je(39628),
      Se = je(1624);

    function he() {
      var ee, Qe;
      return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Qe = navigator.language) && void 0 !== Qe ? Qe : "none"], "en-Gb"]
    }

    function Ge(ee, Qe, je, Ge, Fe) {
      const ge = (0, le.j)(Qe) ? (0, le.p)(Qe) : null,
        te = ee.isLoggedIn() && void 0 !== (0, Me.c)(ae.n, we.siteUsed) ? (0, ce.e)() : null,
        {
          review: Be
        } = (0, Se.d)(),
        ze = {
          cookies: (0, fe.getAllCookiesForGameNameWithVariation)(Qe),
          isMobile: (0, Ae.isMobile)(),
          isUsingCustomGameTexturePack: null !== ge && Fe(ge),
          generalCookies: {
            joinDiscord: !!me.i.getItem("DiscordPressed"),
            newGo: ie.b,
            ...ee.getMetricsCookies(),
            trafficCode: Ge,
            compliance: Ae.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Ae.getBrowserName)(),
            version: (0, Ae.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Ae.getPlatformType)(),
            deviceType: (0, Ne.c)()
          },
          isLoggedIn: ee.isLoggedIn(),
          lobbyName: je,
          languages: he(),
          version: Re.b,
          siteUsed: we.siteUsed,
          subsiteUsed: we.subsiteUsed,
          playSessionId: (0, Pe.g)(Qe),
          visitSessionId: (0, pe.getVisitSessionId)(),
          clientReason: oe.l.reason,
          budgetBasis: (0, ve.d)(),
          utcOffsetMinutes: (0, ne.l)(),
          ...null !== Ke.l && {
            diagClaim: Ke.l.claimId
          },
          ...null !== te && {
            webGpuLoss: te
          },
          ...null !== Be && {
            review: Be
          }
        };
      return null !== ge && (0, Ye.Mc)(ge) ? (ze.lobbyName = (0, le.h)(ge, (0, le.n)(Qe), je), {
        roomName: `classic_${re.h}`,
        joinOptions: ze
      }) : {
        roomName: Qe,
        joinOptions: ze
      }
    }
  },
  43089: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ae,
      c: () => ie
    });
    const le = "ue:",
      Me = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      ae = "[A-Za-z0-9]{1,24}",
      Re = 15,
      ne = new RegExp(`^${ae}$`);
    new RegExp(`^${le}(${[...Me,"other"].join("|")}):(?:n|k(${ae})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function Ye(ee, Qe, je, ae, Ye) {
      const re = "string" === typeof ee && Me.includes(ee) ? ee : "other";
      let oe = "n";
      return "string" === typeof Qe ? oe = ne.test(Qe) ? `k${Qe}` : "n" : "number" === typeof je && Number.isInteger(je) && je >= 0 && je <= Re && (oe = `b${je}`), `${le}${re}:${oe}:${ae?1:0}${Ye?1:0}`
    }
    var re = je(2043),
      oe = je(2121);
    let Ke = null;

    function ie(ee) {
      const Qe = ee instanceof Element && ee !== document.body && ee !== document.documentElement && !(0, re.p)(ee) && !ee.closest("#root");
      return {
        editable: (0, oe.d)(ee),
        outsideView: Qe
      }
    }

    function Ae(ee) {
      return Ke ??= function(ee) {
        try {
          const {
            editable: Qe,
            outsideView: je
          } = ie(ee.target), le = ee;
          return Ye(ee.type, le.code, le.button, Qe, je)
        } catch {
          return Ye(null, null, null, !1, !1)
        }
      }(ee), Ke
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);